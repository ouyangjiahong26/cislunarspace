---
title: 轨道改进（Orbit Improvement）
description: 以初轨或先验轨道为起点，联合跟踪观测与动力学模型做加权最小二乘估计，迭代修正轨道参数使观测残差最小的定轨过程。覆盖观测模型、设计矩阵、法方程、收敛判据、地月空间应用。
keywords: 轨道改进, Orbit Improvement, 定轨, 精密定轨, 观测残差, 最小二乘, 法方程, 数据权重, navigation
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-13
wechatShare:
  title: 轨道改进（Orbit Improvement）
  desc: 用观测残差最小化把初轨精化为精密轨道的估计过程。
  image: /logo.png
og:
  title: 轨道改进（Orbit Improvement）详解 | 术语定义
  description: 轨道改进的观测模型、加权最小二乘估计、收敛判据、地月空间定轨结果。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 轨道改进（Orbit Improvement）详解 | 术语定义
  description: 轨道改进的观测模型、加权最小二乘估计、收敛判据、地月空间定轨结果。
  image: /logo.png
permalink: /glossary/navigation/orbit-improvement/
aliases:
  - 轨道改进
  - Orbit Improvement
  - orbit improvement
related:
  - ref: navigation/batch-least-squares-differential-correction
    relation: related
  - ref: navigation/ground-space-joint-orbit-determination
    relation: related
  - ref: navigation/angles-only-orbit-determination
    relation: related
  - ref: dynamics/foundations/laplace-method
    relation: related
  - ref: dynamics/numerical-methods/differential-correction
    relation: related
  - ref: navigation/ekf
    relation: related
  - ref: navigation/laod
    relation: related
  - ref: navigation/kinematic-orbit-determination
    relation: related
---

# 轨道改进（Orbit Improvement）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

轨道改进（Orbit Improvement）是在初轨或先验轨道的基础上，联合一批跟踪观测与动力学模型，估计并迭代修正轨道参数，使观测残差在加权最小二乘意义下最小的定轨过程\cite{escobalMethodsOrbitDetermination1965,valladoFundamentalsAstrodynamicsApplications2022}。

定轨通常分两步。初轨确定只用一段短弧观测求出一组收敛的初始轨道，结果只保证与少量观测相容。轨道改进以这组初值为起点，把测距、测速、测角、VLBI 等全部可用观测放进同一个估计过程，估计轨道初值，必要时一并估计动力学参数，直到残差不再随迭代下降。轨道改进与精密定轨描述同一件事的不同侧面，前者强调从初值出发的迭代精化，后者强调最终轨道达到的精度。

## 观测模型与估计原理

设 $t_k$ 时刻的观测向量为 $\mathbf{y}_k$，轨道状态为 $\mathbf{x}_k$，观测方程为

$$\mathbf{y}_k=\mathbf{h}_k(\mathbf{x}_k)+\boldsymbol{\varepsilon}_k,$$

其中 $\mathbf{h}_k$ 是观测函数，$\boldsymbol{\varepsilon}_k$ 是观测噪声。参考轨道 $\bar{\mathbf{x}}_k$ 由参考历元 $t_0$ 的初值 $\bar{\mathbf{x}}_0$ 按非线性动力学模型传播得到。把观测方程在参考轨道附近线性化，状态偏差按 $\delta\mathbf{x}_k=\boldsymbol{\Phi}(t_k,t_0)\delta\mathbf{x}_0$ 传播，其中 $\boldsymbol{\Phi}=\partial\mathbf{x}_k/\partial\mathbf{x}_0$ 是状态转移矩阵。

不同观测量约束的状态分量不同。测距给出斜距，约束视线方向上的位置。测速给出距离率，约束径向速度。测角给出方位角与俯仰角，只约束垂直于视线的两个方向。VLBI 时延与时延率通过基线投影给出信号方向及其变化率，补充横向位置与速度的信息。地月空间定轨通常把这些观测联合处理，用测距测速约束视线方向，用测角与 VLBI 约束横向方向\cite{valladoFundamentalsAstrodynamicsApplications2022,KongJingShenKongWangGanSheCeLiangShuJuDuiChangEWuHaoDingGuiNengLiFenXi2022}。

观测残差取 $\mathbf{b}_k=\mathbf{y}_k-\mathbf{h}_k(\bar{\mathbf{x}}_k)$，设计矩阵为

$$\mathbf{H}_k=\frac{\partial \mathbf{h}_k}{\partial \mathbf{x}_k}\boldsymbol{\Phi}(t_k,t_0).$$

加权最小二乘极小化残差的加权平方和 $\sum_k \mathbf{b}_k^{\mathsf T}\mathbf{W}_k\mathbf{b}_k$，其中 $\mathbf{W}_k$ 是观测权矩阵，通常取观测协方差矩阵的逆。令残差对状态增量的导数为零，得到法方程

$$\left(\sum_k \mathbf{H}_k^{\mathsf T}\mathbf{W}_k\mathbf{H}_k\right)\delta\mathbf{x}_0=\sum_k \mathbf{H}_k^{\mathsf T}\mathbf{W}_k\mathbf{b}_k.$$

