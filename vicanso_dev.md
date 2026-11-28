# vicanso.dev 个人开发者作品站架构与内容文档

> **设计对标**：[sindresorhus.com/apps](https://sindresorhus.com/apps)
> **核心定位**：原生、零浏览器运行时依赖的 Rust 桌面应用、网络代理与命令行工具作品集
> **目标域名**：`https://vicanso.dev`（托管于 Cloudflare Workers with Static Assets）

---

## 1. 设计理念与核心原则

站点参考 `sindresorhus.com/apps` 的产品化展示思路，聚焦 **Rust + GPUI / NSH + 高性能网络** 技术栈，遵循四项核心设计原则：

1. **产品优先，直入主题**
   省去冗长的履历与技能条，首屏直接呈现真实应用界面、图标、仓库指标、核心功能与快捷安装命令。
2. **克制统一的指标呈现**
   不使用外链彩色徽章，而是在构建期通过 `scripts/fetch-github-stats.mjs` 生成 `src/data/github-stats.json`，并在运行时由 Cloudflare Worker `/api/github-stats` 边缘缓存刷新各仓库 Star 数、最新 Tag 与多平台安装包链接。
3. **分层次的作品展示**
   - **原生桌面应用（`Zedis`、`CyberAPI`、`Zniff`）**：突出应用图标（macOS Squircle 圆角规范）、真实界面截图、平台支持与单品下载入口。
   - **网络基础设施（`Pingap`）**：突出基于 Cloudflare Pingora 的反向代理能力、L4/L7 架构标签、Web 管理台与 Docker 启动命令。
   - **库与命令行工具（`charts-rs`、`diving-rs`、`httpstat`）**：搭配真实图表渲染图、NSH 桌面/Web 截图、CLI 终端耗时图与一键复制安装命令。
4. **中英双语与静态优先**
   支持 `EN / 中文` 即时切换以及深色（默认）/ 浅色主题切换，全站由 Astro 构建纯静态 HTML/CSS 产物，配合 Cloudflare Workers 提供边缘静态资源与 API 缓存。

---

## 2. 站点信息架构与路由规划

采用“首页矩阵 + 单品详情页”双层静态路由架构：

```text
vicanso.dev/
├── /                       # 首页：交互式工作台 + 原生技术对比 + 分类筛选与七大作品矩阵
├── /zedis                  # Zedis 单品详情页（含系统智能下载与 6 项核心能力）
├── /cyberapi               # CyberAPI 单品详情页（含工作区与 GraphQL 实机截图）
├── /zniff                  # Zniff 单品详情页（含双栏流量表与断点队列实机截图）
├── /pingap                 # Pingap 单品详情页（含 L4/L7 代理与热重载特性）
├── /charts-rs              # charts-rs 单品详情页（含多类图表预览与安装命令）
├── /diving-rs              # diving-rs 单品详情页（含 Web 与 NSH 桌面端深色截图）
└── /httpstat               # httpstat 单品详情页（含终端耗时瀑布图预览）
```

### 交互式分类筛选（Filter Pills）
- **All (7)**：展示全部 7 个作品
- **Desktop Apps (3)**：`Zedis`、`CyberAPI`、`Zniff`
- **Infrastructure (1)**：`Pingap`
- **CLI & Libraries (3)**：`charts-rs`、`diving-rs`、`httpstat`

---

## 3. 七大作品标准化内容与能力清单

以下能力均依据对应上游仓库（`README.md`、`README_zh.md`、`CHANGELOG.md`、`Cargo.toml`、`docs/`、`action.yml`）核对同步，结构化存储在 `src/data/projects.ts`：

### 3.1 原生桌面应用组（Native Desktop Apps）

| ID | 名称 | 仓库 | 图标 | 实机截图 | 核心能力摘要 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `zedis` | **Zedis** | `vicanso/zedis` | `/icons/zedis.png` | `zedis-1.png`, `zedis-2.png` | GPUI 原生 Redis & Valkey 客户端：Cluster/Sentinel/SSH/TLS、百万 Key 虚拟滚动树状浏览、内存分析与离线 RDB 解析、实时指标、Geo 地图、Vector Set KNN、Pub/Sub 与 Streams、Protobuf/MsgPack/JSON/Gzip/Zstd 解码、Cmd+K 命令面板、CLI 控制台及自托管 WASM Web 版 |
| `cyberapi` | **CyberAPI** | `vicanso/cyberapi` | `/icons/cyberapi.png` | `cyberapi-1.png`, `cyberapi-2.png` | GPUI 本地优先 HTTP/GraphQL/gRPC 客户端：多标签工作区、GraphQL 查询与变量补全编辑器、集合目录树、分层环境与本机加密变量、cURL/OpenAPI/Postman 等导入与同步、DNS/TCP/TLS 响应耗时剖析、`cyberapi-cli` CI 运行器及团队同步 |
| `zniff` | **Zniff** | `vicanso/zniff` | `/icons/zniff.png` | `zniff-1.png`, `zniff-2.png` | NSH 纯 Rust 单进程 HTTP(S) MITM 调试代理：双栏实时流量表、HTTPS 解密、JSON/GraphQL/Protobuf/Hex 视图、QuickJS Hook SDK（`$` 简写别名、参数变更辅助、四阶段纯插入视图）、断点拦截队列、基线 Diff、瀑布与 Mermaid 时序图、手机扫码装证书、Web 台及 MCP 服务 |

### 3.2 基础设施、库与命令行工具组（Infra, Crates & CLI）

| ID | 名称 | 仓库 | 图标 | 预览素材 | 核心能力摘要 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `pingap` | **Pingap** | `vicanso/pingap` | `/icons/pingap.png` | 网关卡片与详情页 | Cloudflare Pingora 反向代理：HTTP/1/2/3 与 gRPC/WebSocket 转发、L4 TCP/TLS 卸载与流访问日志、PROXY protocol v2 TLV 解析、带 CRL 的 mTLS 与握手前 IP 防护、零停机热重载、ACME/Let's Encrypt 自动证书、OpenTelemetry/Prometheus 观测、TOML/HCL/KDL/etcd 配置及响应式 Web 管理后台 |
| `charts-rs` | **charts-rs** | `vicanso/charts-rs` | - | `charts-candlestick.png`, `charts-sankey.png`, `charts-heatmap.png`, `charts-mix.png` | 纯 Rust 图表与 Mermaid 渲染库（无头浏览器零依赖）：28 种图表（K 线、桑基、热力、矩形树、雷达、漏斗、瀑布、仪表盘、散点、表格、MultiChart 等）与 13 种 Mermaid 图形、类 ECharts JSON 配置与 Rust API、10 套主题与 CJK 字体、SVG/PNG/JPEG/WebP/AVIF 导出 |
| `diving-rs` | **diving-rs** | `vicanso/diving-rs` | `/icons/diving-rs.png` | `diving-1.png`, `diving-2.png` | 免守护进程容器镜像与分层分析器：直连 Docker Hub/GHCR/私有仓库流式拉取及本地 Docker/Podman/OrbStack/Colima/Apple container CLI、跨层重复与空间浪费检测、敏感文件与内嵌密钥扫描、原生 NSH 桌面客户端 + TUI + Web UI、GitHub Action (`action.yml`) CI 卡口及 MCP 服务 |
| `httpstat` | **httpstat** | `vicanso/http-stat-rs` | - | `httpstat-1.png` | 单二进制请求耗时剖析 CLI：毫秒级展示 HTTP/1.1、HTTP/2、HTTP/3 (QUIC) 与 gRPC 的 DNS/TCP/TLS/Send/TTFB/Transfer 六阶段瀑布图、内置并发压测（QPS 与 P50/P95/P99 延迟）、DoH/DoT 与 `--tcp-info`/`--route`、cURL 兼容参数及遵循 `JSON_SCHEMA.md` 的 JSON 输出 |

---

## 4. Cloudflare Workers 与数据同步架构

站点采用 **Astro 5.x + Tailwind CSS v4 + Cloudflare Workers (Static Assets)** 架构，构建配置与运行时入口如下：

- **构建配置 (`package.json`)**：
  - `npm run build`：先执行 `node scripts/fetch-github-stats.mjs` 拉取最新 GitHub Stars、Release Tag 与各系统安装包直链并写入 `src/data/github-stats.json`，再运行 `astro build` 输出纯静态资源至 `./dist`。
  - `npm run build:offline`：直接执行 `astro build`，复用仓库内已同步的 `src/data/github-stats.json`。
- **Worker 路由与资产绑定 (`wrangler.jsonc` + `worker/index.ts`)**：
  - `wrangler.jsonc` 将 `main` 指向 `worker/index.ts`，并将 `./dist` 绑定为 `ASSETS`，通过 `"run_worker_first": ["/api/*"]` 优先拦截 `/api/*` 请求，其余静态页面与资源由边缘静态资产直出。
  - `worker/index.ts` 处理 `GET /api/github-stats`，并行查询 GitHub REST API（`/repos/{owner}/{repo}` 与 `/releases/latest`，当仓库仅打 Tag 未发布 Release 时回退 `/tags?per_page=1`），使用与构建脚本一致的 `classifyAssets` 规则识别 `.dmg`、`darwin .tar.gz/.zip`、`.msi/.exe/windows .zip`、`linux .deb/.appimage/.tar.gz` 及架构直链，并通过 Cloudflare `caches.default` 设置 `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400`。
- **自动化发布 (`.github/workflows/deploy.yml`)**：
  - 监听 `main` 分支推送与每日 `02:00 UTC` 定时任务，使用 `GITHUB_TOKEN` 执行 `npm run build` 刷新构建期静态统计，随后通过 `cloudflare/wrangler-action@v4` 部署至 Cloudflare Workers。

---

## 5. 目录结构说明

```text
vicanso.dev/
├── .github/workflows/
│   └── deploy.yml              # 每日定时与 main 分支自动构建并部署至 Cloudflare Workers
├── public/
│   └── icons/                  # avatar.png, zedis.png, cyberapi.png, zniff.png, pingap.png, diving-rs.png
├── scripts/
│   └── fetch-github-stats.mjs  # 构建期同步 GitHub Stars、Release Tag 与全平台资产直链
├── src/
│   ├── assets/screenshots/     # 各项目实机截图（由 Astro 构建优化为 WebP）
│   ├── components/             # 首页与详情页 UI 组件
│   ├── data/
│   │   ├── github-stats.json   # 构建期静态兜底的仓库统计与下载地址
│   │   ├── i18n.ts             # 界面中英双语文案字典
│   │   └── projects.ts         # 7 个项目的结构化元数据与 6 项核心能力清单
│   ├── layouts/BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro         # 作品集首页
│   │   └── [slug].astro        # 动态生成的 7 个单品落地页
│   └── styles/global.css
├── worker/
│   └── index.ts                # Cloudflare Worker 入口（/api/github-stats 边缘缓存 + ASSETS 静态托管）
├── astro.config.mjs
├── package.json
├── wrangler.jsonc              # Cloudflare Workers & Static Assets 配置
└── vicanso_dev.md              # 本文档
```
