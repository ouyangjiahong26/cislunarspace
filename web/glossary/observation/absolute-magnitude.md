---
title: 绝对星等（Absolute Magnitude, H）
description: 太阳系天体在日心距与地心距同为 1 AU、相位角为 0 时的 V 波段视星等，把不同距离与观测几何下的测光结果归算到统一标准。小行星的绝对星等与几何反照率联合决定直径，是尺寸估算与目标筛选的基础量。
keywords: 绝对星等, Absolute Magnitude, H, H 星等, 相位函数, 几何反照率, 小行星直径, 近地小行星, 光度模型
aliases:
  - 绝对星等
  - 绝对星等 H
  - H 星等
  - Absolute Magnitude
  - Absolute Magnitude H
  - H magnitude
author: 天疆说
date: 2026-11-22
lastUpdated: 2026-11-22
wechatShare:
  title: 绝对星等（H）详解
  desc: 标准几何下的 V 波段亮度，与几何反照率一起决定小天体直径。
  image: /logo.png
og:
  title: 绝对星等（H）详解 | 术语定义
  description: 太阳系天体在标准几何下的 V 波段视星等，与几何反照率联合决定直径，用于小行星尺寸估算与捕获目标筛选。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 绝对星等（H）详解 | 术语定义
  description: 太阳系天体在标准几何下的 V 波段视星等，与几何反照率联合决定直径，用于小行星尺寸估算与捕获目标筛选。
  image: /logo.png
permalink: /glossary/observation/absolute-magnitude/
related:
  - ref: observation/space-domain-awareness
    relation: related
---

# 绝对星等（Absolute Magnitude, H）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

绝对星等（Absolute Magnitude, H）是太阳系天体光度模型中的标准亮度量，定义为天体在日心距与地心距同为 1 AU、相位角为 0 时的 V 波段视星等\cite{bowellApplicationPhotometricModels1989}。实际观测到的视星等随日心距、地心距、观测几何变化，把亮度归算到这个统一几何后，不同天体的反射能力才能直接比较。H 越小表示天体越亮，在反射率相同时尺寸越大。

恒星也有名为绝对星等的量，定义在 10 pc 处。太阳系天体的 H 用 1 AU 作标准距离，两者定义与数值都不同，引用时不可混用。小行星、彗核、不规则卫星的星历表通常直接给出 H。小行星的 H 一般在 10 到 25 等之间，几何反照率取 0.15 时，直径 1 km 的天体对应 H 约为 17.7 等。

## 相位函数与观测归算

H 不是直接观测量。观测给出的是相位角 $\alpha$ 下的视星等，按 H、G 相位函数归算\cite{bowellApplicationPhotometricModels1989}：

$$
V(\alpha) = H + 5\log_{10}(r\Delta) - 2.5\log_{10}\left[(1-G)\Phi_1(\alpha) + G\Phi_2(\alpha)\right]
$$

其中 $r$ 为日心距，$\Delta$ 为地心距，均以 AU 计，$G$ 为斜率参数，描述相位曲线在中高相位角处的弯曲程度，主带小行星通常取 0.15。$\Phi_1$、$\Phi_2$ 是相位角的两项基函数，在 $\alpha=0$ 处都等于 1，因此 $r=\Delta=1$ AU、$\alpha=0$ 时 $V=H$。

相位角覆盖不足时，H 与 G 不能同时可靠确定。多数小行星只有稀疏测光，编目机构常固定 G 或采用简化相位函数，H 的精度通常在零点几等。H 差 0.1 等对应直径约 5% 的变化，差 1 等对应直径约 58% 的变化。

## 直径与反照率换算

对球体、表面反照率均匀的天体，直径 $d$（km）与 H、V 波段几何反照率 $p_V$ 的关系为：

$$
d = \frac{1329}{\sqrt{p_V}} 10^{-H/5}
$$

天体反射的太阳光流量与 $p_V d^2/(r^2\Delta^2)$ 成正比，取上述标准几何并由太阳 V 波段星等定标即得上式。常数 1329 km 对应常用的太阳 V 星等零点，不同文献的零点差异会使常数在百分之一量级内变化。

反照率独立于 H，需要热红外测光、偏振或雷达等手段测定，未测定时只能假定典型值。以 H=18 为例，取 $p_V=0.15$ 得 $d \approx 0.86$ km，取 $p_V=0.05$ 得 $d \approx 1.49$ km，取 $p_V=0.25$ 得 $d \approx 0.67$ km。反照率从 0.05 变到 0.25，直径相差约 2.2 倍。直径确定后，按球体体积与体密度可得质量，质量对直径是三次方敏感。

## 工程用法

Gargioni 等研究利用月球门户（Lunar Orbital Platform-Gateway, LOP-G）与可重复使用航天器执行多颗近地小行星捕获任务。候选目标来自 JPL CNEOS 数据库，直径按论文式 (6) 由 H 与几何反照率 $a$ 估算\cite{gargioniMultipleAsteroidRetrieval2019}：

$$
d = 10^{0.5(6.259 - \log_{10} a - 0.4H)}
$$

该式假设球体与均匀表面，反照率统一取 0.25。换算成上一节的形式，相当于常数 1347 km，与 1329 km 的差别来自所取太阳星等零点。质量再由体积与有效体密度约 1.05 g/cm$^3$ 得到，该值对应 1.5 g/cm$^3$ 颗粒密度与 30% 孔隙率。文献中的算例给出直径约 2.24 m、质量 6.19 t 的天体，属于可整体捕获的极小目标。

H 在这个流程里承担初筛。H 越小，天体越亮，在假定反照率下直径和质量越大。H 差 1 等，直径相差约 1.58 倍，质量相差约 4 倍。捕获与返回的速度增量随质量上升，因此 H 与可达质量一起决定候选目标是否进入任务序列。

## 术语辨析

- 视星等（Apparent Magnitude）：观测时刻的视亮度，随日心距、地心距、相位角变化。H 是把视星等归算到标准几何后的量。
- 恒星绝对星等：定义在 10 pc 处，用于恒星与星系。太阳系天体的 H 定义在 1 AU 处。
- 几何反照率（Geometric Albedo）：零相位角下反射流量与同截面理想漫反射体的比值，记作 $p_V$。它与 H 一起决定直径，单独一个量不能定尺寸。
- H、G 相位函数：描述视星等随相位角变化的经验模型。G 只影响相位曲线的形状，不改变天体的尺寸。

## 相关概念

- [空间态势感知（Space Domain Awareness, SDA）](/glossary/observation/space-domain-awareness/)
- 视星等（Apparent Magnitude）
- 几何反照率（Geometric Albedo）
- H、G 相位函数（H, G Phase Function）
