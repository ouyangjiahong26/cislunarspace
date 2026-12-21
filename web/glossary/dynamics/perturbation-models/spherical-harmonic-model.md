---
title: 球谐函数模型（Spherical Harmonic Model）
description: 用球谐函数级数表示天体引力位的模型，阶数决定空间分辨率，月球高阶模型用于低轨与着陆段。
keywords: 球谐函数模型, Spherical Harmonic Model
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 球谐函数模型（Spherical Harmonic Model）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 球谐函数模型详解 | 术语定义
  description: 用球谐函数级数表示天体引力位的模型，阶数决定空间分辨率，月球高阶模型用于低轨与着陆段。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 球谐函数模型详解 | 术语定义
  description: 用球谐函数级数表示天体引力位的模型，阶数决定空间分辨率，月球高阶模型用于低轨与着陆段。
  image: /logo.png
permalink: /glossary/dynamics/perturbation-models/spherical-harmonic-model/
---

## 定义

球谐函数模型把天体的引力位按球谐函数展开为 $U=\dfrac{GM}{r}\sum_{n=0}^{\infty}\sum_{m=0}^{n}\left(\dfrac{R}{r}\right)^n P_{nm}(\sin\phi)\left[C_{nm}\cos m\lambda+S_{nm}\sin m\lambda\right]$，其中 $R$ 为参考半径，$C_{nm}$ 与 $S_{nm}$ 为归一化系数，$P_{nm}$ 为连带勒让德函数。系数由卫星跟踪数据反演，月球重力场模型如 GL0660B 与 GRGM1200A 分别展开到 660 与 1200 阶 \cite{valladoFundamentalsAstrodynamicsApplications2022}。

## 物理机制与工程价值

阶数 $n$ 对应空间半波长 $\pi R/n$，阶数越高分辨率越高，所需的跟踪数据也越多。月面质量瘤使月球重力场在低阶就有显著异常，环月低轨的偏心率与近月点在几天内漂移，轨道设计必须用高阶模型评估寿命。着陆段与月面上升段的制导也要用高阶模型计算重力加速度。计算上高阶模型的求和代价大，星上常采用带截断的模型或查找表。系数不确定性是定轨的主要误差源之一，尤其在南极-艾特肯盆地等跟踪数据稀疏的区域。

## 相关概念

- [航迹角γ（Flight-Path Angle）](/glossary/dynamics/foundations/flight-path-angle/)
- 星历模型（Ephemeris Model）
- [人工平动点（Artificial Libration Point）](/glossary/dynamics/libration-point-orbits/artificial-libration-point/)
- 递归遗忘因子估计（Recursive Forgetting Factor Estimation）
- [真实力模型（Real Force Model）](/glossary/dynamics/perturbation-models/real-force-model/)
- [引力场模型（Gravity Field Model）](/glossary/fundamentals/gravity-field-model/)
- [摄动与力模型](/glossary/dynamics/perturbation-models/)
