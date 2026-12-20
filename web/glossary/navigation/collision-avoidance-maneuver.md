---
title: 碰撞规避机动（Collision Avoidance Maneuver, CAM）
description: 为把与另一空间物体的碰撞概率降到任务门限以下，在给定预警时间内执行的轨道机动。覆盖触发判定、脉冲与低推力形式、优化目标，以及地月空间中的动力学与自主性约束。
keywords: 碰撞规避机动, Collision Avoidance Maneuver, CAM, 碰撞规避, 交会评估, 碰撞概率, 脉冲机动, 低推力, 地月空间
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-12-15
wechatShare:
  title: 碰撞规避机动（Collision Avoidance Maneuver, CAM）
  desc: 交会预警后为降低碰撞概率执行的轨道机动，含触发判据、脉冲与低推力形式及地月空间约束。
  image: /logo.png
og:
  title: 碰撞规避机动（Collision Avoidance Maneuver, CAM）详解 | 术语定义
  description: 碰撞规避机动（CAM）的定义、碰撞概率触发判据、脉冲与低推力优化方法，以及地月空间中的动力学与自主性约束。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 碰撞规避机动（Collision Avoidance Maneuver, CAM）详解 | 术语定义
  description: 碰撞规避机动（CAM）的定义、碰撞概率触发判据、脉冲与低推力优化方法，以及地月空间中的动力学与自主性约束。
  image: /logo.png
permalink: /glossary/navigation/collision-avoidance-maneuver/
aliases:
  - 碰撞规避机动
  - Collision Avoidance Maneuver
  - collision avoidance maneuver
  - CAM
  - 避碰机动
related:
  - ref: navigation/passive-safety
    relation: related
  - ref: navigation/ocbe
    relation: related
  - ref: navigation/u-ocbe
    relation: related
  - ref: navigation/relative-trajectory-following
    relation: related
  - ref: navigation/orbital-rendezvous
    relation: related
  - ref: observation/space-threat-assessment
    relation: related
  - ref: dynamics/foundations/penalty-coefficient
    relation: related
  - ref: dynamics/optimal-control/scp
    relation: related
  - ref: navigation/proximity-operations
    relation: related
  - ref: dynamics/optimal-control/chance-constraint
    relation: related
---

# 碰撞规避机动（Collision Avoidance Maneuver, CAM）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

碰撞规避机动（Collision Avoidance Maneuver, CAM）是航天器为把与另一空间物体的碰撞概率降到任务设定的门限以下，在给定预警时间内执行的轨道机动。它针对已编目或被跟踪目标的短期交会，在交会预报给出风险之后决策与执行，与在轨道设计阶段通过轨迹选择降低碰撞风险的做法不同\cite{liReviewSpaceobjectCollision2022,bucchioniFullySafeRendezvous2022}。

这个定义包含三个要素：碰撞概率的评估、预警时间的约束、可执行的轨道机动。没有概率评估，就分不清何时需要机动、何时只需持续跟踪。没有预警时间约束，机动可以任意慢，失去工程意义。没有可执行的机动，风险评估就无法转化为行动。

## 触发与决策流程

一次规避由交会评估驱动，链条为编目跟踪、交会预报、碰撞概率计算、门限比较、机动设计与执行、效果确认。

碰撞概率是核心判据\cite{chanSpacecraftCollisionProbability2008}。设交会窗口内相对位置误差的分布密度为 $p(\delta\boldsymbol{r})$，两目标等效半径之和为 $R$，相对位置落入合成球的概率为

$$P_c=\int_{\lVert\delta\boldsymbol{r}\rVert\le R}p(\delta\boldsymbol{r})\,\mathrm{d}V$$

工程上常用短期交会近似，把相对运动线性化并按高斯分布计算 $P_c$，再用 Monte Carlo 模拟或近似方法校核\cite{liReviewSpaceobjectCollision2022,vittaldevSpaceObjectCollision2017}。

门限由任务方按风险接受准则设定。$P_c$ 超过门限即触发机动评估，低于门限则保持跟踪。门限不是固定常数，随目标价值、编目精度、可用速度增量变化，交会风险评估范式本身也存在多种取舍\cite{hejdukSatelliteConjunctionProbability2020}。脱靶距离与碰撞概率存在关联，但两者的风险含义不同，编队碰撞风险分析讨论了两种指标的对应关系\cite{garzonRelatingCollisionProbability2021}。

评估结果给出机动窗口与所需速度增量，操作方在窗口内选择执行时刻。执行后需要重新预报，确认碰撞概率已降到门限以下，并检查机动本身是否引入新的交会。

## 机动形式与优化

规避机动按推力形式分为脉冲与有限推力两类。脉冲模型把机动简化为瞬时速度增量，适合预警时间长、推力作用时间相对需求可忽略的情形。有限推力模型要处理推力弧段、开关、方向约束，适合低推力航天器或预警时间短到无法近似为脉冲的情形。

