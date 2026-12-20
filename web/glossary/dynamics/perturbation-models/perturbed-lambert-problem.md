---
title: 摄动 Lambert 问题（Perturbed Lambert Problem）
description: 在中心引力叠加第三体引力与非球形摄动的力模型下，给定两端点位置与飞行时间求连接轨道的两点边值问题。没有解析解，用数值打靶与微分改正求解。
keywords: 摄动 Lambert 问题, 受摄 Lambert 问题, Perturbed Lambert Problem, perturbed Lambert, 摄动 Lambert, 受摄 Lambert, Modified Lambert transfer, modified Lambert, 打靶法, 微分改正, 两点边值问题, DRO 多脉冲转移
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 摄动 Lambert 问题（Perturbed Lambert Problem）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 摄动 Lambert 问题详解 | 术语定义
  description: 在中心引力叠加第三体引力与非球形摄动的力模型下，给定两端点位置与飞行时间求连接轨道的两点边值问题。没有解析解，用数值打靶与微分改正求解。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 摄动 Lambert 问题详解 | 术语定义
  description: 在中心引力叠加第三体引力与非球形摄动的力模型下，给定两端点位置与飞行时间求连接轨道的两点边值问题。没有解析解，用数值打靶与微分改正求解。
  image: /logo.png
permalink: /glossary/dynamics/perturbation-models/perturbed-lambert-problem/
aliases:
  - Perturbed Lambert problem
  - perturbed Lambert
  - Perturbational Lambert Problem
  - Modified Lambert transfer
  - modified Lambert transfer
  - 摄动 Lambert 问题
  - 受摄 Lambert 问题
  - 受摄 Lambert
  - 受摄Lambert问题
related:
  - ref: fundamentals/lamberts-problem
    relation: broader
  - ref: dynamics/libration-point-orbits/three-body-lambert-problem
    relation: related
  - ref: orbits/lambert-patching-method
    relation: related
---

# 摄动 Lambert 问题（Perturbed Lambert Problem）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

摄动 Lambert 问题（Perturbed Lambert Problem）是 [Lambert 问题](/glossary/fundamentals/lamberts-problem/) 在工程力模型下的形式。力模型以中心引力为主项，叠加第三体引力、非球形引力等摄动项。给定两端点的位置 $\vec r_1$、$\vec r_2$ 与飞行时间 $\Delta t$，求连接两端的轨道与两端速度，属于两点边值问题 \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}。

与二体 Lambert 问题不同，摄动模型下的轨道不再是圆锥曲线，Lambert 定理失效，问题没有解析解。求解依赖数值积分与迭代，每次迭代都要在完整力模型下传播轨道。所引论文的算例取地球、月球、太阳的中心引力，并对 LEO 服务站轨道计入 $J_2$ 摄动 \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}。

## 与二体、三体 Lambert 的模型层级

三个问题的差别在力模型与解的结构，不在求解器实现。

| 问题 | 力模型 | 解的结构与求解 |
| --- | --- | --- |
| 二体 Lambert | 单一中心引力 | Lambert 定理给出飞行时间与几何量的关系，求解一个超越方程，多圈时每个圈数至多两个解，合计至多 $2N+1$ 个解 |
| 三体 Lambert | 圆型限制性三体问题（CR3BP） | 无解析结构，数值打靶，同一组边界条件可能有多条本质不同的解，初值估计是核心难点 |
| 摄动 Lambert | 中心引力叠加第三体引力、非球形等摄动 | 无解析解，数值打靶配合微分改正，收敛性依赖力模型与初值 |

三体 Lambert 限定在 CR3BP，模型封闭，不含额外摄动项，研究重点是平动点动力学与多解结构。摄动 Lambert 不要求特定的三体模型，力模型按任务取星历下的多体引力与非球形项，服务于转移弧段的生成。CR3BP 的力模型是摄动 Lambert 力模型族的一个特例，但两者的问题侧重不同。三体 Lambert 研究该模型下的多解结构与初值方法，摄动 Lambert 服务于完整力模型下的转移弧生成，前者的多解理论不直接适用于后者。

## 求解方法

