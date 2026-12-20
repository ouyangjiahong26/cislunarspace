---
title: 姿轨耦合动力学（Coupled Attitude-Orbit Dynamics）
description: 航天器轨道平动与本体转动相互耦合的动力学分支。推力器固连本体使推力方向随姿态变化，重力梯度力矩随轨道位置变化，位置、速度、姿态与角速度必须作为统一状态联合求解。覆盖两条耦合渠道、六自由度状态方程与点质量模型的差别，以及编队重构和地月交会中的用法。
keywords: 姿轨耦合动力学, coupled attitude-orbit dynamics, coupled orbit-attitude dynamics, 姿轨耦合, 姿态轨道耦合, 六自由度动力学, 6-DoF dynamics, 刚体动力学, 四元数, 重力梯度力矩, 推力方向, 编队重构
author: 天疆说
date: 2026-11-06
lastUpdated: 2026-11-06
wechatShare:
  title: 姿轨耦合动力学（Coupled Attitude-Orbit Dynamics）
  desc: 推力方向随姿态变化，重力梯度力矩随轨道变化：六自由度动力学为什么要联合求解。
  image: /logo.png
og:
  title: 姿轨耦合动力学详解 | 术语定义
  description: 两条耦合渠道、六自由度状态方程与点质量模型的差别，以及编队重构和地月交会中的用法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 姿轨耦合动力学详解 | 术语定义
  description: 推力方向随姿态变化，重力梯度力矩随轨道变化，轨道与姿态必须联合求解。
  image: /logo.png
permalink: /glossary/dynamics/relative-guidance-control/coupled-attitude-orbit-dynamics/
aliases:
  - coupled attitude-orbit dynamics
  - Coupled Attitude-Orbit Dynamics
  - coupled orbit-attitude dynamics
  - Coupled Orbit-Attitude Dynamics
  - orbit-attitude coupling
  - attitude-orbit coupling
  - 姿轨耦合
  - 姿态轨道耦合动力学
  - 姿态-轨道耦合动力学
related:
  - ref: dynamics/relative-guidance-control/relative-motion
    relation: related
  - ref: dynamics/libration-point-orbits/cr3bp
    relation: related
  - ref: dynamics/relative-guidance-control/spacecraft-formation-flying
    relation: related
  - ref: fundamentals/gravity-gradient-matrix
    relation: related
  - ref: dynamics/libration-point-orbits/orbital-coordinate-frames
    relation: related
  - ref: dynamics/optimal-control/scp
    relation: related
---

# 姿轨耦合动力学（Coupled Attitude-Orbit Dynamics）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

姿轨耦合动力学（coupled attitude-orbit dynamics）研究航天器轨道平动与本体转动之间的双向耦合。轨道运动通过重力梯度力矩、气动力矩与太阳光压力矩改变姿态，姿态通过推力方向、气动外形指向与太阳帆法向改变轨道。对推力器固连本体的航天器，推力方向由本体相对参考系的姿态决定，轨道控制与姿态控制不能独立设计。重力梯度力矩随轨道半径与本体相对当地垂线的指向变化，姿态方程因而含有轨道状态。两条渠道同时存在时，位置、速度、姿态与角速度必须作为统一状态联合求解，这类模型称为六自由度动力学模型（6-DoF dynamics）\cite{guzzettiCoupledOrbitattitudeDynamics2014,colombiFloquetModesStability2021}。

把航天器视为点质量的三自由度模型只保留位置与速度，隐含假设推力方向可以独立选取。推力器固连本体时，这个假设不成立。姿轨耦合动力学保留姿态与角速度，把推力方向写成姿态的函数，把重力梯度力矩写成轨道状态的函数。这样得到的轨迹不只在几何上可行，还能判断姿态是否跟得上所需推力方向，以及姿态机动的力矩与时间是否在任务约束内\cite{francescocolombiCharacterisation6DOFNatural2022,colagrossiGuidanceNavigationControl2021}。

## 耦合渠道

### 推力方向

设本体坐标系 $O_{\mathcal B}$ 到惯性系 $O_{\mathcal I}$ 的方向余弦矩阵为 $C_{\mathcal B}^{\mathcal I}$，惯性系到 LVLH 系 $O_{\mathcal O}$ 的矩阵为 $C_{\mathcal I}^{\mathcal O}$。本体坐标系下的推力 $\mathbf{T}_b$ 在 LVLH 系中为

