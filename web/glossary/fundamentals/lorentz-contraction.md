---
title: 洛伦兹收缩（Lorentz Contraction）
description: GCRS与BCRS坐标转换中由两个参考系对时间的不同定义引起的相对论效应，使得坐标矢量在地球公转速度沿迹方向减小。对于地月平动点目标，该效应约为数米量级。
keywords: Lorentz Contraction, 坐标系, 洛伦兹收缩, 航天器, 轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 洛伦兹收缩（Lorentz Contraction）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 洛伦兹收缩详解 | 术语定义
  description: GCRS与BCRS坐标转换中由两个参考系对时间的不同定义引起的相对论效应，使得坐标矢量在地球公转速度沿迹方向减小。对于地月平动点目标，该效应约为数米量级。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 洛伦兹收缩详解 | 术语定义
  description: GCRS与BCRS坐标转换中由两个参考系对时间的不同定义引起的相对论效应，使得坐标矢量在地球公转速度沿迹方向减小。对于地月平动点目标，该效应约为数米量级。
  image: /logo.png
permalink: /glossary/fundamentals/lorentz-contraction/
---

# 洛伦兹收缩（Lorentz Contraction）

## 定义

洛伦兹收缩在这里指地心天球参考系（GCRS）与太阳系质心天球参考系（BCRS）坐标变换中，由两个参考系时间坐标定义不同引起的相对论效应：地心位置矢量在地球公转速度方向上的分量被乘以一个略偏离 1 的因子，坐标矢量沿该方向减小。对于地月平动点附近的目标，该效应约为数米量级 \cite{CaoJianFengShiKongCanKaoXiDuiDiYueGuanCeJianMoYuYingYongDeYingXiang2025a}。

## 物理机制与工程价值

BCRS 以太阳系质心为原点、以质心坐标时为时间坐标，GCRS 以地球质心为原点、以地心坐标时为时间坐标，两系之间用后牛顿变换联系。变换中除了平移和由外部引力场引起的项，还包含一个正比于地球公转速度与地心矢径的点乘、再沿公转速度方向投影的项，其系数与公转速度平方除以光速平方同量级。这一项只改变矢量沿速度方向的分量，相当于长度收缩在坐标上的表现：同一段距离在两个参考系里用不同的同时性定义量度，坐标长度不同。在地球到月球的距离上该因子累积为数米，与当前月球激光测距和高精度定轨的精度水平相当，因此地月平动点目标和月球探测器的星历计算必须完整保留这一项，否则会引入沿地球公转速度方向、随地球公转相位周期性变化的系统偏差。时间坐标与空间坐标的变换是同一个洛伦兹变换的不同分量，所以钟差建模与距离建模要使用同一套变换系数，时空参考系的理论给出了这些系数的完整形式 \cite{michaelsoffelShiKongCanKaoXi2015}。

## 相关概念

- 亚轨道（Suborbital）
- [相对运动最优控制（Optimal Relative Motion Control）](/glossary/dynamics/optimal-control/fuel-optimal/)
- 火箭分级（Rocket Staging）
- 叉乘矩阵（Cross-Product Matrix / Skew-Symmetric Matrix）
- [后牛顿参数（Post-Newtonian Parameter, gamma）](/glossary/fundamentals/gamma/)
- [引力光线偏折（Gravitational Light Deflection）](/glossary/fundamentals/gravitational-light-deflection/)
- [质心惯性坐标系（Barycentric Inertial Frame）](/glossary/navigation/barycentric-inertial-frame/)
- [高精度地月时空基准](/glossary/navigation/high-precision-cislunar-space-time-benchmark/)
