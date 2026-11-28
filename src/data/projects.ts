import githubStats from './github-stats.json';

export type ProjectCategory = 'desktop' | 'infra' | 'cli';

export interface BilingualText {
  en: string;
  zh: string;
}

export interface FeatureItem {
  title: BilingualText;
  description: BilingualText;
}

export interface ProjectMeta {
  id: string;
  name: string;
  repo: string;
  category: ProjectCategory;
  featuredWide?: boolean;
  icon?: string;
  website?: string;
  platforms: string[];
  tagline: BilingualText;
  summary: BilingualText;
  installCmd?: string;
  installLabel?: BilingualText;
  features: FeatureItem[];
}

export interface RepoStats {
  repo: string;
  stars: number;
  latestTag: string | null;
  downloads: {
    macosArm?: string;
    macosIntel?: string;
    windows?: string;
    linux?: string;
  };
}

export const PROJECTS: ProjectMeta[] = [
  {
    id: 'zedis',
    name: 'Zedis',
    repo: 'vicanso/zedis',
    category: 'desktop',
    icon: '/icons/zedis.png',
    website: 'https://zedis.net/',
    platforms: ['macOS', 'Linux', 'Windows', 'GPUI', 'WebAssembly'],
    tagline: {
      en: 'Native GPU-accelerated Redis and Valkey GUI built with Rust and GPUI.',
      zh: '基于 Rust 与 GPUI 构建的原生 Redis 与 Valkey 图形客户端，低内存占用、秒级冷启动。',
    },
    summary: {
      en: 'A native desktop Redis and Valkey client written in Rust with GPUI. Virtual-scrolls SCAN across millions of keys at 60+ FPS, connects over Cluster, Sentinel, SSH tunnels, and TLS, and provides a Memory Analyzer, Live Metrics, Geo Map, Vector Set KNN inspection, Pub/Sub, Streams, command palette, CLI console, and self-hosted WebAssembly mode.',
      zh: '使用 Rust 与 GPUI 打造的原生 Redis 与 Valkey 桌面客户端。通过虚拟滚动与 SCAN 流畅浏览百万级键值，支持 Cluster、Sentinel、SSH 隧道与 TLS 连接，集成内存分析、实时指标、Geo 地图、Vector Set 检视、Pub/Sub、Streams、命令面板、CLI 终端及自托管 WebAssembly 版本。',
    },
    installCmd: 'brew install --cask zedis',
    installLabel: { en: 'Homebrew Cask', zh: 'Homebrew 安装' },
    features: [
      {
        title: { en: 'Key Tree for Millions of Keys', zh: '百万级键值树状浏览' },
        description: {
          en: 'Virtual-scrolled SCAN tree with natural sorting, TTL badges, regex filters, and 60+ FPS GPUI rendering.',
          zh: '基于 SCAN 与虚拟滚动的树状浏览器，支持自然排序、TTL 标识、正则过滤与 60+ FPS 原生绘制。',
        },
      },
      {
        title: { en: 'Cluster, Sentinel, SSH & TLS', zh: '集群、哨兵、SSH 与 TLS' },
        description: {
          en: 'Connect to standalone, Cluster, and Sentinel nodes via TLS and SSH tunnels with encrypted secrets and Prod write locks.',
          zh: '支持单机、Cluster 与 Sentinel 拓扑，覆盖 TLS 与 SSH 隧道，密钥按本机加密且默认开启生产锁写。',
        },
      },
      {
        title: { en: 'Memory Analyzer & Live Metrics', zh: '内存分析与实时指标监控' },
        description: {
          en: 'Scan live instances or offline RDB files for big keys and prefix bloat alongside 7-day metrics and built-in benchmarks.',
          zh: '支持在线扫描与离线 RDB 文件解析，定位大 Key 与前缀膨胀，并提供 7 天指标历史与内置基准压测。',
        },
      },
      {
        title: { en: 'Geo Map & Vector Set KNN', zh: 'Geo 地图与 Vector Set 检视' },
        description: {
          en: 'Dedicated viewers for Redis 8 Vector Sets with KNN search, Geo Map radius queries, Bitmap, HyperLogLog, Bloom, and Time Series.',
          zh: '内置 Redis 8 Vector Set KNN 相似检索、Geo 空间地图查询，以及 Bitmap、HyperLogLog、Bloom 与时序视图。',
        },
      },
      {
        title: { en: 'Pub/Sub, Streams & Formatters', zh: 'Pub/Sub、Streams 与多格式解码' },
        description: {
          en: 'Live-tail Streams and consumer groups, run sharded Pub/Sub, and decode Gzip, Zstd, LZ4, Protobuf, MsgPack, JSON, and JWT.',
          zh: '支持 Streams 实时追踪与消费者组管理、分片 Pub/Sub，并自动解码 Gzip、Zstd、LZ4、Protobuf、MsgPack、JSON 与 JWT。',
        },
      },
      {
        title: { en: 'Command Palette, CLI & Web', zh: '命令面板、CLI 与 Web 桥接' },
        description: {
          en: 'Navigate with Cmd+K, run autocompleted redis-cli commands, diff across servers, or deploy zedis-web over WASM and MCP.',
          zh: '内置 Cmd+K 命令面板、带补全的 redis-cli 控制台、跨服键值对比复制，并可通过 zedis-bridge 部署 Web 与 MCP 服务。',
        },
      },
    ],
  },
  {
    id: 'cyberapi',
    name: 'CyberAPI',
    repo: 'vicanso/cyberapi',
    category: 'desktop',
    icon: '/icons/cyberapi.png',
    website: 'https://cyberapi.vicanso.dev/',
    platforms: ['macOS', 'Linux', 'Windows', 'GPUI', 'CLI'],
    tagline: {
      en: 'Local-first native HTTP, GraphQL, and gRPC API client built with Rust and GPUI.',
      zh: '基于 Rust 与 GPUI 打造的本地优先原生 HTTP、GraphQL 与 gRPC 接口调试客户端。',
    },
    summary: {
      en: 'A local-first API workspace built in Rust with GPUI. Work across multi-tab REST, GraphQL, gRPC, WebSocket, and SSE requests, organize collections in folder trees with layered environments, import cURL or OpenAPI specs, inspect DNS/TCP/TLS timing phases, and automate runs via cyberapi-cli.',
      zh: '采用 Rust 与 GPUI 构建的本地优先接口工作台，支持 REST、GraphQL、gRPC、WebSocket 与 SSE。提供多标签页、集合目录树、分层环境变量、cURL/OpenAPI 导入、请求阶段耗时剖析，并可通过 cyberapi-cli 在 CI 中执行断言测试。',
    },
    features: [
      {
        title: { en: 'Multi-Tab Request Workspace', zh: '多标签原生调试工作区' },
        description: {
          en: 'Frecency-ordered tabs, pinned shortcuts, split-window requests, and a Cmd+K command palette with pinyin lookup.',
          zh: '支持按频率排序的请求标签、标题栏快捷固定、独立窗口对比，以及支持拼音检索的 Cmd+K 命令面板。',
        },
      },
      {
        title: { en: 'GraphQL, gRPC & Streaming', zh: 'GraphQL、gRPC 与流式接口' },
        description: {
          en: 'Dedicated GraphQL query and variables editor with schema completion, gRPC reflection or .proto import, WebSocket, and SSE.',
          zh: '内置支持 Schema 补全的 GraphQL 查询与变量编辑器，覆盖 gRPC 反射与 .proto 导入、WebSocket 及 SSE 事件流。',
        },
      },
      {
        title: { en: 'Collections & Layered Environments', zh: '集合目录树与分层环境变量' },
        description: {
          en: 'Nest requests in folder trees with inherited auth, per-environment encrypted secrets, and response chaining variables.',
          zh: '按项目与目录树组织接口并继承鉴权，支持分层环境变量、本机加密密钥、{{g(...)}} 响应引用与解析值悬停预览。',
        },
      },
      {
        title: { en: 'cURL, OpenAPI & Migration Import', zh: 'cURL、OpenAPI 与集合导入' },
        description: {
          en: 'Paste cURL or import OpenAPI 3, Swagger, Postman, Insomnia, Bruno, Apidog, and HAR files with scheduled source sync.',
          zh: '支持粘贴 cURL 及导入 OpenAPI 3、Swagger、Postman、Insomnia、Bruno、Apidog 与 HAR，支持绑定源文档同步。',
        },
      },
      {
        title: { en: 'Response Timing & JSON Tree', zh: '请求耗时剖析与 JSON 树视图' },
        description: {
          en: 'Inspect DNS, TCP, TLS, server, and transfer durations alongside Pretty/Raw/Tree JSON, JSONPath filters, and response diffs.',
          zh: '拆解 DNS、TCP、TLS、服务端处理与传输耗时，提供树形 JSON 与 JSONPath 过滤视图及历史响应逐行 Diff。',
        },
      },
      {
        title: { en: 'cyberapi-cli CI Runner & Sync', zh: 'cyberapi-cli 终端运行与同步' },
        description: {
          en: 'Run saved collections with CSV/JSON datasets and JUnit output in CI via cyberapi-cli, or sync teams over cyberapi-bridge.',
          zh: '使用 cyberapi-cli 在终端与 CI 流水线中运行断言并输出 JUnit 报告，也可配合 cyberapi-bridge 与 MCP 团队同步。',
        },
      },
    ],
  },
  {
    id: 'zniff',
    name: 'Zniff',
    repo: 'vicanso/zniff',
    category: 'desktop',
    featuredWide: true,
    icon: '/icons/zniff.png',
    platforms: ['macOS', 'Linux', 'Windows', 'NSH', 'MCP'],
    tagline: {
      en: 'Single-process HTTP(S) MITM debugging proxy built in pure Rust on NSH.',
      zh: '基于 NSH 构建的纯 Rust 单进程 HTTP(S) 中间人抓包与流量调试代理。',
    },
    summary: {
      en: 'A native NSH HTTP(S) MITM debugging proxy with dual-pane live traffic tables, HTTPS TLS decryption, and JSON, GraphQL, Protobuf, and Hex viewers. Script mutations via the QuickJS Hook SDK ($ shorthand alias and pure-insert stage views), pause traffic in the breakpoint queue, diff against baselines, draw sequence waterfalls, scan mobile QR certs, and connect via MCP.',
      zh: '基于 NSH 开发的原生 HTTP(S) 抓包调试代理，集成了双栏实时流量表、HTTPS 解密与 JSON/GraphQL/Protobuf/Hex 多格式视图。支持 QuickJS Hook SDK（$ 简写别名与纯插入阶段视图）、断点拦截队列、基线对比、瀑布时序图、手机扫码装证书及内置 MCP 服务。',
    },
    installCmd: 'cargo install --git https://github.com/vicanso/zniff',
    installLabel: { en: 'Cargo Git Install', zh: 'Cargo 源码安装' },
    features: [
      {
        title: { en: 'Dual-Pane Traffic & HTTPS MITM', zh: '双栏实时流量与 HTTPS 解密' },
        description: {
          en: 'Follow ALPN for HTTP/2, WebSocket, and SSE with one-click isolated Chromium, proxied terminal, adb, or eBPF/System Extension capture.',
          zh: '按 ALPN 原生跟随 HTTP/2、WebSocket 与 SSE，一键启动隔离浏览器、代理终端、adb 或按应用透明代理抓包。',
        },
      },
      {
        title: { en: 'JSON, GraphQL, Protobuf & Hex', zh: '多格式载荷深度检视' },
        description: {
          en: 'Decode JSON trees, GraphQL operations, LLM SSE streams, MessagePack, JWT, zero-dependency .proto files, and paged Hex dumps.',
          zh: '内置 JSON 树、GraphQL 操作识别、大模型 SSE 流解析、MessagePack、JWT、零依赖 .proto 解码及十六进制视图。',
        },
      },
      {
        title: { en: 'Hook SDK & $ Shorthand Alias', zh: 'Hook SDK 与 $ 简写别名' },
        description: {
          en: 'Mutate requests, responses, and params in TypeScript/TSX via the $ alias with codec/crypto helpers and pure-insert stage views.',
          zh: '支持 TypeScript/TSX 编写四阶段请求响应脚本，内置 $ 简写别名、参数变更辅助函数及不遮挡正文的纯插入阶段视图。',
        },
      },
      {
        title: { en: 'Breakpoint Queue & Baseline Diff', zh: '断点拦截队列与基线对比' },
        description: {
          en: 'Hold matching flows in the breakpoint queue to edit live payloads, resend parsed cURL commands, or diff responses against baselines.',
          zh: '在断点拦截队列中暂停并实时改写请求或响应，支持粘贴 cURL 构造重发并与保存的基准响应进行逐行 Diff。',
        },
      },
      {
        title: { en: 'Sequence & Waterfall Diagrams', zh: '瀑布图与时序图生成' },
        description: {
          en: 'Inspect 5-phase timing bars and export interactive waterfall, Mermaid sequence, and dependency graphs from selected traffic.',
          zh: '展示五阶段请求耗时条，并可直接将选中请求会话导出为瀑布图、Mermaid 时序图与服务依赖图。',
        },
      },
      {
        title: { en: 'Mobile QR Certs, Web UI & MCP', zh: '扫码装证书、Web 控制台与 MCP' },
        description: {
          en: 'Trust the root CA on phones with one QR scan, run the same interface over zniff --web, or expose 10 MCP tools to AI clients.',
          zh: '手机扫码即可引导信任根证书，支持 zniff --web 启动浏览器操作台，并内置 10 个供 AI 助手调用的 MCP 工具。',
        },
      },
    ],
  },
  {
    id: 'pingap',
    name: 'Pingap',
    repo: 'vicanso/pingap',
    category: 'infra',
    icon: '/icons/pingap.png',
    website: 'https://pingap.io/',
    platforms: ['Pingora', 'HTTP/1/2/3', 'L4 TCP/TLS', 'Docker', 'Web UI'],
    tagline: {
      en: 'Nginx-style reverse proxy built on Cloudflare Pingora with L4 TLS offload, hot reload, and Web Admin UI.',
      zh: '基于 Cloudflare Pingora 的反向代理网关，支持 L4 TLS 卸载、热重载与响应式 Web 管理后台。',
    },
    summary: {
      en: 'Built on Cloudflare Pingora in Rust for HTTP/1/2/3, gRPC, WebSocket, and L4 TCP/TLS stream proxying. Features PROXY protocol v2 TLVs, mTLS with CRL checks and pre-TLS IP guards, zero-downtime hot reloads, automated ACME/Let\'s Encrypt TLS, OpenTelemetry and Prometheus observability, TOML/HCL/KDL or etcd config, and a responsive Web Admin UI.',
      zh: '基于 Cloudflare Pingora 构建，支持 HTTP/1/2/3、gRPC、WebSocket 与 L4 TCP/TLS 四层转发。集成 PROXY protocol v2 TLV 解析、带 CRL 吊销验证的双向 mTLS 与 TLS 前置 IP 防护、零停机热重载、ACME 自动证书、OpenTelemetry/Prometheus 可观测性、TOML/etcd 配置与响应式 Web 管理后台。',
    },
    installCmd: 'docker run -d --name pingap -p 80:80 -p 443:443 vicanso/pingap',
    installLabel: { en: 'Docker Quick Start', zh: 'Docker 一键启动' },
    features: [
      {
        title: { en: 'HTTP/1/2/3, gRPC & WebSocket', zh: 'HTTP/1/2/3、gRPC 与 WebSocket' },
        description: {
          en: 'Pingora async pooling with host/path/regex routing, health checks, status retries, slow-start ramping, and 30+ plugins.',
          zh: '依托 Pingora 异步连接池提供路由匹配、健康检查、状态码重试、慢启动预热及 30 余个内置可编排插件。',
        },
      },
      {
        title: { en: 'L4 TCP/TLS Offload & Stream Logs', zh: 'L4 TCP/TLS 卸载与流访问日志' },
        description: {
          en: 'Terminate local TLS and mTLS on L4 stream listeners with configurable stream access logs and outbound PROXY protocol.',
          zh: '支持 L4 流监听本地 TLS/mTLS 终结、自定义格式与过滤条件的流访问日志，以及上游 PROXY protocol 转发。',
        },
      },
      {
        title: { en: 'PROXY v2 TLVs, mTLS CRL & Guards', zh: 'PROXY v2 TLV、CRL 与前置拦截' },
        description: {
          en: 'Parse inbound PROXY protocol v2 TLVs into headers and logs, enforce client CRL revocation, and apply pre-TLS IP allow/deny rules.',
          zh: '解析入站 PROXY protocol v2 TLV 扩展字段，支持 OpenSSL/Rustls 双向证书 CRL 校验与握手前 IP 访问控制。',
        },
      },
      {
        title: { en: 'Zero-Downtime Reload & ACME TLS', zh: '零停机热重载与 ACME 证书' },
        description: {
          en: 'Reload upstreams, routes, plugins, and certs without dropping traffic, with HTTP-01/DNS-01 ACME issuance and dual RSA/ECDSA certs.',
          zh: '支持不停机热更新路由、插件与证书及套接字交接重启，内置 Let\'s Encrypt HTTP-01/DNS-01 自动签发与双算法证书。',
        },
      },
      {
        title: { en: 'OpenTelemetry & Prometheus', zh: 'OpenTelemetry 与 Prometheus 观测' },
        description: {
          en: 'Export OTel distributed traces, sharded Prometheus histograms, 30+ field JSON access logs, and client JA4 TLS fingerprints.',
          zh: '内置分片 Prometheus 指标、OpenTelemetry 链路追踪、30 余字段 JSON 访问日志与客户端 JA4 TLS 指纹识别。',
        },
      },
      {
        title: { en: 'TOML/etcd Config & Web Admin UI', zh: 'TOML/etcd 配置与 Web 管理台' },
        description: {
          en: 'Store config in TOML, HCL, KDL, or etcd with -t dry validation, diff previews, live diagnostics, and a responsive Web Admin UI.',
          zh: '支持 TOML/HCL/KDL 文件或 etcd 存储，自带 -t 配置预检、变更 Diff 预览、路由仿真诊断及移动端适配管理界面。',
        },
      },
    ],
  },
  {
    id: 'charts-rs',
    name: 'charts-rs',
    repo: 'vicanso/charts-rs',
    category: 'cli',
    website: 'https://charts.vicanso.dev/',
    platforms: ['Crate', 'SVG / PNG / WebP / AVIF', '28 Charts', 'Mermaid'],
    tagline: {
      en: 'Pure Rust charting library for 28 chart types and 13 Mermaid diagrams without a headless browser.',
      zh: '不依赖无头浏览器的纯 Rust 图表库，支持 28 种图表与 13 种 Mermaid 图形渲染。',
    },
    summary: {
      en: 'Zero-headless-browser server and CLI charting in pure Rust. Renders 28 chart types including Candlestick, Sankey, Heatmap, Treemap, Radar, Funnel, Waterfall, Gauge, Scatter, Table, and MultiChart, plus 13 Mermaid diagrams, from ECharts-style JSON config or Rust builder APIs to SVG, PNG, JPEG, WebP, and AVIF.',
      zh: '无需 Node.js 或无头浏览器的纯 Rust 图表渲染库。支持 K 线、桑基、热力、矩形树、雷达、漏斗、瀑布、仪表盘、散点、表格与 MultiChart 等 28 种图表以及 13 种 Mermaid 图形，支持类 ECharts JSON 配置与 Rust 构建器，直接输出 SVG、PNG、JPEG、WebP 与 AVIF。',
    },
    installCmd: 'cargo add charts-rs',
    installLabel: { en: 'Cargo Crate', zh: 'Cargo 添加依赖' },
    features: [
      {
        title: { en: '28 Chart Types & MultiChart', zh: '28 种图表类型与 MultiChart' },
        description: {
          en: 'Covers Bar, Line, Pie, Candlestick, Sankey, Heatmap, Treemap, Radar, Funnel, Waterfall, Gauge, Scatter, Table, and MultiChart layouts.',
          zh: '涵盖柱状、折线、饼图、K 线、桑基、热力、矩形树、雷达、漏斗、瀑布、仪表盘、散点、表格与 MultiChart 多图排版。',
        },
      },
      {
        title: { en: 'Pure-Rust Mermaid Rendering', zh: '纯 Rust 渲染 Mermaid 图表' },
        description: {
          en: 'Optional mermaid feature renders 13 diagram types including flowchart, sequence, state, class, ER, and gantt straight to SVG.',
          zh: '开启 mermaid 特性即可零额外依赖渲染流程图、时序图、状态图、类图、ER 图与甘特图等 13 种 Mermaid 图形。',
        },
      },
      {
        title: { en: 'ECharts-Style JSON & Rust API', zh: '类 ECharts JSON 与 Rust API' },
        description: {
          en: 'Configure via typed Rust builders or declarative JSON backed by two-tier JSON Schemas and typo-hint validation for LLMs and MCP.',
          zh: '支持类型化 Rust API 与声明式 JSON 配置，提供分档 JSON Schema 与错误拼写提示，便于接入服务端、机器人与 MCP。',
        },
      },
      {
        title: { en: 'SVG Vector & Raster Export', zh: 'SVG 矢量与多格式位图导出' },
        description: {
          en: 'Generates SVG in sub-millisecond time and rasterizes directly to PNG, JPEG, WebP, or AVIF without browser overhead.',
          zh: '亚毫秒级生成精简 SVG，并可直接光栅化导出为任意尺寸的 PNG、JPEG、WebP 与 AVIF 图像。',
        },
      },
      {
        title: { en: 'Dark/Light Themes & CJK Fonts', zh: '深浅色主题与中日韩字体加载' },
        description: {
          en: 'Ships 10 built-in dark and light themes plus custom TTF, OTF, and TTC font registration for Chinese, Japanese, and Korean text.',
          zh: '内置 10 套深浅色主题，支持加载自定义 TTF、OTF、TTC 字体文件，完整支持中日韩字符渲染。',
        },
      },
      {
        title: { en: 'Series Composition & GeoJSON Maps', zh: '多系列组合与 GeoJSON 地图' },
        description: {
          en: 'Combine dual Y-axes, stacked bars, smooth lines, regression curves, density contours, and custom GeoJSON map regions.',
          zh: '支持双 Y 轴、堆叠柱线混合、平滑阶梯折线、回归曲线、密度等高线及命名 GeoJSON 地理区域注册。',
        },
      },
    ],
  },
  {
    id: 'diving-rs',
    name: 'diving-rs',
    repo: 'vicanso/diving-rs',
    category: 'cli',
    icon: '/icons/diving-rs.png',
    website: 'https://diving.vicanso.dev/',
    platforms: ['NSH Desktop', 'TUI / Web', 'Docker / Podman / Container', 'MCP'],
    tagline: {
      en: 'Daemonless container image and layer inspector with secret scanning, NSH desktop app, TUI, Web UI, CI Action, and MCP.',
      zh: '免守护进程容器镜像与分层分析工具，集成密钥扫描、NSH 桌面端、TUI、Web、CI Action 与 MCP。',
    },
    summary: {
      en: 'Pull and inspect OCI images directly from Docker Hub, GHCR, and private registries without a daemon, or read from local Docker, Podman, OrbStack, Colima, and Apple container CLI runtimes. Detects cross-layer duplicates, wasted bytes, and leaked secrets across a native NSH desktop app, TUI, Web UI, GitHub Action CI gates, and MCP server.',
      zh: '无需本地守护进程即可直接从 Docker Hub、GHCR 与私有仓库拉取并逐层分析 OCI 镜像，同时支持本地 Docker、Podman、OrbStack、Colima 与 Apple container CLI。精准识别跨层重复文件、空间浪费与敏感密钥泄漏，提供原生 NSH 桌面客户端、终端 TUI、Web 控制台、GitHub Action 卡口与 MCP 服务。',
    },
    installCmd: 'cargo install diving',
    installLabel: { en: 'Cargo Install', zh: 'Cargo 安装' },
    features: [
      {
        title: { en: 'Daemonless Registry & Local Runtimes', zh: '免守护拉取与多本地运行时' },
        description: {
          en: 'Stream blobs directly from Docker Hub, GHCR, and private registries, or inspect Docker, Podman, OrbStack, Colima, and Apple container CLI.',
          zh: '直连 Docker Hub、GHCR 与私有仓库流式拉取分析，兼容本地 Docker、Podman、OrbStack、Colima 与 Apple container CLI。',
        },
      },
      {
        title: { en: 'Duplicate & Wasted Space Analysis', zh: '跨层重复与空间浪费分析' },
        description: {
          en: 'Compute layer efficiency scores, cross-layer duplicates, deleted-file bloat, package caches, unstripped binaries, and image diffs.',
          zh: '计算镜像效率分、跨层重复文件、删除残留浪费、包缓存与未裁剪二进制，并支持跨版本镜像 Diff 对比。',
        },
      },
      {
        title: { en: 'Secret & Token Leak Scanning', zh: '敏感文件与内嵌密钥扫描' },
        description: {
          en: 'Detect .env files, SSH keys, inline PEM headers, AWS/GitHub/Slack/Stripe/Google tokens, ENV secrets, setuid bits, and root users.',
          zh: '检出 .env、SSH 私钥、文本内嵌 PEM 与云厂商 API Token、ENV 硬编码凭证、setuid 权限及以 root 运行风险。',
        },
      },
      {
        title: { en: 'NSH Desktop App, TUI & Web UI', zh: 'NSH 原生桌面端、TUI 与 Web 端' },
        description: {
          en: 'Inspect layer trees, filesystem treemaps, and file previews in the native NSH desktop app, ratatui TUI, or React Web UI.',
          zh: '提供基于 NSH 的原生 Diving 桌面应用、终端交互 TUI 与 Web 树图可视化控制台，支持文本及二进制文件预览。',
        },
      },
      {
        title: { en: 'GitHub Action CI Size Gates', zh: 'GitHub Action 与 CI 体积卡口' },
        description: {
          en: 'Enforce efficiency, wasted-byte, total-size, and severity thresholds via action.yml with automated PR and job-summary reports.',
          zh: '通过仓库内置 action.yml 接入 CI，卡口检查效率、浪费字节、体积上限与安全严重度，并生成 Job 摘要报告。',
        },
      },
      {
        title: { en: 'MCP Server & AI Optimization', zh: 'MCP 服务与多渠道优化推送' },
        description: {
          en: 'Expose 6 Streamable HTTP MCP tools, generate OpenAI-compatible remediation reports, and notify WeCom, Feishu, DingTalk, or Slack.',
          zh: '提供 6 个 Streamable HTTP MCP 工具，支持生成模型优化建议并推送至企微、飞书、钉钉、Slack 与 Webhook。',
        },
      },
    ],
  },
  {
    id: 'httpstat',
    name: 'httpstat',
    repo: 'vicanso/http-stat-rs',
    category: 'cli',
    platforms: ['CLI', 'HTTP/1/2/3', 'gRPC', 'Benchmark', 'JSON Schema'],
    tagline: {
      en: 'Single-binary CLI timing profiler for HTTP/1.1, HTTP/2, HTTP/3 (QUIC), and gRPC with load benchmarking.',
      zh: '单二进制命令行请求耗时剖析工具，支持 HTTP/1.1、HTTP/2、HTTP/3 (QUIC) 与 gRPC，内置并发压测。',
    },
    summary: {
      en: 'A zero-dependency single-binary Rust CLI that charts DNS lookup, TCP connect, TLS handshake, request send, server processing (TTFB), and content transfer in milliseconds across HTTP/1.1, HTTP/2, HTTP/3 (QUIC), and gRPC. Includes concurrent load benchmarking (QPS, P50/P95/P99), cURL-like flags, and structured JSON output matching JSON_SCHEMA.md.',
      zh: '零依赖单二进制 Rust 命令行工具，以毫秒级精度展示 HTTP/1.1、HTTP/2、HTTP/3 (QUIC) 与 gRPC 请求的 DNS 解析、TCP 建连、TLS 握手、请求发送、服务端处理与传输耗时。内置并发基准压测（QPS 与 P50/P95/P99 分位延迟），兼容 cURL 参数并按 JSON_SCHEMA.md 输出结构化 JSON。',
    },
    installCmd: 'cargo install http-stat',
    installLabel: { en: 'Cargo Install', zh: 'Cargo 安装' },
    features: [
      {
        title: { en: 'Millisecond Six-Phase Waterfall', zh: '毫秒级六阶段耗时瀑布图' },
        description: {
          en: 'Measure DNS, TCP/QUIC Connect, TLS, Request Send, Server Processing (TTFB), Content Transfer, and RFC 8673 Server-Timing headers.',
          zh: '独立统计 DNS、TCP/QUIC 建连、TLS、请求体发送、服务端处理与传输耗时，并解析 RFC 8673 Server-Timing 响应头。',
        },
      },
      {
        title: { en: 'HTTP/1.1, HTTP/2, HTTP/3 & gRPC', zh: 'HTTP/1/2/3 与 gRPC 全协议支持' },
        description: {
          en: 'Negotiate ALPN or select --http1, --http2, --http3 (QUIC), Alt-Svc upgrades, and grpc:// / grpcs:// health or raw unary calls.',
          zh: '支持 ALPN 自动协商与强制 HTTP/1/2/3、Alt-Svc 自动升级，以及 grpc:// / grpcs:// 健康检查与原始一元调用。',
        },
      },
      {
        title: { en: 'Concurrent Load Benchmark Mode', zh: '内置并发负载压测模式' },
        description: {
          en: 'Run -n requests with -c multiplexed streams and -K connection reuse to report QPS plus min, max, avg, P50, P95, and P99 latency.',
          zh: '通过 -n 请求数、-c 并发数与 -K 连接复用发起并发压测，输出 QPS 与 min/max/avg/P50/P95/P99 分位延迟统计。',
        },
      },
      {
        title: { en: 'DoH/DoT, TCP Info & Route Trace', zh: 'DoH/DoT、内核 TCP 状态与路由跟踪' },
        description: {
          en: 'Split DoH/DoT into connect vs query, sample kernel RTT/cwnd/retransmits via --tcp-info, and trace network hops via --route.',
          zh: '拆分 DoH/DoT 建连与查询耗时，通过 --tcp-info 读取内核 RTT、拥塞窗口与重传，支持 --route 跃点路径跟踪。',
        },
      },
      {
        title: { en: 'Structured JSON & jq Selector', zh: '结构化 JSON 契约与 jq 过滤' },
        description: {
          en: 'Output machine-readable JSON following JSON_SCHEMA.md with semantic exit codes, --jq extraction, --pretty JSON, and --waterfall.',
          zh: '按 JSON_SCHEMA.md 契约输出机器可读 JSON 与语义退出码，内置 --jq 字段提取、--pretty 格式化及 --waterfall 条形图。',
        },
      },
      {
        title: { en: 'cURL Flags, Proxies & mTLS', zh: 'cURL 风格参数、代理与 mTLS' },
        description: {
          en: 'Use familiar -H, -X, -d, -L, --resolve, and --connect-to flags alongside HTTP/SOCKS5 proxies, client certs, and ~/.httpstatrc.',
          zh: '支持 -H、-X、-d、-L、--resolve、--connect-to 等习惯参数，支持 HTTP/SOCKS5 代理、mTLS 证书与 ~/.httpstatrc 默认配置。',
        },
      },
    ],
  },
];

export const INITIAL_STATS: Record<string, RepoStats> = (githubStats as { repos: Record<string, RepoStats> }).repos;

export const TOTAL_STARS = Object.values(INITIAL_STATS).reduce((sum, r) => sum + (r?.stars || 0), 0);

export function formatStars(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }
  return String(count);
}
