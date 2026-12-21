---
title: 内部区间（Interior Interval）
description: 最优轨迹中状态约束处于非激活状态（即严格不等式成立）的子区间。在此区间内，约束对应的拉格朗日乘子为零，协态变量连续演化。
keywords: 内部区间, Interior Interval, 动力学, 最优控制, 轨迹优化
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 内部区间（Interior Interval）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 内部区间详解 | 术语定义
  description: 最优轨迹中状态约束处于非激活状态（即严格不等式成立）的子区间。在此区间内，约束对应的拉格朗日乘子为零，协态变量连续演化。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 内部区间详解 | 术语定义
  description: 最优轨迹中状态约束处于非激活状态（即严格不等式成立）的子区间。在此区间内，约束对应的拉格朗日乘子为零，协态变量连续演化。
  image: /logo.png
permalink: /glossary/dynamics/foundations/interior-interval/
---

# 内部区间（Interior Interval）

## 定义

内部区间是最优轨迹中状态约束不激活的子区间，即严格不等式成立的时间段。在这段区间内，约束对应的拉格朗日乘子为零，协态变量按无约束的协态方程连续演化 \cite{You2022}。

## 物理机制与工程价值

带状态约束的最优控制用间接法求解时，在约束边界上引入乘子乘以约束函数并并入哈密顿函数。约束不激活时互补松弛条件要求乘子为零，哈密顿函数退化为无约束形式，协态方程和控制条件与无约束问题相同。在进入约束的触点处协态一般发生跳跃，跳跃量与约束函数的梯度成正比，乘子在触点处含有脉冲，在约束边界上非负且分段连续，离开边界时再跳跃回来 \cite{hartlSurveyMaximumPrinciples1995}。

这种分段结构在航天问题中很常见，例如动力下降的下滑坡度约束、近地轨道的高度约束和低推力转移的近点半径下限约束。识别哪些弧段是内部区间可以缩小搜索空间：内部区间上协态连续，只需在触点处处理跳跃。间接法把触点时刻作为未知量，直接配点法把约束离散为不等式让求解器判断激活。月球动力下降是一个例子，燃料最优动力下降引入下滑坡度约束后推力幅值的子弧数会超过三段，内部区间与边界区间交替出现 \cite{You2022}。限制是触点处的跳跃使数值解对激活结构的猜测敏感，不同的初值可能收敛到不同的弧段结构。

## 相关概念

- [子弧（Subarc）](/glossary/dynamics/foundations/subarc/)
- [Weierstrass-Erdmann角点条件（Weierstrass-Erdmann Corner Conditions）](/glossary/dynamics/foundations/weierstrass-erdmann-corner-conditions/)
- [匹配条件（Matching Conditions）](/glossary/dynamics/foundations/matching-conditions/)
- [庞特里亚金极值原理（Pontryagin's Maximum Principle）](/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [间接法（Indirect Methods）](/glossary/dynamics/optimal-control/indirect-methods/)
- 三体问题（Three-Body Problem）
- 最优控制（Optimal Control）
- 轨迹优化（Trajectory Optimization）
