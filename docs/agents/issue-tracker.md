
# Issue tracker: 极狐 GitLab

本仓库的 issue 和 MR 存放在极狐 GitLab（jihulab.com）的 cislunarspace/cislunarspace。所有操作使用 `glab` CLI，底层 REST API 用 `glab api` 兜底。`gh` 只认 GitHub host，对本项目不可用，不要调用。

## 认证与基础量

令牌在 `~/.config/jihulab/token` 或环境变量 `JIHULAB_TOKEN`，范围 `api`。首次使用先登录：

```bash
glab auth login --hostname jihulab.com --token "$(cat ~/.config/jihulab/token)"
```

glab 在 clone 内自动识别 origin。仓库外或报 404 时带全路径与环境变量：`GITLAB_HOST=jihulab.com glab issue list -R cislunarspace/cislunarspace`。API 直连形式：`glab api "projects/cislunarspace%2Fcislunarspace/<路径>" --hostname jihulab.com`（列表接口 `per_page` 上限 100，翻页看响应头 `X-Next-Page`）。

## 约定

- 创建 issue：`glab issue create --title "..." --description "..." --label "type/task,status::inbox"`。labels 创建时一并给出，`status::inbox` 让它直接入板。多行正文用 `--description "$(cat <<'EOF' ... EOF)"`。
- 读取 issue：`glab issue view <iid> --comments`，同时输出标签与状态。
- 列出 issue：`glab issue list`（默认 open，`-c` 只看关闭项，`-A` 全部），按需加 `--label`（可用逗号连多个，scoped 标签写全名如 `status::in-progress`）。
- 评论 issue：`glab issue note <iid> --message "..."`。
- 改标签：`glab issue update <iid> --label "type/task,status::backlog"`。`--label` 是全量替换，先 `view` 读当前标签再写回。scoped 标签同 scope 互斥，写入新的 `status::*` 会自动挤掉旧值。
- 关闭：`glab issue close <iid>` 不带评论，先用 `glab issue note <iid> --message "..."` 发说明再关闭。正常完成先把状态换成 `status::done`，不处理换 `status::no-action` 再关闭，重开换回 `status::inbox`。
- 正文写作风格：MR 与 Issue 正文、AI 生成的评论和 commit body 的写作约定（完整叙述回答固定问题集、平实句子、少特殊符号、细节不进折叠区）见 `CONTRIBUTING.md` 的「正文写作约定」一节。开单模板在 `.gitlab/issue_templates/`，正文内联问题集，末行 quick action 预填 type 标签与 `status::inbox`。

## 状态与优先级标签

状态用 scoped 标签 `status::inbox`、`status::backlog`、`status::ready`、`status::in-progress`、`status::in-review`、`status::done`、`status::no-action`，同 scope 互斥，issue 任一时刻最多一个状态。优先级用 `priority::p0` 到 `priority::p3`，可不设。语义与流转规则见 CONTRIBUTING.md 的推进看板一节。分诊角色（needs-triage 等）到标签字符串的映射见 triage-labels.md，wontfix 角色就是 `status::no-action`，关闭前打上。

## MR 作为请求渠道

外部 MR 与 issue 走相同的标签和状态：

- 读取 MR：`glab mr view <iid> --comments`，diff 用 `glab mr diff <iid>`。
- 列出待分诊的外部 MR：`glab mr list`（默认 open，`-c` 关闭、`-M` 已合并），作者不是项目成员的视作外部（成员列表 `glab api "projects/cislunarspace%2Fcislunarspace/members/all?per_page=100" --hostname jihulab.com`，对照 `author.username`）。
- 评论、打标签、关闭：`glab mr note <iid> -m "..."`、`glab mr update <iid> --label "..."`、`glab mr close <iid>`。

GitLab 的 issue 与 MR 编号各自独立：`#42` 指 issue，`!42` 指 MR，不用猜编号空间。

## bot 评审与 CI 读取契约

`/merge-pr` 的预检与等待期用该技能自带的 `scripts/mr-status.js`、`scripts/mr-wait.js` 读取状态，参数从本节取值，不在模型回合里临时解析接口。

- bot 用户名：`cislunarspace-bot`
- 结论评论标题行：`## 结论`
- 可合并判定词：`可以合并`
- 阻塞判定词：`改掉`
- 结论位置：`merge_requests/<iid>/notes` 中该 bot 发布的非系统评论。标题行是正文第一行非空内容，判定词取标题行之后的第一行非空内容，按子串包含匹配。多条结论评论取发布时间最新的一条。
- 审批：`merge_requests/<iid>/approvals` 的 `approvals_required`、`approvals_left`。
- MR 关联管线：`merge_requests/<iid>` 的 `head_pipeline.status`，不按分支查 `pipelines?ref=`。
- 未解决会话：`merge_requests/<iid>/discussions` 中任一可解决评论未解决的会话数。

