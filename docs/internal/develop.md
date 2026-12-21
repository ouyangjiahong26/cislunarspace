# 开发指南

本站代码与内容的组织方式，以及本地开发、检查与部署的方法。

## 仓库结构

```text
/
├── README.md
├── GLOSSARY.md             # 站点级领域词汇表
├── GLOSSARY-MAP.md         # 各上下文术语表文件的索引
├── AGENTS.md               # AI 协作准则
├── docs/
│   ├── adr/                # 架构决策记录
│   ├── agents/             # agent 如何使用领域文档
│   ├── audits/             # 内容审计与调研记录
│   ├── internal/           # 内部协作约定
│   └── research/           # 词条合并前的学术调研笔记
├── .github/                # issue 与 PR 模板、GitHub Actions 流水线
├── web/                    # VuePress 2 站点（中文单语）
│   ├── .vuepress/          # 配置、主题、生成器与插件
│   └── glossary/           # 术语词条
├── admin/                  # 本地内容管理器（Express + Vue 3 GUI）
├── deploy/                 # nginx 反向代理配置示例
└── scripts/                # 部署与内容校验脚本
```

`web/` 是线上站点的唯一构建入口。`admin/` 是本地工具，不参与线上部署。`docs/` 存放工程文档，不进入站点构建。

## 本地开发

需要 Node.js 与 npm。

```bash
cd web
npm install
npm run dev
```

`npm run dev` 先运行 `gen-artifacts` 生成索引工件（词典、全站搜索索引、AI 索引、参考文献与文献看板），再启动 VuePress 开发服务器。站点不设常驻侧边栏，页面间导航由导航栏、首页入口、栏目内导航、正文互链、相邻页面入口与页内目录承担。普通内容改动通常触发热更新，涉及分类法或索引工件的改动需要重新运行 `npm run dev`。

生产构建：

```bash
npm run build
```

该命令同样先生成工件，再执行带缓存与 worker 池的 SSR 构建，输出到 `web/.vuepress/dist/`。不要在服务器上构建，原因见下文部署一节。

## 检查与测试

```bash
npm run lint    # markdownlint、ESLint 与 Prettier 检查
npm test        # Vitest
npm run check   # 站内链接、引用键、词条 frontmatter、分类索引、首页计数与词条深度审计（中文词条正文低于 150 字时失败）
```

`npm run check` 读取 markdown 源文件，其中引用键校验依赖 `npm run gen-artifacts` 生成的 `bibliography.json`，新增 `\cite` 键后要先重新生成再跑检查。提交前至少运行与改动相关的检查，涉及站点内容或结构时三项都跑。

内容管理器可选：

```bash
cd admin
npm install
npm start
```

浏览器访问 `http://localhost:8765`。

## 部署

部署只做一件事：在本机构建，把 `web/.vuepress/dist` 上传到服务器的新 release 目录，再切换 `current` 符号链接。服务器只承担静态文件服务，避免构建占用其内存与 CPU。

服务器上的站点布局：

```text
/srv/www/cislunarspace/
├── current -> releases/20261110-165242
└── releases/
    ├── 20261110-165242/
    ├── 20261110-163716/
    └── initial/
```

`current` 指向正在服务的 release。发布时先上传到 `releases/<UTC 时间戳>-<进程号>`，确认文件完整后用原子替换切换 `current`，旧 release 保留在 `releases/` 下。历史上有的 release 名称只有时间戳，清理逻辑同时识别两种名称。

默认分支的推送在 lint 通过后自动执行这件事。合并到 master 与直接推送 master 都会触发 `deploy` workflow，它先调用 `lint.yml` 做检查，lint 跑在 GitHub 托管机上。构建与发布跑在维护者工作站的 self-hosted runner 上，该 runner 以 `cislunarspace-deploy` 标签注册，只接 master 推送触发的部署作业，`pull_request` 触发的 lint 不使用它。runner 在工作站上以用户级 systemd 服务 `actions-runner-cislunarspace.service` 常驻，runner 所在用户开启了 linger，退出登录后仍在运行，工作站关机时部署作业排队等待。构建为 `npm ci` 与 `npm run build`，随后调用 `scripts/deploy.sh --no-build`。部署密钥由作业写进 `$RUNNER_TEMP` 下的临时 HOME，只有发布步骤把 HOME 指向该目录，npm 缓存与本机的 `~/.ssh` 都不受影响。检出仓库后的第一步把 `npm_config_cache=$RUNNER_TEMP/npm-cache` 写进 `$GITHUB_ENV`，后续步骤与 setup-node 的缓存保存步骤都读到它，缓存只包含本次安装的依赖。若不这样做，setup-node 会把 runner 所在用户数 GB 大小的 `~/.npm` 当作缓存上传，发布完成后作业会卡在缓存保存步骤。部署用 `concurrency` 组 `production-deploy` 串行执行，记录写在 GitHub 的 production environment 中。

