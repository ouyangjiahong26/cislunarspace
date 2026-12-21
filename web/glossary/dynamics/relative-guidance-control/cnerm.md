---
title: 圆型非线性相对运动方程
description: 基于CR3BP假设的相对运动非线性方程组，忽略主天体的离心率效应。在远月点附近精度较好，误差在厘米级，可满足近程交会制导需求。
keywords: 圆型非线性相对运动方程, Circular Non-linear Equations of Relative Motion, CNERM, CNERM, 地月空间, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 圆型非线性相对运动方程
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 圆型非线性相对运动方程详解 | 术语定义
  description: 基于CR3BP假设的相对运动非线性方程组，忽略主天体的离心率效应。在远月点附近精度较好，误差在厘米级，可满足近程交会制导需求。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 圆型非线性相对运动方程详解 | 术语定义
  description: 基于CR3BP假设的相对运动非线性方程组，忽略主天体的离心率效应。在远月点附近精度较好，误差在厘米级，可满足近程交会制导需求。
  image: /logo.png
permalink: /glossary/dynamics/relative-guidance-control/cnerm/
---

# 圆型非线性相对运动方程

## 定义

圆型非线性相对运动方程（Circular Non-linear Equations of Relative Motion，CNERM）是基于圆型限制性三体问题假设、以追踪航天器相对目标航天器的位置和速度为状态变量直接写出的非线性方程组。它保留引力项的全部非线性，只忽略主天体轨道偏心率带来的时变效应。在远月点附近精度较好，误差在厘米级，可满足近程交会制导需求\cite{innocentiDynamicsControlAnalysis2022}。

## 物理机制与工程价值

在会合坐标系下分别写出追踪航天器与目标航天器在地球和月球引力以及旋转坐标系惯性项作用下的加速度，两者相减，并用目标位置加相对位置替换追踪位置，就得到 CNERM。与线性化方程不同，这里不做一阶截断，引力对相对位置的二阶和高阶依赖完整保留，相对距离较大时方程仍然成立。主天体沿圆轨道运动的假设使方程不显含时间，在会合坐标系中是自治的。远月点附近航天器离月球远，月球引力梯度小，相对运动的非线性项较弱，主要误差来自忽略月球轨道偏心率，数值验证的精度达到厘米量级。

CNERM 用于远距逆行轨道和近直线 Halo 轨道附近的近程交会制导：以它作为制导律里的预测模型，对给定的脉冲序列直接积分出相对状态的演化，从而求解脉冲幅值和方向。它比线性方程复杂，但不需要目标轨道的二阶偏导数，实现简单，相对距离在几十公里量级时比线性化模型更准。限制是它只在圆型限制性三体问题假设下成立，目标轨道离月球近或跨越近月点时偏心率的影响不可忽略，需要换用椭圆限制性三体问题下的方程或直接积分全非线性动力学。

## 相关概念

- [相对运动（Relative Motion）](/glossary/dynamics/relative-guidance-control/relative-motion/)
- [椭圆线性化相对运动方程（ELERM）](/glossary/dynamics/relative-guidance-control/elliptic-linearized-equations-of-relative-motion/)
- [多脉冲级联制导（Multi-Impulsive Staging Guidance, MISG）](/glossary/dynamics/relative-guidance-control/misg/)
- [平面圆形限制性三体问题（Planar Circular Restricted Three-Body Problem, PCRTBP）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- 利差点轨道（Libration Point Orbit）
- 状态转移矩阵（State Transition Matrix）
- 六自由度（Six-Degree-of-Freedom）
- [高斯伪谱法（Gauss Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
