---
title: 位置偏移补偿（Position Offset Compensation）
description: 由于第四级燃烧将拦截弹从目标点推开，Lambert制导提前引导至偏移瞄准点 R_offset = R_T − ΔR，以补偿燃烧产生的位置偏差。其中 ΔR 由燃烧时间和火箭方程积分求得。
keywords: 位置偏移补偿, Position Offset Compensation, 轨道动力学, 多体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 位置偏移补偿（Position Offset Compensation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 位置偏移补偿详解 | 术语定义
  description: 由于第四级燃烧将拦截弹从目标点推开，Lambert制导提前引导至偏移瞄准点 R_offset = R_T − ΔR，以补偿燃烧产生的位置偏差。其中 ΔR 由燃烧时间和火箭方程积分求得。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 位置偏移补偿详解 | 术语定义
  description: 由于第四级燃烧将拦截弹从目标点推开，Lambert制导提前引导至偏移瞄准点 R_offset = R_T − ΔR，以补偿燃烧产生的位置偏差。其中 ΔR 由燃烧时间和火箭方程积分求得。
  image: /logo.png
permalink: /glossary/dynamics/foundations/position-offset-compensation/
---

# 位置偏移补偿（Position Offset Compensation）

## 定义

位置偏移补偿是一种制导修正方法。由于第四级燃烧会把拦截弹从目标点推开，Lambert 制导提前引导拦截弹飞向偏移瞄准点 R_offset，它等于目标位置 R_T 减去预计偏差 ΔR，以补偿燃烧产生的位置偏差，ΔR 由燃烧时间和火箭方程积分求得 \cite{burnsLambertGuidanceRoutine2004}。

## 物理机制与工程价值

Lambert 制导假设机动是瞬时脉冲，燃烧结束时刻飞行器的位置不变、速度瞬时改变。实际燃烧持续一段时间，期间推力连续作用、重力也在作用，燃烧结束时的位置已经偏离脉冲假设下的位置，随后的弹道段从错误的位置出发，落点或交会点随之偏离目标。偏差的大小由燃烧期间的加速度对时间二次积分得到，速度随时间的变化由火箭方程给出，所以 ΔR 可以在燃烧前预先算出。

把瞄准点预先向相反方向移动 ΔR，燃烧结束时飞行器恰好位于原目标位置，并带着命中目标所需的速度，后续弹道段的落点误差因此被抵消。该方法和 Lambert 制导例程配合，使拦截弹在燃烧结束时与弹道目标的位置和速度相匹配。地月转移的入轨燃烧和月球着陆的动力下降段同样有燃烧时间不可忽略的问题，瞄准点偏置的思路可以用来补偿有限燃烧带来的位置偏移。

## 相关概念

- 平动点轨道（Libration Point Orbit）
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- 脉冲机动（Impulsive Maneuver）
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [Lambert 制导例程（Lambert Guidance Routine）](/glossary/dynamics/relative-guidance-control/lambert-guidance-routine/)
- [叉积控制（Cross-product Control）](/glossary/dynamics/foundations/cross-product-control/)
- [兰伯特问题（Lambert's Problem）](/glossary/fundamentals/lamberts-problem/)
