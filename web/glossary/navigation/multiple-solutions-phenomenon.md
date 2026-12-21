---
title: 多解现象（Multiple Solutions Phenomenon）
description: 在地月空间初轨确定中，基于三次光学观测和圆型限制性三体问题动力学，初始轨道确定问题最多可获得四个解，而非二体问题中的三个。
keywords: 多解现象, Multiple Solutions Phenomenon, 自主导航, 星间测距, 轨道确定
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 多解现象（Multiple Solutions Phenomenon）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 多解现象详解 | 术语定义
  description: 在地月空间初轨确定中，基于三次光学观测和圆型限制性三体问题动力学，初始轨道确定问题最多可获得四个解，而非二体问题中的三个。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 多解现象详解 | 术语定义
  description: 在地月空间初轨确定中，基于三次光学观测和圆型限制性三体问题动力学，初始轨道确定问题最多可获得四个解，而非二体问题中的三个。
  image: /logo.png
permalink: /glossary/navigation/multiple-solutions-phenomenon/
related:
  - ref: dynamics/foundations/laplace-method
    relation: related
---

# 多解现象（Multiple Solutions Phenomenon）

## 定义

多解现象指在地月空间初轨确定中，基于三次光学观测并以圆型限制性三体问题为动力学模型时，初轨确定问题最多可以得到四个解，而不是二体问题中的三个 \cite{liuMultipleSolutionsInitial2025}。

## 物理机制与工程价值

光学观测只给出目标的方向，不给出距离，三次观测对应三个未知距离。动力学模型把三个时刻的状态联系起来，要求它们能由同一条轨道外推得到，这一相容性条件消去其他未知量后化为一个只含单个距离未知量的多项式方程，实根个数就是候选轨道数。二体问题中经典的高斯方法得到八次方程，实根最多三个。换成圆型限制性三体问题后，动力学中多了月球引力以及旋转坐标系下的科氏项与离心项，消元后多项式的形式改变，实根最多可达四个。因此同一组观测可能对应四条互不相同的轨道，它们在观测方向上一致，只是距离不同。工程上，初轨确定算法必须枚举所有实根并对每条候选轨道做最小二乘改进，再用后续观测或距离数据排除错误解，否则会把目标编目到错误轨道上。地月空间目标的光学监视弧段短、距离远、动力学复杂，多解现象更容易出现。多假设方法把每条候选轨道作为独立假设并行跟踪，用新观测逐步淘汰不一致的假设，是处理短弧纯角度定轨中多解问题的常用手段 \cite{baduraMultihypothesisApproachAnglesonly2026}。

## 相关概念

- 链路自主行星际卫星轨道导航（Linked, Autonomous, Interplanetary Satellite Orbit Navigation, LiAISON）
- 自由空间损耗（Free Space Loss）
- 绕飞段（Flyby Phase）
- 求和线性组合（Sum Linear Combination）
- [拉普拉斯方法（Laplace Method）](/glossary/dynamics/foundations/laplace-method/)
- [极短弧（Very Short Arc）](/glossary/navigation/very-short-arc/)
- [纯角度定轨（Angles-Only Orbit Determination）](/glossary/navigation/angles-only-orbit-determination/)
- [圆形限制性三体问题（Circular Restricted Three-Body Problem, CR3BP）](/glossary/dynamics/libration-point-orbits/cr3bp/)
