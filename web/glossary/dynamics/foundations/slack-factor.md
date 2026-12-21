---
title: 松弛因子（Slack Factor）
description: 在多点打靶微分修正中，将不等式约束转化为等式约束所引入的辅助变量。用于提高算法收敛鲁棒性。
keywords: 松弛因子, Slack Factor, 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 松弛因子（Slack Factor）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 松弛因子详解 | 术语定义
  description: 在多点打靶微分修正中，将不等式约束转化为等式约束所引入的辅助变量。用于提高算法收敛鲁棒性。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 松弛因子详解 | 术语定义
  description: 在多点打靶微分修正中，将不等式约束转化为等式约束所引入的辅助变量。用于提高算法收敛鲁棒性。
  image: /logo.png
permalink: /glossary/dynamics/foundations/slack-factor/
---

# 松弛因子（Slack Factor）

## 定义

松弛因子是在多点打靶微分修正中为把不等式约束转化为等式约束而引入的辅助变量，用于提高算法的收敛鲁棒性 \cite{wangMechanismAnalysisDRO2025}。

## 物理机制与工程价值

多重打靶把轨迹切成若干段，节点处的状态连续性是等式约束，牛顿类求解器对等式约束有成熟的处理方式。任务约束多为不等式，例如近月点高度不低于给定值、轨迹不进入禁入区、拼接点落在给定范围内。引入松弛因子后，不等式改写成含松弛量的等式，松弛量与原约束一起成为未知量，初始猜测不满足约束时由松弛量吸收违反量，迭代不至于在第一步就发散。随后通过罚函数或逐步收缩松弛量，把松弛量压回零，解恢复可行。

在 DRO 低能转移问题的机理分析里，转移分为地月转移、日地弱稳定边界转移和 DRO 低能捕获三段，借助弱稳定边界和月球引力辅助进入 2:1 DRO，拼接要满足能量与几何条件，这些条件以约束形式进入多点打靶微分修正，松弛因子使修正能从较粗的初值收敛 \cite{wangMechanismAnalysisDRO2025}。它和最优化里的松弛变量是同一思想，在约束可能冲突或初值较差时尤其有用。

## 相关概念

- 多段轨迹设计（Multiple Segment Trajectory Design）
- [零速度面（Zero-Velocity Surface）](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [零向量（Null Vector）](/glossary/dynamics/foundations/null-vector/)
- [圆形限制性三体问题（Circular Restricted Three-Body Problem）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [松弛变量（Slack Variable）](/glossary/fundamentals/slack-variable/)
- [微分修正与打靶法（Differential Correction and Shooting Method）](/glossary/dynamics/numerical-methods/differential-correction/)
- [多重打靶法（Multiple Shooting Method）](/glossary/orbits/multiple-shooting/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