主站公网入口在 2026-12-14 之前由 `cislunarspace-main` 的 Casdoor `auth_request` 保护，未登录请求 302 到 `accounts.cislunarspace.cn`。内部系统入口下线后改为公开访问：边缘 vhost 不再鉴权，只把请求转发到雷池 WAF（`127.0.0.1:8004`），WAF 回源到只监听回环的静态源站 `http://127.0.0.1:8081`。静态源站的 `try_files` 带 `$uri.html`，`/ai-chat/` 这类带斜杠的目录页面命中目录下的 `index.html`。源站 server 块设置 `absolute_redirect off`，目录缺少尾斜杠时返回相对路径的 301，不会把 `127.0.0.1:8081` 暴露给外网。源站设置 `error_page 404 /404.html`，未知页面返回 404 状态码与 VuePress 的 404 页面，该页面输出 `noindex,follow`。边缘 vhost `cislunarspace-main` 的 `location /` 不再拦截 404，带扩展名的缺失资源、`/api/ai/`、`/webhook/*` 与 `/glossary-dictionary.json` 的 404 保持原响应。www 子域名由独立 server 301 到 `https://cislunarspace.cn$request_uri`，主域 443 server 只声明 `cislunarspace.cn`。有替代页面的旧地址由边缘 vhost 的 `map $uri $cislunar_legacy_redirect` 统一 301 到规范地址，覆盖术语目录迁入子分类前的 `/glossary/dynamics/<slug>/`、重复词条合并前的路径，以及 `ai-chat`、`GLOSSARY` 的旧 `.html` 地址。映射文件是 `/etc/nginx/conf.d/cislunarspace-legacy-redirects.conf`，由 `node scripts/gen-legacy-redirects.mjs` 在本地构建后生成到 `deploy/cislunarspace-legacy-redirects.conf`，手工维护的部分在 `deploy/legacy-redirects.json`，更新后复制到服务器并 reload。`map_hash_bucket_size` 要在 `nginx.conf` 的 `http` 块内、首个 `map` 指令之前设置，当前为 256，放在已有 `map` 之后会被判定为重复指令。已删除的新闻栏目旧 URL 没有替代内容，返回 404。2026-12-20 与 21 日的访问日志里主站静态页面没有 5xx，当天的 503 来自 `/api/ai/` 上游暂时不可用。背景与取舍见 [ADR 0021](../adr/0021-unknown-page-404-response.md)。

Casdoor 仍在运行，为 e2m2e 文档、MinerU 等站点提供登录，只是主站不再引用它的应用。部署校验不走公网入口，而是在服务器上请求回环源站，带 `Host: cislunarspace.cn`，确认 `current` 已切换到新 release。站点 vhost 改动前先备份到 `/home/ubuntu/nginx-backups/`，改完用 `sudo nginx -t` 校验再 reload。

自动部署使用专用 SSH 密钥。密钥在服务器 `authorized_keys` 中的选项为 `restrict`，不加来源地址限制。GitHub 仓库设置中需要以下 secrets，只在 master 推送触发的部署里可用。

| 名称 | 类型 | 内容 |
| --- | --- | --- |
| `CISLUNSPACE_SSH_TARGET` | secret | `ubuntu@106.54.4.220` |
| `DEPLOY_SSH_PRIVATE_KEY` | secret | 专用 ed25519 私钥 |
| `DEPLOY_SSH_KNOWN_HOSTS` | secret | 服务器 `ssh-ed25519` 已知主机行 |

