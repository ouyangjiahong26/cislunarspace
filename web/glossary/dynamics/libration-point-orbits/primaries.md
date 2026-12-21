---
title: 主天体（Primaries）
description: 限制性三体问题中两个做圆轨道运动的大质量天体。较大者记为m₁，较小者记为m₂，第三天体质量m₃远小于两者。
keywords: 主天体, Primaries, 轨道设计, 最优控制, 动力学建模, 脉冲机动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 主天体（Primaries）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 主天体详解 | 术语定义
  description: 限制性三体问题中两个做圆轨道运动的大质量天体。较大者记为m₁，较小者记为m₂，第三天体质量m₃远小于两者。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 主天体详解 | 术语定义
  description: 限制性三体问题中两个做圆轨道运动的大质量天体。较大者记为m₁，较小者记为m₂，第三天体质量m₃远小于两者。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/primaries/
---

# 主天体（Primaries）

## 定义

主天体是限制性三体问题中两个做圆轨道运动的大质量天体，较大者记为 m₁，较小者记为 m₂，第三天体质量 m₃ 远小于两者，因而不影响主天体的运动 \cite{szebehelyTheoryOrbitRestricted1967}。

## 物理机制与工程价值

主天体围绕共同质心以同一角速度公转，通常把主天体间距、总质量和角速度归一化，运动方程里只剩质量比一个参数，五个平动点的位置、Hill 区域的形状和周期轨道族的稳定性都由它决定。地月系统的主天体是地球与月球，日地系统的主天体是太阳与地球，选哪一对主天体实际上就是选哪一种三体模型：地月平动点轨道以地球和月球为主天体，日地 L2 附近的观测轨道以太阳和地球为主天体，要同时考虑太阳对地月空间的影响就得引入第三个大天体，进入双圆或四体模型。

工程上，主天体的选择决定了旋转坐标系的指向、归一化常数以及无量纲结果换算回物理量的方式，也决定了平动点附近的不稳定程度，从而影响轨道保持代价和转移时间尺度。主天体轨道偏心率、月球轨道倾角等偏离圆型假设的因素，则在星历模型中作为摄动处理 \cite{gomezDynamicsMissionDesign2001Vol1}。

## 相关概念

- [对偶控制变换（Adjoint-Control Transformation）](/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- [Lyapunov轨道（Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- 状态转移矩阵（State Transition Matrix）
- [圆形限制性三体问题（Circular Restricted Three-Body Problem）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [平动点（Libration Point / Lagrange Point）](/glossary/dynamics/libration-point-orbits/libration-point/)
- [双圆限制性四体问题（Bicircular Restricted Four-Body Problem, BCR4BP）](/glossary/dynamics/libration-point-orbits/bcr4bp/)
- [日地系统（Sun-Earth System）](/glossary/orbits/sun-earth-system/)
