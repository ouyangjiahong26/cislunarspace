[English](CONTRIBUTING.md) | 简体中文

# 贡献指南

感谢关注地月空间入门指南（cislunarspace）。本仓库接受贡献：报告 Bug、提出功能建议、补充与订正知识内容（章节长文、术语词条、参考文献）、改进文档与测试、提交代码，都欢迎。

本仓库遵循提案先行：动手写代码之前先发 Issue 提案，得到维护者回应再动手。小改动（错别字、明显 bug 且修法唯一）可以直接提 PR。Issue 与 PR 的正文写法以本文的[正文写作约定](#正文写作约定)一节为唯一规则源。提案先行、待决定、创建与看板、评论规范等流程条款见仓库 [AGENTS.md](AGENTS.md) 的「issue / PR / 评论的格式」一节。Issue 分类、标签体系与推进看板在本文。

技术讨论就事论事，对事不对人。提交即表示你同意以 Apache 2.0 许可（与仓库一致）授权你的贡献。AI 生成的 issue 与 PR：标题最前面加 `[AI Generated]` 标记（位于类型标签之前），正文首行注明工具。未正确标记的，不予受理，不开展进一步工作和实施。

## 提 Issue

发帖前先检索站点文档、README 与既有 Issue / PR。搜得到的，评论到既有帖子里，不发新帖。

Issue 分五类，各有一套模板，按要提交的内容选择：

| 类型 | 用途 |
|---|---|
| Bug | 记录现有预期行为的失效 |
| Feature | 新增或有意改变可观察行为 |
| Idea | 尚未承诺实施、但具有行动可能的想法 |
| Research | 形成结论、证据或决策 |
| Task | 明确的非 Feature、非 Bug 工作 |

标题以类型标签开头，后接说清对象和目的的一句话，不写方案。Issue 用 `[FEAT]` / `[BUG]` / `[IDEA]` / `[RESEARCH]` / `[TASK]`（与所选模板对应，模板已预填）。PR 用意图标签 `[FEAT]` / `[FIX]` / `[DOC]` / `[TEST]` / `[CLEANUP]` / `[DEP]`（与 kind 对应）。优先级、状态等其余元信息不进标题，由看板标签承载。

标题同时承担一眼可读的职责：扫读清单的人只看标题就该知道这条工单要做什么。

正文完整叙述，写给不了解这条改动来龙去脉的协作者，按开单模板内联的问题集逐段回答，细节不收进折叠区。问题集与行文约束见下文[正文写作约定](#正文写作约定)一节。

使用问题、想法探讨与一般性讨论也走 Issue（选 Idea 或 Research 模板），不另设讨论区。需要维护者决定的点在正文单独列出（待决定）。后来在 PR 里落地的，合并前回 Issue 评论决定结果（决策记在 Issue，不记在 PR 描述里）。

## 提 Pull Request

建分支，改动完成后在 `web/` 下本地跑 `npm run lint` 与 `npm test`。涉及站点内容或结构的改动再跑 `npm run check`（链接、引用键、词条 frontmatter、分类索引、首页计数与词条深度审计）。然后在 GitHub 开 PR 指向 `master`，外部贡献者先 fork，本仓协作者直接建分支。PR 标题带意图标签（见上方标题约定）并回应 Issue 标题，`Closes #NN` 置顶（合并即自动关闭 Issue，终态换牌见推进看板一节），正文按模板内联的问题集与[正文写作约定](#正文写作约定)完整填写。与 Issue 方案不一致的落法单独一段交代原因，说不清对账的，Closes 改 Refs。一个 PR 只做一件事。正文过关再等合并：评审按写作约定核对正文是否回答完整、行文是否可读，缺项的 PR 由作者在合并前补正。

面向 `master` 的 PR 由 cislunarspace-bot 自动审查，lint 检查通过是合并门槛，合并方式 squash（合并参数见 `docs/agents/issue-tracker.md`）。提交后除等待 lint 检查外还要等待 bot 审查，结论为可合并时继续等待 lint 检查，结论为需要修改时先修改再重新推送，不必等 lint 检查，结论为需要维护者决定时等维护者拍板后重新评审，不必重新推送。

## 翻译

README 与 CONTRIBUTING 长期维护中英两种语言。英文文件为主文件，即 `README.md` 与 `CONTRIBUTING.md`，中文版分别为 `README.zh-CN.md` 与 `CONTRIBUTING.zh-CN.md`。仓库只长期维护这两种语言。欢迎用户自行将这两份文档翻译成其他语言并提交 PR，译文按 `README.<locale>.md` 与 `CONTRIBUTING.<locale>.md` 命名，locale 使用 BCP 47 语言标签，例如 `README.ja.md`，同时在主文件顶部的语言列表中加入链接。是否合入由维护者逐份判断，维护者不承诺社区译文与中英文版本同步更新。站点只提供中英两种版本，其他语言的站点翻译由用户自行处理。

## 推进看板

本仓库的 issue 推进用 `status::*` 标签承载，看板是 GitHub 上按标签过滤的 issue 视图，列序如下：

| 状态标签 | 含义 |
|---|---|
| `status::inbox` | 新到，待分诊 |
| `status::backlog` | 已确认，未排期 |
| `status::ready` | 已排期，可开工 |
| `status::in-progress` | 实现中 |
| `status::in-review` | 等评审 |
| `status::done` | 完成（Issue 正常关闭） |
| `status::no-action` | 不处理（Issue 关闭且不再跟进） |

issue 打上状态标签即进对应视图，换标签即推进。GitHub 不自动移除同 scope 的旧标签，换牌要在同一次编辑里移除旧值并加上新值，漏掉会出现两个状态标签，按标签过滤的视图随之失准。`status::done` 与 `status::no-action` 是终态，分别对应正常关闭与不处理关闭（GitHub 没有关闭原因字段，由状态标签承担）。重开的 Issue 换回 `status::inbox`。换牌动作（关闭前换终态、重开回 inbox、提 PR 换 in-review）由维护者执行，平台不自动联动。优先级用 `priority::p0` 到 `priority::p3` 标签，可不设。视图地址形如 `https://github.com/ouyangjiahong26/cislunarspace/issues?q=is%3Aissue+is%3Aopen+label%3A%22status%3A%3Ainbox%22`，换掉标签名即切列。

姊妹仓 [e2m2e](https://github.com/ouyangjiahong26/e2m2e) 与 [transfer-orbit-design](https://github.com/cislunarspace/transfer-orbit-design) 同样在 GitHub，各自按标签推进。ADR 0007 的共用 Project 面板不恢复（见 [ADR 0012](docs/adr/0012-migrate-back-to-github.md)），跨仓工作按各仓的标签视图看。

## 正文写作约定

Issue、PR、评论和 commit message 都是写给协作者读的，不是写给程序或作者自己读的。默认读者了解本仓库所在的领域，但不了解这条改动的来龙去脉：他应该只读正文就能明白发生了什么、为什么、自己接下来能做什么。

正文要回答一组固定的问题，而不是堆砌参数和决策名。PR 正文回答：这个改动解决什么问题，为什么值得做。为什么采用这个方案，否决过哪些替代做法。实际改了什么，按协作者阅读代码的顺序讲清楚来龙去脉。怎么验证的，跑了哪些命令和测试，结果是什么。协作者从哪里继续读，关键文件和后续工作在哪。Issue 正文回答：现状是什么，期望是什么，为什么重要，已经做过哪些排查或有过哪些想法。模板以提问的形式给出了这组问题，逐段回答即可，不必把问题本身抄进正文。

行文用平实的中文陈述句，一段话说完一个完整的意思，段落之间按逻辑承接。能写成连贯段落的就不要拆成小标题加短句。小标题连篇而每段只有一两句话，读者得到的是碎片而不是理解。内容本身就短时直说其事，不要在开头预告要说什么，也不要在结尾总结说过什么。

少用特殊符号。反引号只用于需要逐字精确的东西，比如符号名、命令、文件路径和代码片段。不用加粗或引号做叙述性强调。括号只保留真正插入语的一处，不连续嵌套，需要展开的意思写成从句。术语第一次出现时用一句话解释，不靠引号或加粗标注。

细节不收进折叠区。人写的文字全部放在正文可见区。折叠区只用于原始机器输出，比如长日志、命令输出和大段数据表。

commit message 标题保持中文 conventional commits 的单行格式。标题之外写 body 时，body 必须是完整段落，讲清楚做了什么和为什么，不用条目罗列。改动很小时可以只有标题。

符号与标点的细则以 [AGENTS.md](AGENTS.md) 的写作要求及其执行口径为准（禁加粗、禁破折号、禁分号、禁箭头，全角标点与弯引号），本节不重复。

AI 生成的评论遵守同样的行文约束。篇幅按内容需要，短事短说。完整性指的是逻辑完整，不是字数。

这些约定由评审把关：评审者按问题集核对 PR 正文是否回答完整，按行文约束提出修改意见。存量的 open PR 与 issue 不因本约定回改，但 open PR 在合并前由作者补正。写作约定没有机器检查。标题标签、关联 Issue 等原有硬性规则仍按原方式执行。

## 标签体系

标签回答两个独立的问题：改动是什么意图（`kind/*`），实质影响哪个领域（`area/*`）。打标是维护者的职责，贡献者不必操心。

`kind/*` 标签 PR 恰好一个，记录主导意图：

| 标签 | 含义 |
|---|---|
| `kind/feature` | 新增或有意改变行为 |
| `kind/bug-fix` | 修正错误行为 |
| `kind/doc` | 文档为主要意图 |
| `kind/testing` | 只动测试或测试基建 |
| `kind/cleanup` | 不改行为地维护或简化（含重构） |
| `kind/dependency` | 更新依赖，无其他主导意图 |

`area/*` 标签 PR 至少一个，命名实质影响的持久领域：`area/content`（知识库章节长文与教程）、`area/glossary`（术语词典词条）、`area/references`（ref.bib 与引用键体系）、`area/web`（VuePress 站点、主题与构建管线）、`area/ai-chat`（AI 问答表面）、`area/docs`（工程文档：ADR、GLOSSARY、agent 约定）、`area/infra`（CI、部署与脚本）。

领域清单是开放的：现有描述确实盖不住新的持久领域时，维护者新建 `area/<kebab-case>`。不为单个 PR、临时事项或个人建域。

Issue 不用 kind 标签，分类由模板创建时自动打的标签承担（`type/*` 五种，与上表五类对应）。`area/*` 对 Issue 可选。`ready-for-agent`、`ready-for-human`、`needs-triage`、`needs-info` 是分诊标签，记录一项工作交给谁、卡在谁那里，与两轴标签正交。
