---
title: 两级微分修正（Two-Level Differential Correction）
description: 把简化模型轨道转换到星历等高保真模型的分层修正方法：位置层固定拼接点、修正各段初速度与到达时间，速度层调整拼接点位置与飞行时间，两层交替迭代至轨迹闭合。
keywords: 两级微分修正, Two-Level Differential Correction, 两级修正, 两级靶点器, Two-Level Targeter, TLT, 拼接点, 星历模型, 自适应拼接点, 差分进化
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 两级微分修正（Two-Level Differential Correction）
  desc: 用位置层与速度层交替修正，把简化模型轨道过渡到高保真星历模型。
  image: /logo.png
og:
  title: 两级微分修正详解 | 术语定义
  description: 把简化模型轨道转换到星历等高保真模型的分层修正方法：位置层固定拼接点、修正各段初速度与到达时间，速度层调整拼接点位置与飞行时间，两层交替迭代至轨迹闭合。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 两级微分修正详解 | 术语定义
  description: 位置层与速度层交替修正，把简化模型轨道过渡到高保真星历模型。
  image: /logo.png
permalink: /glossary/dynamics/numerical-methods/two-level-differential-correction/
aliases:
  - Two-Level Differential Correction
  - Two-Level Targeter
  - two-level corrector
  - 两级修正
  - 两级靶点器
  - 二级微分修正
  - TLT
related:
  - ref: dynamics/numerical-methods/differential-correction
    relation: related
  - ref: orbits/multiple-shooting
    relation: related
  - ref: dynamics/foundations/patch-point
    relation: related
  - ref: dynamics/foundations/de
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: orbits/quasi-periodic-dro
    relation: related
---

# 两级微分修正（Two-Level Differential Correction）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

两级微分修正是求解拟周期轨道、并把简化模型解过渡到星历等高保真模型的分层修正方法。它把长轨迹在拼接点处切分为若干子弧，先固定拼接点位置，修正各段初速度与到达时间，使相邻子弧位置连续，再调整拼接点位置与各段飞行时间，使拼接点两侧速度连续。两层交替迭代，直到轨迹在目标模型中闭合\cite{howell1987numerical,chenCalculatingQuasiperiodicDistant2024}。

单层微分修正把位置与速度约束放进同一个方程组，对拟周期轨道和长时间轨迹容易因初值敏感而发散。两级结构把约束拆开，每层只解规模更小的欠定系统，用最小范数解让修正量贴近初值，收敛域因而扩大。文献中也称两级靶点器（two-level targeter，TLT）。

## 两层的分工

### 第一层：位置修正

第一层固定各拼接点位置，以每段的初始速度 $\mathbf{v}_i$ 与到达下一拼接点的时间 $\tau_{i+1}$ 为自由变量。对第 $i$ 段，把末端位置偏差（目标位置减当前传播位置）记为 $\delta\mathbf{r}_{i+1}$，它与修正量的线性关系为

$$\delta\mathbf{r}_{i+1}=[\boldsymbol{\Phi}_{rv}(\tau_{i+1},\tau_i),\ \mathbf{v}_{i+1}^{-}]\begin{bmatrix}\delta\mathbf{v}_i\\ \delta\tau_{i+1}\end{bmatrix},$$

其中 $\boldsymbol{\Phi}_{rv}$ 是[状态转移矩阵](/glossary/fundamentals/stm/)中位置对速度的子块，最后一列是第 $i$ 段到达下一拼接点时的末端速度 $\mathbf{v}_{i+1}^{-}$。方程欠定，取最小欧氏范数解

$$\begin{bmatrix}\delta\mathbf{v}_i\\ \delta\tau_{i+1}\end{bmatrix}=L^{T}(LL^{T})^{-1}\delta\mathbf{r}_{i+1},\quad L=[\boldsymbol{\Phi}_{rv}(\tau_{i+1},\tau_i),\ \mathbf{v}_{i+1}^{-}],$$

逐段迭代到位置偏差小于阈值 $\varepsilon_1$。这一层只保证位置连续，拼接点两侧允许速度跳变 $\mathbf{v}_i^{+}-\mathbf{v}_i^{-}$\cite{chenCalculatingQuasiperiodicDistant2024}。

### 第二层：速度修正

第二层以各拼接点位置 $\mathbf{r}_i$ 与时间 $\tau_i$ 为自由变量，把第一层留下的速度跳变 $\Delta\mathbf{v}_i=\mathbf{v}_i^{+}-\mathbf{v}_i^{-}$ 线性化：

$$M_i\,\delta\mathbf{z}_i=-\Delta\mathbf{v}_i,$$

其中 $\delta\mathbf{z}_i$ 汇集相邻三个拼接点的位置与时间修正量，$M_i$ 由各段状态转移矩阵的速度子块组成。把所有拼接点的方程叠加后，雅可比是带状矩阵，变量数多于方程数，同样取最小欧氏范数解。更新拼接点位置与时间后回到第一层重算，直到速度跳变范数小于阈值 $\varepsilon_2$。

