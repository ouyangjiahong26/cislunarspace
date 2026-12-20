---
title: 机会约束（Chance Constraint）
description: 随机优化与控制中的一类概率约束，含随机变量的约束以不低于给定置信水平的概率成立，等价于允许违反概率不超过风险参数 ε。词条覆盖单个机会约束与联合机会约束的概率形式、解析重塑与分布鲁棒重塑等求解途径，以及机会约束模型预测控制在航天器交会对接与碰撞规避中的用法。
keywords: 机会约束, chance constraint, 概率约束, 机会约束模型预测控制, 随机模型预测控制, 分布鲁棒优化, 轨迹优化, 航天器交会对接
author: 天疆说
date: 2026-12-15
lastUpdated: 2026-12-19
wechatShare:
  title: 机会约束（Chance Constraint）
  desc: 含随机变量的约束按给定概率成立：概率形式、单约束与联合约束、主要求解途径及航天器交会对接应用。
  image: /logo.png
og:
  title: 机会约束（Chance Constraint）详解 | 术语定义
  description: 在不确定条件下允许小概率违反的约束形式，覆盖概率形式、解析与分布鲁棒重塑以及机会约束模型预测控制在航天器交会对接中的用法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 机会约束（Chance Constraint）详解 | 术语定义
  description: 含随机变量的约束按给定概率成立，覆盖概率形式、主要求解途径与航天器交会对接中的机会约束模型预测控制。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/chance-constraint/
aliases:
  - chance constraint
  - chance constraints
  - chance-constrained
  - 机会约束
  - 概率约束
related:
  - ref: dynamics/optimal-control/trajectory-constraints
    relation: related
  - ref: navigation/collision-avoidance-maneuver
    relation: related
  - ref: dynamics/libration-point-orbits/lbmpc
    relation: related
  - ref: dynamics/foundations/penalty-coefficient
    relation: related
  - ref: dynamics/optimal-control/distributionally-robust-optimization
    relation: related
---

# 机会约束（Chance Constraint）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

机会约束（chance constraint）是随机优化与随机控制中约束不确定量的一类概率形式。含随机变量的约束不要求对每个实现都成立，而是要求其成立的概率不低于给定的置信水平。设决策变量为 $\boldsymbol{x}$，随机向量为 $\boldsymbol{\xi}$，约束函数为 $g$，风险参数 $\varepsilon\in(0,1)$ 表示允许的违反概率，则机会约束写作

$$
\Pr\{g(\boldsymbol{x},\boldsymbol{\xi})\le 0\}\ge 1-\varepsilon.
$$

Charnes 与 Cooper 在 1959 年提出机会约束规划\cite{charnesChanceConstrainedProgramming1959}。当 $\varepsilon=0$ 时机会约束不再允许违反，退化为以概率 1 成立的硬约束，鲁棒约束是它更强的逐实现版本。置信水平 $1-\varepsilon$ 越低，允许的违反概率越大，可行域相应放宽。

## 单个机会约束与联合机会约束

按概率事件的组织方式，机会约束分为两类。单个机会约束（individual chance constraint）对每一条不等式分别给定置信水平：

$$
\Pr\{g_i(\boldsymbol{x},\boldsymbol{\xi})\le 0\}\ge 1-\varepsilon_i,\qquad i=1,\dots,m.
$$

联合机会约束（joint chance constraint）要求同一组约束以概率至少 $1-\varepsilon$ 同时成立：

$$
\Pr\{g_i(\boldsymbol{x},\boldsymbol{\xi})\le 0,\ i=1,\dots,m\}\ge 1-\varepsilon.
$$

约束相关时两者一般不等价。逐个施加相同置信水平的单个机会约束只限制每条约束各自的违反概率，不保证联合违反概率不超过单条的风险参数，并集界只给出各风险参数之和的上界。联合机会约束直接约束所有约束同时成立的概率，更强，也更难求解。在模型预测控制这类滚动优化问题中，同一时域内各时刻的约束既可以逐时刻写成单个机会约束，也可以对整个时域写成联合机会约束，选择哪一种会影响解的保守性与在线计算量\cite{farinaStochasticLinearModelPredictive2016}。

## 与相邻概念的区别

与鲁棒约束的区别在于对不确定性的处理方式。鲁棒约束要求 $g(\boldsymbol{x},\boldsymbol{\xi})\le 0$ 对不确定集内的所有实现成立，机会约束只要求它以概率 $1-\varepsilon$ 成立，把风险显式量化为可接受的违反概率。扰动无界或分布信息很少时，鲁棒约束容易过分保守甚至不可行，机会约束通过放宽小概率事件换取可行性与性能。

与期望约束和罚函数软约束的区别在于约束的性质。期望约束只限制 $\mathbb{E}[g(\boldsymbol{x},\boldsymbol{\xi})]\le 0$，约束平均满足，不给出违反概率的上界。罚函数法把约束违反量乘以权重加入目标函数，见[罚系数（Penalty Coefficient）](/glossary/dynamics/foundations/penalty-coefficient/)，同样没有概率保证。机会约束直接约束事件概率，与鲁棒约束、期望约束构成不确定优化中三种不同的风险刻画。

与[轨道优化中的约束（Trajectory Constraints）](/glossary/dynamics/optimal-control/trajectory-constraints/)相比，机会约束把随机扰动的统计信息带入约束本身，求解通常需要解析重塑、采样近似或分布鲁棒等价变换。碰撞概率门限在形式上也属于概率约束，但它是特定事件概率的工程判据，机会约束是优化问题中一类约束的通名，两者相关而不等同，碰撞概率在规避机动中的用法见[碰撞规避机动（Collision Avoidance Maneuver, CAM）](/glossary/navigation/collision-avoidance-maneuver/)。

