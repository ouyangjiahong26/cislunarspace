---
title: 隐式仿真轨迹优化软件（Optimal Trajectories by Implicit Simulation, OTIS）
description: 波音公司开发的通用轨迹优化程序，用基于三次 Hermite 插值的隐式配点把多阶段最优控制问题转录为非线性规划，由 NPSOL 求解，是直接配点法最早的工程实现之一。
keywords: 隐式仿真轨迹优化软件, Optimal Trajectories by Implicit Simulation, OTIS, 轨迹优化, 直接配点法, 配点法, Hermite-Simpson, 隐式积分, NPSOL, 非线性规划, 直接转录, 多阶段最优控制, 航天动力学, 地月空间
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 隐式仿真轨迹优化软件（Optimal Trajectories by Implicit Simulation, OTIS）
  desc: 用隐式 Hermite 配点把多阶段最优控制问题转录为非线性规划的通用轨迹优化程序。
  image: /logo.png
og:
  title: 隐式仿真轨迹优化软件（OTIS）详解 | 术语定义
  description: OTIS 的定义、隐式配点转录、NPSOL 求解、工程应用与局限。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 隐式仿真轨迹优化软件（OTIS）详解 | 术语定义
  description: OTIS 的定义、隐式配点转录、NPSOL 求解、工程应用与局限。
  image: /logo.png
permalink: /glossary/other/otis/
aliases:
  - OTIS
  - Optimal Trajectories by Implicit Simulation
  - 隐式仿真轨迹优化软件
related:
  - ref: dynamics/optimal-control/direct-collocation
    relation: broader
  - ref: dynamics/optimal-control/hermite-simpson-method
    relation: broader
  - ref: dynamics/optimal-control/direct-methods
    relation: broader
  - ref: dynamics/optimal-control/tosocs
    relation: related
---

# 隐式仿真轨迹优化软件（Optimal Trajectories by Implicit Simulation, OTIS）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

隐式仿真轨迹优化软件（Optimal Trajectories by Implicit Simulation, OTIS）是波音公司开发的通用轨迹优化程序。它把多阶段最优控制问题转录为非线性规划：状态与控制在各阶段网格点上的取值是决策变量，区间内用三次 Hermite 多项式插值状态，中点状态由端点状态与端点导数构造，配点处的缺陷约束使离散轨迹满足动力学方程，路径约束与性能指标在网格点上计算。转录得到的非线性规划由 NPSOL 求解\cite{vlasesOptimalTrajectoriesImplicit1990}。

名称中的隐式指状态不由逐段前向积分生成，而是与缺陷约束一起作为代数方程同时求解。显式打靶每步积分状态，只把控制参数留给优化器。隐式转录把状态也交给优化器，两类方法的变量规模与收敛域因此不同\cite{bettsSurveyNumericalMethods1998}。

## 方法构成

- 配点格式。采用基于三次 Hermite 插值的配点，区间中点状态由端点状态与端点动力学构造，缺陷约束在 Simpson 积分意义上施加，对应精度 3 阶的 Hermite-Simpson 格式\cite{hargravesDirectTrajectoryOptimization1987,vlasesOptimalTrajectoriesImplicit1990}。Hargraves 与 Paris 1987 年把配点残差写成等式约束交给非线性规划，这一做法是直接配点法的起点。
- 稀疏结构。缺陷约束只耦合相邻网格点，雅可比矩阵与 Hessian 矩阵按带状稀疏。网格点增加时变量数线性增长，稀疏线性代数能力决定可求解的问题规模\cite{bettsSurveyNumericalMethods1998}。
- 多阶段与事件。程序按阶段组织轨迹，各阶段可以使用不同的动力学、约束与目标，阶段交界处用事件条件连接。这一结构适合助推、滑行、机动等多段任务。
- 求解器。NPSOL 是序列二次规划实现，用拟牛顿近似 Hessian 并处理不等式约束，是 1990 年代轨迹优化软件常用的非线性规划后端\cite{gillSNOPTSQPAlgorithm2002,bettsSurveyNumericalMethods1998}。

## 工程应用

OTIS 面向通用任务描述，动力学、约束与目标由用户给定，同一套转录与求解流程用于飞机、导弹与航天器轨迹\cite{vlasesOptimalTrajectoriesImplicit1990}。在直接法的发展中，它的意义在于证明配点加非线性规划可以在工程规模的问题上稳定收敛。此后出现的 SOCS 与 GPOPS-II 等工具沿用直接转录路线，分别在稀疏序列二次规划与 hp 自适应伪谱法上扩展求解能力\cite{bettsSurveyNumericalMethods1998,pattersonGPOPSIIMATLABSoftware2014}。

地月空间轨迹设计中的低推力转移、晕轨道维持与多段借力序列，都属于直接转录的适用范围。这类问题的动力学在圆型限制性三体问题或高精度星历模型下光滑，配点法可以用较少节点得到高精度解，见[直接配点法](/glossary/dynamics/optimal-control/direct-collocation/)与[Hermite-Simpson 方法](/glossary/dynamics/optimal-control/hermite-simpson-method/)。使用 OTIS 这类通用程序时，动力学模型、单位制与阶段划分由用户负责，求解器收敛不校核建模是否正确。

## 局限

隐式转录把状态、控制与缺陷约束同时交给非线性规划，变量与约束规模随网格点数线性增长，长时域或高维问题需要稀疏求解器与合理网格\cite{bettsSurveyNumericalMethods1998}。3 阶配点格式在轨迹曲率大或存在推力切换时需要更密的网格，否则缺陷约束不能保证离散解逼近连续解。通用程序把动力学建模留给用户，模型错误不会因求解收敛而暴露。

## 相关概念

- [直接配点法（Direct Collocation）](/glossary/dynamics/optimal-control/direct-collocation/)
- [Hermite-Simpson 方法](/glossary/dynamics/optimal-control/hermite-simpson-method/)
- [直接法](/glossary/dynamics/optimal-control/direct-methods/)
- [伪谱法](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [稀疏最优控制轨迹优化软件](/glossary/dynamics/optimal-control/tosocs/)
