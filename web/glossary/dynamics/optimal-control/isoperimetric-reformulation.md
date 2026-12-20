---
title: 等周重构（Isoperimetric Reformulation）
description: 轨迹优化中把连续时间路径不等式约束改写为违例量幂次积分为零的等价积分约束的方法。通过引入松弛状态增广动力学，在稀疏离散网格上保证约束在全时段满足，并与序列凸规划结合用于地月空间编队制导与被动安全交会。
keywords: isoperimetric reformulation, isoperimetric constraint, isoperimetric form, isoperimetric constraint reformulation, continuous-time path constraint, continuous-time constraint satisfaction, path constraint, sequential convex programming, SCP, 等周重构, 等周约束, 等周约束重构, 连续时间路径约束, 路径约束, 序列凸规划, 轨迹优化
author: 天疆说
date: 2026-12-19
lastUpdated: 2026-12-19
wechatShare:
  title: 等周重构（Isoperimetric Reformulation）
  desc: 把连续时间路径不等式写成违例量积分为零的等价积分约束，用松弛状态保证全时段约束满足。
  image: /logo.png
og:
  title: 等周重构详解 | 术语定义
  description: 轨迹优化中把连续时间路径约束改写为积分等式的等周重构方法，含增广状态构造、LICQ 松弛与地月空间应用。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 等周重构详解 | 术语定义
  description: 连续时间路径约束的等周重构，含积分等价形式、松弛状态、序列凸规划与地月空间应用。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/isoperimetric-reformulation/
aliases:
  - isoperimetric reformulation
  - isoperimetric constraint reformulation
  - isoperimetric form
  - 等周重构
  - 等周约束重构
  - 等周形式
related:
  - ref: dynamics/optimal-control/trajectory-constraints
    relation: related
  - ref: dynamics/optimal-control/scp
    relation: related
  - ref: dynamics/optimal-control/direct-collocation
    relation: related
---

# 等周重构（Isoperimetric Reformulation）

> 本文作者：天疆说
>
> 术语来源：Multi-Vehicle Guidance for Formation Flight on Libration Point Orbits (Shimane、Elango 和 Weiss, 2025)，Continuous-time successive convexification for constrained trajectory optimization (Elango、Luo、Kamath、Uzun、Kim 和 Açıkmeşe, 2025)
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

等周重构（isoperimetric reformulation）是轨迹优化中处理连续时间路径约束的一种改写。设在时间区间 $[t_k,t_{k+1}]$ 上要求路径不等式约束

$$g(\boldsymbol{X}(t),\boldsymbol{U}(t),t)\le 0,\qquad t\in[t_k,t_{k+1}]$$

在每个时刻成立。对 $\alpha>1$，该条件与积分等式

$$\int_{t_k}^{t_{k+1}}\left[g(\boldsymbol{X}(t),\boldsymbol{U}(t),t)\right]_+^{\alpha}\,\mathrm{d}t=0$$

等价，其中 $[g]_+=\max(0,g)$ 表示违例量。由于被积函数非负，区间上的积分等于零当且仅当违例量在区间内处处为零，连续时间上的逐点不等式于是化成一个有限维的积分等式\cite{shimaneMultiVehicleGuidance2025,elangoContinuousTimeSuccessiveConvexification2025}。这种把状态约束或路径约束写成积分形式的思路在状态约束最优控制研究中已有讨论\cite{hartlSurveyMaximumPrinciples1995}。

为了把积分等式放进离散后的非线性规划，等周重构为每条路径约束引入松弛状态 $y$ 增广原状态，令其满足伪动力学

$$\dot y(t)=\left[g(\boldsymbol{X}(t),\boldsymbol{U}(t),t)\right]_+^{\alpha},$$

常用 $\alpha=2$ 使被积函数连续可微，并在每个离散区间的两端施加边界条件

$$y(t_{k+1})=y(t_k).$$

积分等式于是等价于松弛状态在每个区间上回到初值。直接施加这一等式会使松弛状态约束与动力学约束的梯度线性相关，违反线性无关约束规范（LICQ），因此数值实现中通常引入容差 $\varepsilon_{\mathrm{LICQ}}$ 将其松弛为 $y(t_{k+1})-y(t_k)\le\varepsilon_{\mathrm{LICQ}}$，并结合约束收紧 $\delta_g(\varepsilon_{\mathrm{LICQ}})$，使小容差下的积分上界仍保证路径约束在区间内连续满足\cite{elangoContinuousTimeSuccessiveConvexification2025,shimaneMultiVehicleGuidance2025}。

## 连续时间约束满足与样本间违约

直接转录把最优控制问题化为有限维非线性规划时，路径约束通常只在离散节点或配点处施加，即只在 $t_k$ 检查 $g\le 0$。两个节点之间的轨迹仍可能进入非可行区域，这类样本间违约在节点稀疏时更明显，继续加密网格会抬高求解规模\cite{shimaneMultiVehicleGuidance2025,elangoContinuousTimeSuccessiveConvexification2025}。等周重构把每个区间上的无穷多个逐点不等式压缩为一个积分等式，每条路径约束只增加一个松弛状态，因此在稀疏网格上也能给出全时段约束满足的保证，并免去依赖网格加密的启发式流程\cite{elangoContinuousTimeSuccessiveConvexification2025}。这一性质不依赖特定的动力学结构，可以与序列凸规划配合，把路径约束作为有限维等式约束写入每次迭代的子问题\cite{shimaneMultiVehicleGuidance2025}。

## 在地月空间的应用

Shimane、Elango 与 Weiss 在 2025 年研究平动点轨道邻近飞行的多航天器编队制导问题，建立带连续时间最小间距路径约束的非线性最优控制问题，用等周重构施加各航天器之间的最小间距约束，再用序列凸规划求解，并在模型预测控制框架下于高保真星历模型动力学中演示。该方法不需要特定的动力学系统结构，就能在燃料最优解中给出最小间距在全时段成立的连续时间保证\cite{shimaneMultiVehicleGuidance2025}。同类重构也用于近直线晕轨道附近的被动安全交会，把连续时间路径约束与被动安全条件改写为积分等式，以消除离散节点之间的约束违约\cite{elangoSuccessiveConvexificationPassivelysafe2025}。

## 与相邻概念的区别

- [轨道优化中的约束（Trajectory Constraints）](/glossary/dynamics/optimal-control/trajectory-constraints/)说明路径约束是轨道优化中必须全程成立的限制。等周重构是处理路径约束的一种改写技术，不是新的一类约束。
- [直接配点法（Direct Collocation）](/glossary/dynamics/optimal-control/direct-collocation/)属于离散转录方法，默认在配点处施加路径约束。等周重构不替代配点格式，而是在转录后的非线性规划中增加松弛状态与区间积分条件，补上节点之间的约束空档。
- [序列凸规划（Sequential Convex Programming, SCP）](/glossary/dynamics/optimal-control/scp/)是非凸最优控制问题的迭代求解框架。等周重构把路径约束化为可进入子问题的有限维等式约束，本身不做线性化，也不求解凸子问题。
- 等周约束（isoperimetric constraint）在经典变分法与最优控制中更早指带有积分形式条件的一类约束。本词条说的等周重构特指把连续时间路径不等式改写为积分等式这一轨迹优化技术。

## 相关概念

- [轨道优化中的约束（Trajectory Constraints）](/glossary/dynamics/optimal-control/trajectory-constraints/)
- [序列凸规划（Sequential Convex Programming, SCP）](/glossary/dynamics/optimal-control/scp/)
- [直接配点法（Direct Collocation）](/glossary/dynamics/optimal-control/direct-collocation/)