$$
\mathbf{T}_o^{\mathcal O}=C_{\mathcal I}^{\mathcal O}C_{\mathcal B}^{\mathcal I}\mathbf{T}_b.
$$

若推力器沿本体某一轴安装，例如 $\mathbf{T}_b=[T,0,0]^T$，则 LVLH 系中的推力方向就是旋转矩阵的第一列，大小 $T$ 单独可调，方向完全由姿态决定\cite{canutoSpacecraftDynamicsControl2018}。三自由度模型把 $\mathbf{T}_o^{\mathcal O}$ 当作三个独立分量，相当于允许航天器在不改变姿态的情况下任意改变推力方向，这正是耦合被忽略的地方。对固定推力方向的推力器，改变推力方向必须先做姿态机动，姿态机动的角速度、角加速度与力矩上限都会变成轨道控制的约束\cite{fanCoordinativeCoupledAttitude2021}。

### 重力梯度力矩

刚体在中心引力场中受到的重力梯度力矩为

$$
\mathbf{T}_{gg}=\frac{3\mu}{r^5}\mathbf{r}^{\times}\mathbf{J}\mathbf{r}
=3n^2\hat{\mathbf{r}}^{\times}\mathbf{J}\hat{\mathbf{r}},
$$

其中 $\mathbf{r}$ 与 $\mathbf{J}$ 取本体坐标系分量，$\mathbf{r}$ 为航天器地心位置，$\mathbf{J}$ 为惯量矩阵，$n=\sqrt{\mu/r^3}$ 为轨道角速度，$\hat{\mathbf{r}}=\mathbf{r}/r$。力矩大小随 $r^{-3}$ 衰减，方向由本体相对当地垂线的指向决定\cite{canutoSpacecraftDynamicsControl2018}。轨道半径改变会改变力矩量级，姿态改变会改变力矩方向，因此姿态方程依赖轨道状态。重力梯度力矩在重力梯度稳定卫星上用于被动指向，在大型柔性结构或快速机动的航天器上则可能激发姿态摆动。

## 六自由度状态方程

取状态 $\mathbf{x}=[\mathbf{r}^T,\mathbf{v}^T,\mathbf{q}^T,\boldsymbol{\omega}^T]^T$，控制 $\mathbf{u}=[\mathbf{T}_b^T,\boldsymbol{\tau}_b^T]^T$，其中 $\mathbf{q}$ 为从本体坐标系到惯性坐标系的姿态四元数，$\boldsymbol{\omega}$ 取本体系分量，$\mathbf{T}_b$ 与 $\boldsymbol{\tau}_b$ 为体坐标系下的推力与控制力矩。平动方程、姿态运动学与刚体转动方程分别为

$$
\dot{\mathbf{r}}=\mathbf{v},\qquad
\dot{\mathbf{v}}=-\frac{\mu}{r^3}\mathbf{r}+\frac{1}{m}C_{\mathcal B}^{\mathcal I}\mathbf{T}_b+\mathbf{a}_p,
$$

$$
\dot{\mathbf{q}}=\frac{1}{2}\mathbf{q}\otimes\begin{bmatrix}0\\\boldsymbol{\omega}\end{bmatrix},\qquad
\mathbf{J}\dot{\boldsymbol{\omega}}=-\boldsymbol{\omega}^{\times}\mathbf{J}\boldsymbol{\omega}+\boldsymbol{\tau}_b+\mathbf{T}_{gg}+\mathbf{T}_p.
$$

其中 $\mathbf{a}_p$ 与 $\mathbf{T}_p$ 为其他摄动加速度与力矩，$\otimes$ 为四元数乘法。耦合体现在两处：推力项含 $C_{\mathcal B}^{\mathcal I}$，姿态改变推进方向。重力梯度力矩含 $\mathbf{r}$ 与 $\hat{\mathbf{r}}$，轨道改变姿态力矩。两组方程不能分开积分后再拼接\cite{canutoSpacecraftDynamicsControl2018,guzzettiCoupledOrbitattitudeDynamics2014}。

