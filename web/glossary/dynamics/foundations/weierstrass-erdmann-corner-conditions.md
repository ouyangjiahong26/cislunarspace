---
title: Weierstrass-Erdmann角点条件（Weierstrass-Erdmann Corner Conditions）
description: 变分学中描述最优轨迹在控制突变点（角点）处伴随变量和哈密顿函数连续性的条件。
keywords: Weierstrass-Erdmann角点条件, Weierstrass-Erdmann Corner Conditions, 轨道力学, 动力学, 控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Weierstrass-Erdmann角点条件（Weierstrass-Erdmann Corner Conditions）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: Weierstrass-Erdmann角点条件详解 | 术语定义
  description: 变分学中描述最优轨迹在控制突变点（角点）处伴随变量和哈密顿函数连续性的条件。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Weierstrass-Erdmann角点条件详解 | 术语定义
  description: 变分学中描述最优轨迹在控制突变点（角点）处伴随变量和哈密顿函数连续性的条件。
  image: /logo.png
permalink: /glossary/dynamics/foundations/weierstrass-erdmann-corner-conditions/
---

# Weierstrass-Erdmann角点条件（Weierstrass-Erdmann Corner Conditions）

## 定义

Weierstrass-Erdmann 角点条件是变分学给出的最优轨迹在角点处必须满足的条件。角点指控制量不连续、状态导数发生跳变的时刻，条件要求协态变量在角点两侧连续，哈密顿函数在角点两侧取值相等 \cite{brysonAppliedOptimalControl1975}。

## 物理机制与工程价值

把泛函极值问题写成哈密顿形式后，在角点处把积分分成两段，允许角点时刻和两侧的状态导数独立变分。变分后出现的边界项由协态与状态变分的乘积以及哈密顿函数与时间变分的乘积组成。状态变分在角点处连续且方向任意，角点时刻也可以任意移动，边界项对任意变分都为零就要求协态两侧相等和哈密顿函数两侧相等。这说明即使最优控制开关，协态与哈密顿函数都不能跳变，bang-bang 控制中先驱向量在开关时刻连续就是这一条件的体现。

在间接法里，角点条件决定了开关结构已知时各段协态的传递方式。每段末端的协态直接作为下一段初值。地月低推力转移和多脉冲转移都带开关结构，忽略角点条件会把协态不连续的解当作最优解，收敛到的解不满足最优性，地月空间的脉冲转移在脉冲时刻同样要依靠界面条件处理 \cite{grossiOptimalThreeimpulseEarth2024}。弧段之间是模型切换而不是控制突变时，同类连续性要求以匹配约束的形式进入多重打靶或配点法。

## 相关概念

- [先驱向量（Primer Vector）](/glossary/dynamics/foundations/primer-vector/)
- [匹配条件（Matching Conditions）](/glossary/dynamics/foundations/matching-conditions/)
- [子弧（Subarc）](/glossary/dynamics/foundations/subarc/)
- [Lawden 必要条件（Lawden's Necessary Conditions）](/glossary/dynamics/foundations/lawdens-necessary-conditions/)
- [蒙特卡洛轨迹打靶法（Monte Carlo Trajectory Shooting, MCTS）](/glossary/dynamics/numerical-methods/mcts/)
- [圆形限制性三体问题（Circular Restricted Three-Body Problem）](/glossary/dynamics/libration-point-orbits/cr3bp/)
