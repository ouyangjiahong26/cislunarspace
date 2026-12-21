---
title: 约束马尔可夫决策过程（Constrained Markov Decision Process）
description: 带有约束条件的马尔可夫决策过程，通过拉格朗日松弛法转化为无约束MDP求解，用于在能量约束下优化调度策略使平均设备AoI最小。
keywords: 约束马尔可夫决策过程, Constrained Markov Decision Process, CMDP, 轨道力学, 动力学, 控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 约束马尔可夫决策过程（Constrained Markov Decision Process）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 约束马尔可夫决策过程详解 | 术语定义
  description: 带有约束条件的马尔可夫决策过程，通过拉格朗日松弛法转化为无约束MDP求解，用于在能量约束下优化调度策略使平均设备AoI最小。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 约束马尔可夫决策过程详解 | 术语定义
  description: 带有约束条件的马尔可夫决策过程，通过拉格朗日松弛法转化为无约束MDP求解，用于在能量约束下优化调度策略使平均设备AoI最小。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/cmdp/
---

# 约束马尔可夫决策过程（Constrained Markov Decision Process）

## 定义

约束马尔可夫决策过程（Constrained Markov Decision Process，CMDP）是在标准马尔可夫决策过程上附加一组期望代价约束的序贯决策模型：智能体按状态选择动作，目标是最小化长期平均代价，同时要求一个或多个附加代价（如能量消耗）的长期平均值不超过给定上限。在地月通信中，它被用于在能量约束下优化调度策略，使平均设备 AoI 最小\cite{yuanAgeCislunarCommunication2024}。

## 物理机制与工程价值

马尔可夫决策过程由状态集、动作集、转移概率和报酬函数组成，策略是状态到动作的映射。CMDP 在此之上增加若干条与策略相关的期望约束，可行策略集失去良好的凸性，标准的值迭代和策略迭代不能直接使用。拉格朗日松弛法给每条约束配一个乘子，把约束代价加权并入目标，得到一族以乘子为参数的无约束 MDP。对每个乘子用常规算法求解，再在外层调整乘子使约束刚好满足。乘子是约束的边际价格，能量越紧张乘子越大，策略越倾向于减少发射。

在地月中继通信里，状态取各节点的电池剩余能量和数据队列长度，动作是当前时隙是否发送，附加代价是能量消耗。月球遮挡和长距离链路使信息更新间隔成为比吞吐量更贴切的指标，CMDP 把能量预算与 AoI 目标放在同一框架内权衡。限制是假设转移概率已知，状态空间随节点数指数增长，实际系统通常要靠分解或函数逼近近似求解。

## 相关概念

- [拉格朗日松弛（Lagrange Relaxation）](/glossary/dynamics/optimal-control/lagrange-relaxation/)
- [增广拉格朗日法（Augmented Lagrangian Method）](/glossary/dynamics/optimal-control/augmented-lagrangian-method/)
- [分布鲁棒优化（Distributionally Robust Optimization）](/glossary/dynamics/optimal-control/distributionally-robust-optimization/)
- [蒙特卡洛轨迹打靶法（Monte Carlo Trajectory Shooting, MCTS）](/glossary/dynamics/numerical-methods/mcts/)
- 有动力月球借力（Powered Lunar Flyby, PLF）
- [平面圆形限制性三体问题（Planar Circular Restricted Three-Body Problem, PCRTBP）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- 插入速度增量（Insertion Delta-V）
