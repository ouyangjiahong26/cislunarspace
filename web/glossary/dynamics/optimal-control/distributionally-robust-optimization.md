---
title: 分布鲁棒优化（Distributionally Robust Optimization）
description: 在随机参数的概率分布只能由分布不确定集刻画时，对不确定集内的最坏分布求期望目标或期望约束最优的优化范式。词条覆盖矩信息、φ 散度、Wasserstein 距离三类不确定集，对应的凸对偶与可解重塑、样本外性能保证，以及与随机规划、鲁棒优化、机会约束的区别和航天器交会对接随机模型预测控制中的应用。
keywords: 分布鲁棒优化, distributionally robust optimization, DRO, 分布不确定集, 矩不确定集, Wasserstein 距离, φ 散度, 最坏情形期望, 机会约束, 随机模型预测控制, 航天器交会对接
author: 天疆说
date: 2026-12-19
lastUpdated: 2026-12-19
wechatShare:
  title: 分布鲁棒优化（Distributionally Robust Optimization）
  desc: 分布信息不完全时的最坏情形期望优化范式，含不确定集类型、可解重塑与航天器交会对接应用。
  image: /logo.png
og:
  title: 分布鲁棒优化详解 | 术语定义
  description: 在分布不确定集上对最坏分布期望求最优的优化范式，覆盖矩信息、φ 散度、Wasserstein 不确定集、可解重塑与航天器随机模型预测控制应用。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 分布鲁棒优化详解 | 术语定义
  description: 分布不确定集、矩信息与 Wasserstein 重塑，以及航天器交会对接随机模型预测控制中的分布鲁棒优化。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/distributionally-robust-optimization/
aliases:
  - distributionally robust optimization
  - distributionally robust optimisation
  - DRO
  - 分布鲁棒优化
related:
  - ref: dynamics/optimal-control/chance-constraint
    relation: related
  - ref: dynamics/optimal-control/constrained-nonlinear-optimization
    relation: related
  - ref: dynamics/libration-point-orbits/lbmpc
    relation: related
---

# 分布鲁棒优化（Distributionally Robust Optimization）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

分布鲁棒优化（distributionally robust optimization，DRO）是在随机参数的概率分布不能精确已知、只能限定在一个分布不确定集内时，对不确定集里的最坏分布求最优的优化范式。设决策变量为 $\boldsymbol{x}$，随机向量 $\boldsymbol{\xi}$ 的概率分布 $\mathbb{P}$ 属于分布不确定集 $\mathcal{P}$，目标函数为 $f$，最坏情形期望形式写作

$$
\min_{\boldsymbol{x}\in\mathcal{X}}\ \sup_{\mathbb{P}\in\mathcal{P}}\ \mathbb{E}_{\mathbb{P}}\left[f(\boldsymbol{x},\boldsymbol{\xi})\right],
$$

带期望约束的问题把约束写成对所有 $\mathbb{P}\in\mathcal{P}$ 都有 $\mathbb{E}_{\mathbb{P}}[g(\boldsymbol{x},\boldsymbol{\xi})]\le 0$，也可以只对违反概率设限，成为分布鲁棒机会约束。分布不确定集 $\mathcal{P}$ 由已知的分布信息构造，例如均值与协方差、名义分布附近的散度半径、到经验分布的 Wasserstein 距离，或者不确定参数取值的支撑集。

当 $\mathcal{P}$ 只含真实分布这一个元素时，问题退化为分布已知的随机规划。当 $\mathcal{P}$ 取支撑集上的全部概率分布时，期望目标的最坏情形等于在最坏实现处取值，问题退化为鲁棒优化。分布鲁棒优化占据两者之间的位置，用有限或部分的分布信息换取比经典鲁棒优化更低的保守性，同时避免把名义分布当作真实分布带来的误设风险\cite{benTalRobustSolutionsOptimization2013,delageDistributionallyRobustOptimization2010}。分布鲁棒随机规划的一般形式、对偶结构与计算性质见 Shapiro 的系统讨论\cite{shapiroDistributionallyRobustStochastic2017}。

