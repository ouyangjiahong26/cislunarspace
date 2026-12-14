---
title: 精度衰减因子（Dilution of Precision, DOP）
description: 卫星导航定位中衡量观测卫星空间几何构型对定位误差放大程度的无量纲因子，由观测矩阵法方程逆阵的对角元定义，按估计分量分为几何、位置、水平、垂直、时间精度因子。
keywords: 精度衰减因子, 精度因子, Dilution of Precision, DOP, 几何精度因子, GDOP, 位置精度因子, PDOP, 导航, 星座覆盖
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-13
wechatShare:
  title: 精度衰减因子（Dilution of Precision, DOP）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 精度衰减因子详解 | 术语定义
  description: 卫星导航定位中衡量观测卫星空间几何构型对定位误差放大程度的无量纲因子，由观测矩阵法方程逆阵的对角元定义，按估计分量分为几何、位置、水平、垂直、时间精度因子。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 精度衰减因子详解 | 术语定义
  description: 卫星导航定位中衡量观测卫星空间几何构型对定位误差放大程度的无量纲因子，由观测矩阵法方程逆阵的对角元定义，按估计分量分为几何、位置、水平、垂直、时间精度因子。
  image: /logo.png
permalink: /glossary/navigation/dilution-of-precision/
aliases:
  - 精度衰减因子
  - 精度因子
  - Dilution of Precision
  - DOP
  - 几何精度因子
  - 几何精度衰减因子
  - Geometric Dilution of Precision
  - GDOP
  - 位置精度因子
  - Position Dilution of Precision
  - PDOP
  - 水平精度因子
  - Horizontal Dilution of Precision
  - HDOP
  - 垂直精度因子
  - Vertical Dilution of Precision
  - VDOP
  - 时间精度因子
  - Time Dilution of Precision
  - TDOP
related:
  - ref: navigation/grid-division-method
    relation: related
  - ref: navigation/navigation-constellation
    relation: related
  - ref: navigation/lgps
    relation: related
  - ref: navigation/pnt
    relation: related
  - ref: navigation/reduced-dynamic-orbit-determination
    relation: related
  - ref: navigation/kinematic-orbit-determination
    relation: related
---

# 精度衰减因子（Dilution of Precision, DOP）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

精度衰减因子（Dilution of Precision, DOP）是卫星导航定位中衡量观测卫星空间几何构型对定位误差放大程度的无量纲因子。伪距观测在用户位置处线性化后写成

$$y = Hx + \varepsilon,$$

其中 $x$ 为待估的位置与接收机钟差，$y$ 为伪距残差，$H$ 的每一行由用户到一颗卫星的单位视线向量与钟差系数组成，$\varepsilon$ 为测距噪声。等权最小二乘解的协方差为

$$\operatorname{Cov}(\hat{x}) = \sigma^2 (H^{\mathrm{T}}H)^{-1},$$

其中 $\sigma$ 为用户测距误差（User Equivalent Range Error, UERE）的标准差\cite{kaplanUnderstandingGPSPrinciples2006,teunissenSpringerHandbookGlobal2017}。方阵 $Q=(H^{\mathrm{T}}H)^{-1}$ 只由卫星相对用户的几何分布决定，与测距精度无关。DOP 就是 $Q$ 中相应对角元的平方根，定位误差等于对应 DOP 乘以测距误差。卫星几何越差，$Q$ 的对角元越大，同样的测距精度换来更大的定位误差。

## 分量构成

按参与求逆的状态分量，DOP 分为几何精度因子、位置精度因子、水平精度因子、垂直精度因子、时间精度因子。记 $Q$ 的位置块对角元为 $q_{xx}$、$q_{yy}$、$q_{zz}$，钟差对角元为 $q_{tt}$，则

$$\mathrm{GDOP}=\sqrt{q_{xx}+q_{yy}+q_{zz}+q_{tt}},$$

$$\mathrm{PDOP}=\sqrt{q_{xx}+q_{yy}+q_{zz}},$$

$$\mathrm{TDOP}=\sqrt{q_{tt}}.$$

