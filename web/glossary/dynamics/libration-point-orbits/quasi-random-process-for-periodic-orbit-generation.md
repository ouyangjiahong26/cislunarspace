---
title: 周期轨道生成拟随机法
description: 一种通过在旋转坐标系x轴上选取任意初始位置、调节y方向速度直到轨迹闭合的周期轨道发现方法。
keywords: 周期轨道生成拟随机法, Quasi-random Process for Periodic Orbit Generation, 轨道力学, 最优控制, 非线性动力学
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 周期轨道生成拟随机法
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 周期轨道生成拟随机法详解 | 术语定义
  description: 一种通过在旋转坐标系x轴上选取任意初始位置、调节y方向速度直到轨迹闭合的周期轨道发现方法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 周期轨道生成拟随机法详解 | 术语定义
  description: 一种通过在旋转坐标系x轴上选取任意初始位置、调节y方向速度直到轨迹闭合的周期轨道发现方法。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/quasi-random-process-for-periodic-orbit-generation/
---

# 周期轨道生成拟随机法

## 定义

周期轨道生成拟随机法是一种在旋转坐标系中按拟随机方式撒初值、再把轨迹修正到闭合的周期轨道发现方法：在 x 轴上任取一点作为初始位置，令初始速度只有 y 分量，调节这个速度直到轨迹在半个周期后再次垂直穿过 x 轴，从而得到一条对称周期轨道 \cite{wilmerPreliminaryInvestigationProposal2025}。

## 物理机制与工程价值

限制性三体问题中垂直穿过 x 轴的对称周期轨道，其初值只由一个位置坐标和一个速度分量决定，搜索空间比一般的六维初值空间小得多。每取一个 x 坐标，就以上述初值积分到下一次穿越 x 轴，把穿越时刻的 x 方向速度作为残差，用牛顿迭代修正 y 方向速度直到残差归零，再按对称性延拓得到整条轨道。与先给定初值再沿参数延拓轨道族的做法 \cite{zaborskyGeneratingSolutionsPeriodic2020} 不同，这里的初始位置是拟随机选取的，所以能在相空间各处同时找到周期轨道，而不限于已知族的邻域。

工程上，这种方法适合快速建立地月空间周期轨道候选库，为物流中转、停泊轨道和转移设计提供初始猜测 \cite{wilmerPreliminaryInvestigationProposal2025}。限制是只能找到与 x 轴垂直相交的对称平面轨道，非对称轨道和三维轨道需要另外的搜索策略，初值的分布也决定了找到的轨道在相空间里是否均匀。

## 相关概念

- 偏转角（Deflection Angle）
- [时间最优转移（Time-Optimal Transfer）](/glossary/dynamics/optimal-control/fuel-optimal/)
- [双程测距求和组合（Summation Combination of Dual One-Way Ranging）](/glossary/navigation/bidirectional-inter-satellite-ranging/)
- 地图投影（Map Projection）
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [周期轨道族（Periodic Orbit Family）](/glossary/orbits/periodic-orbit-family/)
- [数值延拓（Numerical Continuation）](/glossary/dynamics/numerical-methods/continuation/)
