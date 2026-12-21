---
title: 雅可比分解（Jacobi Decomposition）
description: 将三体问题分解为内轨道（两体约化质量运动）和外轨道（第三体相对质心运动）的分析方法，在质量比或距离比有利时，可近似为两个受摄开普勒运动。
keywords: 雅可比分解, Jacobi Decomposition, 动力学, 最优控制, 轨迹优化
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 雅可比分解（Jacobi Decomposition）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 雅可比分解详解 | 术语定义
  description: 将三体问题分解为内轨道（两体约化质量运动）和外轨道（第三体相对质心运动）的分析方法，在质量比或距离比有利时，可近似为两个受摄开普勒运动。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 雅可比分解详解 | 术语定义
  description: 将三体问题分解为内轨道（两体约化质量运动）和外轨道（第三体相对质心运动）的分析方法，在质量比或距离比有利时，可近似为两个受摄开普勒运动。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/jacobi-decomposition/
---

# 雅可比分解（Jacobi Decomposition）

## 定义

雅可比分解是三体问题的一种坐标与运动分解：用雅可比坐标把三个天体的运动拆成内轨道，即两个约化质量围绕其质心的二体运动，和外轨道，即第三体相对于前两者质心的运动。当质量比或距离比有利时，两者都可近似为受摄开普勒运动 \cite{marchalThreebodyProblem1990}。

## 物理机制与工程价值

雅可比坐标让动能矩阵对角化，内、外两段运动只在位能里互相耦合。若内轨道尺度远小于外轨道，或者第三体质量远小于另外两个，耦合项就可以当作小摄动，先用开普勒解描述每一段，再用平均法求出摄动引起的长期变化。地月空间的许多模型都是这种分解的产物：把地球与航天器看作内轨道、月球看作远处的第三体，就得到月球对近地轨道的第三体摄动和 Hill 问题的出发点。把地月系统看作内轨道、太阳看作外轨道，就是双圆与准双圆模型背后的分层图像。限制性三体问题则对应第三体质量趋于零的极限。

工程上，这种分解帮助我们判断在一段轨道上哪个天体应当作中心体、哪个天体作摄动体，决定力模型里需要保留哪些项，也为长期轨道演化和摄动分析中的平均化处理提供出发点。当内、外轨道尺度不可分离，例如航天器处于地月平动点附近时，分解失效，必须回到完整的三体模型。

## 相关概念

- 三体问题（Three-Body Problem）
- 最优控制（Optimal Control）
- 轨迹优化（Trajectory Optimization）
- [圆形限制性三体问题（Circular Restricted Three-Body Problem）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Hill 区域与 Hill 问题（Hill's Region & Hill Problem）](/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)
- [双圆限制性四体问题（Bicircular Restricted Four-Body Problem, BCR4BP）](/glossary/dynamics/libration-point-orbits/bcr4bp/)
- [第三体摄动（Third-Body Perturbation）](/glossary/dynamics/libration-point-orbits/third-body-perturbation/)
