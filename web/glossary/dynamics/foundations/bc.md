---
title: 弹道系数（Ballistic Coefficient）
description: 描述航天器对大气阻力敏感程度的物理量，定义为质量与迎风截面积和阻力系数乘积之比，比值越大阻力影响越小。
keywords: 弹道系数, Ballistic Coefficient, BC, 轨道动力学, 姿态控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 弹道系数（Ballistic Coefficient）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 弹道系数详解 | 术语定义
  description: 描述航天器对大气阻力敏感程度的物理量，定义为质量与迎风截面积和阻力系数乘积之比，比值越大阻力影响越小。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 弹道系数详解 | 术语定义
  description: 描述航天器对大气阻力敏感程度的物理量，定义为质量与迎风截面积和阻力系数乘积之比，比值越大阻力影响越小。
  image: /logo.png
permalink: /glossary/dynamics/foundations/bc/
---

# 弹道系数（Ballistic Coefficient）

## 定义

弹道系数是描述航天器对大气阻力敏感程度的物理量，定义为航天器质量与迎风截面积和阻力系数乘积之比，比值越大，同样的大气密度下阻力引起的速度变化越小 \cite{pesceModernSpacecraftGuidance2023}。

## 物理机制与工程价值

阻力加速度等于大气密度、速度平方、阻力系数与截面积四者的乘积的一半除以质量，弹道系数正好是这些量重新组合后的结果，阻力加速度因此可以写成密度与速度平方乘积的一半再除以弹道系数。给定高度和速度，弹道系数单独决定了轨道半长轴衰减的快慢，也决定了轨道预报对密度模型误差的放大倍数。阻力系数随迎角、马赫数和气体状态变化，高保真的几何与阻力系数建模可以减小这一项的不确定性 \cite{mclaughlinPrecisionOrbitderivedAtmospheric2021}。

在地月空间任务里，大气阻力只出现在进出地球的两端。低推力探测器从近地轨道起航时要在大气层边缘绕行许多圈，阻力与推力处于同一量级，弹道系数不准确会让螺旋上升段的半长轴预测偏离，直接影响推进剂预算。月球返回的再入段和跳跃式再入也依赖弹道系数确定过载、热流与再入走廊。解体碎片的弹道系数分布很宽，是判断哪些碎片会较快再入大气、哪些长期滞留的依据。

## 相关概念

- [限制性三体问题（Restricted Three-Body Problem）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [KAM定理（KAM Theorem）](/glossary/dynamics/libration-point-orbits/kam-theory/)
- 希尔-克洛塞-威尔特希尔方程（Hill Clohessy Wiltshire Equations）
- 状态转移函数（State Transition Function）
- [面积质量比（Area-to-Mass Ratio）](/glossary/dynamics/foundations/w/)
- [大气阻力摄动（Atmospheric Drag Perturbation）](/glossary/dynamics/perturbation-models/atmospheric-drag/)
- [轨道摄动（Orbital Perturbations）](/glossary/fundamentals/orbital-perturbations/)
