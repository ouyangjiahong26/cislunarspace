---
title: 拉格朗日-雅可比恒等式（Lagrange-Jacobi Identity）
description: 三体系统惯量矩的二阶导数等于两倍动能加势能的恒等式，是定性分析三体运动的基础。
keywords: 拉格朗日-雅可比恒等式, Lagrange-Jacobi Identity, 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 拉格朗日-雅可比恒等式（Lagrange-Jacobi Identity）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 拉格朗日-雅可比恒等式详解 | 术语定义
  description: 三体系统惯量矩的二阶导数等于两倍动能加势能的恒等式，是定性分析三体运动的基础。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 拉格朗日-雅可比恒等式详解 | 术语定义
  description: 三体系统惯量矩的二阶导数等于两倍动能加势能的恒等式，是定性分析三体运动的基础。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/lagrange-jacobi-identity/
---

## 定义

拉格朗日-雅可比恒等式把三体系统的惯量矩 $I=\tfrac{1}{2}\sum m_i r_i^2$（$r_i$ 为相对于系统质心的位置）与动能 $T$、势能 $V$ 联系起来：$\ddot{I}=2T+V=2E-V$，其中 $E=T+V$ 是总能量，$V$ 取负值。若惯量矩定义为 $\sum m_i r_i^2$，右端相应变为 $4T+2V$。恒等式由牛顿方程直接对惯量矩求两次导数得到，是三体问题定性理论的基础结果 \cite{marchalThreebodyProblem1990}。

## 物理机制与工程价值

由恒等式可得两个推论。当总能量 $E<0$ 时系统不可能解体：若 $I$ 无限增长，天体间距趋于无穷，$V$ 趋于零，恒等式迫使 $T$ 趋于 $E<0$，与 $T\ge 0$ 矛盾，因此 $I$ 有上界，运动被限制在有限区域内；当 $E>0$ 时惯量矩可以无限增长，系统可能解体。惯量矩的二阶导数还给出 virial 定理的平均形式 $2\langle T\rangle=-\langle V\rangle$。在地月系统的动力学分析中，恒等式用于判断三体构型的长时间行为、推导 Sundman 不等式，并为数值积分的一致性检查提供守恒量。

## 相关概念

- [地心天体参考框架（Geocentric Celestial Reference Frame）](/glossary/fundamentals/inertial-reference-frames/)
- [运行轨道库（Operational Orbit Library）](/glossary/orbits/operational-orbit-library/)
- [全局搜索（Global Search）](/glossary/fundamentals/global-search/)
- 姿态确定与控制系统（Attitude Determination and Control System）
- [拉格朗日稳定性（Lagrange Stability）](/glossary/dynamics/libration-point-orbits/lagrange-stability/)
- [保守系统（Conservative System）](/glossary/dynamics/foundations/conservative-system/)
- [雅可比积分（Jacobi Integral / Jacobi Constant）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
