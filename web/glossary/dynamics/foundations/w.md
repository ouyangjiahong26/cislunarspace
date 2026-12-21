---
title: 面积质量比（Area-to-Mass Ratio）
description: 碎片横截面积与质量之比，是决定太阳辐射压摄动大小的关键参数，也是解体模型的核心输出之一。碎片面积质量比分布跨越多个数量级。
keywords: 面积质量比, Area-to-Mass Ratio, w, 轨道动力学, 控制理论, 非线性控制, 最优控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 面积质量比（Area-to-Mass Ratio）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 面积质量比详解 | 术语定义
  description: 碎片横截面积与质量之比，是决定太阳辐射压摄动大小的关键参数，也是解体模型的核心输出之一。碎片面积质量比分布跨越多个数量级。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 面积质量比详解 | 术语定义
  description: 碎片横截面积与质量之比，是决定太阳辐射压摄动大小的关键参数，也是解体模型的核心输出之一。碎片面积质量比分布跨越多个数量级。
  image: /logo.png
permalink: /glossary/dynamics/foundations/w/
---

# 面积质量比（Area-to-Mass Ratio）

## 定义

面积质量比是碎片横截面积与质量之比，是决定太阳辐射压摄动大小的关键参数，也是解体模型的核心输出之一。解体碎片的面积质量比分布跨越多个数量级 \cite{aAnalysisAccidentalSpacecraft2023}。

## 物理机制与工程价值

太阳辐射压加速度与面积质量比成正比，与到太阳距离的平方成反比，还要乘上一个由表面反射特性决定的系数。地月空间没有大气，对小碎片来说太阳辐射压是最大的非引力摄动，面积质量比大的碎片，例如多层隔热材料碎片，半长轴和偏心率的漂移远快于实心碎片。解体模型按碎片尺寸分布给出面积质量比，而碎片翻滚使有效截面积随时间变化，这个参数在轨道确定中往往只能当作估计量。

碎片云的长期演化对面积质量比很敏感，在地球附近还要与 J2 和日月摄动一起考虑 \cite{casanovaLongtermEvolutionSpace2015}。在地月空间的解体事件分析中，按不同面积质量比分组传播碎片，可以判断哪些碎片会较快离开解体位置、哪些会滞留并威胁受保护区域，这是评估解体风险和制定碎片减缓措施的基础。轨道确定里面积质量比的误差直接转化为预报误差，因此解体碎片的轨道预测比完整航天器困难得多。

## 相关概念

- 有限时间收敛微分器（Finite-Time-Convergent Differentiator, FTCD）
- 规定性能控制（Prescribed Performance Control, PPC）
- 规定性能函数（Prescribed Performance Function, PPF）
- 终端滑模控制（Terminal Sliding Mode Control, TSMC）
- [碎片云演化（Debris Cloud Evolution）](/glossary/dynamics/foundations/debris-cloud-evolution/)
- [面质比（Surface-to-Mass Ratio）](/glossary/dynamics/foundations/surface-to-mass-ratio/)
- [弹道系数（Ballistic Coefficient）](/glossary/dynamics/foundations/bc/)
- [太阳辐射压摄动（Solar Radiation Pressure, SRP）](/glossary/dynamics/perturbation-models/srp/)
