---
title: 阿诺德环面（Arnold Tori）
description: 近可积哈密顿系统中在 KAM 定理下存活的不变环面，承载准周期运动，是平动点附近准周期轨道的数学基础。
keywords: 阿诺德环面, Arnold Tori, 轨道动力学, 轨道优化, 非线性动力学
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 阿诺德环面（Arnold Tori）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 阿诺德环面详解 | 术语定义
  description: 近可积哈密顿系统中在 KAM 定理下存活的不变环面，承载准周期运动，是平动点附近准周期轨道的数学基础。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 阿诺德环面详解 | 术语定义
  description: 近可积哈密顿系统中在 KAM 定理下存活的不变环面，承载准周期运动，是平动点附近准周期轨道的数学基础。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/arnold-tori/
---

## 定义

阿诺德环面是近可积哈密顿系统中的不变环面，由 KAM 定理保证在小摄动下大多数非共振环面不会消失，只是发生微小形变。环面上的运动是多个频率的准周期运动，频率之比与有理数保持足够距离时环面稳定，接近共振的环面则分裂为岛屿与混沌层。阿诺德在证明 KAM 定理时给出的环面存活条件与环面间的缓慢扩散（阿诺德扩散）是这一概念的核心 \cite{marchalThreebodyProblem1990}。

## 物理机制与工程价值

在圆型限制性三体问题中，L4、L5 附近与共线平动点附近的中心方向都存在环面族：Lissajous 轨道与准晕轨道就是环面上的准周期运动，晕轨道族是环面退化为周期轨道的情形。地月工程的用途有两方面：一是平动点轨道的长期稳定性判断，目标轨道若落在存活环面附近，轨道维持的频率可以降低；二是四体或星历模型中的摄动分析，太阳的周期摄动使系统成为近可积系统，KAM 与 Nekhoroshev 理论给出轨道漂移的上界，为轨道寿命估计提供依据。

## 相关概念

- [模态分解（Modal Decomposition）](/glossary/dynamics/foundations/modal-decomposition/)
- 希尔球半径（Hill Sphere Radius）
- [伪谱凸优化（Pseudospectral Convex Optimization）](/glossary/dynamics/optimal-control/pseudospectral-convex-optimization/)
- [庞加莱映射表示（Poincaré Map Representation）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [最小范数靶点法（Minimum Norm Targeting）](/glossary/dynamics/numerical-methods/differential-correction/)
- [克比方法（Kozai Method）](/glossary/dynamics/foundations/kozai-method/)
- [李萨如轨道（Lissajous Orbit）](/glossary/orbits/lissajous-orbit/)
- [拟晕轨道（Quasi-Halo Orbit）](/glossary/orbits/quasi-halo-orbit/)
