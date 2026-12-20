---
title: 平均相对轨道要素（Mean Relative Orbital Elements）
description: 用主星与副星平均绝对轨道要素之差构造的六维相对状态，描述近圆轨道上两航天器的相对运动。准非奇异形式避开偏心率接近零时的奇异，与 Hill-Clohessy-Wiltshire 方程的积分常数一一对应，是编队构型设计与交会制导的常用状态量。
keywords: 平均相对轨道要素, mean relative orbital elements, ROE, 相对轨道要素, 相对轨道根数, 准非奇异相对轨道要素, quasi-nonsingular relative orbital elements, 相对偏心率矢量, 相对倾角矢量, 相对平均经度, 近圆轨道编队, 交会制导, AVANTI
aliases:
  - Mean Relative Orbital Elements
  - Mean Relative Orbital Elements (ROE)
  - ROE
  - quasi-nonsingular relative orbital elements
  - QNS ROE
  - 相对轨道要素
  - 相对轨道根数
  - 平均相对轨道根数
  - 准非奇异相对轨道要素
author: 天疆说
date: 2026-12-12
lastUpdated: 2026-12-12
wechatShare:
  title: 平均相对轨道要素（Mean Relative Orbital Elements）
  desc: 用平均轨道要素之差描述相对运动，近圆轨道编队与交会制导的状态量。
  image: /logo.png
og:
  title: 平均相对轨道要素（Mean Relative Orbital Elements）详解 | 术语定义
  description: 用主星与副星平均绝对轨道要素之差构造的六维相对状态，覆盖分量构造、动力学性质、编队与交会应用。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 平均相对轨道要素（Mean Relative Orbital Elements）详解 | 术语定义
  description: 准非奇异相对轨道要素的构造、动力学性质与编队交会应用。
  image: /logo.png
permalink: /glossary/dynamics/relative-guidance-control/mean-relative-orbital-elements/
related:
  - ref: dynamics/relative-guidance-control/relative-motion
    relation: related
  - ref: dynamics/relative-guidance-control/spacecraft-formation-flying
    relation: related
  - ref: dynamics/libration-point-orbits/hill-clohessy-wiltshire-equations
    relation: related
  - ref: fundamentals/osculating-orbital-elements
    relation: related
  - ref: orbits/pseudo-equinoctial-orbital-elements
    relation: related
  - ref: navigation/proximity-operations
    relation: related
---
# 平均相对轨道要素（Mean Relative Orbital Elements）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

平均相对轨道要素（mean relative orbital elements，ROE）是主星与副星平均绝对轨道要素之差构造的六维相对状态，用来描述两航天器在近圆轨道上的相对运动 \cite{dAmicoAutonomousFormationFlying2010}。它描述的不是两个位置矢量的算术差，而是绝对轨道要素的非线性组合，因此同时给出相对几何、相对周期、相对相位。常用的准非奇异形式为

$$
\delta\boldsymbol{\alpha}=
\begin{bmatrix}
\delta a\\
\delta\lambda\\
\delta e_x\\
\delta e_y\\
\delta i_x\\
\delta i_y
\end{bmatrix}=
\begin{bmatrix}
(a_d-a_c)/a_c\\
(u_d-u_c)+(\Omega_d-\Omega_c)\cos i_c\\
e_d\cos\omega_d-e_c\cos\omega_c\\
e_d\sin\omega_d-e_c\sin\omega_c\\
i_d-i_c\\
(\Omega_d-\Omega_c)\sin i_c
\end{bmatrix}
$$

其中下标 c 与 d 分别表示主星（chief）与副星（deputy），a、e、i、Ω、ω 为经典轨道要素，u=M+ω 为平均纬度幅角，M 为平近点角。各项分别是相对半长轴、相对平均经度、相对偏心率矢量、相对倾角矢量。把整个向量乘以主星半长轴 a_c，得到量纲为长度的形式，工程上常用它直接表示米级的相对基线。

## 准非奇异形式

准非奇异指用偏心率矢量 (e_x, e_y) = (e cos ω, e sin ω) 代替偏心率与近地点幅角，用相对倾角矢量代替倾角与升交点经度的直接差值。近圆轨道下近地点幅角趋于无定义，偏心率矢量仍然连续可微，因此 ROE 不会因 e 接近零而失效。相对倾角矢量用 i 与 (Ω_d-Ω_c) sin i_c 组合，小倾角时相对轨道面的方位仍能得到有界表示。

平均指输入的绝对要素是平均要素，已经扣除短周期摄动。用吻切要素直接相减会把短周期抖动带进 ROE，轨道确定中通常先把吻切要素转换成平均要素再构造相对状态 \cite{lippeAdaptiveFilterOsculatingtomean2021}。

