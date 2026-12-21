---
title: 观测星座（Observation Constellation）
description: 针对特定观测目标设计的星座，如用于地球极区或月球南极观测的星座，利用靠近观测目标的轨道（如苜蓿叶形轨道、L2垂直Lyapunov轨道）实现持续覆盖。
keywords: 观测星座, Observation Constellation, 天文观测, 射电天文, 光学导航
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 观测星座（Observation Constellation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 观测星座详解 | 术语定义
  description: 针对特定观测目标设计的星座，如用于地球极区或月球南极观测的星座，利用靠近观测目标的轨道（如苜蓿叶形轨道、L2垂直Lyapunov轨道）实现持续覆盖。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 观测星座详解 | 术语定义
  description: 针对特定观测目标设计的星座，如用于地球极区或月球南极观测的星座，利用靠近观测目标的轨道（如苜蓿叶形轨道、L2垂直Lyapunov轨道）实现持续覆盖。
  image: /logo.png
permalink: /glossary/observation/observation-constellation/
---

# 观测星座（Observation Constellation）

## 定义

观测星座是为特定观测目标设计的多航天器组合，例如用于地球极区或月球南极观测的星座。它利用靠近观测目标的多体轨道，如苜蓿叶形轨道、地月 L2 垂直 Lyapunov 轨道，实现对目标的持续覆盖 \cite{heReviewCislunarConstellation2026}。

## 物理机制与工程价值

单颗航天器的可见时间受轨道几何限制：目标被遮挡、距离过远或超出视场时都会出现覆盖间隙。观测星座用多颗航天器的相位与轨道族互补来消除间隙，用基线获得角度交会或三角定位的几何，用冗余应对单点失效。设计变量包括卫星数量、各星所处轨道族与振幅、相位分布和载荷视场，评价指标是覆盖时间百分比、最大间隙时长、访问频次和距离或分辨率。

地月空间观测星座的特点是用多体动力学轨道贴近目标。地球极区和月球南极从近地轨道或低月轨道都难以长期注视，而在平动点附近运行的航天器可以长时间停留在目标上空：地月 L2 的垂直 Lyapunov 轨道从月球背面一侧俯视月球南极，是月球南极覆盖研究的典型轨道，苜蓿叶形轨道则是另一类因形似苜蓿叶而得名的近目标周期轨道 \cite{grebowMultibodyOrbitArchitectures2008}。平动点轨道大多不稳定，星座设计必须同时计入轨道保持代价和相位控制。地月空间星座设计的综合评述表明，星座优化的核心正是覆盖、几何与保持成本之间的折中 \cite{heReviewCislunarConstellation2026}。

## 相关概念

- [月基低频射电天文观测（Lunar-Based Low-Frequency Radio Astronomy）](/glossary/observation/lunar-based-low-frequency-radio-astronomy/)
- [Kordylewski云（Kordylewski Clouds）](/glossary/observation/kordylewski-clouds/)
- 视场角（Field of View）
- 观测精度（Observation Accuracy）
- [垂直Lyapunov轨道族（Vertical Lyapunov Orbit）](/glossary/dynamics/libration-point-orbits/vertical-lyapunov-orbit/)
- [Lyapunov 轨道（Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- [地月空间域感知（Cislunar Domain Awareness）](/glossary/observation/cda/)
