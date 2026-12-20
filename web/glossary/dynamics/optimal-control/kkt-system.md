---
title: 卡罗需-库恩-塔克条件（Karush-Kuhn-Tucker Conditions）
description: 约束非线性规划的一阶必要条件。平稳性、原始可行性、对偶可行性与互补松弛四组条件联立成方程组后，决策变量与乘子一并求解，直接法轨迹优化转录出的非线性规划最终就由求解器解这个方程组。
keywords: 卡罗需-库恩-塔克条件, Karush-Kuhn-Tucker Conditions, KKT 条件, KKT system, KKT 系统, KKT 乘子, 一阶必要条件, 约束非线性规划, 互补松弛, 对偶可行性, 平稳性, 约束规范, 直接法, 非线性规划, NLP, 协态映射
aliases:
  - Karush-Kuhn-Tucker Conditions
  - Karush-Kuhn-Tucker conditions
  - KKT Conditions
  - KKT conditions
  - KKT system
  - KKT System
  - KKT 条件
  - KKT 系统
  - KKT 条件系统
  - 卡罗需-库恩-塔克条件
  - 卡罗需库恩塔克条件
  - KKT 乘子
author: 天疆说
date: 2026-12-12
lastUpdated: 2026-12-19
wechatShare:
  title: 卡罗需-库恩-塔克条件（Karush-Kuhn-Tucker Conditions）
  desc: 约束非线性规划的一阶必要条件，直接法轨迹优化的求解对象。
  image: /logo.png
og:
  title: 卡罗需-库恩-塔克条件（Karush-Kuhn-Tucker Conditions）详解 | 术语定义
  description: 约束非线性规划的一阶必要条件，四组条件联立成方程组后决策变量与乘子一并求解，直接法轨迹优化转录出的非线性规划解的就是这个方程组。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 卡罗需-库恩-塔克条件（Karush-Kuhn-Tucker Conditions）详解 | 术语定义
  description: 约束非线性规划的一阶必要条件，直接法轨迹优化的求解对象。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/kkt-system/
related:
  - ref: dynamics/optimal-control/constrained-nonlinear-optimization
    relation: broader
  - ref: dynamics/foundations/stationarity-condition
    relation: related
  - ref: dynamics/optimal-control/direct-methods
    relation: related
  - ref: dynamics/optimal-control/pseudospectral-method
    relation: related
  - ref: dynamics/optimal-control/pontryagins-maximum-principle
    relation: related
  - ref: dynamics/optimal-control/lagrange-relaxation
    relation: related
  - ref: dynamics/optimal-control/costate-mapping
    relation: related
---

# 卡罗需-库恩-塔克条件（Karush-Kuhn-Tucker Conditions）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

卡罗需-库恩-塔克条件（Karush-Kuhn-Tucker Conditions，下称 KKT 条件）是约束非线性规划的一阶必要条件，以 Karush、Kuhn、Tucker 三人命名。考虑问题

$$
\min_{\boldsymbol{x}} f(\boldsymbol{x}) \quad \text{s.t.} \quad g_i(\boldsymbol{x}) \le 0,\ i=1,\dots,m, \qquad h_j(\boldsymbol{x}) = 0,\ j=1,\dots,p,
$$

构造拉格朗日函数 $L(\boldsymbol{x},\boldsymbol{\mu},\boldsymbol{\lambda}) = f(\boldsymbol{x}) + \sum_{i=1}^{m}\mu_i g_i(\boldsymbol{x}) + \sum_{j=1}^{p}\lambda_j h_j(\boldsymbol{x})$。若 $\boldsymbol{x}^{*}$ 是局部最优解且在该点某个约束规范成立，则存在乘子 $\boldsymbol{\mu}^{*}$ 与 $\boldsymbol{\lambda}^{*}$ 使四组条件同时成立，分别是平稳性 $\nabla_{\boldsymbol{x}} L = \boldsymbol{0}$、原始可行性 $g_i(\boldsymbol{x}^{*}) \le 0$ 与 $h_j(\boldsymbol{x}^{*}) = 0$、对偶可行性 $\mu_i^{*} \ge 0$、互补松弛 $\mu_i^{*} g_i(\boldsymbol{x}^{*}) = 0$\cite{bettsPracticalMethodsOptimal2010}。

把这四组条件连同乘子一起当作未知量写成联立方程组，就是文献中所说的 KKT 系统（KKT system）。它的未知量是决策变量与乘子，方程由平稳性给出的梯度方程、乘子非负性与互补松弛条件共同组成，规模随变量个数与约束个数同步增长。所谓解一个约束优化问题，在数值上就是求这个非线性方程组的解，再检验求得的点对应的是否为局部最优\cite{bettsPracticalMethodsOptimal2010,gillSNOPTSQPAlgorithm2002}。

