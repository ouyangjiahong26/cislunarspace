---
title: 齐奥尔科夫斯基火箭方程（Tsiolkovsky Rocket Equation）
description: 无外力作用下航天器速度增量与初末质量比、排气速度之间的对数关系，是推进剂质量预算与运载能力评估的基础。涵盖变质量系统推导、与比冲和有效排气速度的换算、质量比的指数敏感性、分级火箭的级间组合，以及理想假设与引力损失、阻力损失的差别。
keywords: 齐奥尔科夫斯基火箭方程, Tsiolkovsky Rocket Equation, Tsiolkovsky 火箭方程, 火箭方程, 理想火箭方程, 质量比, 排气速度, 有效排气速度, 比冲, 速度增量, 推进剂质量分数, 分级火箭, 变质量系统, 地月转移
aliases:
  - Tsiolkovsky rocket equation
  - 火箭方程
  - 齐奥尔科夫斯基公式
  - 理想火箭方程
author: 天疆说
date: 2026-11-22
lastUpdated: 2026-11-22
wechatShare:
  title: 齐奥尔科夫斯基火箭方程（Tsiolkovsky Rocket Equation）
  desc: 速度增量与质量比的对数关系，推进剂质量预算的基础。
  image: /logo.png
og:
  title: 齐奥尔科夫斯基火箭方程详解 | 术语定义
  description: 无外力作用下速度增量与初末质量比、排气速度的对数关系，涵盖推导、比冲换算、分级火箭与理想假设的偏差。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 齐奥尔科夫斯基火箭方程详解 | 术语定义
  description: 无外力作用下速度增量与初末质量比、排气速度的对数关系，涵盖推导、比冲换算与分级火箭。
  image: /logo.png
permalink: /glossary/fundamentals/tsiolkovsky-rocket-equation/
related:
  - ref: fundamentals/delta-v
    relation: related
  - ref: fundamentals/delta-v-budget
    relation: related
  - ref: fundamentals/ep
    relation: related
  - ref: fundamentals/vsi
    relation: related
  - ref: dynamics/foundations/mass-consumption-rate
    relation: related
  - ref: dynamics/optimal-control/fuel-optimal
    relation: related
---

# 齐奥尔科夫斯基火箭方程（Tsiolkovsky Rocket Equation）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

齐奥尔科夫斯基火箭方程（Tsiolkovsky rocket equation）给出航天器在无外力作用下、以恒定排气速度喷射推进剂时，速度增量与初末质量比的关系：

$$
\Delta v = c_e \ln\frac{m_0}{m_f} = I_{sp}\, g_0 \ln\frac{m_0}{m_f}
$$

其中 $\Delta v$ 为速度增量，$c_e$ 为有效排气速度，$I_{sp}$ 为比冲，$g_0 = 9.80665\ \mathrm{m/s^2}$ 为标准重力加速度，$m_0$ 与 $m_f$ 分别为机动前后的航天器质量\cite{valladoFundamentalsAstrodynamicsApplications2022}。方程由变质量系统的动量守恒导出，以齐奥尔科夫斯基命名，是推进剂质量预算、运载能力评估、推进方案比较的共同基础\cite{curtisOrbitalMechanicsEngineering2008}。

## 推导

在一维情形下取航天器与已喷出的推进剂为系统。设航天器质量为 $m$、速度为 $v$，排气相对航天器的速度为 $c_e$ 且方向与运动方向相反。在时间 $dt$ 内航天器质量变化 $dm<0$，喷出的推进剂质量为 $-dm$，忽略外力，动量守恒给出

$$
m\,dv = -c_e\,dm.
$$

分离变量，从初始质量 $m_0$、初速 $v_0$ 积分到末质量 $m_f$、末速 $v_f$：

$$
\Delta v = v_f - v_0 = c_e \ln\frac{m_0}{m_f}.
$$

推导过程与等效的变质量系统写法见 Curtis 与 Vallado 的教材\cite{curtisOrbitalMechanicsEngineering2008,valladoFundamentalsAstrodynamicsApplications2022}。

## 参数含义与质量比

定义质量比 $R = m_0/m_f$，方程反解为

$$
R = e^{\Delta v/c_e}.
$$

质量比对速度增量呈指数敏感：$\Delta v$ 每增加一个排气速度，质量比就乘以 $e$。以 $I_{sp} = 300\ \mathrm{s}$ 的化学推进为例，$c_e \approx 2.94\ \mathrm{km/s}$，3 km/s 的速度增量需要质量比约 2.77，即推进剂占机动前质量的 64%。同样的 3 km/s 若由 $I_{sp} = 3000\ \mathrm{s}$ 的电推进完成，$c_e \approx 29.4\ \mathrm{km/s}$，质量比只需约 1.11\cite{vepaSpaceVehicleManeuvering2024}。

用推进剂质量分数 $\zeta = 1 - m_f/m_0$ 表示，方程为

$$
\Delta v = -c_e \ln(1-\zeta).
$$

这一形式说明，推进剂质量分数随速度增量单调增加并渐近于 1，每单位速度增量对应的质量分数增量 $d\zeta/d\Delta v = (1-\zeta)/c_e$ 随 $\zeta$ 增大而减小。质量比 $R = m_0/m_f$ 则按 $e^{\Delta v/c_e}$ 增长，剩余的结构质量与有效载荷质量构成末质量不可压缩的下限，工程上先撞到结构系数与发动机性能的限制。