## 分布不确定集

分布不确定集决定分布鲁棒问题的含义与可解性。按构造方式，常见的有三类。

### 矩信息不确定集

只已知随机向量的均值、协方差，有时还已知支撑集，所有满足这些矩条件的概率分布构成不确定集。Delage 与 Ye 研究均值、协方差与支撑集同时受限的模型，说明最坏情形期望与风险度量的分布鲁棒问题可以化为凸半定规划或可高效求解的凸问题\cite{delageDistributionallyRobustOptimization2010}。Calafiore 与 El Ghaoui 研究只知均值与协方差的线性约束机会约束，证明其最坏情形形式可等价为二阶锥规划\cite{calafioreDistributionallyRobustChance2006}。矩信息最容易从历史数据中估计，但高阶分布信息全部缺失，不确定集通常较宽，得到的策略偏保守。

### φ 散度不确定集

以名义分布 $\mathbb{P}_0$ 为中心，用 φ 散度 $D_\varphi(\mathbb{P}\Vert\mathbb{P}_0)\le\rho$ 划定允许的分布偏差，Kullback-Leibler 散度与 χ² 散度都是常见选择。半径 $\rho$ 控制对名义分布的信任程度，$\rho=0$ 时退化为名义分布上的随机规划，$\rho$ 增大时保守性提高。Ben-Tal 等证明，对由 φ 散度描述的不确定概率，鲁棒对应问题可以写成有限维凸规划，某些散度下还可进一步化为二阶锥或半定规划，给出的上界是保守的可行解\cite{benTalRobustSolutionsOptimization2013}。Wiesemann 等把矩信息、散度等构造统一成广义矩约束下的分布不确定集，给出凸目标下把分布鲁棒问题化为锥规划的框架\cite{wiesemannDistributionallyRobustConvex2014}。

### Wasserstein 不确定集

以经验分布 $\hat{\mathbb{P}}_N$ 为中心，用最优传输的 Wasserstein 距离 $\mathcal{W}_p(\mathbb{P},\hat{\mathbb{P}}_N)\le\rho$ 定义不确定集。半径 $\rho$ 直接对应真实分布偏离经验分布的程度，可以随样本数 $N$ 收缩。Mohajerin Esfahani 与 Kuhn 证明 Wasserstein 分布鲁棒优化具有有限样本的样本外性能保证，并给出线性规划、二阶锥规划等可解重塑\cite{mohajerinEsfahaniDataDrivenDistributionallyRobust2018}。Gao 与 Kleywegt 进一步分析一般损失函数下 Wasserstein 分布鲁棒问题的强对偶、可解条件与统计性质\cite{gaoDistributionallyRobustStochastic2023}。与矩信息和散度不确定集相比，Wasserstein 不确定集不需要预先选定参数分布族，直接由数据构造，在数据驱动场景中使用较多。

## 与相邻概念的区别

与随机规划的区别在于分布假设。随机规划假定分布已知，常用样本平均近似（sample average approximation, SAA）把期望换成样本均值。分布鲁棒优化把期望换成不确定集上的最坏期望，样本平均近似可看作其单点不确定集特例，Bertsimas 等把鲁棒样本平均近似纳入统一框架，说明两类方法在样本外性能上的联系\cite{bertsimasRobustSampleAverage2018}。分布鲁棒问题的保守程度由不确定集宽度控制，不确定集过宽会使目标值偏高、控制偏保守。

与鲁棒优化的区别在于是否使用概率信息。经典鲁棒优化要求约束对不确定集内的每个实现成立，目标通常取最坏实现值，不使用分布或概率。分布鲁棒优化在概率分布层面取最坏，矩信息或名义分布已知时能给出比逐实现取最坏更紧的刻画。支撑集上的全体分布取最坏时，两者对线性期望目标一致，这一极限关系是区分两类方法的边界。

