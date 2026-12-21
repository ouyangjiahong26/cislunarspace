---
title: 功率受限发动机（Power-Limited Engine）
description: 输出功率有上限的推进系统，功率一定时推力与排气速度成反比，对应功率受限的最优控制问题。
keywords: 功率受限发动机, Power-Limited Engine, 轨道动力学, 控制理论, 最优控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 功率受限发动机（Power-Limited Engine）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 功率受限发动机详解 | 术语定义
  description: 输出功率有上限的推进系统，功率一定时推力与排气速度成反比，对应功率受限的最优控制问题。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 功率受限发动机详解 | 术语定义
  description: 输出功率有上限的推进系统，功率一定时推力与排气速度成反比，对应功率受限的最优控制问题。
  image: /logo.png
permalink: /glossary/dynamics/foundations/power-limited-engine/
---

## 定义

功率受限发动机是输出功率有上限的推进系统，典型代表是电推进。推力 $F$、排气速度 $v_e$ 与功率 
$P$ 满足 $P=\dfrac{1}{2}\dot{m}v_e^2=\dfrac{1}{2}Fv_e$，因此功率一定时推力与排气速度成反比：提高比冲就得降低推力。由这一关系导出的最优控制问题称为功率受限（LES）问题，与比冲固定的低推力问题不同 \cite{conwaySpacecraftTrajectoryOptimization2010}。

## 物理机制与工程价值

功率受限问题的状态量包含质量，控制量是推力分量，哈密顿量中推力项以 $-a_{lt}\cdot\hat{\mathbf{p}}$ 的形式出现，其中 $\hat{\mathbf{p}}$ 是引燃矢量方向的单位向量，由此可推出最优推力加速度等于引燃矢量乘以一个与功率和质量有关的系数。工程上电推进发动机的输入功率由太阳能电池板决定，日地距离变化使功率按平方反比衰减，因此最优推力曲线随距离变化。与比冲固定发动机相比，功率受限模型更贴近电推进的真实约束，代价是控制与质量耦合，求解需要专门的数值方法。

## 相关概念

- [控制参数化（Control Parametrization）](/glossary/dynamics/foundations/control-parametrization/)
- 推力器调制器（Thruster Modulator）
- 粒子群优化器（Particle Swarm Optimizer）
- [脉冲间隔（Impulse Interval）](/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)
- [变比冲发动机（Variable-specific-impulse engine）](/glossary/fundamentals/vsi/)
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [最优控制与轨迹优化](/glossary/dynamics/optimal-control/)
