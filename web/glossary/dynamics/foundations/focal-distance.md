---
title: 焦点距（Focal Distance）
description: 描述共线平动点附近轨道几何的参数。
keywords: 焦点距, Focal Distance, 轨道动力学, 控制理论, 数值仿真
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 焦点距（Focal Distance）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 焦点距详解 | 术语定义
  description: 描述共线平动点附近轨道几何的参数。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 焦点距详解 | 术语定义
  description: 描述共线平动点附近轨道几何的参数。
  image: /logo.png
permalink: /glossary/dynamics/foundations/focal-distance/
---

# 焦点距（Focal Distance）

## 定义

焦点距是椭圆焦点到中心的距离，用来描述共线平动点附近轨道面内投影椭圆的几何。平动点附近的准周期轨道在一阶近似下的面内投影是以平动点为中心的椭圆，半长轴为 a、半短轴为 b 时，焦点距等于 a 平方减 b 平方的平方根 \cite{rossDynamicalSystemsThreebody2022}。

## 物理机制与工程价值

在共线平动点处线性化运动方程，面内解是两个耦合的简谐振动。x 方向振幅记为 A_x，y 方向振幅是 A_x 乘以一个只依赖质量参数和平动点位置的系数，因此面内轨迹是中心在平动点的椭圆，长轴与短轴方向固定。焦点距随振幅线性增长，离心率等于焦点距与半长轴之比，只由系数决定，与振幅无关。于是在给定平动点附近所有一阶面内椭圆形状相似，一个面内振幅就能确定投影椭圆的全部几何。

这一性质被用于平动点轨道的解析近似与几何约束。Richardson 三阶解和半解析理论都以面内振幅与面外振幅为参数，高阶项只让椭圆缓慢变形，焦点距仍是衡量面内拉伸程度的指标。设计李萨如轨道和晕轨道时，焦点距与轴比一起给出轨道在面内的包络，用来核对与月球的最小距离以及进出地球和月球阴影的时间。限制是当轨道偏离平动点较远或包含太阳引力、月球轨道偏心率等摄动时，一阶椭圆不再准确。

## 相关概念

- [Richardson三阶解析解](/glossary/dynamics/foundations/richardson-third-order-analytical-solution/)
- [椭圆轴比（Axis Ratio）](/glossary/dynamics/foundations/axis-ratio/)
- [辛结构与哈密顿正规形](/glossary/dynamics/foundations/hamiltonian-normal-form/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [李萨如轨道（Lissajous Orbit）](/glossary/orbits/lissajous-orbit/)
- [轨道摄动（Orbital Perturbations）](/glossary/fundamentals/orbital-perturbations/)
- [地月转移轨道设计要素（Cislunar Transfer Design Elements）](/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
- [航天器编队飞行（Spacecraft Formation Flying）](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
