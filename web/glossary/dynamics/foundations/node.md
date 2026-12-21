---
title: 节点（Node）
description: 多重打靶把轨迹离散成的标定点，节点处施加连续性约束并作为微分修正的自由变量。
keywords: 轨道, 动力学, 控制, 稳定性
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 节点（Node）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 节点详解 | 术语定义
  description: 多重打靶把轨迹离散成的标定点，节点处施加连续性约束并作为微分修正的自由变量。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 节点详解 | 术语定义
  description: 多重打靶把轨迹离散成的标定点，节点处施加连续性约束并作为微分修正的自由变量。
  image: /logo.png
permalink: /glossary/dynamics/foundations/node/
---

## 定义

节点是多重打靶法把一条轨迹按时间或积分步长离散后得到的标定点。每个节点携带历元、状态矢量与控制量，节点之间的轨迹由数值积分给出，节点处则施加位置与速度的连续性约束，使分段轨迹拼成一条连续轨道。节点状态与控制量构成微分修正的自由变量，约束残差通过状态转移矩阵映射回自由变量，用 Newton 迭代收敛到零 \cite{haapalaTrajectorySelectionStrategy2013}。

## 物理机制与工程价值

节点划分直接影响收敛性与计算量。节点间距过大，单段轨迹的非线性增强，线性的修正步失效，迭代容易发散；节点间距过小，自由变量维数上升，每步迭代要解更大的线性方程组。常用做法是按等时间间隔划分，或在速度变化剧烈的段（近月点、脉冲机动附近）加密。节点还是施加任务约束的位置：在指定节点固定近月点高度、约束推力方向或速度增量，比在积分终点施加约束更稳定。低推力轨迹优化把控制量离散在节点上，节点间用插值表示推力曲线，因此节点划分同时决定了控制的分辨率。

## 相关概念

- [L4（L4）](/glossary/dynamics/foundations/l4/)
- 轨道内分量（In-Plane）
- Hill方程（Hill's Equations）
- [雅可比能量（Jacobi Energy）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [状态转移矩阵](/glossary/fundamentals/stm/)
- [控制曲线（Control Curve, U_i）](/glossary/dynamics/foundations/control-curve-ui/)
