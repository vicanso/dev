const REPOS = [
  { id: 'zedis', repo: 'vicanso/zedis' },
  { id: 'cyberapi', repo: 'vicanso/cyberapi' },
  { id: 'zniff', repo: 'vicanso/zniff' },
  { id: 'pingap', repo: 'vicanso/pingap' },
  { id: 'charts-rs', repo: 'vicanso/charts-rs' },
  { id: 'diving-rs', repo: 'vicanso/diving-rs' },
  { id: 'httpstat', repo: 'vicanso/http-stat-rs' },
];

interface GitHubAsset {
  name: string;
  browser_download_url: string;
}

interface WorkerEnv {
  GITHUB_TOKEN?: string;
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
}

interface WorkerExecutionContext {
  waitUntil: (promise: Promise<unknown>) => void;
}

function isIgnorableAsset(name: string): boolean {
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

function isArmArch(name: string): boolean {
  return name.includes('aarch64') || name.includes('arm64');
}

function isX64Arch(name: string): boolean {
  return (
    name.includes('x86_64') ||
    name.includes('x64') ||
    name.includes('amd64') ||
    name.includes('intel') ||
    /(^|[-_.])x86($|[-_.])/.test(name)
  );
}

function classifyAssets(assets: GitHubAsset[] = []): Record<string, string> {
  const best: Record<string, { score: number; url: string }> = {};
  const consider = (key: string, score: number, url: string) => {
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

  const result: Record<string, string> = {};
  for (const [key, entry] of Object.entries(best)) {
    result[key] = entry.url;
  }
  return result;
}

async function handleGithubStats(request: Request, env: WorkerEnv, ctx: WorkerExecutionContext): Promise<Response> {
  const cache = (caches as unknown as { default?: Cache }).default;
  const cacheKey = new Request(request.url, { method: 'GET' });

  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const headers: Record<string, string> = {
    'User-Agent': 'vicanso-dev-worker',
    Accept: 'application/vnd.github+json',
  };
  if (env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  }

  const entries = await Promise.all(
    REPOS.map(async (item) => {
      try {
        const [repoRes, relRes] = await Promise.all([
          fetch(`https://api.github.com/repos/${item.repo}`, { headers }),
          fetch(`https://api.github.com/repos/${item.repo}/releases/latest`, { headers }),
        ]);
        if (!repoRes.ok) return [item.id, null] as const;
        const repoData = (await repoRes.json()) as { stargazers_count?: number };
        let latestTag: string | null = null;
        let downloads: Record<string, string> = {};
        if (relRes.ok) {
          const relData = (await relRes.json()) as { tag_name?: string; assets?: GitHubAsset[] };
          latestTag = relData.tag_name ?? null;
          downloads = classifyAssets(relData.assets || []);
        } else if (relRes.status === 404) {
          const tagsRes = await fetch(`https://api.github.com/repos/${item.repo}/tags?per_page=1`, { headers });
          if (tagsRes.ok) {
            const tagsData = (await tagsRes.json()) as Array<{ name?: string }>;
            if (Array.isArray(tagsData) && tagsData[0]?.name) {
              latestTag = tagsData[0].name;
            }
          }
        }
        return [
          item.id,
          {
            repo: item.repo,
            stars: repoData.stargazers_count ?? 0,
            latestTag,
            downloads,
          },
        ] as const;
      } catch {
        return [item.id, null] as const;
      }
    }),
  );

  const repos: Record<string, unknown> = {};
  for (const [id, info] of entries) {
    if (info) repos[id] = info;
  }

  const response = new Response(
    JSON.stringify({
      updatedAt: new Date().toISOString(),
      repos,
    }),
    {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    },
  );

  if (cache && Object.keys(repos).length > 0) {
    ctx.waitUntil(cache.put(cacheKey, response.clone()));
  }

  return response;
}

export default {
  async fetch(request: Request, env: WorkerEnv, ctx: WorkerExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/github-stats' && request.method === 'GET') {
      return handleGithubStats(request, env, ctx);
    }
    return env.ASSETS.fetch(request);
  },
};
