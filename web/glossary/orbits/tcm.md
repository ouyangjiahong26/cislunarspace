---
title: 轨迹修正机动（Trajectory Correction Maneuver）
description: 转移滑行段为消除发射入轨误差、机动执行误差、导航误差与动力学建模误差而施加的小速度增量机动，把实际轨迹拉回标称轨迹，使航天器在预定时刻到达入轨点或交会接口。
keywords: 轨迹修正机动, TCM, trajectory correction maneuver, midcourse correction, 中途修正, 地月转移, NRHO, 交会, 蒙特卡洛
author: 天疆说
date: 2026-11-04
lastUpdated: 2026-11-27
wechatShare:
  title: 轨迹修正机动（Trajectory Correction Maneuver）
  desc: 地月转移途中修正发射误差、执行误差、导航误差与建模误差的小速度增量机动，与入轨机动和轨道维持的分工。
  image: /logo.png
og:
  title: 轨迹修正机动详解 | 术语定义
  description: 转移滑行段为消除发射入轨误差、机动执行误差、导航误差与动力学建模误差而施加的小速度增量机动，把实际轨迹拉回标称轨迹。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 轨迹修正机动详解 | 术语定义
  description: 转移滑行段为消除发射入轨误差、机动执行误差、导航误差与动力学建模误差而施加的小速度增量机动。
  image: /logo.png
permalink: /glossary/orbits/tcm/
aliases:
  - TCM
  - 轨迹修正机动
  - trajectory correction maneuver
  - midcourse correction
  - 中途修正
  - 中途修正机动
  - 轨道修正机动
related:
  - ref: orbits/trans-lunar-injection
    relation: related
  - ref: orbits/nrho
    relation: related
  - ref: orbits/hoi
    relation: related
  - ref: dynamics/relative-guidance-control/station-keeping
    relation: related
  - ref: dynamics/numerical-methods/differential-correction
    relation: related
  - ref: navigation/predictor-corrector-guidance
    relation: related
  - ref: orbits/capstone
    relation: related
  - ref: dynamics/relative-guidance-control/station-keeping-point
    relation: related
  - ref: orbits/indirect-transfer
    relation: related
  - ref: orbits/ballistic-lunar-transfer
    relation: related
  - ref: orbits/earth-moon-transfer-orbit
    relation: related
  - ref: orbits/missed-thrust-event
    relation: related
---

# 轨迹修正机动（Trajectory Correction Maneuver）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

轨迹修正机动（Trajectory Correction Maneuver, TCM）是航天器在转移或滑行段施加的小速度增量脉冲。它按导航更新后的实际状态与标称轨迹之差求修正量，用来消除发射入轨误差、机动执行误差、导航误差与动力学建模误差，使航天器在预定时刻到达目标点，或到达入轨机动的初始状态 \cite{yinMidcourseCorrectionEarthmoon2023}。中文文献也把同一类机动写作中途修正或中途修正机动。

TCM 是按功能划分的一类机动，不是某一次固定机动的名称。转移方案由月转移入射、近月点制动、NRHO 入轨这类确定性主机动定义，TCM 只修正主机动之后累积的偏差，不改变转移方案本身。地月转移弧段对初值敏感，直接地月转移、弱稳定边界转移与月球引力辅助转移都要在途中安排 TCM \cite{yinMidcourseCorrectionEarthmoon2023}。

## 误差从哪里来

TCM 要消除的偏差有四个来源。

- 发射入轨误差。运载火箭把航天器送入转移轨道时，实际位置与速度相对设计值有偏差，速度方向与大小的误差会沿转移弧段放大。CAPSTONE 的第一次修正就明确用于清理发射误差 \cite{agasidCapstoneMissionOverview2023}。
- 机动执行误差。主发动机的推力幅值、推力方向与工作时间存在偏差，实际速度增量与指令值不同 \cite{gellerRobustCislunarTrajectory}。
- 导航误差。地基测控或星上自主导航给出的状态估计有误差，TCM 的计算输入本身不精确 \cite{gellerRobustCislunarTrajectory}。
- 动力学建模误差。太阳引力、太阳辐射压、月球非球形引力等摄动在模型中的截断与参数误差，使预报轨迹与真实轨迹分离 \cite{gellerRobustCislunarTrajectory}。

Geller 等把这些误差源放进同一个稳健优化框架，同时优化 TCM 的位置与光学导航的调度，使总速度增量的散布最小 \cite{gellerRobustCislunarTrajectory}。Parrish 等对[弹道式月球转移（Ballistic Lunar Transfer, BLT）](/glossary/orbits/ballistic-lunar-transfer/)到 NRHO 的机动布置、跟踪节奏与统计速度增量需求做蒙特卡洛，给出不同导航状态误差下的修正预算 \cite{parrishBallisticLunarTransfers2020}。两项工作说明 TCM 的设计变量不只是单次速度增量，还包括在哪一天修正、隔多久跟踪一次。

