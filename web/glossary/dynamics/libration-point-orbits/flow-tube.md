---
title: 不变流形管（Invariant Manifold Tube）
description: 圆型限制性三体问题中平动点周期轨道的稳定流形、不稳定流形在相空间中形成的管状曲面。管内轨迹穿越平动点颈部，管外轨迹折返。覆盖定义、单值矩阵与管壁生成、颈部穿越判据、平面与空间形态、低能转移与跨系统拼接，以及与管状结构、Conley-McGehee 管、运输管壁的辨析。
keywords: 不变流形管, Invariant Manifold Tube, 流管, Flow Tube, 流形管, 稳定流形管, 不稳定流形管, 平动点颈部, 穿越轨道, 非穿越轨道, 管壁, 低能转移, 弹道捕获, 圆型限制性三体问题
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-07
wechatShare:
  title: 不变流形管（Invariant Manifold Tube）
  desc: 平动点周期轨道不变流形形成的管状通道与颈部穿越机制。
  image: /logo.png
og:
  title: 不变流形管详解 | 平动点低能转移通道
  description: 圆型限制性三体问题中稳定流形、不稳定流形形成的管状结构，管内穿越颈部，管外折返，是低能转移与弹道捕获的几何基础。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 不变流形管详解 | 平动点低能转移通道
  description: 平动点周期轨道不变流形形成的管状通道与颈部穿越机制。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/flow-tube/
aliases:
  - Invariant Manifold Tube
  - 流管
  - Flow Tube
  - 流形管
  - 不变流形管道
related:
  - ref: dynamics/libration-point-orbits/invariant-manifold
    relation: broader
  - ref: dynamics/libration-point-orbits/low-energy-transfer
    relation: related
  - ref: dynamics/libration-point-orbits/conley-mcgehee-tube
    relation: related
  - ref: dynamics/libration-point-orbits/tube-topology
    relation: related
  - ref: orbits/lyapunov-orbit
    relation: related
  - ref: orbits/halo-orbit
    relation: related
  - ref: dynamics/libration-point-orbits/cr3bp
    relation: related
  - ref: dynamics/libration-point-orbits/poincare-section
    relation: related
---

# 不变流形管（Invariant Manifold Tube）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

不变流形管（invariant manifold tube）又称流管（flow tube），是圆型限制性三体问题中平动点周期轨道的稳定流形或不稳定流形在相空间中形成的管状曲面。设周期轨道为 $\Gamma$，流映射为 $\phi^t$，则稳定流形与不稳定流形分别为

$$W^s(\Gamma)=\{x:\lim_{t\to+\infty}\mathrm{dist}(\phi^t(x),\Gamma)=0\},$$

$$W^u(\Gamma)=\{x:\lim_{t\to-\infty}\mathrm{dist}(\phi^t(x),\Gamma)=0\}.$$

稳定流形上的轨迹在正向时间渐近趋于 $\Gamma$，不稳定流形上的轨迹在反向时间渐近趋于 $\Gamma$。共线平动点附近的 Lyapunov 轨道、Halo 轨道通常只有一个稳定特征方向和一个不稳定特征方向。周期轨道的每个相位对应一条局部渐近轨迹，这些轨迹沿相位方向排列，其并集在相空间中表现为一根管子，管壁就是流形本身\cite{koonLowEnergyTransfer2001,koonHeteroclinicConnectionsPeriodic2000,rossDynamicalSystemsThreebody2022}。

在平面圆型限制性三体问题中，能量面是三维的，二维管壁把它局部划分为管内与管外。管内轨迹沿管子方向演化，可以穿越平动点颈部。管外轨迹在颈部附近被零速度面阻挡，正向时间后折返\cite{conleyLowEnergyTransit1968}。

## 管壁的生成

