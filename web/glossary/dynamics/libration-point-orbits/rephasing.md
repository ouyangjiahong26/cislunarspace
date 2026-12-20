---
title: 相位重调（Rephasing）
description: 近圆轨道交会中以沿航迹位置为目标的重配置机动。沿航迹脉冲改变相对半长轴，追踪器进入周期不同的漂移轨道，相对平均经度随时间线性积累，漂移末期再施加反向脉冲恢复相对半长轴。可用时间越长，所需相对半长轴改动与速度增量越小。
keywords: 相位重调, Rephasing, Rephasing Maneuver, 重调相机动, 相对平均经度, 相对半长轴, 相位漂移, 交会, 漂移轨道
aliases:
  - Rephasing
  - Rephasing Maneuver
  - 相位重调
author: 天疆说
date: 2026-12-12
lastUpdated: 2026-12-12
wechatShare:
  title: 相位重调（Rephasing）
  desc: 用相对半长轴换沿航迹相位：近圆轨道交会的相位重调机动。
  image: /logo.png
og:
  title: 相位重调（Rephasing）详解 | 术语定义
  description: 近圆轨道交会中以相对平均经度为目标的重配置机动：沿航迹脉冲改变相对半长轴换取漂移，漂移时间越长代价越低。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 相位重调详解 | 术语定义
  description: 相对半长轴换沿航迹相位，漂移时间越长代价越低。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/rephasing/
related:
  - ref: dynamics/libration-point-orbits/phase-deviation
    relation: related
  - ref: navigation/phasing-maneuver
    relation: related
  - ref: dynamics/relative-guidance-control/indirect-phasing
    relation: related
  - ref: dynamics/relative-guidance-control/two-impulse-rendezvous
    relation: related
---

# 相位重调（Rephasing）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

相位重调（rephasing）指近圆轨道交会与相对运动重配置中，以调整追踪器沿目标轨道的前后位置为主要目的的机动\cite{costigliolaSimplifiedManeuveringStrategies2023}。被改变的量是相对平均经度 $\delta\lambda$，也就是追踪器与目标在沿航迹方向上的角度差。与调整相对偏心率、相对倾角的机动相比，它不改变相对轨道的形状与相对轨道面的朝向，只改变追踪器在目标轨道上的位置。

实现方式是先把相位差换成周期差。沿航迹脉冲改变追踪器的相对半长轴，也就是追踪器轨道半长轴与目标轨道半长轴之差，追踪器进入一条周期与目标不同的漂移轨道，相对平均经度的变化率与相对半长轴成正比，随时间线性积累。相位差积累到目标值后，再施加一次反向脉冲把相对半长轴改回原值，两条轨道重新同周期。整个机动通常由两次到三次沿航迹脉冲构成，脉冲结构与双脉冲交会一致\cite{valladoFundamentalsAstrodynamicsApplications2022}。

代价由可用时间决定。相位差固定时，所需相对半长轴改动与漂移时间成反比，而改变相对半长轴的速度增量与之成正比，因此总速度增量也随漂移时间反比下降。把同样的相位差摊到更多圈里完成，冲量更省。时间紧的相位重调需要较大的相对半长轴改动，代价迅速上升。

## 定量关系

记追踪器与目标的相对半长轴为 $\delta a$，目标轨道的半长轴为 $a$、平均角速度为 $n$，相对平均经度的漂移率为

$$
\dot{\delta\lambda} \approx -\frac{3}{2}\,\frac{n}{a}\,\delta a .
$$

圆轨道上，沿航迹冲量与相对半长轴改动的对应关系为 $\Delta v = n\,|\delta a|/2$。漂移末端的反向脉冲要再付一次同样的代价，两端合计约为 $n\,|\delta a|$。

若相位差 $\Delta\lambda$ 要求在漂移时间 $T$ 内完成，则所需相对半长轴改动与总速度增量分别为

$$
|\delta a| \approx \frac{2}{3}\,\frac{a\,|\Delta\lambda|}{nT},
\qquad
\Delta v \approx n\,|\delta a| \approx \frac{2}{3}\,\frac{a\,|\Delta\lambda|}{T}.
$$

速度增量随 $T$ 反比下降，这一比例关系是相位重调最基本的权衡：可用时间成为相位调整的主要资源。

推力受限时，相位重调改为多圈连续小推力积累。武迪等把圆轨道最优低推力相位重调的解法整理成图谱，按转数与推力水平索引，可供任务设计时查表与对比\cite{WuDi2023}。

## 与调相机动的区别

地月空间的调相机动指地月转移段结束与近距操作段开始之间的相位衔接\cite{bucchioniPhasingManeuverAnalysis2021}，目标多在 NRHO 或 Halo 这类平动点轨道上，调相可借平动点轨道、不变流形与低能转移完成，动力学背景是三体问题。相位重调以相对轨道根数描述相对运动，前提是近圆轨道与线性化相对动力学，调整的是交会段的沿航迹间隔。两者都改变相位，但状态变量、动力学模型与可用的动力学结构不同，术语上宜分开使用。

## 工程用法

近地轨道交会受发射窗口与入轨散布制约，追踪器到达目标轨道时的沿航迹间隔常超出末端逼近的能力。做法是先在远距离段做相位重调，把间隔压到几十公里量级，再由近距离逼近接手\cite{adamoISSRendezvousPhasing2005}。在轨服务与碎片清除面对不可合作目标，相位重调常与相对偏心率调整交替使用，先把追踪器带到目标附近的安全走廊，再处理横向与法向偏差。

源论文给出的解析策略以平均相对轨道根数为状态量，在相对平均经度主导的重配置算例里，所需速度增量比 AVANTI 演示所用的方法平均低 49.88%，与数值求得的全局最优相差在 3.5% 以内。在带 $J_2$ 摄动的数值积分校验中，达到的平均相对轨道根数与目标的偏差小于 3 m\cite{costigliolaSimplifiedManeuveringStrategies2023}。

## 相关概念

- [调相机动（Phasing Maneuver）](/glossary/navigation/phasing-maneuver/)
- [间接调相（Indirect Phasing）](/glossary/dynamics/relative-guidance-control/indirect-phasing/)
- [相位偏差（Phase Deviation）](/glossary/dynamics/libration-point-orbits/phase-deviation/)
- [脉冲机动与交会（Impulsive Maneuvers & Rendezvous）](/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)
- [希尔-克洛塞-威尔特希尔方程（Clohessy-Wiltshire Equations）](/glossary/dynamics/libration-point-orbits/hill-clohessy-wiltshire-equations/)

## 参考文献

- Costigliola and Casalino, 2023, *Simplified Maneuvering Strategies for Rendezvous in Near-Circular Earth Orbits*, Aerospace, 10(12): 1027，DOI 10.3390/aerospace10121027
- Wu et al., 2023, *Atlas of Optimal Low-Thrust Rephasing Solutions in Circular Orbit*, Journal of Guidance, Control, and Dynamics, 46: 856--870，DOI 10.2514/1.G007138
- Vallado, D. A., 2022, *Fundamentals of Astrodynamics and Applications*, 5th ed., Microcosm Press
- Adamo, D., 2005, *ISS Rendezvous Phasing Considerations Pertaining to Optimal STS-114/LF1 Launch Opportunities*, AIAA Guidance, Navigation, and Control Conference，DOI 10.2514/6.2005-5857