严格说，参考轨道恰好为赤道轨道时 (Ω_d-Ω_c) sin i_c 恒为零，升交点经度的信息退化，此时需要完全非奇异的 ROE 形式或单独处理赤道情形。

## 与相对运动的对应关系

近圆轨道且相对距离远小于轨道半径时，ROE 是小量，可用线性映射写成 RTN 系中的相对位置 \cite{dAmicoAutonomousFormationFlying2010}：

$$
\begin{bmatrix}x\\y\\z\end{bmatrix}
\approx a_c
\begin{bmatrix}
\delta a-\delta e_x\cos u-\delta e_y\sin u\\
\delta\lambda+2\delta e_x\sin u-2\delta e_y\cos u\\
\delta i_x\sin u-\delta i_y\cos u
\end{bmatrix}
$$

其中 x、y、z 分别沿径向、沿迹、法向。δa 把相对椭圆中心沿径向偏置，δλ 把它沿迹偏置，(δe_x, δe_y) 给出径向与沿迹长短轴比约 1:2 的椭圆，(δi_x, δi_y) 给出法向简谐振动。这组关系与 HCW 方程的积分常数一一对应，ROE 可以看作 HCW 解的要素化写法 \cite{willisSecondorderSolutionRelative2020}。

## 动力学性质

二体无摄动下，δa、δe_x、δe_y、δi_x、δi_y 为常数，只有相对平均经度随时间线性漂移：

$$
\dot{\delta\lambda}=-\frac{3}{2}n\,\delta a
$$

其中 n 为主星平均角速度。δa=0 时两星周期相同，相对运动有界。δa 不为零时沿迹相对位置按上式累积，这正是交会相位调整的物理基础，也是编队保持要求半长轴匹配的原因。

J2 摄动使各分量出现长期漂移，相对平均经度还叠加 J2 引起的额外漂移，高精度任务需要用含 J2 的 ROE 变分方程或数值传播 \cite{gaiasImpulsiveManeuversFormation2015}。

## 工程用途

编队构型设计用 ROE 直接给出几何约束。δa=0 保证相对运动有界，(δe_x, δe_y) 定相对椭圆的形状与相位，(δi_x, δi_y) 定面外振幅与相位。相对偏心率矢量与相对倾角矢量错开相位配置，可以让两星的相对轨迹互不相交，得到被动安全的构型 \cite{ardaensSpaceborneAutonomousRelative2009}。

交会与接近操作把目标与追踪器的状态写成 ROE。脉冲机动的效果是 ROE 的瞬时跳变，机动时刻与大小可以由解析关系求出，比在笛卡尔状态上做数值优化更直接。AVANTI 飞行演示与后续的解析制导方案都以平均 ROE 作为状态量 \cite{gaiasImpulsiveManeuversFormation2015,costigliolaSimplifiedManeuveringStrategies2023}。多星编队的部署与构型建立也用 ROE 描述各成员的目标状态 \cite{scalaThreeSatellitesFormation2021}。

相对定轨可以直接把 ROE 作为滤波器状态，便于施加有界性与安全性约束，也便于在平均要素层面处理摄动 \cite{lippeAdaptiveFilterOsculatingtomean2021}。

## 辨析

与吻切根数：吻切根数是瞬时量，包含全部短周期与长周期变化，ROE 用平均要素，去掉了短周期抖动。设计用平均 ROE，实时控制与导航需要在吻切与平均之间转换。

与笛卡尔相对状态：相对位置速度随时间快速变化，ROE 在二体下除相对平均经度外守恒，构型性质可以直接从要素读出。

与椭圆轨道 ROE：上述定义建立在参考轨道近圆的假设上。参考轨道偏心率不可忽略时，平均经度与偏心率矢量的定义需要修正，形成椭圆 ROE 等变体，二体下的守恒性质与线性映射也随之改写。

## 相关概念

- [相对运动（Relative Motion）](/glossary/dynamics/relative-guidance-control/relative-motion/)
- [航天器编队飞行（Spacecraft Formation Flying）](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [希尔-克洛塞-威尔特希尔方程（Clohessy-Wiltshire Equations）](/glossary/dynamics/libration-point-orbits/hill-clohessy-wiltshire-equations/)
- [吻切轨道根数（Osculating Orbital Elements）](/glossary/fundamentals/osculating-orbital-elements/)
- [伪春分点轨道根数（Pseudo-Equinoctial Orbital Elements）](/glossary/orbits/pseudo-equinoctial-orbital-elements/)
- [接近操作（Proximity Operations）](/glossary/navigation/proximity-operations/)
