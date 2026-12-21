---
title: 自然绕飞（Natural surrounding fly）
description: DRO编队中绕飞航天器不进行轨道机动，仅依靠自然动力学环绕目标航天器飞行的相对运动模式。相对距离和速度呈周期性变化，周期与DRO绕月周期相同。
keywords: 自然绕飞, Natural surrounding fly
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 自然绕飞（Natural surrounding fly）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 自然绕飞详解 | 术语定义
  description: DRO编队中绕飞航天器不进行轨道机动，仅依靠自然动力学环绕目标航天器飞行的相对运动模式。相对距离和速度呈周期性变化，周期与DRO绕月周期相同。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 自然绕飞详解 | 术语定义
  description: DRO编队中绕飞航天器不进行轨道机动，仅依靠自然动力学环绕目标航天器飞行的相对运动模式。相对距离和速度呈周期性变化，周期与DRO绕月周期相同。
  image: /logo.png
permalink: /glossary/dynamics/foundations/natural-surrounding-fly/
---

# 自然绕飞（Natural surrounding fly）

## 定义

自然绕飞是远距离逆行轨道编队中的一种相对运动模式，绕飞航天器不做轨道机动，只依靠自然动力学环绕目标航天器飞行，相对距离和相对速度周期性变化，周期与 DRO 绕月周期相同 \cite{ZhangRuYueDiYueKongJianDROJinJuChiBianDuiXingJianCeLiangXiangDuiDingGui2025}。

## 物理机制与工程价值

沿周期性 DRO 线性化的相对运动方程是周期系数的线性系统，其解可以按 Floquet 理论分解为若干模态。DRO 在地月系统中长期稳定，相对运动的单值矩阵特征乘子都在单位圆附近，相对轨迹有界。其中与 DRO 周期相同的自然周期模态在一个周期后闭合，形成一条围绕目标航天器的闭合相对轨迹，其余模态带有不同频率，叠加后成为拟周期的绕飞。

因为不需要推力，自然绕飞是 DRO 编队里最省推进剂的相对构型，适合长期伴随飞行、分布式观测和星间测量试验。相对距离周期变化使星间测距和光学测角的观测几何随时间改变，这种变化提高了相对定轨的可观测性，是 DRO 近距离编队相对定轨方案利用的观测条件。绕飞的尺度由初始相对状态决定，设计时用解析的有界相对运动解挑选初始条件，再在高保真模型里修正。

## 相关概念

- 聚类聚合（Cluster Aggregation）
- [伪谱法（Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [再参数化有界解（Reparameterized bounded solution）](/glossary/dynamics/foundations/reparameterized-bounded-solution/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [航天器编队飞行（Spacecraft Formation Flying）](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
