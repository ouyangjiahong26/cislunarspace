# Issue tracker: GitHub

本仓库的 issue 与 PR 放在 GitHub 的 ouyangjiahong26/cislunarspace。所有操作使用 `gh` CLI，结构化读取用 `gh api` 或 `gh api graphql` 兜底。极狐 GitLab 上的历史 issue 与 MR 只读保留，不再使用（见 [ADR 0012](../adr/0012-migrate-back-to-github.md)）。

## 认证与仓库

`gh auth status` 应显示 github.com 已登录，令牌范围至少含 `repo` 与 `read:org`。首次使用先登录：

```bash
gh auth login --hostname github.com
```

gh 在 clone 内自动识别 origin。仓库外或报 404 时带 `-R`：

```bash
gh issue list -R ouyangjiahong26/cislunarspace
gh pr list -R ouyangjiahong26/cislunarspace
```

本仓库的 owner 是个人账号，不是组织，组织级 API 不适用。

## 约定

- 创建 issue：`gh issue create --title "..." --body-file - --label "type/task,status::inbox"`。labels 用逗号分隔，`status::inbox` 让它直接进看板视图。正文从标准输入读，多行用 heredoc 提供。
- 读取 issue：`gh issue view <n> --comments`。
- 列出 issue：`gh issue list --state open`（`--state closed`、`--state all`），按需加 `--label`，可重复给多个，scoped 标签写全名如 `status::in-progress`。
- 评论：`gh issue comment <n> --body "..."`。
- 改标签：`gh issue edit <n> --add-label "status::ready" --remove-label "status::inbox"`。GitHub 不自动移除同 scope 的旧标签，换牌必须显式移除旧值，漏掉会出现两个 `status::*`，以标签筛选的视图就会失准。标签不存在时 gh 报错，新建用 `gh label create`。
- 关闭：`gh issue close <n>` 不带评论，先用 `gh issue comment` 发说明再关闭。正常完成先把状态换成 `status::done`，不处理换 `status::no-action` 再关闭。重开用 `gh issue reopen` 并把状态换回 `status::inbox`。
- 正文写作风格：Issue 与 PR 正文、AI 生成的评论和 commit body 的写作约定（完整叙述回答固定问题集、平实句子、少特殊符号、细节不进折叠区）见 `CONTRIBUTING.zh-CN.md` 的正文写作约定一节。开单模板在 `.github/ISSUE_TEMPLATE/`，正文内联问题集，frontmatter 的 labels 字段预填 type 标签与 `status::inbox`。

## 状态与优先级标签

状态用 scoped 标签 `status::inbox`、`status::backlog`、`status::ready`、`status::in-progress`、`status::in-review`、`status::done`、`status::no-action`，同一 issue 任一时刻最多一个状态。优先级用 `priority::p0` 到 `priority::p3`，可不设。语义与流转规则见 CONTRIBUTING.zh-CN.md 的推进看板一节。分诊角色（needs-triage 等）到标签字符串的映射见 [triage-labels.md](triage-labels.md)，wontfix 角色就是 `status::no-action`，关闭前打上。

## PR 作为请求渠道

外部 PR 与 issue 走相同的标签和状态：

- 读取 PR：`gh pr view <n> --comments`，diff 用 `gh pr diff <n>`，改动的文件用 `gh pr view <n> --json files`。
- 列出待分诊的 PR：`gh pr list --state open`。作者的 `author_association` 为 `CONTRIBUTOR`、`FIRST_TIME_CONTRIBUTOR` 或 `NONE` 的视作外部，取该字段用 `gh api repos/ouyangjiahong26/cislunarspace/pulls/<n> --jq '.author_association'`。
- 评论、打标签、关闭：`gh pr comment <n> --body "..."`、`gh pr edit <n> --add-label "..."`、`gh pr close <n>`。

GitHub 的 issue 与 PR 共用一个编号空间，`#42` 可能是 issue 也可能是 PR。`gh issue view 42` 报错时改用 `gh pr view 42`，不要因为编号查不到就当作不存在。

## bot 评审与 CI 读取约定

本仓库的 PR 由 `cislunarspace-bot` 自动评审。`/merge-pr` 的预检与等待期读取下列字段，不在模型回合里临时解析接口。

- bot 用户名：`cislunarspace-bot`
- 结论标题行：`## 结论`
- 可合并判定词：`可以合并`
- 阻塞判定词：`改掉`

结论在 `repos/ouyangjiahong26/cislunarspace/pulls/<n>/reviews` 里该 bot 的评审正文中。标题行是正文第一行非空内容，判定句取标题行之后的第一行非空内容。

`merge-pr` 自带的 `scripts/pr-status.js` 与 `scripts/pr-wait.js` 已按本节口径实现，认证走 `gh`，结论按 `commit_id` 对齐当前 head，检查按 head sha 读取，调用方直接用脚本。下面保留手工读取命令供核对。