阈值按任务精度设定，星历模型下 DRO 算例的取值为 $\varepsilon_1=0.001$ km、$\varepsilon_2=0.0001$ km/s，最大迭代 100 次\cite{chenCalculatingQuasiperiodicDistant2024}。

## 来源与命名

该结构由 Howell 与 Pernicka 在 1987 年计算 Lissajous 轨迹时提出\cite{howell1987numerical}。Marchand 等 2007 年把修正流程推广到带约束的 N 体轨迹设计，位置层与速度层的分工沿用至今\cite{marchandImprovedCorrectionsProcess2007}。后续的[多重打靶](/glossary/orbits/multiple-shooting/)工作把连续化拼接扩展到覆盖数十圈的长时间轨迹\cite{liuNoteComputationMultirevolution2025}。

## 拼接点的选取

传统做法按等相位间隔或等时间间隔在参考轨道上布点。等间隔实现简单，但不同振幅的轨道在各段的敏感度差异很大，对多数 DRO 并不合适\cite{chenCalculatingQuasiperiodicDistant2024}。

## 自适应两级微分修正

自适应变体先用[差分进化算法](/glossary/dynamics/foundations/de/)优化拼接点位置，再执行两级修正。目标函数取单圈轨道闭合差距 $\|\mathbf{r}(T)-\mathbf{r}_0\|$ 或 $z$ 向最大振幅，优化变量是各拼接点在参考轨道上的相对位置系数，约束保持拼接点顺序。差分进化不需要梯度，适合这种目标函数不光滑、可行域窄的选点问题。

期刊版对单圈 DRO 比较了 2 至 6 个拼接点，4 个点的单圈轨道闭合差距与计算时间综合表现最好\cite{chenCalculatingQuasiperiodicDistant2024}。学位论文的算例把同一套流程用于一年期拟周期 DRO，24 个周期共 96 个拼接点，自适应方法耗时 1,366.46 s、轨道闭合差距 26,143.21 km，等时间间隔的传统方法耗时 1,875.05 s、闭合差距 39,974.56 km\cite{ChenYuJieMianXiangDiYueKongJianTaiShiGanZhiDeDROGuiDaoSheJiYuKongZhiYanJiu2024}。期刊版算例为 15 个周期、60 个拼接点，自适应 623.01 s 与 40,462.98 km，传统 1,629.87 s 与 50,323.93 km\cite{chenCalculatingQuasiperiodicDistant2024}。两组算例的历元与轨道不同，数值不能直接比较。

## 与多重打靶的差别

[多重打靶](/glossary/orbits/multiple-shooting/)把每个拼接点的位置、速度与时间都作为未知量，把所有段间连续性方程叠加成一个大的牛顿系统一次求解，变量维度随拼接点数线性增长。两级修正不把拼接点状态放进同一个系统，而是把位置与速度分成两层，每层只解规模更小的欠定系统，用最小范数解逐步逼近。前者适合需要同时满足多类约束的轨迹，后者适合拟周期轨道以及从简化模型到星历模型的过渡，尤其是拼接点较多而单层修正难以收敛的情形\cite{pavlakTrajectoryDesignOrbit2013,liuNoteComputationMultirevolution2025}。

## 在地月空间的应用

- [拟周期 DRO](/glossary/orbits/quasi-periodic-dro/)与 Lissajous 轨道的星历实现。以 CR3BP 解作为初值，两级修正把位置与速度逐层闭合，得到可在星历模型中长期传播的任务轨道\cite{howell1987numerical,chenCalculatingQuasiperiodicDistant2024}。
- 拼接点选取研究。自适应策略把拼接点位置作为优化变量，为两级修正与多重打靶提供更合适的离散，是该方向的一类改进思路\cite{chenCalculatingQuasiperiodicDistant2024}。

## 收敛与工程要点

- 初值质量决定收敛。CR3BP 周期轨道或拟周期轨道解是最好的初值，从任意猜测出发通常不收敛。
- 阈值与拼接点数量要匹配。阈值过严会放大数值噪声，过松则轨迹在高保真模型中很快漂移。
- 两层交替的次数不固定，以速度跳变达标为准。
- 拼接点不是越多越好。点数增加会提高收敛概率，也显著增加每次迭代的计算量\cite{chenCalculatingQuasiperiodicDistant2024}。

## 相关概念

- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [多重打靶法](/glossary/orbits/multiple-shooting/)
- [拼接点](/glossary/dynamics/foundations/patch-point/)
- [差分进化算法](/glossary/dynamics/foundations/de/)
- [远距离逆行轨道](/glossary/orbits/distant-retrograde-orbit-dro/)
- [状态转移矩阵](/glossary/fundamentals/stm/)
- [星历模型](/glossary/dynamics/libration-point-orbits/ephemeris-based-n-body-model/)
