---
title: 李雅普诺夫模型预测控制（Lyapunov-Based Model Predictive Control）
description: 在模型预测控制的滚动优化中加入基于辅助控制律的收缩约束，使闭环至少与辅助李雅普诺夫控制器同样稳定。每个采样时刻求解有限时域最优控制问题，用硬约束保证李雅普诺夫函数沿闭环轨迹的下降速率不低于辅助控制律。
keywords: 李雅普诺夫模型预测控制, LBMPC, Lyapunov-based model predictive control, 收缩约束, 辅助控制律, 递归可行性, 轨道保持
author: 天疆说
date: 2026-11-06
lastUpdated: 2026-12-19
wechatShare:
  title: 李雅普诺夫模型预测控制（Lyapunov-Based Model Predictive Control）
  desc: 收缩约束、辅助控制律、递归可行性与稳定性，以及 Halo 轨道保持与航天器集群中的应用。
  image: /logo.png
og:
  title: 李雅普诺夫模型预测控制详解 | 术语定义
  description: 李雅普诺夫模型预测控制在滚动优化中加入收缩约束，使闭环继承辅助控制律的稳定性，含递归可行性、计算代价与地月空间应用。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 李雅普诺夫模型预测控制详解 | 术语定义
  description: 李雅普诺夫模型预测控制在滚动优化中加入收缩约束，使闭环继承辅助控制律的稳定性，含递归可行性、计算代价与地月空间应用。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/lbmpc/
aliases:
  - LBMPC
  - Lyapunov-based model predictive control
  - Lyapunov-Based Model Predictive Control
  - Lyapunov-based MPC
  - 李雅普诺夫模型预测控制
  - 基于李雅普诺夫函数的模型预测控制
  - 李雅普诺夫预测控制
related:
  - ref: dynamics/libration-point-orbits/lyapunov-stability
    relation: related
  - ref: dynamics/optimal-control/linear-quadratic-optimal-control
    relation: related
  - ref: orbits/stationkeeping
    relation: related
  - ref: dynamics/optimal-control/chance-constraint
    relation: related
  - ref: dynamics/optimal-control/distributionally-robust-optimization
    relation: related
---

# 李雅普诺夫模型预测控制（Lyapunov-Based Model Predictive Control）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

李雅普诺夫模型预测控制（Lyapunov-based model predictive control，LBMPC）是在模型预测控制的滚动优化中显式加入李雅普诺夫收缩约束的一类非线性控制方法。每个采样时刻求解一个有限时域最优控制问题，目标通常取控制能量或跟踪误差，约束包括系统动力学、终端条件、状态与控制约束，以及一条由辅助控制律给出的李雅普诺夫函数下降条件。收缩约束在当前采样状态处要求预测控制使李雅普诺夫函数的下降速率不低于辅助控制律，因此模型预测控制继承辅助控制律的稳定性\cite{mhaskarStabilizationNonlinearSystems2006}。

设在时刻 $\tau$ 求解区间 $[\tau,t_{k+1}]$ 上的最优控制问题。这里 $t_{k+1}-t_k$ 是粗时间网格的段长，LBMPC 的采样间隔 $\delta$ 远小于它，$\tau$ 在 $[t_k,t_{k+1})$ 内逐采样时刻前进。

$$
\min_{\hat{\boldsymbol{u}}} J=\int_{\tau}^{t_{k+1}}\left\|\hat{\boldsymbol{u}}(t)\right\|^{2}dt,
$$

约束为

$$
\dot{\hat{\boldsymbol{x}}}=\boldsymbol{f}(\hat{\boldsymbol{x}},\hat{\boldsymbol{u}}),\qquad
\hat{\boldsymbol{x}}(t_{k+1})=\boldsymbol{x}_{d},\qquad
\hat{\boldsymbol{x}}(t)\in\mathcal{X}_{\mathrm{free}},
$$

$$
\frac{\partial V}{\partial\boldsymbol{x}}\boldsymbol{f}(\boldsymbol{x},\boldsymbol{u})
\le
\frac{\partial V}{\partial\boldsymbol{x}}\boldsymbol{f}(\boldsymbol{x},\boldsymbol{l}(\boldsymbol{x})),
$$

其中 $\boldsymbol{l}(\boldsymbol{x})$ 是预先设计的辅助控制律，$V(\boldsymbol{x})$ 是对应的正定李雅普诺夫函数，最后一条即收缩约束。它把闭环稳定性从优化问题之外的性质变成优化问题中的硬约束，这是 LBMPC 与只靠终端代价或终端集保证稳定性的标准模型预测控制的主要区别。

