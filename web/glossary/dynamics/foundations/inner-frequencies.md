---
title: 内部频率（Inner Frequencies）
description: 三角平动点附近运动的固有频率，包括短周期、长周期和垂直方向振动模式，是对圆型限制性三体问题周期模式的一般化推广。
keywords: 内部频率, Inner Frequencies, 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 内部频率（Inner Frequencies）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 内部频率详解 | 术语定义
  description: 三角平动点附近运动的固有频率，包括短周期、长周期和垂直方向振动模式，是对圆型限制性三体问题周期模式的一般化推广。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 内部频率详解 | 术语定义
  description: 三角平动点附近运动的固有频率，包括短周期、长周期和垂直方向振动模式，是对圆型限制性三体问题周期模式的一般化推广。
  image: /logo.png
permalink: /glossary/dynamics/foundations/inner-frequencies/
---

# 内部频率（Inner Frequencies）

## 定义

内部频率是三角平动点 L4 与 L5 附近线性化运动的固有频率，包括面内的短周期频率、长周期频率和垂直于轨道面的振动频率，是对圆型限制性三体问题周期模式在更一般模型下的推广 \cite{gomezDynamicsMissionDesign2001Vol2}。

## 物理机制与工程价值

在旋转坐标系下把运动方程在三角平动点附近线性化，面内运动与垂直方向解耦。当质量比小于临界值时特征根全是纯虚数，面内有两对、垂直方向一对，分别对应短周期、长周期和垂直振动。垂直频率在线性阶恰好等于两个主天体的公转角速度，短周期与长周期频率之比一般是无理数，所以通解是准周期的，只在特殊质量比下出现共振。

非线性阶上这些频率会随振幅变化，在半解析展开里要当作待定量逐阶调整，才能得到真正的周期或拟周期轨道，内部频率一词指的正是这些经调整后的频率。地月系统的质量比远小于临界值，L4 与 L5 附近运动稳定，周期和拟周期轨道族可以围绕它们构造，再作为微分修正的初值过渡到星历模型。内部频率还决定了轨道周期与振幅之间的关系，用于编队几何设计、相位分析和交会时机估算，也是判断轨道对质量比变化是否敏感的依据。

## 相关概念

- [运行轨道库（Operational Orbit Library）](/glossary/orbits/operational-orbit-library/)
- [拟周期远距离逆行轨道（Quasi-Periodic Distant Retrograde Orbit, QPDRO）](/glossary/orbits/quasi-periodic-dro/)
- 推进制动返回（Propulsive Braking Return）
- [有价值区域（Valuable Region）](/glossary/observation/valuable-region/)
- [三角平动点（Triangular Libration Point）](/glossary/dynamics/libration-point-orbits/triangular-libration-point/)
- [三角平动点周期轨道族（Periodic Orbit Family at Triangular Libration Point）](/glossary/dynamics/libration-point-orbits/periodic-orbit-family-at-triangular-libration-point/)
- [L5（L5）](/glossary/dynamics/foundations/l5/)