沿周期轨道 $\Gamma$ 积分一个周期 $T$，得到单值矩阵 $M=\Phi(T,0)$。共线平动点附近的周期轨道通常具有一对实特征值 $\lambda_s<1$、$\lambda_u=1/\lambda_s>1$，对应特征向量 $v_s$、$v_u$，其余特征值位于单位圆上\cite{szebehelyTheoryOrbitRestricted1967}。设 $x_p(\tau)$ 为轨道上相位 $\tau$ 处的状态，取流形初值

$$x(0)=x_p(\tau)\pm\varepsilon\Phi(\tau,0)v_{s/u},\quad 0<\varepsilon\ll1,$$

沿稳定特征方向施加小扰动并反向积分，得到稳定流形管上的一条轨迹。沿不稳定特征方向施加小扰动并正向积分，得到不稳定流形管上的一条轨迹。符号 $\pm$ 给出管壁的两个分支\cite{howellRepresentationsInvariantManifolds2005,pontaniPolyhedralRepresentationInvariant2016}。

对周期轨道离散相位重复上述计算，即得到完整管壁。实际任务中常把管壁轨迹按轨道相位与积分时间建立插值数据库，供转移搜索快速查询，避免逐条积分\cite{pontaniPolyhedralRepresentationInvariant2016}。

## 颈部穿越与管内外划分

共线平动点 $L_i$ 处，雅可比常数 $C$ 低于临界值 $C_i$ 时，零速度面在 $L_i$ 附近打开一个颈部。围绕 $L_i$ 的 Lyapunov 轨道是颈部边界的周期轨道，其稳定流形、不稳定流形构成穿过颈部的管壁。在横截于流的截面上，管壁的截线围出穿越区域。初始状态落在该区域内的轨迹可以从颈部一侧穿越到另一侧，称为穿越轨道。落在区域外的轨迹折返，称为非穿越轨道。管壁因此是两类轨迹的分界面\cite{conleyLowEnergyTransit1968,koonHeteroclinicConnectionsPeriodic2000}。

$C$ 接近 $C_i$ 时，颈部收缩，Lyapunov 轨道与管的截面尺寸随之减小，$C=C_i$ 时管与颈部同时退化为一点。$C$ 降低时，颈部打开，可穿越的初始条件范围扩大。大幅值 Lyapunov 轨道的稳定流形不再保持闭合管状，而是展开为单条分支，管内外的划分随之消失\cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}。

## 平面与空间问题中的形态

在平面圆型限制性三体问题中，相空间为四维，能量面为三维，稳定流形管是能量面中的二维曲面。管壁在构型空间中的投影勾出低能转移通道的轮廓，管内与管外分别对应能否穿越颈部的两类初始条件。

在空间圆型限制性三体问题中，相空间为六维，能量面为五维。双曲方向仍然只有一对，稳定流形管与不稳定流形管由周期轨道的相位方向与双曲特征方向张成，拓扑上仍是管子，但管壁在三维构型空间中的投影弯曲成更复杂的曲面。空间 Halo 轨道的流形管是构造地月系统与日地系统之间跨系统转移的几何基础\cite{gomezInvariantmanifoldsSpatial3body2001,howellTransfersEarthMoon2006}。

## 工程应用

### 低能转移

低能转移的核心是用出发轨道的不稳定流形管离开当前区域，再用目标轨道的稳定流形管进入目标区域。两段管在庞加莱截面上的交叠给出拼接点，只需在小范围内修正速度即可连接\cite{koonLowEnergyTransfer2001,howellTransfersEarthMoon2006}。