## 辅助控制律与收缩约束

收缩约束能否实现，取决于辅助控制律的设计。辅助律通常由反馈线性化、反步法、滑模控制或李雅普诺夫重新设计得到，并要求在感兴趣的状态区域内满足执行器约束与路径约束。若辅助律本身不可行，收缩约束就会把优化问题的可行域压空。

对可以写成仿射形式 $\dot{\boldsymbol{x}}=\boldsymbol{A}\boldsymbol{x}+\boldsymbol{D}+\boldsymbol{u}$ 的相对运动模型，取二次型李雅普诺夫函数

$$
V=\tfrac{1}{2}\tilde{\boldsymbol{x}}^{\top}\boldsymbol{Q}\tilde{\boldsymbol{x}},\qquad
\tilde{\boldsymbol{x}}=\boldsymbol{x}-\boldsymbol{x}_{d},
$$

其中 $\boldsymbol{Q}$ 正定，$\boldsymbol{A}$ 与 $\boldsymbol{D}$ 分别是模型的线性项与包含非线性项和摄动的已知项。选辅助控制律

$$
\boldsymbol{l}(\boldsymbol{x})=\dot{\boldsymbol{x}}_{d}-\boldsymbol{A}\boldsymbol{x}-\boldsymbol{D}-\boldsymbol{Q}_{L}\tilde{\boldsymbol{x}},
$$

其中 $\boldsymbol{Q}_{L}$ 正定。代入模型得 $\dot{\boldsymbol{x}}-\dot{\boldsymbol{x}}_{d}=-\boldsymbol{Q}_{L}\tilde{\boldsymbol{x}}$，沿辅助闭环可得

$$
\dot V=-\tilde{\boldsymbol{x}}^{\top}\boldsymbol{Q}\boldsymbol{Q}_{L}\tilde{\boldsymbol{x}}<0,
\qquad \tilde{\boldsymbol{x}}\ne\boldsymbol{0}.
$$

把这条不等式作为收缩约束交给模型预测控制，闭环的 $\dot V$ 就满足

$$
\dot V_{\mathrm{MPC}}\le\dot V_{\mathrm{aux}}<0.
$$

模型预测控制在此约束下可以选择与辅助律不同的控制输入，获得更好的燃料或跟踪性能，但不会破坏辅助律给出的稳定性保证。代价是最优解被限制在稳定控制集合内，燃料最优性可能低于无约束的模型预测控制。

## 与标准模型预测控制的区别

标准模型预测控制依靠终端代价、终端集或足够长的预测时域证明稳定性，递归可行性通常来自终端集的不变性。LBMPC 把稳定性写进每一步的收缩约束，终端集可以省略，递归可行性改由上一时刻最优解的尾部或辅助律本身提供。

| 项目 | 标准模型预测控制 | 李雅普诺夫模型预测控制 |
| :--- | :--- | :--- |
| 稳定性来源 | 终端代价、终端集或足够长的时域 | 收缩约束，继承辅助控制律 |
| 递归可行性来源 | 终端集不变性 | 上一时刻最优解的尾部，或辅助律 |
| 终端约束 | 通常需要终端集或终端等式 | 可以省略终端集，保留任务要求的终端条件 |
| 可行域 | 由状态与控制约束决定 | 收缩约束进一步压缩可行域 |
| 主要设计难点 | 终端集、权矩阵与预测时域 | 辅助控制律与李雅普诺夫函数 |

收缩约束是硬约束时，LBMPC 的可行域一般小于标准模型预测控制。执行器饱和、突发障碍或辅助律失效都可能使问题不可行。工程实现通常准备三条退路，软化收缩约束、切换到辅助控制律、重新规划参考轨迹。

## 递归可行性与稳定性

在确定性模型下，若最优控制问题在时刻 $\tau$ 可行，则在下一采样时刻 $\tau+\delta$ 仍可行，其中 $\tau+\delta<t_{k+1}$，每个粗时间网格段的终端时刻 $t_{k+1}$ 固定。构造方法是取上一时刻最优控制在 $[\tau+\delta,t_{k+1}]$ 上的非空尾部作为候选解。由于模型确定且没有扰动，系统在 $[\tau,\tau+\delta]$ 内按最优控制演化，候选解的起点正好落在上一时刻预测轨迹上，因此它继承终端条件、路径约束与收缩约束。候选解存在即证明新问题可行。

