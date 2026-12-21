---
title: 标称转移（Nominal Transfer）
description: 在圆型限制性三体问题或星历模型中按名义参数设计出的基准转移轨道，作为飞行中导航修正与制导的参考。
keywords: 标称转移, Nominal Transfer, 轨道设计, 轨道转移, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 标称转移（Nominal Transfer）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 标称转移详解 | 术语定义
  description: 在圆型限制性三体问题或星历模型中按名义参数设计出的基准转移轨道，作为飞行中导航修正与制导的参考。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 标称转移详解 | 术语定义
  description: 在圆型限制性三体问题或星历模型中按名义参数设计出的基准转移轨道，作为飞行中导航修正与制导的参考。
  image: /logo.png
permalink: /glossary/orbits/nominal-transfer/
---

## 定义

标称转移是在标称模型（圆型限制性三体问题、双三体拼接或高精度星历）与名义设计参数下求得的基准转移轨道，航天器理论上沿其飞行，实际的导航误差、推力偏差与模型误差由飞行中的修正机动和闭环制导消除。在地月空间，标称转移通常先用流形拼接或 Lambert 型脉冲解给出粗解，再用微分修正把端点条件与连续性约束收敛到零，最后过渡到星历模型 \cite{guzzettiRapidTrajectoryDesign2016}。

## 物理机制与工程价值

标称转移的作用是把两点边值问题的解固定为一条可飞行的参考。设计参数包括出发与到达端的轨道、雅可比常数或能量、出发相位与飞行时间，这些参数的连续变化形成转移族，标称解对参数的偏导数即转移族曲线的切向，用于评估发射窗口与插入机动的敏感度。飞行中把实测状态与标称状态之差输入制导律，得到修正脉冲，因此标称解的精度直接决定修正机动的规模。低能转移的标称解还依赖日地月相位，相位漂移会使可用窗口每月只有数天，这也是标称轨道必须与发射窗口联合设计的原因。

## 相关概念

- 周期轨道（Periodic Orbit）
- 平动点轨道（Libration Point Orbit）
- 轨道转移（Orbit Transfer）
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [标称轨道（Nominal Orbit）](/glossary/orbits/nominal-orbit/)