## 求解途径

### 解析重塑

线性高斯情形存在解析的确定性等价形式。设随机向量 $\boldsymbol{\xi}$ 服从均值 $\boldsymbol{\mu}$、协方差 $\boldsymbol{\Sigma}$ 的高斯分布，约束写成仿射形式 $\boldsymbol{a}^{\mathsf{T}}\boldsymbol{\xi}+\boldsymbol{b}\le 0$，其中 $\boldsymbol{a}$ 与 $\boldsymbol{b}$ 依赖决策变量。左侧是高斯随机变量，概率要求等价于

$$
\boldsymbol{a}^{\mathsf{T}}\boldsymbol{\mu}+\boldsymbol{b}+\Phi^{-1}(1-\varepsilon)\sqrt{\boldsymbol{a}^{\mathsf{T}}\boldsymbol{\Sigma}\boldsymbol{a}}\le 0,
$$

其中 $\Phi^{-1}$ 为标准正态分布的逆累积分布函数。$\varepsilon<0.5$ 时该式化为二阶锥约束，可以交给凸优化求解。非线性约束或非高斯分布下没有这种等价形式，概率值一般靠数值积分或采样估计，可行域也可能非凸\cite{farinaStochasticLinearModelPredictive2016}。

### 情景与粒子近似

分布已知但无法解析重塑时，用采样近似机会约束。情景法从分布中抽取 $N$ 个独立样本，要求约束在每个样本上都成立，用有限个确定性样本约束代替概率约束。粒子法把概率分布离散成带权重的粒子集，在预测时域内传播粒子并统计满足约束的比例。近似精度随样本数或粒子数增加而提高，计算量与样本数成正比，尾部事件的概率估计需要更多样本。Blackmore 等把粒子近似用于带机会约束的随机预测控制\cite{blackmoreProbabilisticParticleControl2010}，随机线性模型预测控制综述对机会约束的处理方法有系统总结\cite{farinaStochasticLinearModelPredictive2016}。

### 分布鲁棒重塑

分布不完全已知时，把机会约束写成对分布不确定集的最坏情形要求：

$$
\inf_{\mathbb{P}\in\mathcal{P}}\mathbb{P}\{g(\boldsymbol{x},\boldsymbol{\xi})\le 0\}\ge 1-\varepsilon,
$$

其中 $\mathcal{P}$ 由已知的分布信息构造。若只知均值与协方差，Calafiore 与 El Ghaoui 证明线性约束的分布鲁棒机会约束可以转化为凸的二阶锥形式\cite{calafioreDistributionallyRobustChance2006}。分布鲁棒机会约束不依赖精确分布，代价是通常比基于精确分布的重塑更保守。

## 在航天器控制与轨道优化中的应用

航天器交会对接与轨道转移需要在推进约束、视线约束和避障条件下处理测量误差与外部扰动。机会约束模型预测控制（chance-constrained model predictive control）是随机模型预测控制（stochastic model predictive control, SMPC）中处理概率约束的常见形式，把预测时域内的约束写成概率形式，在每个采样时刻滚动求解，允许以给定风险接受少量违反。

Li 与 Zhang 研究三维航天器交会对接的随机模型预测控制，考虑无界外部扰动，只假设扰动的均值与方差信息已知。交会阶段考虑障碍规避，对接阶段考虑视线锥、姿态控制带宽与推力方向约束，并用分布鲁棒优化把随机模型预测控制问题化为凸优化问题，数值算例表明其性能优于已有的模型预测控制与鲁棒模型预测控制策略\cite{liStochasticModelPredictive2021}。

近直线晕轨道附近的交会同样用到这类方法，Sanchez 等把机会约束模型预测控制用于近直线晕轨道航天器交会\cite{sanchezChanceconstrainedModelPredictive2020}。这类问题沿用[李雅普诺夫模型预测控制（Lyapunov-Based Model Predictive Control）](/glossary/dynamics/libration-point-orbits/lbmpc/)的滚动优化框架，但约束从确定性硬约束换成机会约束，求解时要额外处理概率评估或等价重塑。

在碰撞规避与轨道优化中，碰撞概率约束、避障路径约束和终端交会精度都可以写成机会约束，非凸的概率约束常用[序列凸规划（Successive Convex Programming）](/glossary/dynamics/optimal-control/scp/)等凸化方法迭代求解。工程实践中也有把概率约束转为脱靶距离或禁入域约束的做法，见[碰撞规避机动（Collision Avoidance Maneuver, CAM）](/glossary/navigation/collision-avoidance-maneuver/)。

## 相关概念

- [轨道优化中的约束（Trajectory Constraints）](/glossary/dynamics/optimal-control/trajectory-constraints/)
- [碰撞规避机动（Collision Avoidance Maneuver, CAM）](/glossary/navigation/collision-avoidance-maneuver/)
- [李雅普诺夫模型预测控制（Lyapunov-Based Model Predictive Control）](/glossary/dynamics/libration-point-orbits/lbmpc/)
- [罚系数（Penalty Coefficient）](/glossary/dynamics/foundations/penalty-coefficient/)
- [分布鲁棒优化（Distributionally Robust Optimization）](/glossary/dynamics/optimal-control/distributionally-robust-optimization/)