标准做法是打靶。先用二体 Lambert 解或零脉冲作为初值，再在完整力模型下从起点积分到末端，比较末端位置与目标位置的偏差，用 [微分改正](/glossary/dynamics/numerical-methods/differential-correction/) 修正初速度，直到偏差落入容差 \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}。每次迭代包含一次数值积分，雅可比矩阵可用有限差分或变分方程得到。初值离真解较远时，可先用 [同伦方法](/glossary/dynamics/numerical-methods/homotopy-method/) 把动力学从二体连续变形到完整模型，再逐步收敛。

以二体 Lambert 解为初值、经完整力模型下的打靶与微分改正得到的转移弧，文献中也称 Modified Lambert transfer。Liang 等在基于 p:q 共振循环轨道的地月空间在轨基础设施方案里，用这一做法构造地月停泊轨道与共振循环轨道之间定飞行时间的转移弧段：初值取二体经典解，在[双圆模型](/glossary/dynamics/libration-point-orbits/bcr4bp/)中用多重打靶精化，位置偏差由微分改正消除 \cite{liangCislunarInorbitInfrastructure2020}。

Criscola 等用函数连接理论构造解析满足边界条件的约束泛函，把问题化为对自由函数的求解，不依赖打靶迭代 \cite{criscolaApplicationTheoryFunctional2024}。这类直接解法与打靶法互补，前者依赖基函数与配点，后者依赖初值与积分精度。

## 收敛性

摄动 Lambert 的收敛性取决于弧段经过的引力环境。地月空间里，当弧段两端受地球与月球引力影响较均衡时，末端位置对初速度的敏感度高，打靶迭代不易收敛。工程上不把 Lambert 弧安排在这种区域，而是把它放在远离地球与月球的区间，近月段改用从端点状态出发的数值积分连接 \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}。这一处理把问题拆成数值积分段与 Lambert 弧段两部分，以避开病态弧段换取求解稳定性。

## 工程用法

DRO 航班化往返转移的多脉冲优化是典型用例。优化器从 LEO 服务站状态正向积分到 $\tau_2$，从 DRO 服务站状态反向积分到 $\tau_3$，再用摄动 Lambert 求解器生成 $\tau_2$ 至 $\tau_3$ 的中间弧段，反算剩余两个脉冲 \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}。论文用 Minpack 的打靶函数求解，初值取零脉冲。由于末段靠近月球时受地球与月球引力影响较均衡，求解不易收敛，作者把 Lambert 弧调整到远离两大天体的 $\tau_2$ 至 $\tau_3$ 区间，近月段由反向积分承担 \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}。

在这类多脉冲优化中，摄动 Lambert 求解器位于内环，每次目标函数评估都要调用，求解器的收敛速度与鲁棒性直接影响优化的计算量。把弧段放在引力环境平缓的区间，既是数值需要，也是把求解器当作固定模块使用时的工程约束。

## 相关概念

- [兰伯特问题（Lambert's Problem）](/glossary/fundamentals/lamberts-problem/)
- [三体 Lambert 问题（Three-Body Lambert Problem）](/glossary/dynamics/libration-point-orbits/three-body-lambert-problem/)
- [Lambert 拼接法（Lambert Patching Method）](/glossary/orbits/lambert-patching-method/)
- [两点边值问题（Two-Point Boundary Value Problem）](/glossary/dynamics/numerical-methods/tpbvp/)
- [微分改正（Differential Correction）](/glossary/dynamics/numerical-methods/differential-correction/)
- [同伦方法（Homotopy Method）](/glossary/dynamics/numerical-methods/homotopy-method/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)

## 参考文献

- 宝音贺西, 张楠, 武迪. 地月空间 DRO 航班化往返转移多脉冲轨迹优化. 飞控与探测, 2025, 网络首发.
- Liang, Y., Xu, M., Peng, K., Xu, S. A Cislunar In-Orbit Infrastructure Based on p:q Resonant Cycler Orbits. Acta Astronautica, 2020, 170: 539-551.
- Criscola, F., Canales, D., Mortari, D. Application of the Theory of Functional Connections to the Perturbed Lambert's Problem. Celestial Mechanics and Dynamical Astronomy, 2024, 136(5): 36-59.
