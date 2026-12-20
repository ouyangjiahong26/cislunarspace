---
title: 推力中断事件（Missed Thrust Event, MTE）
description: 低推力任务中计划执行的推力弧没有按计划执行的事件，包括完全未点火与点火后提前关机。航天器失去该弧段对应的速度增量，偏离参考轨迹。词条覆盖成因、偏差传播、恢复裕度的度量、轨迹设计与控制对策，以及地月低推力转移与 Gateway NRHO 插入中的工程背景。
keywords: 推力中断事件, Missed Thrust Event, MTE, 漏推力事件, 推力失效事件, 推力中断, 漏推力, 低推力轨迹, 恢复裕度, 推力中断恢复裕度, Missed Thrust Recovery Margin, MTRM, 地月转移, NRHO 插入, 电推进
aliases:
  - Missed Thrust Event
  - missed thrust event
  - Missed Thrust
  - missed thrust
  - MTE
  - 漏推力事件
  - 推力失效事件
  - 推力中断
author: 天疆说
date: 2026-11-27
lastUpdated: 2026-11-27
wechatShare:
  title: 推力中断事件（Missed Thrust Event, MTE）
  desc: 低推力任务中推力弧未按计划执行的事件，以及恢复裕度与设计对策。
  image: /logo.png
og:
  title: 推力中断事件（Missed Thrust Event, MTE）详解 | 术语定义
  description: 低推力任务中计划执行的推力弧没有按计划执行的事件，含成因、偏差传播、恢复裕度与轨迹设计对策。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 推力中断事件（Missed Thrust Event, MTE）详解 | 术语定义
  description: 低推力任务中推力弧未按计划执行的事件，含成因、偏差传播、恢复裕度与设计对策。
  image: /logo.png
permalink: /glossary/orbits/missed-thrust-event/
related:
  - ref: orbits/low-thrust-trajectory
    relation: related
  - ref: orbits/nrho
    relation: related
  - ref: orbits/tcm
    relation: related
  - ref: dynamics/perturbation-models/forced-coast
    relation: related
---

# 推力中断事件（Missed Thrust Event, MTE）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

推力中断事件（missed thrust event, MTE）指低推力任务中一段计划执行的推力弧没有按计划执行，包括完全未点火与点火后提前关机两种情形。航天器因此失去该弧段对应的计划速度增量，沿与参考轨迹不同的路径飞行\cite{mccartyMissedThrustAnalysis2021,venigallaLowthrustTrajectoryOptimization2021}。词条的别名收录漏推力事件与推力失效事件两种写法。

MTE 是离散事件，不是持续的推力偏差。推力器性能下降表现为推力幅值低于额定值，MTE 则是一段弧的推力完全缺失或被截短。低推力转移的弧段通常持续数天到数周，一段弧缺失意味着可观的速度增量损失，事件发生得越晚，可用于补偿的剩余弧段越少。

## 成因

工程上，MTE 的来源分三类。

- 推力器本身故障或意外关机，例如点火失败、放电中止、阀门或推进剂供给异常。
- 指令与自主管理环节没有执行计划推力，例如上行指令未送达、星上时序错误或故障保护触发关机。
- 功率与热控约束使推力器无法工作，例如地影期间太阳翼输出不足、电池容量受限。

三类成因对恢复策略的影响不同。指令与自主管理类事件在解除原因后推力器通常仍可用，推力器故障要看故障能否复位，功率与热控约束要等光照或功率条件恢复，期间可以用辅助推进或调整弧段。

## 偏差传播

设计划弧段为 $[t_1,t_2]$，推力加速度为 $\mathbf a(t)$，缺失的速度增量为

$$
\Delta\mathbf v_{\text{miss}}=\int_{t_1}^{t_2}\mathbf a(t)\,dt .
$$

这部分速度增量没有进入航天器状态，位置与速度偏差在剩余飞行段按状态转移矩阵传播。地月空间的三体动力学对初值敏感，靠近平动点与近月点的区段会把小偏差放大，终端误差随事件时刻、持续时长与剩余飞行时间变化\cite{mccartyMissedThrustAnalysis2021}。

偏差的后果不只是终端位置偏离。低推力转移通常按标称轨迹分配推力方向与弧段开关时刻，事件后继续执行原计划会把偏差带入后续弧段，实际轨迹与参考轨迹的差别越滚越大。所以事件后的处理不是简单补一个速度增量，而是以当前状态为初值重新规划剩余弧段。

## 恢复与恢复裕度

事件发生后，任务能否继续取决于三个量：剩余推进剂、剩余飞行时间与推力器可用性。恢复途径有四类。

- 用后续推力弧补足缺失的速度增量，代价是额外推进剂或推迟到达。
- 消耗任务预留的推进剂与时间裕度。
- 调整到达时间或目标轨道，例如推迟入轨窗口或改用另一条转移弧。
- 启用辅助推进系统补足主推力\cite{karnRecoveryMissedThrust2025}。