## 典型时机

TCM 的时间线由导航收敛与目标点约束共同决定。通常的次序是，发射入轨后先等测控弧段把状态确定下来，再打第一次修正，之后按导航更新间隔布置中途修正，末段把剩余误差压到入轨或交会接口的容差内。

CAPSTONE 的 [BLT 转移](/glossary/orbits/ballistic-lunar-transfer/)给出了一个完整实例，各次机动的时机与已公布的速度增量如下 \cite{agasidCapstoneMissionOverview2023}。

| 机动 | 作用 | 时机 | 速度增量 |
| :--- | :--- | :--- | ---: |
| TCM-1 | 清理发射误差 | 7 月 6 日、7 月 11 日 | 两次合计 22 m/s |
| TCM-2 | 扩大发射窗口 | 7 月 25 日 | 40 m/s |
| TCM-3 | 清理 TCM-2 留下的敏感残差 | 入轨前 60 天 | 未单列 |
| TCM-4 | 瞄准 NRHO 入轨状态 | 入轨前 40 天 | 未单列 |
| TCM-5 | 瞄准 NRHO 入轨状态 | 入轨前 10 天 | 未单列 |
| TCM-6 | 瞄准 NRHO 入轨状态 | 入轨前 5 天 | 未单列 |

这条时间线体现两个约束。第一次修正要等测控弧段收敛，不能一入轨就修正。末段修正要按目标点倒排，并给执行与确认留出时间，CAPSTONE 把末次修正放在入轨前 5 天 \cite{agasidCapstoneMissionOverview2023}。

短转移把同样的时间线压到几天。[间接转移](/glossary/orbits/indirect-transfer/)在近月点完成动力月球借力（Powered Lunar Swing-By, PLSB）后，到 NRHO 入轨只有约一天，TCM 必须落在这段窗口内，才能把航天器拉回标称入轨点。窗口越短，修正越依赖入轨后不久的轨道确定，间隔拉长会迅速增大所需速度增量 \cite{kikuchiOffNominalTrajectoryDesign2024}。

## 典型量级

TCM 是修正量，通常明显小于主机动。CAPSTONE 的转移段主要 TCM 为 22 m/s 与 40 m/s，NRHO 入轨为 120 m/s，18 个月轨道维持为 40 m/s，离轨处置为 5 m/s \cite{agasidCapstoneMissionOverview2023}。单次修正的规模与多年维持预算同量级，小于入轨主机动。

量级随误差增长。主机动只完成额定值的一部分时，TCM 要补足缺失的速度增量。PLSB 只完成额定值 70% 的算例中，补足轨迹所需 TCM 约为 200 m/s，已经接近入轨机动的量级 \cite{kikuchiOffNominalTrajectoryDesign2024}。这是故障恢复的边界情形，不应作为正常 TCM 预算。

## 怎么算

TCM 的速度增量通常用打靶或线性协方差方法求。设修正时刻的状态偏差为 $\delta\mathbf{x}_k$，状态转移矩阵为 $\boldsymbol{\Phi}(t_f,t_k)$，速度增量到终端位置偏差的影响矩阵为 $\mathbf{B}$。不打修正时，终端位置偏差为

$$
\delta\mathbf{r}_f=\begin{bmatrix}\mathbf{I}&\mathbf{0}\end{bmatrix}\boldsymbol{\Phi}(t_f,t_k)\delta\mathbf{x}_k
$$

令修正后的终端位置偏差为零，用伪逆解出

$$
\Delta\mathbf{v}_k=-\mathbf{B}^{+}\delta\mathbf{r}_f
$$

$\mathbf{B}$ 取终端位置对修正速度增量的敏感度矩阵，维数为 $3\times3$，伪逆在矩阵奇异时给出最小范数解。这是[微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)的标准用法 \cite{valladoFundamentalsAstrodynamicsApplications2022}。Yin 等用高阶状态转移张量给出地月转移 TCM 的半解析公式，把线性化从一阶扩展到高阶，再用蒙特卡洛检验 \cite{yinMidcourseCorrectionEarthmoon2023}。误差较大或修正间隔较长时线性化会失准，实际任务要用数值打靶或序列优化复核。

修正时刻本身是设计变量。修正太早会把导航误差打进速度增量，修正太晚则要用更大的速度增量追回漂移，Geller 等因此把 TCM 位置与光学导航观测时刻放在一起优化 \cite{gellerRobustCislunarTrajectory}。

## 与入轨机动、轨道维持的区别

三者都写作速度增量，作用不同。

