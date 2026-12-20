---
title: 协态映射（Costate Mapping）
description: 在最优控制与轨迹优化中把协态变量在两组坐标或轨道要素之间线性变换，或把离散非线性规划的拉格朗日乘子换算为连续问题协态的映射方法与对应关系。覆盖变分法给出的雅可比转置变换、Gauss 与 Radau 伪谱法的协态映射定理，以及零初值算法中的最小能量辅助问题与同伦应用。
keywords: costate mapping, costate map, costate mapping principle, covector mapping, 协态映射, 协态映射定理, 协态映射原理, 协态变量, 拉格朗日乘子, KKT 乘子, 伪谱法, Radau 伪谱法, 直接法, 间接法, 初始协态, 轨迹优化
author: 天疆说
date: 2026-12-19
lastUpdated: 2026-12-19
wechatShare:
  title: 协态映射（Costate Mapping）
  desc: 协态在坐标变换间与从离散 NLP 乘子到连续协态之间的映射方法，含伪谱协态映射定理与零初值算法应用。
  image: /logo.png
og:
  title: 协态映射详解 | 术语定义
  description: 把协态在两组坐标或轨道要素之间变换，或从离散非线性规划乘子换算到连续协态的方法与定理，覆盖伪谱协态映射定理与小推力轨迹优化零初值算法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 协态映射详解 | 术语定义
  description: 协态在坐标变换间与从离散 NLP 乘子到连续协态之间的映射，覆盖伪谱协态映射定理与小推力轨迹优化应用。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/costate-mapping/
aliases:
  - costate mapping
  - costate maps
  - costate map
  - costate mapping principle
  - covector mapping
  - covector mapping theorem
  - 协态映射
  - 协态映射定理
  - 协态映射原理
related:
  - ref: dynamics/optimal-control/co-state-variables
    relation: related
  - ref: dynamics/optimal-control/kkt-system
    relation: related
  - ref: dynamics/optimal-control/pseudospectral-method
    relation: related
  - ref: dynamics/optimal-control/direct-methods
    relation: related
  - ref: dynamics/optimal-control/indirect-methods
    relation: related
  - ref: dynamics/optimal-control/adjoint-control-transformation
    relation: related
  - ref: fundamentals/mact
    relation: related
---

# 协态映射（Costate Mapping）

> 本文作者：天疆说
>
> 术语来源：Costate mapping for indirect trajectory optimization (Taheri、Arya 和 Junkins, 2021)，The Zero Initial Guess Algorithm for Low-Thrust Trajectory Optimization with Its Application in Cislunar Space (Zhang、Zhang 和 Zhang, 2025)
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

协态映射（costate mapping）在最优控制与轨迹优化中指两类相关但对象不同的变换。第一类把协态变量在两组坐标或轨道要素之间变换。设状态坐标由 $\mathbf{x}$ 非线性映射到 $\mathbf{z}=\boldsymbol{\varphi}(\mathbf{x})$，其雅可比矩阵 $\mathbf{J}=\partial\boldsymbol{\varphi}/\partial\mathbf{x}$ 在映射光滑可逆处非奇异，则由 $\boldsymbol{\lambda}_x^{\top}\mathrm{d}\mathbf{x}=\boldsymbol{\lambda}_z^{\top}\mathrm{d}\mathbf{z}$ 得到协态的线性变换

$$
\boldsymbol{\lambda}_x=\mathbf{J}^{\top}\boldsymbol{\lambda}_z,\qquad
\boldsymbol{\lambda}_z=\mathbf{J}^{-\top}\boldsymbol{\lambda}_x.
$$