- bot 只读 diff 与周边代码，不运行测试、构建、脚本。批准不等于检查通过，测试与检查以 CI 为准。策略为 `cislunarspace` 时，bot 在评审开始时按改动类型给 PR 打 `kind/*` 与 `area/*` 标签，仓库里要有这些标签。
- 触发评审的有四种 PR 事件：`opened`、`reopened`、`ready_for_review`、`synchronize`（推送新提交）。草稿 PR 与 bot 自己开的 PR 不评审。
- 评论里出现“重新评审”“复审”这类明确要求再审的词会排入一轮，PR 作者与维护者不 @ bot 也行。只 @ bot 是提问，bot 只读回答，不触发评审。
- 评审正文依次是 `## 结论`、`## 改动`、`## 评审范围`、`## 意见`、`## 未做`，没有行内意见时省略 `## 意见`。
- 判定句有三种。可合并时是 `可以合并。` 或 `可以合并，另有 N 条建议不影响合并。`。要求修改时是 `改掉下列各项后可合并。` 或 `改掉 N 条阻塞、M 条应改后可合并。`。需要维护者决定时是 `需要维护者决定是否纳入。`。
- 行内意见以 `阻塞项：`、`应改项：`、`建议：` 开头。有前两类意见时结论一定是要求修改，bot 提交 `CHANGES_REQUESTED`。两类都没有时结论是批准或评论，bot 相应提交 `APPROVED` 或 `COMMENTED`，`COMMENTED` 不算批准。`建议` 不改变结论。GitHub 上 bot 提交评审时不解决新开的建议会话，要到下一轮评审不再报出这条意见时才由 bot 标为已解决。本仓工作流要求合并前无未解决会话（见合并一节），bot 批准但带 `建议` 时其新建的建议会话需由维护者在合并前手动解决。
- 上一轮的意见这一轮仍然成立时，bot 在原会话里回复，原会话已解决的会重新打开。上一轮的意见这一轮不再报出时，bot 把原会话标为已解决。
- 以“已收到”开头的评论是排队回执，不是结论。回执可以按部署关闭，没有回执不影响评审。
- 同一 PR 的评审、回答、补充共用一个队列位，串行执行。评审进行中推送新提交时，当前这一轮停止，不发布旧 head 的结论，改以新 head 重新评审。

### 等待评审

按 head 对齐，不按时间戳判断。GitHub API 返回 UTC 时间，本地 `date` 用本地时区，两边直接比较会漏掉刚到的评审。

读 `gh api "repos/ouyangjiahong26/cislunarspace/pulls/<n>/reviews?per_page=100" --paginate`，按下面三步取结论：

1. 取 PR 当前的 head：`gh pr view <n> --json headRefOid --jq .headRefOid`。
2. 只留该 bot 的、`commit_id` 等于当前 head 的、正文非空的评审。bot 在评审会话里的回复是一条空正文的 `COMMENTED` 评审，`commit_id` 仍是当时的 head，不排除就会盖掉同一 head 上的批准。
3. 取其中最后一条的状态。`APPROVED` 是通过，`CHANGES_REQUESTED` 是阻塞意见，`COMMENTED` 是需要维护者决定，按未批准处理。

等待期间 head 变化时改等新 head，不按旧 head 报通过。规则集开启 `dismiss_stale_reviews_on_push`（推送后驳回过期批准）时，推送后旧批准失效，要重新等评审。

用“更新分支”把默认分支并入 PR 分支后，GitHub 把此前各条批准的 `commit_id` 改成新的合并提交，批准仍然有效。这时读到当前 head 已批准，可能只是旧批准被改了指向。本仓 CI 由 PR 事件直接触发，检查挂在 PR 上，用 `gh pr checks <n> --watch` 等检查结束。

### 预检读取字段

- 评审结论：`gh pr view <n> --json reviewDecision,latestReviews`。`APPROVED` 表示已有批准，`CHANGES_REQUESTED` 表示有阻塞意见，`REVIEW_REQUIRED` 表示还没人评审。精确结论按上一节的三步读取，bot 在评审会话里的回复是空正文 `COMMENTED` 评审，会出现在 `latestReviews` 里，不能只看它。
- 检查：`gh pr checks <n>` 失败时退出码非零，结构化结果用 `gh pr checks <n> --json name,state,link`，通过看 `state` 为 `SUCCESS`。
- 合并状态：`gh pr view <n> --json mergeable,mergeStateStatus`。`mergeable` 为 `MERGEABLE` 且 `mergeStateStatus` 为 `CLEAN` 才算可合并。
- 未解决会话：

```bash
gh api graphql -f query='query($owner:String!, $name:String!, $number:Int!) {
  repository(owner: $owner, name: $name) {
    pullRequest(number: $number) { reviewThreads(first: 100) { nodes { isResolved } } }
  }
}' -F owner=ouyangjiahong26 -F name=cislunarspace -F number=<n>
```

任一线程 `isResolved` 为 false，即存在未解决会话。契约不全时输出原始 JSON，由用户判定结论。

## 合并

合并方式：`squash`。`/merge-pr` 与 `/issue-pipeline` 先取调用参数，没给时读本行。本行缺失时用 `squash`，并在报告里注明取值来源。

