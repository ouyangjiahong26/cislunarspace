# Triage Labels

技能以两个分类角色与五个状态角色来表述。本文件把这些角色映射到本仓库 issue tracker 中实际使用的标签字符串。

## 分类角色

| 标准角色      | 本 tracker 中的标签 | 含义           |
| ------------- | ------------------- | -------------- |
| `bug`         | `type/bug`          | 有东西坏了     |
| `enhancement` | `type/feature`      | 新功能或改进   |

本仓的 Issue 分类由模板预填的 `type/*` 承担，分诊的两个分类角色只覆盖其中两种。`type/idea`、`type/research`、`type/task` 没有对应的分诊角色，分诊时保留原标签，不改写成 `type/feature`。`bug` 与 `enhancement` 是迁移遗留的标签，不再作为分类来源。

## 状态角色

| 标准角色          | 本 tracker 中的标签  | 含义                          |
| ----------------- | -------------------- | ----------------------------- |
| `needs-triage`    | `needs-triage`       | 维护者需要评估此 issue        |
| `needs-info`      | `needs-info`         | 等待报告者补充更多信息        |
| `ready-for-agent` | `ready-for-agent`    | 规格完整，agent 可直接认领    |
| `ready-for-human` | `ready-for-human`    | 需要人工实现                  |
| `wontfix`         | `status::no-action`  | 不予处理（关闭前打上该标签，见 issue-tracker.md 的状态与优先级标签一节） |

当技能提到某个角色时，先判断它属于分类角色还是状态角色，再使用对应表里的标签字符串。标签的增删命令见 issue-tracker.md 的约定一节。