与机会约束的区别在于约束对象。机会约束限制含随机变量的约束被违反的概率，见[机会约束（Chance Constraint）](/glossary/dynamics/optimal-control/chance-constraint/)。分布鲁棒机会约束要求违反概率在分布不确定集上取最坏后仍不超过风险参数，因而结合了机会约束的概率刻画与分布鲁棒优化的不确定集思想。两者共用矩信息、散度与 Wasserstein 不确定集这套工具，但机会约束约束事件概率，分布鲁棒优化约束期望目标或期望约束。

## 求解与计算

分布鲁棒优化的内层是对概率分布取上确界，直接离散化会遇到无限维问题。可解性依赖不确定集的结构与目标的凸性。矩信息不确定集与线性约束可以化为凸程序\cite{calafioreDistributionallyRobustChance2006,delageDistributionallyRobustOptimization2010}。φ 散度不确定集在多种散度下可通过对偶写成有限维凸问题\cite{benTalRobustSolutionsOptimization2013,wiesemannDistributionallyRobustConvex2014}。Wasserstein 不确定集在损失函数满足适当条件时可化为有限维凸程序，并给出样本外概率保证\cite{mohajerinEsfahaniDataDrivenDistributionallyRobust2018,gaoDistributionallyRobustStochastic2023}。对一般非线性目标、非凸约束或一般不确定集，内层最坏分布问题可能没有闭式解，整体问题也可能非凸，此时需要借助对偶松弛、序列凸化或采样近似求解，不能假定总能精确等价为凸问题\cite{shapiroDistributionallyRobustStochastic2017}。

计算代价主要由不确定集结构和决策变量维数决定。矩信息模型引入矩阵变量与半定约束，求解规模随决策变量维数增长，在轨迹优化中使用时需要考虑这一代价\cite{delageDistributionallyRobustOptimization2010}。散度与 Wasserstein 模型的对偶问题规模与样本数成正比，样本多时计算量上升。半径可用置信水平约束或数据驱动的方式选择，使最坏情形性能与名义性能保持平衡\cite{mohajerinEsfahaniDataDrivenDistributionallyRobust2018}。

## 在航天器控制与轨道优化中的应用

航天器交会对接与轨道转移受测量误差、外部扰动与模型误差影响，真实扰动分布往往不能精确已知。只假设扰动均值与方差已知时，随机模型预测控制中的期望目标与机会约束都可用分布鲁棒形式刻画，进而化成凸优化问题在线求解。Li 与 Zhang 研究三维航天器交会对接的随机模型预测控制，考虑无界外部扰动且只假设其均值与方差信息已知，交会阶段处理障碍规避，对接阶段处理视线锥、姿态控制带宽与推力方向约束，用分布鲁棒优化把问题化为凸优化问题。数值算例表明其性能优于已有的模型预测控制与鲁棒模型预测控制策略\cite{liStochasticModelPredictive2021}。

在更一般的轨道优化中，分布鲁棒方法用于处理状态估计误差、推力执行偏差与未建模加速度的分布不确定性。不确定集宽度决定轨迹的保守程度，临界任务中需要在燃料消耗、转移时间与最坏情形满足概率之间权衡。机会约束模型预测控制中的分布鲁棒重塑与这里的期望形式共享不确定集工具，区别在约束的事件概率与期望形式，见[机会约束（Chance Constraint）](/glossary/dynamics/optimal-control/chance-constraint/)的分布鲁棒重塑一节。

地月空间文献里的 DRO 更常指远距离逆行轨道（Distant Retrograde Orbit），本词条的 DRO 是分布鲁棒优化（Distributionally Robust Optimization）的缩写，阅读时按上下文区分，轨道含义见[远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)。

## 相关概念

- [机会约束（Chance Constraint）](/glossary/dynamics/optimal-control/chance-constraint/)
- [约束非线性优化（Constrained Nonlinear Optimization）](/glossary/dynamics/optimal-control/constrained-nonlinear-optimization/)
- [李雅普诺夫模型预测控制（Lyapunov-Based Model Predictive Control）](/glossary/dynamics/libration-point-orbits/lbmpc/)