合并前确认 `mergeable` 为 `MERGEABLE`、必需检查通过、评审为 `APPROVED`（bot 对当前 head 的结论可合并）、无未解决会话（bot 批准但带 `建议` 时，其新建的建议会话由维护者在此前手动解决）。

```bash
gh pr merge <n> --squash --delete-branch \
  --subject "<type>(<scope>): <描述>" \
  --body "<做了什么与为什么>"
```

标题按仓库提交约定写，scope 可省，省略时写 `<type>: <描述>`，描述用中文。不要直接用 PR 标题，`[AI Generated]` 标记会随标题进入 squash 提交。

squash 合并后本地分支的提交不在 base 历史中，清理本地分支用 `git branch -D`。

## 分支规则

`master` 的规则集 `master review gate` 只在 GitHub 平台上配置，状态为 active，仓库内没有 `.github/rulesets/` 入库文件，本节按线上规则书写，不提供同步命令。规则要求：

- 变更必须经 pull request 合入。
- 需要 1 个批准、末次推送批准，推送后撤销过期批准。
- 必需状态检查 `lint`，strict 模式关闭。
- 禁止强推等非快进更新，禁止删除分支。
- 合并方式只允许 squash。

线上规则集不要求 CODEOWNERS 评审，也不要求未归因改动额外批准，由 bot 批准满足门禁。仓库不使用 CODEOWNERS，避免向维护者自动发送评审请求。线上规则集不要求解决全部评审会话（`required_review_thread_resolution` 为 `false`）。`bot 评审与 CI 读取约定` 中合并前确认无未解决会话是工作流要求，比平台门禁更严，bot 批准但留下未解决的建议会话时，由维护者在合并前手动解决。

## CI 与 Release

流水线在 `.github/workflows/` 定义。`lint.yml` 跑 markdownlint、prettier、eslint 与 release 清理脚本的测试，由 pull request 事件直接触发，也可被调用，跑在 GitHub 托管机上。`deploy.yml` 在 master 推送后先调用 `lint.yml`，通过后在维护者工作站的 self-hosted runner（标签 `cislunarspace-deploy`）上构建站点并调用 `scripts/deploy.sh` 发布到 jump 主机，站点 cislunarspace.cn 由该主机的静态文件服务提供。self-hosted runner 只接 master 推送的部署作业，不要把 `pull_request` 触发的作业交给它。

常用命令：`gh run list`、`gh run view <run-id> --log`、`gh pr checks <n>`。分支保护已把 lint 设为必需检查，合并前必须通过。

本仓目前不用 Release，需要时：`gh release list`、`gh release create <tag>`。

## 推进看板

状态由 `status::*` 标签承载，视图按标签过滤，列序 inbox、backlog、ready、in-progress、in-review、done、no-action：

- 全部 open：[issue 列表](https://github.com/ouyangjiahong26/cislunarspace/issues)
- 某一列：在列表的 Labels 过滤里选对应标签，例如 [status::ready](https://github.com/ouyangjiahong26/cislunarspace/issues?q=is%3Aissue+is%3Aopen+label%3A%22status%3A%3Aready%22)

ADR 0007 的共用 Project 面板不恢复（ADR 0012），跨仓推进按各仓自己的标签视图看。

## 平台侧一次性初始化清单

迁移时在 GitHub 设置里完成，后续技能只核对不重做：

- 可见性：仓库转公开。转之前过一遍提交历史，确认没有密钥、私有语料或受第三方限制的内容。
- 标签：`type/*` 五种、`kind/*` 六种、`area/*` 七种、`status::*` 七种、`priority::*` 四种，以及分诊标签 `needs-triage`、`needs-info`、`ready-for-agent`、`ready-for-human`。
- 分支保护：master 的规则集 `master review gate` 要求 PR、1 个批准、末次推送批准、必需检查 `lint`、禁强推与删除，推送后撤销过期批准。合并方式只留 squash，合并后自动删分支。
- 自动审查 bot：`cislunarspace-bot` 加为协作者（write），PR 评审由它自动执行。
- Actions：secrets 写 `CISLUNSPACE_SSH_TARGET`、`DEPLOY_SSH_PRIVATE_KEY`、`DEPLOY_SSH_KNOWN_HOSTS`，environment 名为 `production`。
- Discussions 关闭。
- 本地 origin 指向 GitHub。

## 历史归档

2026-12-14 之前的 issue 与 MR 在极狐 GitLab 的 [cislunarspace/cislunarspace](https://jihulab.com/cislunarspace/cislunarspace)，只读保留。新工单不进极狐。需要引用旧讨论时按标题检索，并在新 issue 正文里写明原编号。

## 产品验证

`qa-loop` 与 `issue-pipeline` 从这里取产品验证的方式。本站点是 VuePress 静态站点，没有按 PR 的预览部署，产品验证按命令产物进行。

- 证据形态：`命令产物`。
- 证据命令：`cd web && npm run build` 与 `cd web && npm run test`，构建产物在 `web/.vuepress/dist`。

## 当技能说「发布到 issue tracker」时

创建一个 GitHub issue，用上面的创建命令，labels 带类型标签与 `status::inbox`。

## 当技能说「获取相关 ticket」时

运行 `gh issue view <n> --comments`。