以燃料最省为目标的脉冲规避是一个带终端脱靶量约束的最优控制问题。Bombardelli 与 Hernando-Ayuso 给出近地轨道最优脉冲规避的求解方法\cite{bombardelliOptimalImpulsiveCollision2015}。Armellin 把短期交会下的规避建模为多脉冲序列，用一系列凸优化问题求解，不预设推力弧段结构与推力方向，单个问题的求解时间不足 1 s，适合自主计算\cite{armellinCollisionAvoidanceManeuver2021}。多脉冲形式同时覆盖纯脉冲情形与有限推力弧段的近似。

低推力规避把推力幅值与方向作为连续控制量。De Vittori 等研究低推力规避的优化方法\cite{devittoriLowthrustCollisionAvoidance2022}，Salemme 等给出连续推力规避的优化框架\cite{salemmeContinuousthrustCollisionAvoidance2020}，Ströbel 与 Stoll 对短时低推力规避给出解析评估\cite{strobelAnalyticalAssessmentShortduration2024}。在同时考虑燃料与碰撞概率的指标中，罚系数用来平衡两项权重，系数越大越偏好安全，代价是更多燃料，见[罚系数（Penalty Coefficient）](/glossary/dynamics/foundations/penalty-coefficient/)。Reiter 与 Spencer 把任务性能要求作为约束，讨论快速规避的可行解\cite{reiterSolutionsRapidCollisionavoidance2018}。

优化模型的共同难点是碰撞概率对状态非凸且非线性，直接放进路径约束会让问题难以求解。工程做法是把概率约束转成脱靶距离或禁入域约束，用序列凸化迭代逼近，见[序列凸规划（Successive Convex Programming）](/glossary/dynamics/optimal-control/scp/)。

## 地月空间中的特点

地月空间的规避与近地轨道有三点不同。

动力学由三体引力主导。相对运动不能再用 Clohessy-Wiltshire 方程与安全椭圆描述，机动效果要在圆型限制性三体问题或高保真星历模型下评估。Tu 等在 CRTBP 下求解低推力规避的最优控制\cite{tuOptimalControlLowthrust2025}。De Maria 等针对地月 L1 附近的近直线晕轨道做了交会与规避的前瞻性研究，在同一动力学框架下评估脉冲与低推力两类机动\cite{demariaNumericallyEfficientImpulsive2023}。

近距交会中的主动规避与被动安全需要配合。远距离段依靠被动安全的停泊点分配，近距离段在故障发生时依靠主动规避保证安全，这一分工在月球 L2 附近的交会策略中已有完整设计\cite{bucchioniFullySafeRendezvous2022}。

自主性要求更高。规避方案若要缩短从预警到执行的时间，需要在星上完成求解，多脉冲凸优化方法强调多项式时间与亚秒级求解，动机之一就是自主计算\cite{armellinCollisionAvoidanceManeuver2021}。

## 与相关概念的辨析

主动与被动。碰撞规避机动属于主动安全手段，依赖故障检测或交会预警后的决策与点火。被动安全是轨迹在计划机动失效后仍不进入禁止集的开环性质，不依赖故障后的任何动作，见[被动安全（Passive Safety）](/glossary/navigation/passive-safety/)。两者互补，远距离段以被动安全为主，近距离段在被动安全基础上叠加主动规避。

估计与决策。最优控制估计器与无迹最优控制估计器处理未建模动力学与机动检测，为规避流程提供状态更新与机动识别，本身不产生规避指令，见[最优控制估计器（OCBE）](/glossary/navigation/ocbe/)与[无迹最优控制估计器（U-OCBE）](/glossary/navigation/u-ocbe/)。

轨道保持与规避。[轨道保持（Stationkeeping）](/glossary/orbits/stationkeeping/)按周期补偿摄动，目标是维持名义轨道。规避针对突发的交会风险，目标是把碰撞概率降到门限以下。一次规避可能临时偏离名义轨道，之后需要另安排恢复机动。

编队保持与规避。相对轨迹跟踪等编队保持算法处理名义相对轨迹的偏差修正，规避处理的是与第三物体的碰撞风险，两者的约束来源不同，见[相对轨迹跟踪（Relative Trajectory Following）](/glossary/navigation/relative-trajectory-following/)。

## 相关概念

- [被动安全（Passive Safety）](/glossary/navigation/passive-safety/)
- [最优控制估计器（OCBE）](/glossary/navigation/ocbe/)
- [无迹最优控制估计器（U-OCBE）](/glossary/navigation/u-ocbe/)
- [相对轨迹跟踪（Relative Trajectory Following）](/glossary/navigation/relative-trajectory-following/)
- [轨道交会（Orbital Rendezvous）](/glossary/navigation/orbital-rendezvous/)
- [空间目标威胁评估（Space Threat Assessment）](/glossary/observation/space-threat-assessment/)
- [罚系数（Penalty Coefficient）](/glossary/dynamics/foundations/penalty-coefficient/)
- [序列凸规划（Successive Convex Programming）](/glossary/dynamics/optimal-control/scp/)
- [接近操作（Proximity Operations）](/glossary/navigation/proximity-operations/)
- [机会约束（Chance Constraint）](/glossary/dynamics/optimal-control/chance-constraint/)
