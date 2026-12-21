---
title: 阿诺德扩散（Arnold Diffusion）
description: 高维近可积哈密顿系统中沿不稳定流形链缓慢穿越能量面的机制，使轨道在很长的时间尺度上发生漂移。
keywords: 阿诺德扩散, Arnold Diffusion
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 阿诺德扩散（Arnold Diffusion）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 阿诺德扩散详解 | 术语定义
  description: 高维近可积哈密顿系统中沿不稳定流形链缓慢穿越能量面的机制，使轨道在很长的时间尺度上发生漂移。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 阿诺德扩散详解 | 术语定义
  description: 高维近可积哈密顿系统中沿不稳定流形链缓慢穿越能量面的机制，使轨道在很长的时间尺度上发生漂移。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/arnold-diffusion/
---

## 定义

阿诺德扩散是阿诺德在 1964 年构造的机制：在自由度不少于三个的近可积哈密顿系统中，共振环面之间的不稳定流形形成异宿链，轨道沿这条链可以在作用量空间中缓慢移动，穿过 KAM 环面之间的薄层，导致能量随时间漂移。漂移速率极慢，通常随摄动量 $\varepsilon$ 按 $\exp(-\text{const}/\varepsilon^{a})$ 衰减 \cite{marchalThreebodyProblem1990}。

## 物理机制与工程价值

Nekhoroshev 理论给出作用量在指数长时间内几乎不变的估计，而阿诺德扩散说明这种不变最终会被打破，两者界定了轨道长期行为的预测时限。在限制性三体问题中，自由度为二时不存在阿诺德扩散，加入第三个天体或非自治项后自由度升高，平动点附近的轨道可能通过共振链缓慢漂移。工程上它解释了平动点轨道在长期演化中的缓慢漂移与混沌区内的慢速逃逸，为轨道寿命评估与轨道维持频率的确定提供理论依据。

## 相关概念

- [航迹角γ（Flight-Path Angle）](/glossary/dynamics/foundations/flight-path-angle/)
- [球谐函数模型（Spherical Harmonic Model）](/glossary/dynamics/perturbation-models/spherical-harmonic-model/)
- 星历模型（Ephemeris Model）
- [人工平动点（Artificial Libration Point）](/glossary/dynamics/libration-point-orbits/artificial-libration-point/)
- [阿诺德环面（Arnold Tori）](/glossary/dynamics/libration-point-orbits/arnold-tori/)
- [黏附区（Sticky Region）](/glossary/dynamics/libration-point-orbits/sticky-region/)
- [克比方法（Kozai Method）](/glossary/dynamics/foundations/kozai-method/)