## 与比冲、排气速度的换算

有效排气速度与比冲的关系为 $c_e = I_{sp}\, g_0$。比冲以秒为单位时，换算依赖标准重力加速度 $g_0$，排气速度以米每秒给出时，对应的比冲数值为 $c_e/g_0$\cite{vepaSpaceVehicleManeuvering2024}。工程比较中常用比冲，因为它与推进剂组合和发动机类型直接对应，而方程本身只需要 $c_e$。

固体火箭的排气速度随燃烧室压力与环境压力变化，液体发动机在真空与海平面给出不同的比冲，这些差异用一个等效的常值 $c_e$ 近似。排气速度随时间变化的发动机不能直接用对数形式，需要按 $\Delta v = \int c_e\,(-dm/m)$ 积分，比冲恒定时退化为对数形式，变比冲发动机即属此类\cite{vepaSpaceVehicleManeuvering2024}。

## 适用条件与偏差

方程建立在三项假设上：排气速度恒定，外力为零，推力方向与速度方向一致\cite{curtisOrbitalMechanicsEngineering2008}。真实任务中重力与气动阻力在推力段持续作用，同样的推进剂所能获得的速度增量小于理想值，差额分别称为引力损失与阻力损失，需要在速度增量预算中单列\cite{valladoFundamentalsAstrodynamicsApplications2022}。

推力幅值与工作时间不进入理想方程。同样大小的速度增量可以由大推力短时间或小推力长时间实现，两者的差别体现在损失项与转移时间上，低推力转移的飞行时间以周或月计\cite{vepaSpaceVehicleManeuvering2024}。

## 分级火箭

单级的质量比受结构系数限制，工程上把运载器分为若干级，逐级抛弃空壳以降低后续级的初始质量。对第 $k$ 级分别应用火箭方程，总速度增量为各级之和：

$$
\Delta v_{\text{total}} = \sum_{k} c_{e,k} \ln\frac{m_{0,k}}{m_{f,k}},
$$

其中 $m_{0,k}$ 与 $m_{f,k}$ 是该级点火与关机时的质量，包含该级之上的全部载荷。级间结构与分离机构的质量计入对应级的结构系数，级间抛弃使后续级的初始质量低于前一级的关机质量\cite{curtisOrbitalMechanicsEngineering2008}。

## 地月空间任务中的用法

在任务设计中，火箭方程把速度增量预算换算成推进剂质量。给定各飞行段的速度增量与发动机比冲，逐段反解质量比即可得到起飞质量、推进剂加注量或可交付的有效载荷\cite{valladoFundamentalsAstrodynamicsApplications2022}。地月转移的速度增量量级决定推进方式的选择：化学推进的比冲在数百秒量级，质量比大，适合大推力短时间的近地出发与近月制动。电推进的比冲可达数千秒，同样速度增量下推进剂质量占比很小，代价是推力在毫牛到牛级，转移时间长达数周至数月\cite{vepaSpaceVehicleManeuvering2024}。

在最优控制问题中，火箭方程以质量变化方程的形式进入状态方程。质量消耗率与比冲的关系给出推力幅值对应的推进剂流量，燃料最优控制以终端质量最大化为目标求解推力方向与开关序列\cite{conwaySpacecraftTrajectoryOptimization2010}。

可重复使用运载与在轨加注改变的是方程中的初始质量与可补给的推进剂量，不改变方程本身。Gargioni 等 2019 年研究从月球轨道平台门户出发、用可重复使用航天器捕获多颗近地小行星的任务方案，把可重复使用运载与在轨加注作为降低任务成本的手段\cite{gargioniMultipleAsteroidRetrieval2019}。这类方案的成本改善来自运载器复用与推进剂补给，速度增量与质量的换算关系不变。

## 相关概念

- [速度增量（Delta-v）](/glossary/fundamentals/delta-v/)：任务各段机动需求的总量
- [速度增量预算（Delta-V Budget）](/glossary/fundamentals/delta-v-budget/)：按飞行阶段汇总速度增量
- [电推进（Electric Propulsion）](/glossary/fundamentals/ep/)：高比冲、低推力的推进方式
- [变比冲发动机（Variable-specific-impulse engine）](/glossary/fundamentals/vsi/)：排气速度可调的电推进发动机
- [质量消耗率（Mass Consumption Rate）](/glossary/dynamics/foundations/mass-consumption-rate/)：质量变化方程中的推进剂消耗系数
- [燃料最优控制（Fuel-optimal Control）](/glossary/dynamics/optimal-control/fuel-optimal/)：以终端质量最大化为目标的最优控制

## 参考文献

- Conway B A. Spacecraft Trajectory Optimization. Cambridge: Cambridge University Press, 2010.
- Curtis H D. Orbital Mechanics for Engineering Students. Amsterdam: Elsevier Butterworth Heinemann, 2008.
- Gargioni G, Alexandre D, Peterson M, Schroeder K. Multiple Asteroid Retrieval Mission from Lunar Orbital Platform-Gateway Using Reusable Spacecrafts. 2019 IEEE Aerospace Conference, Big Sky, 2019.
- Vallado D A. Fundamentals of Astrodynamics and Applications. 5th ed. Torrance: Microcosm Press, 2022.
- Vepa R. Space Vehicle Maneuvering, Propulsion, Dynamics and Control: A Textbook for Engineers. Cham: Springer Nature, 2024.
