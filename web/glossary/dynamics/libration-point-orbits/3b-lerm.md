---
title: 三体线性相对运动方程（Three-Body Linear Relative Equations of Motion）
description: 在目标航天器的局部垂直局部水平坐标系中，对限制性三体问题相对运动的引力加速度在目标位置作一阶泰勒展开得到的线性时变模型。词条覆盖 3B-LERM 的状态空间形式、与 3B-NLERM 和 3B-ENLERM 的区别、CR3BP 与 ER3BP 特化形式，以及地月交会与驻留应用。
keywords: 3B-LERM, 3B LERM, 三体线性相对运动方程, 三体线性化相对运动方程, Three-Body Linear Relative Equations of Motion, Three-Body Linearized Equations of Relative Motion, 限制性三体问题, LVLH, CR3BP, ER3BP, CLERM, ELERM, 相对运动, 状态转移矩阵, 交会, 驻留
author: 天疆说
date: 2026-12-15
lastUpdated: 2026-12-15
wechatShare:
  title: 三体线性相对运动方程（3B-LERM）
  desc: 目标 LVLH 系中的三体线性相对动力学，覆盖模型推导、状态空间形式与地月交会应用。
  image: /logo.png
og:
  title: 三体线性相对运动方程（3B-LERM）详解 | 术语定义
  description: 对限制性三体问题相对运动在目标位置作一阶线性化得到的时变线性模型，覆盖 CR3BP 与 ER3BP 两种主天体运动假设。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 三体线性相对运动方程（3B-LERM）详解 | 术语定义
  description: 对限制性三体问题相对运动在目标位置作一阶线性化得到的时变线性模型。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/3b-lerm/
aliases:
  - 3B-LERM
  - 3B LERM
  - 三体线性化相对运动方程
  - Three-Body Linearized Equations of Relative Motion
related:
  - ref: dynamics/relative-guidance-control/relative-motion
    relation: related
  - ref: dynamics/relative-guidance-control/elliptic-linearized-equations-of-relative-motion
    relation: related
  - ref: dynamics/libration-point-orbits/cr3bp
    relation: related
  - ref: dynamics/libration-point-orbits/er3bp
    relation: related
  - ref: dynamics/relative-guidance-control/cnerm
    relation: related
  - ref: dynamics/libration-point-orbits/orbital-coordinate-frames
    relation: related
  - ref: fundamentals/stm
    relation: related
---

# 三体线性相对运动方程（Three-Body Linear Relative Equations of Motion）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

三体线性相对运动方程（Three-Body Linear Relative Equations of Motion，3B-LERM）是在限制性三体问题中描述追踪航天器相对目标航天器运动的线性时变模型。Khoury 与 Howell 以目标航天器为原点建立局部垂直局部水平坐标系（LVLH），把三体相对运动方程中的引力加速度在目标位置作一阶泰勒展开，得到相对位置和相对速度满足的线性微分方程\cite{khouryOrbitalRendezvousSpacecraft2021}。

设 $\boldsymbol{\rho}=\mathbf{r}_c-\mathbf{r}_t$ 为追踪航天器相对目标的位置矢量，$L$ 为目标 LVLH 坐标系，$I$ 为惯性坐标系，$\Omega_{L/I}$ 为 $L$ 相对 $I$ 的角速度反对称矩阵，$\dot{\Omega}_{L/I}$ 为角加速度反对称矩阵，$G(\tau)$ 为相对引力加速度在目标位置对 $\boldsymbol{\rho}$ 的雅可比矩阵，则无控线性化方程为

$$
[\ddot{\boldsymbol{\rho}}]_L =
-2\Omega_{L/I}[\dot{\boldsymbol{\rho}}]_L
-(\dot{\Omega}_{L/I}+\Omega_{L/I}^2)\boldsymbol{\rho}
+G(\tau)\boldsymbol{\rho}.
$$

其中 $\tau$ 为目标参考轨道的无量纲时间。引入相对状态 $\mathbf{x}=[\boldsymbol{\rho}^{\mathsf T},[\dot{\boldsymbol{\rho}}]_L^{\mathsf T}]^{\mathsf T}$ 和控制输入 $\mathbf{u}$，含推力时写成状态空间形式

$$
\dot{\mathbf{x}}(\tau)=A(\tau)\mathbf{x}(\tau)+B\mathbf{u}(\tau),\qquad
A(\tau)=
\begin{bmatrix}
\mathbf{0}_{3\times3} & \mathbf{I}_{3\times3}\\
A_{\rho\rho}(\tau) & -2\Omega_{L/I}(\tau)
\end{bmatrix},
\quad
B=\begin{bmatrix}\mathbf{0}_{3\times3}\\
\mathbf{I}_{3\times3}\end{bmatrix},
$$