NRHO 入轨是确定性的主机动，把航天器从转移轨道送入目标轨道。以 HTV-X 补给任务的转移方案对比为例，间接转移的 NRHO 入轨约 240 m/s，近月点交会法约 55 m/s \cite{kikuchiComparisonTransferTrajectory2024}。TCM 瞄准这个机动的初始状态，不代替它执行入轨。CAPSTONE 的 TCM-4 到 TCM-6 都标为瞄准 NRHO 入轨，入轨本身仍由 120 m/s 的 NRHO 入轨机动执行 \cite{agasidCapstoneMissionOverview2023}。

[轨道维持](/glossary/dynamics/relative-guidance-control/station-keeping/)在入轨之后才开始，按周期反复施加，抵消不稳定轨道上的漂移。CAPSTONE 的 18 个月维持预算为 40 m/s \cite{agasidCapstoneMissionOverview2023}。TCM 发生在转移段，目标是一次性到达。轨道维持发生在任务运行段，目标是长期保持在标称轨道附近。把 TCM 与轨道维持混为一谈，会掩盖转移段的误差修正成本。

Huang 等在 DRO 轨道维持里把保持点上的修正机动称为轨迹修正机动，因为它的作用同样是抵消轨迹偏差 \cite{huangRobustIntelligentGuidance2026}。判断一个机动属于哪一类，看任务阶段与目标，不看名称。转移段、瞄准入轨或交会接口的是 TCM，入轨后、按周期维持标称轨道的是轨道维持机动。

## 工程要点

- 修正时刻要等导航收敛。入轨后立刻修正会把测控误差打进速度增量，通常要等数小时到数天的跟踪弧段 \cite{gellerRobustCislunarTrajectory}。
- 末次修正与入轨之间要留出执行与确认的时间。CAPSTONE 的末次修正放在入轨前 5 天 \cite{agasidCapstoneMissionOverview2023}。
- TCM 预算按统计量给，不按单次标称值给。蒙特卡洛把发射入轨误差、执行误差与导航误差一起传播，取统计上界作为预算 \cite{parrishBallisticLunarTransfers2020,yinMidcourseCorrectionEarthmoon2023}。
- 修正能力要覆盖故障恢复的边界情形，但正常预算与故障预算分列。PLSB 只完成 70% 时需要约 200 m/s 的补足量，这类数值不能摊进每次任务的标称 TCM \cite{kikuchiOffNominalTrajectoryDesign2024}。

## Gateway 补给任务里的位置

Nakamura 等针对 HTV-X 向 Gateway 的物流补给，设计地球到 NRHO 的转移、交会与 NRHO 内近距操作，并对全部阶段做蒙特卡洛，识别导航与控制误差的影响，评估燃料消耗、安全性与操作可行性，给出 NRHO 交会的制导、导航与控制需求 \cite{nakamuraRendezvousTrajectoryDesign2023}。在这条任务链上，转移段的 TCM 把发射误差与中途导航误差压到交会接口可接受的范围，交会段的末制导再处理相对状态。两者的误差预算分开计算，不能互相替代。

## 适用边界

- 线性修正公式只在标称轨迹附近成立。发射误差很大或主机动故障时，线性化预报会失真，需要重新设计轨迹，不能靠加大 TCM 硬拉回来 \cite{kikuchiOffNominalTrajectoryDesign2024}。
- TCM 的可行域受推进系统最小脉冲与测控弧段限制。速度增量越小，执行误差在总量中的占比越高。
- TCM 预算与导航方案绑定。跟踪间隔、测量精度与光学导航的可用性都会改变所需速度增量，换导航方案后预算要重算 \cite{parrishBallisticLunarTransfers2020,gellerRobustCislunarTrajectory}。

## 相关概念

- [间接转移（Indirect Transfer）](/glossary/orbits/indirect-transfer/)
- [月转移入射（Trans-Lunar Injection, TLI）](/glossary/orbits/trans-lunar-injection/)
- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)
- [Halo轨道插入（Halo Orbit Insertion, HOI）](/glossary/orbits/hoi/)
- [轨道维持（Station-Keeping / Orbit Maintenance）](/glossary/dynamics/relative-guidance-control/station-keeping/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [预测-校正制导（Predictor-Corrector Guidance）](/glossary/navigation/predictor-corrector-guidance/)
- [CAPSTONE 任务（CAPSTONE Mission）](/glossary/orbits/capstone/)
- [轨道保持点（Station-Keeping Point）](/glossary/dynamics/relative-guidance-control/station-keeping-point/)
- [弹道月球转移（Ballistic Lunar Transfer）](/glossary/orbits/ballistic-lunar-transfer/)
- [地月转移轨道（Earth-Moon Transfer Orbit）](/glossary/orbits/earth-moon-transfer-orbit/)
- [推力中断事件（Missed Thrust Event, MTE）](/glossary/orbits/missed-thrust-event/)：事件后用剩余推进能力补足偏差的故障恢复情形