几何精度因子（Geometric Dilution of Precision, GDOP）同时计入三维位置与接收机钟差，反映定位解整体的几何放大程度。位置精度因子（Position Dilution of Precision, PDOP）只计三维位置，时间精度因子（Time Dilution of Precision, TDOP）只计钟差。把位置协方差旋转到当地东、北、天坐标系，对角元记为 $q_{EE}$、$q_{NN}$、$q_{UU}$，得到水平精度因子（Horizontal Dilution of Precision, HDOP）、垂直精度因子（Vertical Dilution of Precision, VDOP）：

$$\mathrm{HDOP}=\sqrt{q_{EE}+q_{NN}}, \qquad \mathrm{VDOP}=\sqrt{q_{UU}}.$$

对应的误差关系为 $\sigma_{3D}=\mathrm{PDOP}\cdot\sigma$，$\sigma_{H}=\mathrm{HDOP}\cdot\sigma$，$\sigma_{V}=\mathrm{VDOP}\cdot\sigma$，$\sigma_{t}=\mathrm{TDOP}\cdot\sigma$。三维位置与钟差共四个未知量，求解至少需要四颗卫星。用户与四颗卫星共面，或四条视线方向接近共线时，观测矩阵接近奇异，$Q$ 的对角元急剧增大，DOP 发散。四星定位时 GDOP 随四颗卫星视线单位向量端点构成的四面体体积减小而增大，构型优化因此追求视线方向在空间均匀张开。

## 在地月空间任务中的用法

地月空间的导航几何与近地 GNSS 不同。直接接收地球 GNSS 信号时，可见卫星集中在地球方向的狭窄张角内，转移段用户的可见星数更少，同一测距精度下的 DOP 明显偏大。星座构型设计因此把 DOP 作为核心评估指标。

一是星座覆盖评估。网格划分法在地月空间离散网格点上逐时统计可见重数与 DOP 时间序列，用 GDOP 或 PDOP 的时间占比与阈值判定构型是否满足导航需求，再据此寻优轨道类型、卫星数目、相位分布\cite{JinShouCongDiYueKongJianPingDongDianDaoHangXingZuoSheJiYuXingNengYanJiu2025}。共振轨道星座设计同样先建立 DOP 模型与空间分区模型，再结合轨道类型组成筛选共振轨道组合，用 DOP 评价各组合的导航性能\cite{heDesignCislunarNavigation2025}。

二是构型比选。基于 NRHO 的月球全球定位系统在月球高纬度区域与极区的 GDOP 可达 3 以内，持续覆盖与定位精度优于同规模的 Halo 轨道星座\cite{JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}。近月空间星座的构建路线以月面四重覆盖与 GDOP 时间占比作为导航性能的判定依据，最终 21 星构型在月面任意点至少 72% 的时间内 GDOP 不超过 5\cite{chenOrbitDesignMethod2024}。

三是观测几何的增强。地月空间直接接收 GNSS 信号时，可见星几何分布差，DOP 退化，可用[大椭圆轨道（HEO）](/glossary/other/heo/)增强星座改善观测几何\cite{CuiZhiYingJiYuHEOXingZuoZengQiangDeDiYueKongJianBeiDouGNSSDingWeiXingNengFenXi2025}。在扩展卡尔曼滤波等序贯估计中，量测更新对位置协方差的压缩同样由观测矩阵的几何与测距噪声共同决定，DOP 可作为快速判断量测几何优劣的指标。

## 相关概念

- [网格划分法（Grid Division Method）](/glossary/navigation/grid-division-method/)
- [导航星座（Navigation Constellation）](/glossary/navigation/navigation-constellation/)
- [月球全球定位系统（Lunar Global Positioning System, LGPS）](/glossary/navigation/lgps/)
- [定位导航授时（Positioning, Navigation and Timing, PNT）](/glossary/navigation/pnt/)
- [星间测距（Inter-Satellite Ranging）](/glossary/navigation/inter-satellite-ranging/)
- [简化动力学法定轨（Reduced-Dynamic Orbit Determination）](/glossary/navigation/reduced-dynamic-orbit-determination/)
- [运动学法定轨（Kinematic Orbit Determination）](/glossary/navigation/kinematic-orbit-determination/)