其中 $A_{\rho\rho}(\tau)=-(\dot{\Omega}_{L/I}+\Omega_{L/I}^2)+G(\tau)$ 汇总 LVLH 系的角加速度、离心项与目标位置处的引力梯度。该时变系统对应的相对状态转移矩阵（Relative State Transition Matrix，RSTM）可用于在目标视角下求解相对边界值问题和交会机动\cite{khouryOrbitalRendezvousSpacecraft2021}。

## 与三体非线性模型及其他线性模型的关系

在限制性三体问题中，保留两主天体引力项全部非线性的相对运动方程记为 3B-NLERM。Khoury 与 Howell 在椭圆主天体运动假设下写出 3B-ENLERM，随后对引力加速度在目标位置作一阶线性化，得到 3B-LERM\cite{khouryOrbitalRendezvousSpacecraft2021}。因此 3B-LERM 是局部线性近似，不是完整的非线性相对动力学，相对间距较大时不能替代 3B-NLERM 或 3B-ENLERM。

3B-LERM 的具体形式取决于两主天体的运动模型。取圆形限制性三体问题（CR3BP）假设时，对应的线性化形式是圆型线性化相对运动方程（CLERM）。取椭圆限制性三体问题（ER3BP）假设时，对应椭圆线性化相对运动方程（ELERM）。3B-LERM 是覆盖这两种主天体运动假设的统一称呼，CLERM 与 ELERM 是它的两个更具体的模型。仓库相关词条从会合系变分方程和参考轨道线性化角度介绍这些概念，参见[相对运动](/glossary/dynamics/relative-guidance-control/relative-motion/)、[椭圆线性化相对运动方程（ELERM）](/glossary/dynamics/relative-guidance-control/elliptic-linearized-equations-of-relative-motion/)、[圆形限制性三体问题（CR3BP）](/glossary/dynamics/libration-point-orbits/cr3bp/)与[椭圆限制性三体问题（ER3BP）](/glossary/dynamics/libration-point-orbits/er3bp/)。

与两体相对运动模型相比，3B-LERM 同时保留地球和月球两个主天体的引力项及其梯度，因此能描述平动点轨道和近直线晕轨道附近由第三体主导的相对动力学。两体的 Hill-Clohessy-Wiltshire 方程与两体 LERM 忽略第三体引力，在地月空间不能直接替代 3B-LERM\cite{khouryOrbitalRendezvousSpacecraft2021}。[圆型非线性相对运动方程（CNERM）](/glossary/dynamics/relative-guidance-control/cnerm/)保留 CR3BP 下的完整非线性引力项，可与 3B-LERM 在近程交会中作精度对照。

## 精度边界与工程应用

3B-LERM 的精度取决于相对间距相对于目标到两主天体距离的比值。相对间距增大时，被忽略的二阶及以上引力项占比上升，线性化误差随之增大。Khoury 与 Howell 指出 3B-LERM 在远月点附近精度较高，并用它构造相对状态转移矩阵与打靶格式，在地月 9:2 L2 近直线晕轨道（NRHO）和大型 DRO 上分析脉冲交会，随后讨论无需机动的自然驻留与施加机动维持的有界驻留。算例覆盖 300 m 到 1000 km 的初始相对间距，并对比了 CR3BP 与 ER3BP 假设下的结果\cite{khouryOrbitalRendezvousSpacecraft2021}。

3B-LERM 给出的是局部模型，适合构造交会或驻留轨迹的初值、分析局部相对运动模态，以及求解相对状态转移矩阵和制导问题。需要更高保真度时，应把结果迁移到完整非线性模型或星历模型。论文把从 CR3BP 与 ER3BP 模型过渡到更高保真星历模型列为后续工作\cite{khouryOrbitalRendezvousSpacecraft2021}。

## 相关概念

- [相对运动（Relative Motion）](/glossary/dynamics/relative-guidance-control/relative-motion/)
- [椭圆线性化相对运动方程（ELERM）](/glossary/dynamics/relative-guidance-control/elliptic-linearized-equations-of-relative-motion/)
- [圆形限制性三体问题（CR3BP）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [椭圆限制性三体问题（ER3BP）](/glossary/dynamics/libration-point-orbits/er3bp/)
- [圆型非线性相对运动方程（CNERM）](/glossary/dynamics/relative-guidance-control/cnerm/)
- [航天器局部轨道坐标系（RSW / LVLH / VNC / Hill / Euler-Hill Frame）](/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)
- [状态转移矩阵](/glossary/fundamentals/stm/)

## 参考文献

- Khoury F, Howell K C. Orbital Rendezvous and Spacecraft Loitering in the Earth-Moon System[C]//AAS/AIAA Astrodynamics Specialist Conference. 2021. AAS 20-719.
