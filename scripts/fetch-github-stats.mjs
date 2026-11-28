import fs from 'node:fs';
import path from 'node:path';

const REPOS = [
  { id: 'zedis', repo: 'vicanso/zedis' },
  { id: 'cyberapi', repo: 'vicanso/cyberapi' },
  { id: 'zniff', repo: 'vicanso/zniff' },
  { id: 'pingap', repo: 'vicanso/pingap' },
  { id: 'charts-rs', repo: 'vicanso/charts-rs' },
  { id: 'diving-rs', repo: 'vicanso/diving-rs' },
  { id: 'httpstat', repo: 'vicanso/http-stat-rs' },
];

const OUT_PATH = path.resolve(process.cwd(), 'src/data/github-stats.json');

function isIgnorableAsset(name) {
  return (
    name.endsWith('.sha256') ||
    name.endsWith('.sha256sum') ||
    name.endsWith('.sig') ||
    name.endsWith('.asc') ||
    name.endsWith('.txt') ||
    name.endsWith('.json') ||
    name.endsWith('.blockmap') ||
    name.includes('sha256sums') ||
    name.includes('bridge')
  );
}

function isArmArch(name) {
  return name.includes('aarch64') || name.includes('arm64');
}

function isX64Arch(name) {
  return (
    name.includes('x86_64') ||
    name.includes('x64') ||
    name.includes('amd64') ||
    name.includes('intel') ||
    /(^|[-_.])x86($|[-_.])/.test(name)
  );
}

function classifyAssets(assets = []) {
  const best = {};
  const consider = (key, score, url) => {
    if (!best[key] || score > best[key].score) {
      best[key] = { score, url };
    }
  };

  for (const asset of assets) {
    const name = (asset.name || '').toLowerCase();
    const url = asset.browser_download_url;
    if (!name || !url || isIgnorableAsset(name)) continue;

    const arm = isArmArch(name);
    const x64 = isX64Arch(name);
    const universal = name.includes('universal') || name.includes('all-arch') || (!arm && !x64);
    const cliPenalty = name.includes('-cli') ? 150 : 0;
    const fastPenalty = name.includes('fast') ? 50 : 0;

    const hasExtension = /\.[a-z0-9]{1,8}$/i.test(name);

    const isDarwinArchive =
      (name.includes('darwin') || name.includes('macos') || name.includes('mac') || name.includes('apple')) &&
      (name.endsWith('.tar.gz') || name.endsWith('.zip') || name.endsWith('.tgz') || (!hasExtension && (arm || x64))) &&
      !name.includes('linux') &&
      !name.includes('windows') &&
      !name.includes('appimage');

    if (name.endsWith('.dmg') || isDarwinArchive) {
      const fmt = name.endsWith('.dmg') ? 200 : hasExtension ? 100 : 40;
      const base = fmt + (name.includes('full') ? 10 : 0) - fastPenalty - cliPenalty;
      if (arm) consider('macosArm', base + 40, url);
      else if (x64) consider('macosIntel', base + 40, url);
      else if (universal) {
        consider('macosArm', base + 20, url);
        consider('macosIntel', base + 20, url);
      }
      continue;
    }

    const isWinArchive =
      (name.includes('windows') || name.includes('win32') || name.includes('win64')) &&
      (name.endsWith('.zip') || name.endsWith('.tar.gz'));

    if (name.endsWith('.msi') || name.endsWith('.exe') || isWinArchive) {
      const fmt = name.endsWith('.msi')
        ? 200
        : name.endsWith('-setup.exe')
          ? 180
          : name.endsWith('.zip')
            ? 150
            : 120;
      const arch = x64 ? 40 : arm ? 10 : 30;
      consider('windows', fmt + arch - fastPenalty - cliPenalty, url);
      continue;
    }

    const isLinuxPkg =
      !name.includes('darwin') &&
      !name.includes('macos') &&
      !name.includes('windows') &&
      (name.endsWith('.deb') ||
        name.endsWith('.appimage') ||
        name.endsWith('.rpm') ||
        (name.includes('appimage') && name.endsWith('.tar.gz')) ||
        (name.includes('linux') &&
          (name.endsWith('.tar.gz') || name.endsWith('.tgz') || name.endsWith('.zip') || (!hasExtension && (arm || x64)))));

    if (isLinuxPkg) {
      const fmt = name.endsWith('.deb')
        ? 200
        : name.includes('appimage')
          ? 170
          : name.endsWith('.rpm')
            ? 150
            : hasExtension
              ? 130
              : 60;
      const arch = x64 ? 40 : arm ? 10 : 20;
      const fullBonus = name.includes('full') && !name.includes('rustls') ? 10 : 0;
      consider('linux', fmt + arch + fullBonus - fastPenalty - cliPenalty, url);
    }
  }

  const result = {};
  for (const [key, entry] of Object.entries(best)) {
    result[key] = entry.url;
  }
  return result;
}

async function fetchRepo(item, headers, prev) {
  const repoRes = await fetch(`https://api.github.com/repos/${item.repo}`, { headers });
  if (!repoRes.ok) throw new Error(`${item.repo} repo HTTP ${repoRes.status}`);
  const repoData = await repoRes.json();

  let latestTag = prev?.latestTag ?? null;
  let downloads = prev?.downloads ?? {};
  const relRes = await fetch(`https://api.github.com/repos/${item.repo}/releases/latest`, { headers });
  if (relRes.ok) {
    const relData = await relRes.json();
    latestTag = relData.tag_name ?? latestTag;
    downloads = classifyAssets(relData.assets || []);
  } else if (relRes.status === 404) {
    downloads = {};
    const tagsRes = await fetch(`https://api.github.com/repos/${item.repo}/tags?per_page=1`, { headers });
    if (tagsRes.ok) {
      const tagsData = await tagsRes.json();
      if (Array.isArray(tagsData) && tagsData[0]?.name) {
        latestTag = tagsData[0].name;
      }
    }
  } else {
    console.warn(`[github-stats] Keep cached release for ${item.repo}: releases/latest HTTP ${relRes.status}`);
  }

  return [
    item.id,
    {
      repo: item.repo,
      stars: repoData.stargazers_count ?? prev?.stars ?? 0,
      latestTag,
      downloads,
    },
  ];
}

async function main() {
  const headers = {
    'User-Agent': 'vicanso-dev-build',
    Accept: 'application/vnd.github+json',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  let existing = {};
  if (fs.existsSync(OUT_PATH)) {
    try {
      existing = JSON.parse(fs.readFileSync(OUT_PATH, 'utf8'));
    } catch {
      existing = {};
    }
  }

  const next = {
    updatedAt: new Date().toISOString(),
    repos: { ...(existing.repos || {}) },
  };

  for (const item of REPOS) {
    try {
      const [id, info] = await fetchRepo(item, headers, existing.repos?.[item.id]);
      next.repos[id] = info;
    } catch (err) {
      console.warn(`[github-stats] Fallback to cached data for ${item.repo}: ${err.message}`);
    }
  }

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(next, null, 2) + '\n', 'utf8');
  console.log(`[github-stats] Wrote ${OUT_PATH}`);
}

main();