段末与新段的衔接同样成立。终端等式保证模型确定时 $\boldsymbol{x}(t_{k+1})=\boldsymbol{x}_{d}$，新一段从粗节点 $t_{k+1}$ 开始时状态正好落在参考点。此时取辅助控制律作为候选控制，它满足约束与收缩约束，可以为上一段尾部耗尽处提供可行解，$t_{k+1}$ 前后两段的可行性因此接续。

稳定性由收缩约束直接给出。设 $V$ 正定且径向无界，收缩约束保证

$$
\dot V_{\mathrm{MPC}}\le\dot V_{\mathrm{aux}}<0,\qquad
\tilde{\boldsymbol{x}}\ne\boldsymbol{0},
$$

由李雅普诺夫稳定性定理，闭环平衡点渐近稳定。这里不需要辅助律与模型预测控制产生相同的控制输入，只需要两者沿同一状态的李雅普诺夫导数满足上述不等式\cite{yuRobustStationkeepingHalo2026}。

上述证明依赖两个前提。模型必须确定且无扰动，否则候选解的尾部不再与真实轨迹重合。辅助律必须在初始状态与整个可达区域内可行，否则收缩约束可能无解。带扰动的任务需要采用管束模型预测控制、约束收紧或鲁棒收缩约束，不能直接套用标称情形的递归可行性结论。

## 在航天任务中的用法

平动点轨道保持是 LBMPC 的典型场景。Halo 轨道固有的不稳定使误差沿不稳定流形指数增长，模型预测控制可以把轨道确定误差、摄动与推力约束一起纳入滚动优化。Yu 等针对 Halo 轨道保持提出辅助控制器无关的 LBMPC，把鲁棒控制李雅普诺夫函数的耗散条件写成两条收缩约束，减弱了稳定性对具体辅助律的依赖。有界不确定性与控制约束下的数值仿真中，稳定域扩大到传统方法的 3 至 5 倍，跟踪误差降低约 50%\cite{yuRobustStationkeepingHalo2026}。这类方法适合需要长期自主维持的地月空间任务。

航天器集群重构是另一类应用。Ren 等在 2026 年的投稿稿中把多智能体强化学习与 LBMPC 组合成两级架构，强化学习在粗时间网格上生成全局转移轨迹，LBMPC 在相邻配点之间做网格细化与跟踪控制，并在每个采样时刻施加碰撞规避约束与收缩约束。姿态决定推力方向，推力方向又影响相对轨道运动，因此该框架把姿态与轨道动力学放在同一个六自由度模型中优化\cite{renMultiAgentNeuralTrajectory2026}。强化学习提供热启动，LBMPC 负责约束满足与稳定性，两者分工降低了在线求解负担。

在更一般的编队保持、交会与姿态跟踪问题中，LBMPC 的用法相同。先设计一个满足约束的辅助控制律，再把它的李雅普诺夫下降条件写成模型预测控制的约束，最后用滚动优化在稳定控制集合内改善性能。

## 局限

- 辅助控制律与李雅普诺夫函数需要针对具体动力学设计。高维、强非线性或强耦合系统的构造并不容易，辅助律的质量直接决定保守程度。
- 收缩约束压缩可行域。辅助律离最优控制越远，LBMPC 相对标准模型预测控制的燃料或时间性能损失越大。
- 硬收缩约束在扰动、执行器饱和与突发约束下可能不可行。需要软化约束、切换控制律或重新规划，工程实现不能只依赖标称情形的可行性证明。
- 递归可行性与稳定性证明通常假设模型确定、状态可测、约束不变。真实任务的模型误差、测量噪声与障碍运动都会破坏这些假设，需要鲁棒或随机化处理。
- 每个采样时刻都要求解含动力学、终端条件、碰撞规避与收缩约束的非线性规划，计算量高于查表式反馈律。实时实现依赖热启动、稀疏离散与高效的序列凸化求解。

## 相关概念

- [李雅普诺夫稳定性（Lyapunov Stability）](/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [线性二次型最优控制与 Riccati 方程（LQR and Riccati Equation）](/glossary/dynamics/optimal-control/linear-quadratic-optimal-control/)
- [轨道保持（Stationkeeping）](/glossary/orbits/stationkeeping/)
- [机会约束（Chance Constraint）](/glossary/dynamics/optimal-control/chance-constraint/)
- [分布鲁棒优化（Distributionally Robust Optimization）](/glossary/dynamics/optimal-control/distributionally-robust-optimization/)