从地球停泊轨道出发时，航天器先进入地月 $L_1$ 或 $L_2$ Lyapunov 轨道稳定流形管的入口，沿管子接近平动点，再经同一轨道的不稳定流形管离开。管壁轨迹通常不直接经过近地轨道或近月轨道，工程上先用小速度增量从停泊轨道进入管子，到达端再用小机动或微分修正满足近月点高度与捕获条件\cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023,davisTransfersEarthMoon2013}。Koon 等 2001 把日地月航天器四体系统近似为日地、地月两个圆型限制性三体问题，利用两个系统平动点的不变流形结构，构造了从地球出发、在月球实施弹道捕获的低能转移，复现了 Hiten 类任务\cite{koonLowEnergyTransfer2001}。地月侧的月球捕获段瞄准地月 $L_2$ Lyapunov 轨道稳定流形管的内部区域，管内轨迹可自然进入月球附近而不需要大机动\cite{rossDynamicalSystemsThreebody2022,howellTransfersEarthMoon2006}。

### 跨系统拼接与星际高速公路

地月系统与日地系统的平动点周期轨道各有自己的流形管。两套管在公共庞加莱截面上的交叠给出跨系统转移的拼接点，Howell 与 Kakoi 2006 以此构造地月系统与日地系统之间的转移，并把这类结构称为 manifold tubes\cite{howellTransfersEarthMoon2006}。大量流形管及其异宿连接、同宿连接构成星际高速公路\cite{rossDynamicalSystemsThreebody2022}。

### 计算与近似

数值计算按以下步骤进行。

1. 用微分修正法求解目标周期轨道。
2. 数值积分状态转移矩阵，计算单值矩阵与稳定、不稳定特征向量。
3. 在轨道离散相位上沿特征方向施加小扰动，按相应时间方向积分，得到管壁轨迹。
4. 用管壁轨迹建立按相位与积分时间索引的插值数据库，供转移搜索使用\cite{pontaniPolyhedralRepresentationInvariant2016}。

真实星历模型下自然流形管会变形，工程中常在管壁附近选取初值，再用微分修正满足近月点高度、到达时间等约束。修正后的轨迹以理想流形为初值来源，但不再严格位于 CR3BP 流形上，这类轨迹常称为伪流形或扰动流形\cite{davisTransfersEarthMoon2013}。

## 与相邻概念的辨析

- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)：更广的数学概念，指流作用下保持不变的集合。不变流形管是平动点周期轨道稳定流形或不稳定流形在相空间中的具体几何形态，二者不是同义词。

- [管状结构（Tube Structure）](/glossary/dynamics/libration-point-orbits/tube-structure/)：对管形几何的描述性说法，强调拓扑形态。不变流形管强调管壁由不变流形构成，以及管内外对应穿越轨道与非穿越轨道。

- [Conley-McGehee 管（Conley-McGehee Tube）](/glossary/dynamics/libration-point-orbits/conley-mcgehee-tube/)：Conley 与 McGehee 在颈部穿越问题中证明的管，强调管壁分隔穿越轨道与非穿越轨道。它是本词条所述结构在共线平动点颈部的具体定理形式\cite{conleyLowEnergyTransit1968}。

- [运输管壁（Transportation Tube Wall）](/glossary/dynamics/libration-point-orbits/transportation-tube-wall/)：强调管壁作为二维屏障的作用，指管壁本身，不指管内区域。

- 流管（Flow Tube）：本词条的另一个名称。部分文献用它指管内的流动，部分文献与不变流形管同义。本站以不变流形管为正式题名，流管作为别名保留。

## 相关概念

- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [低能转移（Low-Energy Transfer）](/glossary/dynamics/libration-point-orbits/low-energy-transfer/)

- [Conley-McGehee 管（Conley-McGehee Tube）](/glossary/dynamics/libration-point-orbits/conley-mcgehee-tube/)

- [管道拓扑（Tube Topology）](/glossary/dynamics/libration-point-orbits/tube-topology/)

- [Lyapunov 轨道](/glossary/orbits/lyapunov-orbit/)

- [Halo 轨道](/glossary/orbits/halo-orbit/)

- [圆形限制性三体问题（CR3BP）](/glossary/dynamics/libration-point-orbits/cr3bp/)

- [庞加莱截面（Poincaré Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)
