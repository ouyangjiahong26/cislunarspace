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

## 评审与检查读取契约

`/merge-pr` 的预检与等待期读取下列字段，不在模型回合里临时解析接口。

- 评审结论：`gh pr view <n> --json reviewDecision,latestReviews`。`APPROVED` 表示已有批准，`CHANGES_REQUESTED` 表示有阻塞意见，`REVIEW_REQUIRED` 表示还没人评审。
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

任一线程 `isResolved` 为 false，即存在未解决会话。

本仓库没有自动审查 bot（ADR 0012）。评审由 CODEOWNERS 指定的维护者完成，`reviewDecision` 为 `REVIEW_REQUIRED` 时等人工批准，不轮询 bot 评论。契约不全时输出原始 JSON，由用户判定结论。

## 合并

合并方式：`squash`。`/merge-pr` 与 `/issue-pipeline` 先取调用参数，没给时读本行。本行缺失时用 `squash`，并在报告里注明取值来源。

合并前确认 `mergeable` 为 `MERGEABLE`、必需检查通过、评审为 `APPROVED`、无未解决会话。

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
- 需要 1 个批准、CODEOWNERS 评审、末次推送批准、未归因改动额外批准，推送后撤销过期批准。
- 必需状态检查 `lint`，strict 模式关闭。
- 禁止强推等非快进更新，禁止删除分支。
- 合并方式只允许 squash。

线上规则集不要求解决全部评审会话（`required_review_thread_resolution` 为 `false`）。`评审与检查读取契约` 中合并前确认无未解决会话是工作流要求，比平台门禁更严。

## CI 与 Release

流水线在 `.github/workflows/` 定义。`lint.yml` 跑 markdownlint、prettier、eslint 与 release 清理脚本的测试，pull request 触发，也可被调用。`deploy.yml` 在 master 推送后先调用 `lint.yml`，通过后构建站点并调用 `scripts/deploy.sh` 发布到 jump 主机，站点 cislunarspace.cn 由该主机的静态文件服务提供。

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
- 分支保护：master 的规则集 `master review gate` 要求 PR、1 个批准、CODEOWNERS 评审、末次推送批准、必需检查 `lint`、禁强推与删除，推送后撤销过期批准。合并方式只留 squash，合并后自动删分支。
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