脚本先判阻塞再判可合并，`改掉 1 条应改后可合并` 归为阻塞。契约不全时只输出新增评论原文，由用户判定结论。

## 合并

合并方式：`squash`。`/merge-pr` 与 `/issue-pipeline` 先取调用参数，没给时读本行。本行缺失时用 `squash`，并在报告里注明取值来源。squash 合并后本地分支的提交不在 base 历史中，清理本地分支用 `git branch -D`。

合并前确认 `detailed_merge_status` 为 `mergeable`（流水线通过后从 `ci_still_running` 变过去）。合并前还要等待 bot 审查结论，审查未完成时不要合并。结论可以合并时继续等流水线，结论为需要修改时先改再重推，不必等流水线。审查意见读 `merge_requests/<iid>/notes`，批准状态读 `merge_requests/<iid>/approvals`。

`glab mr update` 不接受 `--squash-message`，只有 `--squash-before-merge`。squash 提交信息只在 `mr merge` 上通过 `--squash-message` 给出，要一次给全。标题与正文写成一条字符串，正文的多行用 heredoc 提供：

```bash
glab mr merge <iid> --squash --remove-source-branch --squash-message "$(cat <<'EOF'
<type>(<scope>): <描述>

<做了什么与为什么>
EOF
)"
```

标题按仓库提交约定写，scope 可省，省略时写 `<type>: <描述>`，描述用中文。不要直接用 MR 标题，`[AI Generated]` 标记会随标题进入 squash 提交。不传 `--squash-message` 时提交信息由平台默认模板生成，不受本仓控制。

项目侧的 `merge_method` 是 merge，`squash_option` 是 default_on，所以 `--squash` 会先压成一条 squash 提交，再生成一条合并提交。合并提交的信息取 MR 标题与编号，`--squash-message` 只作用于 squash 提交。要让它也不再带 AI 标记，需改项目侧的合并提交信息模板，不在本文件的命令范围内。

## CI 与 Release

流水线在 `.gitlab-ci.yml` 定义（lint 三查：markdownlint、prettier、eslint），MR 与 master 推送都触发。runner 用组级自建 runner local-docker-group（`cislunarspace` 组，tag `local`，run_untagged 为 true，Docker executor，并发 6，维护者本机，二进制与配置在 `~/.local/bin/gitlab-runner` 与 `~/.config/gitlab-runner/config.toml`，systemd 用户服务 gitlab-runner-group.service），组内所有项目的 job 都由它执行，带 `tags: [local]` 的 job 也匹配。job 容器把 docker 卷 gitlab-runner-npm-cache 挂到 `/root/.npm`，卷内是宿主 npm 缓存的副本，npm ci 复用 tarball 而不重新下载，同时设了 `NPM_CONFIG_AUDIT=false`、`NPM_CONFIG_FUND=false`、`NPM_CONFIG_PREFER_OFFLINE=true`。实例共享 runner 的免费配额已耗尽不可用。常用命令：`glab ci list`、`glab ci view <pipeline-id>`、`glab ci status --branch <分支>`。流水线通过是合并门槛，平台设置已开启 only_allow_merge_if_pipeline_succeeds。

本仓目前不用 Release，需要时：`glab release list`、`glab release create <tag> ...`。

## 推进看板

看板由 `status::*` 标签驱动，列序 inbox、backlog、ready、in-progress、in-review、done、no-action。issue 打上某列标签即在板，换标签即推进，没有单独的入板操作。看板地址 `https://jihulab.com/cislunarspace/cislunarspace/-/boards`。

## 平台侧一次性初始化清单

迁移时已在平台设置完成，后续技能只核对不重做：

- MR 设置：squash_option 为 default_on（MR 默认勾选 squash，实例 API 不接受 merge_method 修改，保持 merge，合并命令显式 `--squash` 承担约定）、only_allow_merge_if_pipeline_succeeds 为 true、remove_source_branch_after_merge 为 true。
- 标签：`status::*` 七个、`priority::p0` 到 `priority::p3` 四个已建。
- 看板七列按列序挂 `status::*` 标签。
- master 分支保护开启，push 与 merge 限 Maintainer，禁强推。

## 当技能说「发布到 issue tracker」时

创建一个极狐 GitLab issue，用上面的创建命令，labels 带类型标签与 `status::inbox`。

## 当技能说「获取相关 ticket」时

运行 `glab issue view <iid> --comments`。