编队任务常取相对状态 $\mathbf{x}=[\boldsymbol{\rho}^T,\dot{\boldsymbol{\rho}}^T,\mathbf{q}_e^T,\boldsymbol{\omega}_e^T]^T$，其中 $\boldsymbol{\rho}$ 为副星相对主星的位置，$\mathbf{q}_e$ 与 $\boldsymbol{\omega}_e$ 为相对姿态四元数与相对角速度。相对姿态与相对位置同时出现在推力投影和重力梯度项中，得到六自由度相对动力学。对地月空间编队，主星轨道可能位于 NRHO 或 DRO 等非开普勒轨道，相对动力学还要叠加三体引力与月球摄动\cite{francescocolombiCharacterisation6DOFNatural2022,colagrossiGuidanceNavigationControl2021}。

## 在地月空间中的表现

地月空间的引力场非中心，第三体引力与月球轨道偏心率使轨道与姿态的自然耦合更明显。圆型限制性三体问题中的轨道-姿态耦合模型把刚体姿态加入 CR3BP，得到轨道-姿态周期解。这类解说明，即使没有推力，重力梯度力矩也会让姿态随轨道相位周期变化，姿态运动与轨道运动共享同一组周期结构，任务设计必须同时选取两者的初始条件\cite{guzzettiCoupledOrbitattitudeDynamics2014,guzzettiCoupledOrbitattitudeMission2016}。沿 NRHO 的六自由度相对动力学被用于交会对接与编队重构，姿态约束来自对接走廊、敏感器指向与推力方向\cite{colombiFloquetModesStability2021,colagrossiGuidanceNavigationControl2021}。

## 工程影响

姿轨耦合对轨迹优化的影响有三点。

第一，可行域变小。推力方向受姿态与力矩上限约束，原先三自由度模型给出的控制加速度可能无法由任何姿态实现。把推力方向绑定到本体轴后，轨迹必须给姿态机动留出时间，否则推力方向跟不上规划值\cite{fanCoordinativeCoupledAttitude2021}。

第二，优化问题维数与非凸性上升。状态增加四元数与角速度，控制增加力矩，四元数归一化约束、姿态路径约束与执行器饱和都进入问题。六自由度轨迹优化通常用直接配点、序列凸规划或模型预测控制求解\cite{szmukSuccessiveConvexificationRealTime2020,maoSuccessiveConvexificationNonconvex2016}。

第三，内外环分离失效。把姿态控制当作快内环、轨道控制当作慢外环，前提是姿态响应远快于轨道变化。强耦合或大力矩机动时，姿态跟踪误差直接改变推力方向，进而改变轨道，外环设计的模型误差不再是小量。此时需要把姿态与轨道放进同一个预测模型\cite{colagrossiGuidanceNavigationControl2021}。

## 与相关概念的辨析

六自由度与姿轨耦合不是同义词。六自由度指状态包含平动三个自由度与转动三个自由度，一个六自由度模型仍可能把推力方向当作独立控制量，只在事后检查姿态能否实现。完整的姿轨耦合模型要求推力方向与姿态之间的代数关系进入动力学方程，并要求重力梯度等姿态力矩依赖轨道状态\cite{garciaTrajectoryOptimizationSatellite2005}。

轨道-姿态耦合在 CR3BP 中还指自然动力学意义上的耦合，即刚体在非惯性系中同时做轨道运动与姿态运动，即使没有推力也存在。推力器固连本体带来的耦合是控制意义上的耦合，两者可以叠加，但来源不同\cite{guzzettiCoupledOrbitattitudeDynamics2014}。

## 相关概念

- [相对运动（Relative Motion）](/glossary/dynamics/relative-guidance-control/relative-motion/)
- [圆形限制性三体问题（CR3BP）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [航天器编队飞行（Spacecraft Formation Flying）](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [重力梯度矩阵（Gravity Gradient Matrix）](/glossary/fundamentals/gravity-gradient-matrix/)
- [航天器局部轨道坐标系（RSW / LVLH / VNC / Hill / Euler-Hill Frame）](/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)
- [序列凸规划（SCP）](/glossary/dynamics/optimal-control/scp/)
