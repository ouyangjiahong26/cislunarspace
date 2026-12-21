---
title: 潮汐捕获（Tidal Capture）
description: 第三天体进入主天体的引力影响范围并被其引力束缚的过程。在限制性三体问题中可通过势垒穿透实现。
keywords: 潮汐捕获, Tidal Capture, 轨道动力学, 多体问题, 摄动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 潮汐捕获（Tidal Capture）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 潮汐捕获详解 | 术语定义
  description: 第三天体进入主天体的引力影响范围并被其引力束缚的过程。在限制性三体问题中可通过势垒穿透实现。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 潮汐捕获详解 | 术语定义
  description: 第三天体进入主天体的引力影响范围并被其引力束缚的过程。在限制性三体问题中可通过势垒穿透实现。
  image: /logo.png
permalink: /glossary/dynamics/perturbation-models/tidal-capture/
---

# 潮汐捕获（Tidal Capture）

## 定义

潮汐捕获是第三天体进入主天体的引力影响范围并被其引力束缚的过程。在限制性三体问题中，第三天体进入主天体附近区域对应于穿越零速度曲面构成的势垒，即所谓势垒穿透 \cite{szebehelyTheoryOrbitRestricted1967}。

## 物理机制与工程价值

在保守的限制性三体问题里，第三天体的雅可比常数决定零速度曲面的拓扑：常数较高时曲面把主天体附近区域与外界隔开，降到平动点对应的临界值以下时颈部打开，天体得以进入。但雅可比常数守恒意味着颈部不会在天体进入后关闭，这种捕获只能是临时的，天体终将从同一颈部离开。要使捕获永久化必须改变能量，潮汐正是自然界中实现这一点的耗散机制：第三天体在主天体上激起的潮汐隆起滞后于引潮方向，在轨道运动与形变之间交换能量和角动量，使原本双曲线或临时捕获的轨道逐渐变为束缚轨道。地月系统的潮汐能量耗散及其对系统演化的作用是这一机制的经典案例 \cite{GaoBuXiChaoXiNengLiangHaoSanYuDiYueXiTongYanHua2020}。

在地月空间，潮汐捕获解释天然小天体如何被月球或地球临时乃至永久捕获，也给出了弹道捕获与低能转移的思想来源，即借助第三体摄动或微弱耗散以较低代价进入束缚轨道 \cite{belbrunoCaptureDynamicsChaotic2004}。航天器实际不依赖潮汐，而是用太阳摄动改变能量或用小脉冲关闭颈部。潮汐捕获的作用是给出捕获所需能量条件的物理参照。

## 相关概念

- 月球飞越法（Lunar Fly-by Method）
- 可达集（Reachability Set）
- 最大能量逃逸轨迹（Maximum-Energy Escape Trajectory）
- [拉普拉斯方法（Laplace Method）](/glossary/dynamics/foundations/laplace-method/)
- [弹道捕获（Ballistic Capture）](/glossary/dynamics/foundations/ballistic-capture/)
- [零速度曲面（Zero-Velocity Surface, ZVS）](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [影响球（Sphere of Influence, SOI）](/glossary/dynamics/foundations/soi/)