恢复裕度用于量化这种恢复能力。Venigalla 等把推力中断恢复裕度（missed thrust recovery margin, MTRM）定义为在剩余推进剂与时间约束下，航天器发生一次中断后仍能到达目标的最长中断时长，并把最大化该裕度作为低推力轨迹优化的目标\cite{venigallaLowthrustTrajectoryOptimization2021}。裕度越大，任务对事件时刻与持续时长越不敏感。提高裕度的代价通常落在标称性能上：更多推进剂余量意味着更重的推进系统或更低的交付质量，更长的时间余量意味着更早到达或更长的转移时间。

## 轨迹设计与控制对策

在轨迹优化中，MTE 常用强制滑行来建模：在指定历元用一段固定时长的滑行替代原推力弧，再以剩余推进剂与时间为约束重新优化后续弧段\cite{venigallaLowthrustTrajectoryOptimization2021}。把候选事件时刻与时长扫一遍，就能看出哪些事件仍可恢复。设计阶段可以把恢复裕度写进目标函数或约束，让优化器在标称性能与鲁棒性之间取舍。

控制层面的对策是让制导律在事件后重新规划或跟踪参考轨迹。基于神经网络的最优控制被用于提高长时间转移对推力中断的鲁棒性\cite{rubinsztejnNeuralNetworkBased2020}，神经自适应跟踪控制器也在推力沿某一方向切断的中断算例上验证过\cite{pillayNeuroadaptiveModelReference2024}。这类方法把恢复能力放进反馈律，事件发生后不需要地面重新求解整条轨迹。

工程上还有一条直接的路径是辅助推进。主电推进的推力小、弧段长，一旦中断，剩余时间可能不足以用电推进补回，任务可以预留化学辅助推进，在事件后提供较大的推力加速度\cite{karnRecoveryMissedThrust2025}。

## 工程背景

地月低推力转移的弧段长、终端约束紧，是 MTE 分析的主要场景。McCarty 与 Grebow 分析低推力地月转移中的推力中断，给出事件对轨迹的影响与相应的设计方法\cite{mccartyMissedThrustAnalysis2021}。Gateway 的 NRHO 插入采用太阳能电推进，螺旋段的中断可能危及入轨，Karn 等研究用辅助推进从这种中断中恢复\cite{karnRecoveryMissedThrust2025}。

与 MTE 相邻的问题是推力不足而非推力缺失。Kikuchi 等研究 NRHO 转移中动力月球借力飞行只完成额定值 70% 的情形，用轨迹修正机动补足缺失的速度增量，补足量约为 200 m/s\cite{kikuchiOffNominalTrajectoryDesign2024}。这类算例说明故障恢复的推进剂需求可能接近入轨机动的量级，不能摊进正常预算。

## 相关概念

- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)：MTE 分析的场景，推力弧长、终端约束紧
- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)：Gateway 的标称轨道，低推力螺旋插入是 MTE 分析的典型场景
- [轨迹修正机动（Trajectory Correction Maneuver, TCM）](/glossary/orbits/tcm/)：事件后用剩余推进能力补足偏差的机动，与 MTE 的恢复手段重叠
- [强制滑行（Forced Coast）](/glossary/dynamics/perturbation-models/forced-coast/)：在参考轨迹指定历元用固定时长滑行表示一次中断的建模手段

## 参考文献

- Karn S N, McCarty S L, McGuire M L. Recovery from Missed Thrust during Gateway's NRHO Insertion Using Auxiliary Propulsion. AAS Space Flight Mechanics Meeting, 2025: AAS 25-160.
- Kikuchi J, Matsumoto Y, Ueda S. Off-Nominal Trajectory Design of NRHO Transfer for Crewed Mission to Gateway. 29th International Symposium on Space Flight Dynamics, Darmstadt, 2024.
- McCarty S L, Grebow D J. Missed Thrust Analysis and Design for Low Thrust Cislunar Transfers. AAS/AIAA Astrodynamics Specialist Conference, 2021.
- Pillay Y T, Chace M, Steck J, Watkins J, Dutta A. Neuro-Adaptive Model Reference Tracking Controller for Cislunar Missions. AIAA SciTech Forum, Orlando, 2024.
- Rubinsztejn A, Sood R, Laipert F E. Neural Network Based Optimal Control: Resilience to Missed Thrust Events for Long Duration Transfers. AAS/AIAA Astrodynamics Specialist Conference, 2020.
- Venigalla C, Englander J A, Scheeres D J. Low-Thrust Trajectory Optimization for Maximum Missed Thrust Recovery Margin. AAS/AIAA Astrodynamics Specialist Conference, 2021.
