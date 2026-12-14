---
title: 多普勒测速（Doppler Velocity Measurement）
description: 利用无线电载波在测站与航天器之间传播产生的多普勒频移测定视线方向速度的测量方式，输出距离率，是深空测控与地月空间轨道确定的基本观测量之一。
keywords: 多普勒测速, Doppler Velocity Measurement, Doppler tracking, 距离率, 深空测控, 轨道确定, 自主导航
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 多普勒测速（Doppler Velocity Measurement）
  desc: 用载波多普勒频移测量航天器视线速度，输出距离率。
  image: /logo.png
og:
  title: 多普勒测速（Doppler Velocity Measurement）详解 | 术语定义
  description: 多普勒测速的定义、双程相干测量原理、误差来源与在地月空间轨道确定中的应用。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 多普勒测速（Doppler Velocity Measurement）详解 | 术语定义
  description: 多普勒测速的定义、双程相干测量原理、误差来源与在地月空间轨道确定中的应用。
  image: /logo.png
permalink: /glossary/navigation/doppler-velocity-measurement/
aliases:
  - 多普勒测速
  - Doppler velocity measurement
  - Doppler tracking
related:
  - ref: navigation/inter-satellite-ranging
    relation: related
  - ref: navigation/bidirectional-inter-satellite-ranging
    relation: related
  - ref: navigation/deficient-rank
    relation: related
  - ref: navigation/liaison-navigation
    relation: related
  - ref: navigation/lunar-high-latitude-region
    relation: related
  - ref: communication/deep-space-network
    relation: related
  - ref: navigation/vlbi
    relation: related
---

# 多普勒测速（Doppler Velocity Measurement）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

多普勒测速（Doppler Velocity Measurement）是利用无线电载波在测站与航天器之间传播时产生的多普勒频移，测定两者视线方向相对速度的测量方式。测得的量是距离率，即斜距对时间的导数，不是航天器的三维速度。地面测控把测距与多普勒测速联合处理，才能同时约束视线方向的位置与速度\cite{HuangYongDiYueKongJianTanCeQiXingJianCeJuZiZhuDingGui2023a,qinOrbitTrackingData2019}。

## 测量原理

双程相干体制是深空测控的常用形式。地面站以频率 $f_T$ 发射上行载波，航天器应答机按固定转发比 $k$ 锁相相干转发，地面站接收下行载波并测量其频率 $f_R$。忽略传播介质与相对论项时，接收频率相对相干预期值 $k f_T$ 的偏移为

$$\Delta f = f_R - k f_T = -2k f_T \frac{\dot{\rho}}{c},$$

其中 $\dot{\rho}$ 是距离率，$c$ 是光速。由此解出

$$\dot{\rho} = -\frac{c}{2}\frac{\Delta f}{k f_T}.$$

上下行共用地面站的频率基准，航天器只做相干转发，因此星载时钟不进入双程多普勒观测。单程多普勒依赖航天器时钟，钟差直接混入频移。三程多普勒的上行与下行由不同测站承担，几何与钟差需要分别建模。深空任务以双程相干多普勒为主，单程与三程作为补充\cite{qinOrbitTrackingData2019}。

实际测量在积分时间内累计载波相位差，等价于该时段内的平均距离率。积分时间越长，热噪声越低，频率测量越精细，但航天器在积分段内的加速度会让平均距离率偏离某一时刻的瞬时值，观测模型需要按积分区间做补偿。

## 误差与精度

多普勒频移的误差来源分为三类。

传播介质。电离层与对流层折射使载波相位速度偏离光速，频移随之改变。电离层影响随频率平方反比变化，S、X、Ka 频段的量级不同，可用双频组合或模型修正。对流层影响主要来自大气折射率的水汽与干分量。

设备与频率基准。地面站氢钟或铷钟的稳定度、上行频率漂移、应答机转发比的标定误差、转发时延与天线相位中心变化都会进入观测。双程体制消除了星载钟差，但地面钟与转发链路的误差仍在。