解出 $\delta\mathbf{x}_0$ 后更新参考轨道，重新线性化并迭代。除轨道初值外，估计量还可以包括太阳辐射压系数、大气阻力系数、测站坐标、钟差、系统偏差等待估参数，是否纳入由观测信息量与任务精度要求决定\cite{valladoFundamentalsAstrodynamicsApplications2022}。

## 收敛判据与残差分析

迭代收敛的判据不止一条。常用的是参数增量范数与加权残差均方根相对上一次迭代的变化都低于阈值，同时代价函数趋于平稳。只看到参数变化小不够，残差仍可能有结构。

收敛后的后验残差要按观测量分别统计均值与均方根，并与观测噪声水平比较。残差呈现随时间或仰角的趋势，说明动力学模型缺项或观测存在系统偏差。地月空间定轨中常见的缺项包括月球非球形引力、太阳光压、行星摄动模型，常见的系统偏差包括 VLBI 设备时延、测站坐标误差、对流层延迟。系统偏差不会被更多观测平均掉，必须单独标定或作为参数估计，否则会直接进入轨道解\cite{KongJingShenKongWangGanSheCeLiangShuJuDuiChangEWuHaoDingGuiNengLiFenXi2022}。

数据权重按观测精度与相关性确定。同一测站同一时段的观测往往相关，简单按标准差定权会高估信息量。粗差要在迭代中识别并剔除，否则最小二乘解会被个别野值拉偏。

最小二乘解的存在与唯一性取决于法矩阵是否满秩。观测数多于待估参数是常规情形，法方程有唯一解。短弧、单站测角、弱观测几何下行列接近线性相关，法矩阵病态甚至秩亏，参数解对噪声敏感，需要多站多源观测、更长弧段或先验约束与正则化\cite{valladoFundamentalsAstrodynamicsApplications2022}。

## 地月空间应用

嫦娥五号的实测数据说明轨道改进的增益随轨道段变化。转移段标校 VLBI 系统偏差后可优于 500 m，环月段的改进不足 10\%，系统偏差未标校时反而可能变差。完整数据与误差分析见[甚长基线干涉测量](/glossary/navigation/vlbi/)\cite{KongJingShenKongWangGanSheCeLiangShuJuDuiChangEWuHaoDingGuiNengLiFenXi2022}。这说明轨道改进的增益取决于观测几何与误差模型，不是数据越多越好。

远距离逆行轨道的仿真给出同样的趋势。2 天短弧仅用测距时定轨精度为公里量级，加入 VLBI 后提高到百米量级，7 天预报偏差同步下降\cite{huangAnalysisCislunarDRO2024}。

地月空间导航星座把轨道改进搬到星上。平动点附近的引力不对称使星间链路观测具备确定星座绝对轨道的能力，仿真表明四星构型仅靠星间链路即可完成定轨\cite{xuOrbitDeterminationEarthmoon2024}。星上自主定轨对计算量与模型规模有约束，行星历表可以用固定步长的 Hermite 插值简化，在 30 天外推维持 10 m 精度的前提下只需保留月球、太阳、金星、土星、木星的引力摄动\cite{lvPreciseOrbitDetermination2025}。

## 概念辨析

轨道改进与初轨确定是同一流程的两个阶段。初轨确定只用短弧观测，目标是得到能收敛的初值，不追求精度。轨道改进用全部观测与完整动力学模型，目标是精度。把初轨结果直接当精密轨道使用，会忽略观测残差中的系统误差与模型误差。

轨道改进与批最小二乘微分修正不是同义词。批最小二乘微分修正是一种具体求解方式，把批处理最小二乘与微分修正迭代组合起来。轨道改进是任务层面的估计过程，可以用批处理最小二乘，也可以用扩展卡尔曼滤波等序贯方法，见[扩展卡尔曼滤波](/glossary/navigation/ekf/)。

轨道改进与微分修正在数学结构上同源。微分修正用状态转移矩阵把终端约束残差线性化，轨道改进用观测偏导数与状态转移矩阵把观测残差线性化，两者都归结为法方程迭代。差别在残差来源：前者是轨道设计中的边界条件，后者是跟踪观测\cite{valladoFundamentalsAstrodynamicsApplications2022}。

## 相关概念

- [批最小二乘微分修正](/glossary/navigation/batch-least-squares-differential-correction/)
- [星地联合定轨（Ground-Space Joint Orbit Determination）](/glossary/navigation/ground-space-joint-orbit-determination/)
- [纯角度定轨（Angles-Only Orbit Determination）](/glossary/navigation/angles-only-orbit-determination/)
- [拉普拉斯方法（Laplace Method）](/glossary/dynamics/foundations/laplace-method/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [扩展卡尔曼滤波（Extended Kalman Filter）](/glossary/navigation/ekf/)
- [联合自主定轨](/glossary/navigation/laod/)
- [运动学法定轨（Kinematic Orbit Determination）](/glossary/navigation/kinematic-orbit-determination/)