## 四组条件的含义

平稳性要求拉格朗日函数对每个决策变量的偏导数为零，它把目标函数的梯度与各约束的梯度用乘子加权后相消。原始可行性只要求候选点满足原有的等式与不等式约束。对偶可行性规定不等式约束的乘子非负，等式约束的乘子符号不受限制。互补松弛要求每一对不等式乘子与约束值至少有一个为零，活跃约束（$g_i = 0$）才允许对应乘子取正值，非活跃约束的乘子必须为零。

必要性依赖约束规范。常用的是线性无关约束规范，即最优点处活跃约束的梯度线性无关，此时乘子唯一。约束规范不成立时，乘子可能不存在，KKT 条件在最优点处不成立，文献里因此有更弱的替代规范。反过来，若目标函数与不等式约束为凸函数、等式约束为仿射函数，KKT 条件同时成为全局最优的充分条件。一般非凸问题上 KKT 只是一阶必要，判定局部极小还要看二阶充分条件。

## 与最优控制一阶必要条件的关系

直接法把最优控制问题离散转录为有限维非线性规划，决策变量是节点上的状态与控制，约束是动力学等式与边界条件，求解器解的就是这个非线性规划的 KKT 系统\cite{hullConversionOptimalControl1997,bettsSurveyNumericalMethods1998}。等式约束的乘子与连续问题的协态对应，不等式约束的乘子对应路径约束与推力上下界，互补松弛则描述推力是否取在边界上。

伪谱法把这个对应写成了定理。Gauss 与 Radau 配点的协态映射定理说明，离散非线性规划的 KKT 乘子在已知线性变换下收敛到连续最优控制问题的协态，因此求解器给出的乘子可以直接用来构造开关函数与检验最优性\cite{bensonGaussPseudospectralTranscription2005,bensonDirectTrajectoryOptimization2006,gargUnifiedFrameworkNumerical2010,huntingtonAdvancementAnalysisGauss2007}。已有词条对这条对应关系的讨论见[伪谱法](/glossary/dynamics/optimal-control/pseudospectral-method/)与[直接法](/glossary/dynamics/optimal-control/direct-methods/)。

间接法从[庞特里亚金极大值原理](/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)出发，在结构上与 KKT 平行。平稳性条件对应极大值原理里对控制的平稳性要求，互补松弛对应开关函数在推力边界上的取值规则，区别在于前者写在有限维参数空间，后者写在连续时间函数空间。

## 数值求解中的用法

序列二次规划在每步用二次近似目标函数、线性近似约束，解一个二次规划子问题，其 KKT 矩阵由拉格朗日函数的海森矩阵与约束雅可比拼成，求解该矩阵方程得到下一步的搜索方向与乘子估计\cite{gillSNOPTSQPAlgorithm2002}。内点法把不等式约束经松弛变量转成等式，对互补松弛项加障碍项，在每步迭代中解一个被扰动过的 KKT 系统，扰动参数趋于零时收敛到原问题的解\cite{wrightInteriorpointRevolutionOptimization2004}。

直接配点转录出的 KKT 系统雅可比矩阵高度稀疏，稀疏线性代数与稀疏有限差分是能否处理上千节点的关键。乘子在求解收敛后一并给出，可用来做灵敏度分析、改进初值估计，或判断哪些约束在最优解上活跃。

## 术语辨析

- KKT 条件与 KKT 系统：条件指四组判据本身，系统指把四组判据与乘子写成联立方程组的形式。文献里两者常混用，讲求解算法时多指后者。
- [平稳性条件](/glossary/dynamics/foundations/stationarity-condition/)：四组条件中的一组，在最优控制语境下专指哈密顿函数对控制变量的偏导数为零。它不是 KKT 条件的同义词。
- 二阶条件：KKT 条件只看一阶信息，局部极小的判定还需要拉格朗日函数海森矩阵在约束切空间上的正定性。

## 相关概念

- [约束非线性优化（Constrained Nonlinear Optimization）](/glossary/dynamics/optimal-control/constrained-nonlinear-optimization/)
- [直接法（Direct Method）](/glossary/dynamics/optimal-control/direct-methods/)
- [伪谱法（Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [平稳性条件（Stationarity Condition）](/glossary/dynamics/foundations/stationarity-condition/)
- [庞特里亚金极大值原理（Pontryagin's Maximum Principle）](/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [拉格朗日松弛（Lagrange Relaxation）](/glossary/dynamics/optimal-control/lagrange-relaxation/)
- [协态映射（Costate Mapping）](/glossary/dynamics/optimal-control/costate-mapping/)