几何与相对论。光行时、测站位置与地球自转、引力红移与二阶多普勒效应在毫米每秒量级的测速精度下不可忽略。地月空间的距离与速度较大，观测模型通常在地心或质心天球参考系中统一处理。

嫦娥四号中继星的定轨评估给出了 S 波段多普勒残差的实测水平，均方根约 0.37 mm/s，与同批处理的测距、VLBI 时延与时延率一起用于批处理最小二乘定轨\cite{qinOrbitTrackingData2019}。

## 地月空间应用

地基深空测控网对平动点轨道、环月轨道与地月转移轨道提供双程测距测速。ARTEMIS 任务的 L1 与 L2 平动点轨道就用深空网观测做定轨与轨道维持\cite{woodardOrbitDeterminationSpacecraft2011}。嫦娥四号中继星位于地月 L2 区域，地面跟踪数据中的多普勒与测距、VLBI 联合处理，支撑了月背中继任务的轨道确定\cite{qinOrbitTrackingData2019}。

近直线晕轨道的导航对距离率观测尤其敏感。这类轨道的近月点高度低、近月点附近动力学变化快，而航天器相对地球的运动在部分弧段接近垂直于视线，距离与距离率的观测几何会限制距离偏差与状态估计的可观测性。多普勒测速的质量与近月点精度之间的关系需要用高保真仿真评估，不能只看单次测量的噪声水平\cite{ottRangeBiasesMeasurement2022,nebeleckyTrackingBiasEstimation2024,parrishRectilinearHaloOrbit2020}。

星间多普勒把测量基线从地面站移到卫星之间。月球星座可以利用星间多普勒与地面 GNSS 观测组合，实现半自主导航，减少对地面跟踪的依赖\cite{tartagliaSemiautonomousNavigationLunarConstellation2025}。与地基多普勒相比，星间多普勒不受地面站可见性与地球自转几何的限制，但需要星间链路、频率基准与相对运动模型的支持。

多普勒测速与测距的误差来源不完全相同，联合定轨比单独使用任一种观测量更能约束轨道。仅用星间测距时，中心天体引力场的旋转对称性会造成秩亏，三个轨道取向参数无法唯一确定，仅在同一星间链路上增加距离率也保持这一对称性。打破对称需要几何上不对称的观测或摄动，例如已知站址的地面测距测速，或第三体引力摄动，见[秩亏](/glossary/navigation/deficient-rank/)与[联络导航](/glossary/navigation/liaison-navigation/)。

## 概念辨析

多普勒测速与测距是两个不同的观测量。测距测量信号往返时间对应的斜距，多普勒测速测量载波频率偏移对应的距离率。前者对位置敏感，后者对速度敏感，二者的噪声与系统误差结构不同，深空定轨通常同时使用。

双向相干多普勒指测量体制，强调上下行相干转发与地面频率基准。多普勒测速指观测量本身，单程、双程、三程以及星间链路都可以产生多普勒测速数据。星间多普勒与地基多普勒的差别在测量基线，不在频移的物理原理。

## 相关概念

- [星间测距（Inter-Satellite Ranging）](/glossary/navigation/inter-satellite-ranging/)
- [双向对发星间测距（Bidirectional Inter-Satellite Ranging）](/glossary/navigation/bidirectional-inter-satellite-ranging/)
- [秩亏（Deficient Rank）](/glossary/navigation/deficient-rank/)
- [联络导航（Liaison Navigation）](/glossary/navigation/liaison-navigation/)
- [月球高纬度区域（Lunar High-Latitude Region）](/glossary/navigation/lunar-high-latitude-region/)
- [深空网络（Deep Space Network）](/glossary/communication/deep-space-network/)
- [甚长基线干涉测量（Very Long Baseline Interferometry）](/glossary/navigation/vlbi/)