这种变换保持 Hamilton 形式与一阶必要条件，使设计者可以在数值条件更好或物理意义更清楚的坐标与轨道要素中求解，再把解映射回目标坐标，变分法给出的雅可比矩阵是映射关系的核心\cite{taheriCostateMappingIndirect2021}。第二类把直接转录得到的离散非线性规划拉格朗日乘子换算为连续最优控制问题的协态。离散问题的 KKT 条件在伪谱离散下逼近连续问题的一阶必要条件，乘子与协态之间由已知的线性变换关联，Gauss 与 Radau 配点的伪谱法满足协态映射定理（covector mapping theorem），也称为协态映射原理，因而可以直接由求解器输出的乘子重构协态时间历程\cite{bensonGaussPseudospectralTranscription2005,bensonDirectTrajectoryOptimization2006,gargUnifiedFrameworkNumerical2010,huntingtonAdvancementAnalysisGauss2007}。两类用法在零初值算法里连成一条求解链，先从伪谱离散乘子映射出辅助问题的初始协态，再沿同伦路径过渡到目标问题\cite{zhangZeroInitialGuessAlgorithm2025}。

## 坐标与轨道要素之间的协态映射

第一类映射从变分法出发。给定两组状态坐标或两组轨道要素之间的非线性变换，对变分方程作坐标替换，就得到对应协态之间的线性变换，变换矩阵是状态映射的雅可比矩阵的转置，逆映射只需取雅可比矩阵的逆再转置。该关系沿整条参考轨迹逐点成立，因而既可以在每个积分节点上把协态时间历程换到另一组变量，也可以只把初始协态或边值条件映射过去再求解间接法两点边值问题。它成立的前提是状态映射在所用区间内光滑且局部可逆，映射奇异或跨越定义域边界时不能直接套用。

Taheri、Arya 与 Junkins 把这一思路用于间接法轨迹优化，提出基于变分方法的协态映射框架，说明非线性映射的雅可比是协态向量映射理论的关键部分，并用它映射不同坐标与轨道要素之间的协态，验证映射精度后求解最小时间与最小燃料的航天器轨迹优化问题，还给出了平面、自由终端时间、最小时间轨道交会机动这一类问题的新解法\cite{taheriCostateMappingIndirect2021}。在工程上，这相当于允许在物理上直观或数值上良态的坐标中建模与求解，在需要施加边界条件或检验最优性时再回到物理坐标，避免为了迁就间接法的数值敏感性而放弃更合适的坐标描述。

## 离散乘子到连续协态的协态映射

第二类映射连接直接法与间接法。直接转录把最优控制问题化为有限维非线性规划，求解器收敛后同时给出节点状态、控制与 KKT 乘子。伪谱法的协态映射定理指出，Gauss 与 Radau 配点下离散非线性规划的 KKT 乘子经过一个已知的线性变换，收敛到连续最优控制问题在节点处的协态，变换依赖配点节点、微分矩阵与终端时间缩放，不是简单地把乘子原样当作协态\cite{bensonGaussPseudospectralTranscription2005,bensonDirectTrajectoryOptimization2006,huntingtonAdvancementAnalysisGauss2007,gargUnifiedFrameworkNumerical2010}。Legendre-Gauss-Lobatto 配点的情况还要处理端点加权，Gauss 与 Radau 配点的映射形式更直接\cite{bensonDirectTrajectoryOptimization2006,gargUnifiedFrameworkNumerical2010}。在几类常用伪谱配点中，Radau 伪谱法满足协态映射原理\cite{zhangZeroInitialGuessAlgorithm2025}，因此直接法给出的乘子可以在同一套节点上重建协态。

这条映射在工程上有四个直接用途。第一是重构协态时间历程，不必解析推导庞特里亚金极大值原理就能拿到节点协态。第二是构造开关函数与检验一阶最优性条件，用于判断直接法解是否满足目的泛函的必要条件。第三是用哈密顿量沿轨迹是否守恒做数值精度校核。第四是把伪谱法得到的协态作为间接打靶或同伦过程的初值，形成直接法与间接法衔接的混合求解路线\cite{gargUnifiedFrameworkNumerical2010}。伪谱离散与协态映射定理的细节见[伪谱法（Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)，离散最优性条件本身见[卡罗需-库恩-塔克条件（Karush-Kuhn-Tucker Conditions）](/glossary/dynamics/optimal-control/kkt-system/)。

## 在地月小推力轨迹优化中的应用

