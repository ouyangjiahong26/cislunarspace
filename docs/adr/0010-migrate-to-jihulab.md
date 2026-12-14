# ADR 0010：迁移极狐 GitLab，退出 GitHub 共用面板

状态：已被取代
日期：2026-11-03
被取代：ADR 0012（2026-12-14，协作平台迁回 GitHub）
取代：[ADR 0007](0007-contribution-workflow.md) 的决策 3（纳入共用推进面板）与决策 4（开启 Discussions），其余决策不变
关联：[CONTRIBUTING.md](../../CONTRIBUTING.md) 的推进看板一节、[docs/agents/issue-tracker.md](../agents/issue-tracker.md)
修订：2026-11-09 决策 7 关于 cislunarspace-bot 代审随迁移停用的判断不再成立，极狐侧已恢复 bot 自动审查，见 [docs/agents/issue-tracker.md](../agents/issue-tracker.md) 的合并一节。

## 背景

仓库已从 GitHub 导入极狐 GitLab（jihulab.com/cislunarspace/cislunarspace），issue 与 MR 编号保留，origin 已指向极狐。导入是一次性的，两侧不再自动同步。原推进面板「cislunarspace Issue Management」是 GitHub 组织项目，由本仓、e2m2e、transfer-orbit-design 三仓共用，后两仓仍在 GitHub，面板本身无法迁走。GitHub Discussions 无对应物。

## 决策

1. 协作平台整体迁极狐：issue、MR、标签、看板在极狐，agent 约定改用 `glab` CLI（docs/agents/issue-tracker.md）。`gh` 只认 GitHub host，对本项目不可用。
2. 推进状态由 GitHub Project 字段改为项目看板加 scoped 状态标签：`status::inbox`、`status::backlog`、`status::ready`、`status::in-progress`、`status::in-review`、`status::done`、`status::no-action` 与原七态一一对应。列由标签驱动，scoped 标签同 scope 互斥，换牌即推进，入板即打 `status::inbox`（模板末行 quick action 预填 type 标签与初始状态）。
3. 原面板的平台自动化（关闭到 Done、重开到 Inbox、PR 联动 In review）在 GitLab 无内置等价，改为约定动作，由维护者与 agent 在关闭、重开、提 MR 时换标签。wontfix 分诊角色由 `status::no-action` 承担，关闭前打上。
4. Priority 用 `priority::p0` 到 `priority::p3` 标签承载。Start Date 无等价物，不迁。
5. Discussions 停用，使用问题与想法探讨走 issue（Idea、Research 模板）。
6. CI 从 GitHub Actions 的 lint.yml 搬到 `.gitlab-ci.yml`，同一组检查（markdownlint、prettier、eslint）。MR 流水线通过是合并门槛，合并方式 squash。实例共享 runner 的免费配额在迁移当月耗尽（ci_quota_exceeded），CI 改走自建 runner：先在项目级注册 local-docker-lint，随后扩为组级 local-docker-group，run_untagged 为 true，服务 `cislunarspace` 组内全部项目，Docker executor，并发 6，常驻维护者本机的 systemd 用户服务。代价是本机不在线时组内流水线排队。
7. issue 与 MR 模板迁 `.gitlab/issue_templates/` 与 `.gitlab/merge_request_templates/`（GitLab 不读 `.github/` 下的模板），CODEOWNERS 移到仓库根目录。cislunarspace-bot 代审是 GitHub 机制，随迁移停用，代码所有者审查由维护者承担。

## 后果

- issue 状态的换牌依赖人工与 agent 纪律，漏换时看板失真，分诊时以 issue 开合状态为准。
- e2m2e 与 transfer-orbit-design 仍在 GitHub 面板推进，三仓工作不再同屏。
- GitHub 侧仓库与重复 issue 的处置由维护者另行处理，本仓不再向 GitHub 推送。
