# ADR 0012：迁回 GitHub，极狐 GitLab 停用

状态：已接受
日期：2026-12-14
取代：ADR 0010 的全部决策
关联：[CONTRIBUTING.md](../../CONTRIBUTING.md)、[docs/agents/issue-tracker.md](../agents/issue-tracker.md)、[ADR 0007](0007-contribution-workflow.md)
修订：2026-12-21 决策 7 关于自动审查 bot 不恢复的判断不再成立，GitHub 侧已恢复 cislunarspace-bot 自动审查，合并门槛改为 bot 批准加 lint 检查通过。决策 3 中保留 CODEOWNERS 的安排同时取消，仓库不再使用 CODEOWNERS。见 [docs/agents/issue-tracker.md](../agents/issue-tracker.md) 的 bot 评审与 CI 读取约定一节。

## 背景

仓库在 2026-11 从 GitHub 导入极狐 GitLab（ADR 0010），issue 与 MR 连同编号一起带过去，GitHub 侧仓库停在迁移前的快照并转为私有。

本站的运行形态没有变：知识库内容与站点代码都在本仓库，构建在 CI 上完成，产物经 `scripts/deploy.sh` 发到维护者自建的 jump 主机，服务器只提供静态文件服务。要变的是协作入口。仓库要作为开源项目对外，贡献者从 GitHub 找到它，就把 issue、PR、标签与检查都放在 GitHub。协作面留在极狐，每个外部贡献者都要多注册一个平台，姊妹仓、共用面板与 Discussions 也都不在极狐。

迁移的代价要提前说清：极狐上的历史 issue 与 MR 不迁，编号从头开始，旧链接只能当归档读。仓库是单人维护，历史讨论量不大，逐条重建的收益低于一次性切断。

## 决策

1. 协作平台回到 GitHub：仓库 github.com/ouyangjiahong26/cislunarspace，issue 与 PR 在 GitHub 新建，编号从 1 开始。极狐侧只读保留，不再接收工单。
2. 远端只保留 GitHub，origin 指向 `git@github.com:ouyangjiahong26/cislunarspace.git`。极狐远端移除，不做双向镜像，避免两边都改。
3. 模板回到 `.github/`：五类 issue 模板（Bug / Feature / Idea / Research / Task）加一份 `config.yml`，PR 模板一份，正文问题集沿用迁移前的版本。type 标签与 `status::inbox` 由模板的 labels 字段预填。CODEOWNERS 留在仓库根，所有者改为 `@ouyangjiahong26`。
4. 流水线改回 GitHub Actions。`lint.yml` 跑原来的三项检查（markdownlint、prettier、eslint）加 release 清理脚本的测试，pull request 触发，也可被其他工作流调用。`deploy.yml` 在 master 推送后先调用同一个 lint 工作流，通过后再构建并调用 `scripts/deploy.sh`，直接推 master 也绕不过检查。jump 主机上的发布、回滚与清理逻辑不动。
5. 部署机密从 GitLab 的 protected variables 迁到 GitHub Actions secrets：`CISLUNSPACE_SSH_TARGET`、`DEPLOY_SSH_PRIVATE_KEY`、`DEPLOY_SSH_KNOWN_HOSTS`。服务器的 `authorized_keys` 不改。
6. 状态标签体系不变，仍是 `status::*` 七态与 `priority::*` 四级。GitHub 不会自动移除同 scope 的旧标签，换牌要显式移除旧值。看板改为按标签过滤的 issue 视图，ADR 0007 的共用 Project 面板不恢复。
7. 自动审查 bot 不恢复，合并门槛是 CODEOWNERS 维护者批准加 lint 检查通过。
8. Discussions 不开启，使用问题与想法仍走 issue（ADR 0010 决策 5 继续有效）。

## 后果

- 平台侧需要维护者一次性操作：仓库转公开、建标签、开分支保护与必需检查、写三个 secret、只允许 squash 合并、合并后删分支。逐项清单见 [docs/agents/issue-tracker.md](../agents/issue-tracker.md) 的平台侧初始化清单。
- 迁移前在极狐讨论过但没做完的议题，若要继续，需要在 GitHub 重开 issue 并在正文引用原编号。
- 仓库转公开之前要过一遍提交历史，确认没有密钥、私有语料或受第三方限制的内容。
- 极狐侧的 CI runner 与 protected variables 停用后可以清理，本仓库不再依赖本机的 runner 服务。
