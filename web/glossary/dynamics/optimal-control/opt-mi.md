---
title: 最优多脉冲机动（Optimal Multi-Impulse, Opt-MI）
description: 以总冲量l¹范数为燃料消耗指标，通过线性规划同时优化N次脉冲的施加时刻和幅值的策略。
keywords: 最优多脉冲机动, Optimal Multi-Impulse, Opt-MI, Opt-MI, 轨道力学, 动力学, 控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 最优多脉冲机动（Optimal Multi-Impulse, Opt-MI）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 最优多脉冲机动详解 | 术语定义
  description: 以总冲量l¹范数为燃料消耗指标，通过线性规划同时优化N次脉冲的施加时刻和幅值的策略。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 最优多脉冲机动详解 | 术语定义
  description: 以总冲量l¹范数为燃料消耗指标，通过线性规划同时优化N次脉冲的施加时刻和幅值的策略。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/opt-mi/
---

# 最优多脉冲机动（Optimal Multi-Impulse, Opt-MI）

## 定义

最优多脉冲机动（Optimal Multi-Impulse，Opt-MI）是一种在给定动力学模型下安排多次脉冲的策略，它以各脉冲速度增量幅值之和作为燃料消耗指标，把脉冲时刻固定后的问题写成线性规划，并通过搜索时刻集合来同时优化 N 次脉冲的施加位置和幅值\cite{cuevasdelvalleRelativeDynamicsModern2022}。

## 物理机制与工程价值

脉冲机动把推力近似为瞬时速度跳变，位置不变、速度突变。动力学对初值线性时，任意时刻的状态是初始状态与各脉冲速度增量经状态转移矩阵传播后的叠加，终端条件于是成为脉冲矢量的线性等式约束。把脉冲矢量的正负分量拆成两个非负变量后，总速度增量幅值之和是这些变量的线性函数，问题变成标准的线性规划，能可靠地求得全局最优，而二次型指标近似只给出燃料次优解。

平动点轨道附近的相对运动方程线性化后正好满足这一叠加关系，所以 Opt-MI 适合规划附近的入轨、离轨和多次修正机动。工程上先用均匀分布的脉冲时刻求一次解，再以合并或插入脉冲的方式调整时刻集合，直到目标不再下降，由此确定脉冲次数与各自的位置幅值。限制来自脉冲近似本身：对低推力航天器或长弧段，有限推力的影响要用连续推力优化或形状函数法修正。

## 相关概念

- [脉冲机动与交会（Impulsive Maneuvers & Rendezvous）](/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)
- [蒙特卡洛轨迹打靶法（Monte Carlo Trajectory Shooting, MCTS）](/glossary/dynamics/numerical-methods/mcts/)
- 有动力月球借力（Powered Lunar Flyby, PLF）
- [平面圆形限制性三体问题（Planar Circular Restricted Three-Body Problem, PCRTBP）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- 插入速度增量（Insertion Delta-V）
- [多脉冲级联制导（Multi-Impulsive Staging Guidance, MISG）](/glossary/dynamics/relative-guidance-control/misg/)
