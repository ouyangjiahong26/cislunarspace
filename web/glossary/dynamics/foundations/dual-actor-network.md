---
title: 双角色网络（Dual-Actor Network）
description: 一种双网络结构，分别为地心惯性坐标系和月心惯性坐标系的Lyapunov控制器输出权重和效能阈值，解决从地球同步转移轨道到月球极轨道的全程正向转移问题。
keywords: 双角色网络, Dual-Actor Network, 轨道力学, 最优控制, 非线性动力学
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 双角色网络（Dual-Actor Network）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 双角色网络详解 | 术语定义
  description: 一种双网络结构，分别为地心惯性坐标系和月心惯性坐标系的Lyapunov控制器输出权重和效能阈值，解决从地球同步转移轨道到月球极轨道的全程正向转移问题。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 双角色网络详解 | 术语定义
  description: 一种双网络结构，分别为地心惯性坐标系和月心惯性坐标系的Lyapunov控制器输出权重和效能阈值，解决从地球同步转移轨道到月球极轨道的全程正向转移问题。
  image: /logo.png
permalink: /glossary/dynamics/foundations/dual-actor-network/
---

# 双角色网络（Dual-Actor Network）

## 定义

双角色网络是强化学习框架中的一种双网络结构，两个角色网络分别在地心惯性坐标系和月心惯性坐标系下工作，各自为本坐标系内的一组 Lyapunov 反馈控制律输出加权系数，并给出效能阈值来决定何时从地心段切换到月心段，用来求解从地球同步转移轨道到月球极轨道的低推力全程正向转移 \cite{holtReinforcedLyapunovControllers2024}。

## 物理机制与工程价值

低推力地月转移的推力近乎连续、控制能力有限，三体动力学又带有混沌特性，直接求解最优控制问题计算量很大。Lyapunov 控制律用一组类能量函数作反馈，由当前状态就能算出推力方向，计算代价低，但单条控制律只在有限区域内有效。双角色网络让每个角色网络按当前状态输出各控制律的权重，合成出一个在整套坐标系内都有效的控制律，效能阈值判断合成律是否仍能保证 Lyapunov 函数单调下降，不能时就切换到另一套网络。

切换不依赖预先给定的拼接点，而是用自适应拼接距离判断，轨迹可以从地球同步转移轨道一路正向传播到月球极轨道。训练时对初始几何做充分探索，训练好的策略分别对应时间最优与燃料最优两类转移，蒙特卡洛分析表明转移对扰动有一定鲁棒性。这种反馈形式的次优解适合做可行性研究和后续优化方法的初值，也有潜力作为低推力地月转移的在线制导基础，需要与月球交会时再引入相位调整。

## 相关概念

- 偏转角（Deflection Angle）
- [时间最优转移（Time-Optimal Transfer）](/glossary/dynamics/optimal-control/fuel-optimal/)
- [双程测距求和组合（Summation Combination of Dual One-Way Ranging）](/glossary/navigation/bidirectional-inter-satellite-ranging/)
- 地图投影（Map Projection）
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [李雅普诺夫稳定性（Lyapunov Stability）](/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
