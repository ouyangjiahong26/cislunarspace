---
title: 时间同步精度（Time Synchronization Accuracy）
description: 卫星间通过测距信号实现的时间对齐精度，本文研究表明基于DRO卫星的LiAISON系统可达到优于100纳秒的时间同步精度。
keywords: 时间同步精度, Time Synchronization Accuracy, 自主导航, 轨道确定, 测距
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 时间同步精度（Time Synchronization Accuracy）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 时间同步精度详解 | 术语定义
  description: 卫星间通过测距信号实现的时间对齐精度，本文研究表明基于DRO卫星的LiAISON系统可达到优于100纳秒的时间同步精度。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 时间同步精度详解 | 术语定义
  description: 卫星间通过测距信号实现的时间对齐精度，本文研究表明基于DRO卫星的LiAISON系统可达到优于100纳秒的时间同步精度。
  image: /logo.png
permalink: /glossary/navigation/time-synchronization-accuracy/
related:
  - ref: navigation/pnt
    relation: related
---

# 时间同步精度（Time Synchronization Accuracy）

## 定义

时间同步精度是卫星之间通过测距信号实现的时间对齐精度，通常用星间钟差的残差表示。基于远距离逆行轨道（DRO）卫星的[联络导航](/glossary/navigation/liaison-navigation/)（LiAISON）系统在考虑动力学模型误差和钟模型误差的条件下，可达到优于 100 纳秒的时间同步精度 \cite{wangJointNavigationPerformance2019}。

## 物理机制与工程价值

单程测距的观测量是几何距离与钟差引起的时延之和，要把钟差从距离中分离出来必须借助额外信息：双向对发测距通过两个方向的组合消去几何距离，直接得到钟差。单程链路则依赖轨道先验或动力学特性。LiAISON 把 DRO 卫星与地月空间其他轨道上的卫星组成一对，两种轨道的动力学差异使钟差误差与轨道误差在滤波器中的传播方式不同，联合定轨时二者可以分别估计，因此单程星间测距也能同时给出轨道和钟差，该研究也量化了动力学模型误差和钟模型误差的影响 \cite{wangJointNavigationPerformance2019}。地月空间导航系统的自主时间同步方案进一步把星间链路测距与星上钟模型结合，在不依赖地面站的前提下维持星座时间基准 \cite{tengAutonomousTimeSynchronization2025}。地月距离上双向时间传递的精度与稳定性研究则给出了链路层面可达到的水平 \cite{liuAccuracyStabilityStudy2025}。时间同步精度直接决定单程测距定位的用户测距误差，100 纳秒对应约 30 米的光程，所以它等同于导航系统的时间基准精度。影响精度的因素包括原子钟的稳定度、钟模型参数的估计精度、星间链路的测量噪声、天线时延标定，以及联合定轨的观测弧长和几何。提高时间同步精度依靠更好的星载钟、双向比对、更长的观测弧段和更合理的钟模型，这也是实现地月空间自主运行的前提。

## 相关概念

- [地心天体参考框架（Geocentric Celestial Reference Frame）](/glossary/fundamentals/inertial-reference-frames/)
- [运行轨道库（Operational Orbit Library）](/glossary/orbits/operational-orbit-library/)
- [全局搜索（Global Search）](/glossary/fundamentals/global-search/)
- 姿态确定与控制系统（Attitude Determination and Control System）
- [定位导航授时（PNT）](/glossary/navigation/pnt/)
- [高精度地月时空基准](/glossary/navigation/high-precision-cislunar-space-time-benchmark/)
- [联络导航（Liaison Navigation）](/glossary/navigation/liaison-navigation/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [双向对发星间测距（Bidirectional Inter-Satellite Ranging）](/glossary/navigation/bidirectional-inter-satellite-ranging/)
