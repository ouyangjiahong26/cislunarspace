---
title: 椭圆线性化相对运动方程（ELERM）
description: 在椭圆限制性三体问题框架下线性化得到的相对运动方程，时变系数依赖于目标航天器运动。
keywords: 椭圆线性化相对运动方程, ELERM, Elliptic Linearized Equations of Relative Motion, 轨道力学, 动力学, 控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 椭圆线性化相对运动方程（ELERM）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 椭圆线性化相对运动方程详解 | 术语定义
  description: 在椭圆限制性三体问题框架下线性化得到的相对运动方程，时变系数依赖于目标航天器运动。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 椭圆线性化相对运动方程详解 | 术语定义
  description: 在椭圆限制性三体问题框架下线性化得到的相对运动方程，时变系数依赖于目标航天器运动。
  image: /logo.png
permalink: /glossary/dynamics/relative-guidance-control/elliptic-linearized-equations-of-relative-motion/
---

# 椭圆线性化相对运动方程（ELERM）

## 定义

椭圆线性化相对运动方程（Elliptic Linearized Equations of Relative Motion，ELERM）是在椭圆限制性三体问题框架下，把追踪航天器相对于目标航天器的运动方程围绕目标轨道线性化而得到的线性时变方程组。它的系数随时间变化，并且依赖于目标航天器的运动，因此只在给出目标轨道后才能使用\cite{cuevasdelvalleRelativeDynamicsModern2022}。

## 物理机制与工程价值

把两个航天器在限制性三体问题中的引力加速度差按相对位置展开并只保留一阶项，就得到 ELERM。方程由三部分组成：目标轨道处引力对位置的偏导数构成的潮汐项，旋转坐标系的科氏项与离心项，以及目标轨道本身的加速度残差构成的已知强迫项。椭圆限制性三体问题里主天体间距和角速度都随真近点角变化，所以这些系数是时间的周期函数，方程不是常系数的，不能用特征值分解模态，相对运动的演化要用状态转移矩阵描述。

ELERM 用于平动点轨道附近的交会与编队设计：目标在平动点轨道上运行，追踪航天器从几公里到几十公里外接近，用线性方程可以快速评估给定初始相对状态在若干圈后的相对位置，据此选择脉冲时刻和幅值，也可以作为线性二次调节器的模型。与圆型限制性三体问题下的线性化方程相比，它保留了月球轨道偏心率引起的周期变化，对跨越多个主天体周期的长弧段更准确。限制是线性化只在相对距离远小于目标到主天体距离时成立，系数时变也使解析解难以得到。

## 相关概念

- [相对运动（Relative Motion）](/glossary/dynamics/relative-guidance-control/relative-motion/)
- [圆型非线性相对运动方程（Circular Non-linear Equations of Relative Motion, CNERM）](/glossary/dynamics/relative-guidance-control/cnerm/)
- [椭圆限制性三体问题（Elliptic Restricted Three-Body Problem）](/glossary/dynamics/libration-point-orbits/er3bp/)
- [平面圆形限制性三体问题（Planar Circular Restricted Three-Body Problem, PCRTBP）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [蒙特卡洛轨迹打靶法（Monte Carlo Trajectory Shooting, MCTS）](/glossary/dynamics/numerical-methods/mcts/)
- 有动力月球借力（Powered Lunar Flyby, PLF）
- 插入速度增量（Insertion Delta-V）