三项在仓库 Settings 的 Secrets and variables 的 Actions 中添加，作为 repository secrets。私钥文件内容写入 `DEPLOY_SSH_PRIVATE_KEY`，known_hosts 内容写入 `DEPLOY_SSH_KNOWN_HOSTS`。密钥按下面的命令生成，公钥前加 `restrict` 后写入服务器 `~/.ssh/authorized_keys`。known_hosts 用 `ssh-keyscan` 生成后先核对指纹，CI 流程本身不运行 `ssh-keyscan`。

```bash
ssh-keygen -t ed25519 -N '' -C cislunarspace-ci-deploy -f ~/.ssh/cislunarspace-ci-deploy
printf 'restrict %s\n' "$(cat ~/.ssh/cislunarspace-ci-deploy.pub)" | ssh jump 'cat >> ~/.ssh/authorized_keys'
ssh-keyscan -t ed25519 106.54.4.220
```

### AI 助手代理

站点的 AI 问答调用同源 `/api/ai/v1/chat/completions`，由边缘 vhost 转发到 WorkBuddy Manager 的 OpenAI 兼容网关（`127.0.0.1:7864`）。模型是 `deepseek-v4.1-flash`，模型名写在构建产物 `ai-chat-config.json` 的 `model` 字段，前端按这个字段发起请求。

网关密钥只存在服务器上，文件是 `/etc/nginx/snippets/cislunarspace-ai-gateway.conf`，权限 root 600，内容只有一行 `proxy_set_header Authorization "Bearer <密钥>"`。边缘 vhost 在 `location ^~ /api/ai/` 里 include 它，客户端发来的 Authorization 会被覆盖，浏览器拿不到明文。密钥对应 WorkBuddy 面板里名为 `cislunarspace-site` 的条目，模型白名单只放行 `deepseek-v4.1-flash`。

API 请求不经过雷池 WAF。WAF 的正文检测会把提示词里的 HTML、SQL 片段判成攻击，`api.cislunarspace.cn` 本身也是因此不进 WAF。限速由 nginx 兜底，`/etc/nginx/conf.d/cislunarspace-ai-limit.conf` 按来源 IP 限制每分钟 30 次、突发 10，超出返回 429，网关侧不设限速。

轮换密钥时，在 WorkBuddy 面板新建一把密钥并把明文写进 snippet，`sudo nginx -t && sudo systemctl reload nginx`，确认新密钥可用后再停用旧密钥。

### 手动部署

发布前要求工作区没有未提交改动。前置条件：本机有 Node、npm、git、ssh、rsync，服务器有 rsync 与 curl，并且当前用户能通过 SSH 免交互登录。

```bash
scripts/deploy.sh
```

脚本在本机运行 `npm run build`，把 `dist` 上传到新的 release 目录，用原子替换切换 `current`，再从回环源站校验。校验失败时自动恢复上一版 `current`，失败的 release 目录改名为 `<release>.failed` 保留。终端会打印上一版的路径。

只检查环境与现有产物，不构建、不上传：

```bash
scripts/deploy.sh --dry-run
```

复用已经构建好的 `dist`：

```bash
scripts/deploy.sh --no-build
```

五个环境变量用于覆盖默认值：

| 变量 | 默认值 | 用途 |
| --- | --- | --- |
| `CISLUNSPACE_SSH_TARGET` | `jump` | SSH 目标，可写主机别名或 `user@host` |
| `CISLUNSPACE_RELEASE_ROOT` | `/srv/www/cislunarspace` | release 根目录 |
| `CISLUNSPACE_SITE_HOST` | `cislunarspace.cn` | 源站校验使用的 `Host` 头 |
| `CISLUNSPACE_ORIGIN_URL` | `http://127.0.0.1:8081` | 回环静态源站 |
| `CISLUNSPACE_KEEP_RELEASES` | `10` | 普通 release 与 `.failed` 目录各保留的最近数量 |

发布前本地校验词典工件的 `url`、`keywords`、定义与词条身份，并检查接入指南页与 sitemap。发布后从回环源站重复词典校验，同时请求 `/resources-tools/glossary-api/`。校验最多尝试五次，仍失败则恢复上一版 `current`。

成功切换与源站校验通过后，脚本按名称倒序保留最近 `CISLUNSPACE_KEEP_RELEASES` 个普通 release 与同样数量的 `.failed` 目录。`current` 指向的目录和 `initial` 始终保留。清理失败只记录警告，不影响已经完成的发布。