Zhang、Zhang 与 Zhang 2025 提出的零初值算法把第二类协态映射用作间接法的初值来源。方法先用 Radau 伪谱法把最小能量（minimum-energy）辅助问题转录为非线性规划并求解，得到最优控制律与过程变量。由于 Radau 伪谱法满足协态映射原理，第一阶段非线性规划的拉格朗日乘子可以映射出最小能量问题的初始协态。随后构造递减步长的同伦参数，用序列二次规划在打靶过程中逐步调整代价函数，把最小能量问题过渡到最小燃料（minimum-fuel）问题，最终由正向积分得到最优燃料轨迹与最优控制律\cite{zhangZeroInitialGuessAlgorithm2025}。整个过程不需要为状态、控制或协态给出初值猜测，同时保留间接法沿路径满足庞特里亚金极小值原理的性质，避开了纯直接法可能给出次优解的问题。

该文把该方法用于地月空间低推力交会问题，求解了 L1 邻域、L2 邻域与 L2 南侧近直线晕轨道（NRHO）三类场景的最小时间与最小燃料交会轨迹，并报告最小燃料场景下相对传统双脉冲机动可降低 42.36% 至 84.62% 的燃料消耗\cite{zhangZeroInitialGuessAlgorithm2025}。与既有路线相比，Taheri 等的协态映射方法依赖质量较高的非线性规划初解，同伦法缺少稳定迭代的中间辅助问题，零初值算法用最小能量问题把基于非线性规划的协态映射与同伦过程衔接起来\cite{zhangZeroInitialGuessAlgorithm2025}。同伦与打靶的数值细节见[同伦方法（Homotopy Method）](/glossary/dynamics/numerical-methods/homotopy-method/)与[间接法（Indirect Methods）](/glossary/dynamics/optimal-control/indirect-methods/)。

## 与相邻概念的区别

- [协态变量（Costate Variables）](/glossary/dynamics/optimal-control/co-state-variables/)是映射处理的对象本身。协态映射描述两组协态或乘子与协态之间的变换关系，不改变协态作为目的泛函对状态灵敏度这一对偶变量的含义。
- [对偶控制变换（Adjoint-Control Transformation）](/glossary/dynamics/optimal-control/adjoint-control-transformation/)与[映射伴随控制变换（Mapped Adjoint Control Transformation）](/glossary/fundamentals/mact/)把初始协态参数化为推力方向角等具有物理意义的控制参数，或者把协态在控制参数空间作正则化，目标是拓宽间接法初值收敛域\cite{jawaharlalayyanathanMappedAdjointControl2022}。它们变换的设计变量是初始协态猜测，不做两组坐标之间的协态换算，也不把离散非线性规划乘子映射为连续协态。
- [卡罗需-库恩-塔克条件（Karush-Kuhn-Tucker Conditions）](/glossary/dynamics/optimal-control/kkt-system/)是有限维非线性规划的最优性条件。协态映射定理说的是其乘子在伪谱离散下与连续最优控制问题协态之间的对应，二者是不同层次的对象。
- [直接法（Direct Method）](/glossary/dynamics/optimal-control/direct-methods/)求解离散非线性规划，[间接法（Indirect Methods）](/glossary/dynamics/optimal-control/indirect-methods/)求解由极大值原理导出的两点边值问题。协态映射位于两类方法的衔接处，既可以把直接法的输出转换成间接法可用的协态，也可以把间接法问题换到更适合数值求解的坐标中。

## 相关概念

- [协态变量与共轭方程（Costate Variables and Adjoint Equations）](/glossary/dynamics/optimal-control/co-state-variables/)
- [卡罗需-库恩-塔克条件（Karush-Kuhn-Tucker Conditions）](/glossary/dynamics/optimal-control/kkt-system/)
- [伪谱法（Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [直接法（Direct Method）](/glossary/dynamics/optimal-control/direct-methods/)
- [间接法（Indirect Methods）](/glossary/dynamics/optimal-control/indirect-methods/)
- [对偶控制变换（Adjoint-Control Transformation）](/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- [映射伴随控制变换（Mapped Adjoint Control Transformation）](/glossary/fundamentals/mact/)
