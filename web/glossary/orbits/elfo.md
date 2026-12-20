---
title: 椭圆月球冻结轨道（Elliptical Lunar Frozen Orbit, ELFO）
description: 环月的高偏心、高倾角椭圆轨道，月球 J2、C22 与地球第三体摄动使平均偏心率、倾角与近月点幅角长期近乎不变，远月点长期驻留极区上空，是月球导航与通信星座的候选轨道。
keywords: 椭圆月球冻结轨道, Elliptical Lunar Frozen Orbit, ELFO, 冻结轨道, 月球星座, 天都试验星, 参数偏置, 轨道设计
author: 天疆说
date: 2026-11-08
lastUpdated: 2026-11-12
wechatShare:
  title: 椭圆月球冻结轨道（Elliptical Lunar Frozen Orbit, ELFO）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 椭圆月球冻结轨道（ELFO）详解 | 术语定义
  description: 环月的高偏心、高倾角椭圆轨道，月球 J2、C22 与地球第三体摄动使平均偏心率、倾角与近月点幅角长期近乎不变，远月点长期驻留极区上空，是月球导航与通信星座的候选轨道。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 椭圆月球冻结轨道（ELFO）详解 | 术语定义
  description: 环月的高偏心、高倾角椭圆轨道，月球 J2、C22 与地球第三体摄动使平均偏心率、倾角与近月点幅角长期近乎不变，远月点长期驻留极区上空，是月球导航与通信星座的候选轨道。
  image: /logo.png
permalink: /glossary/orbits/elfo/
aliases:
  - ELFO
  - 椭圆冻结轨道
  - 月球冻结大椭圆轨道
related:
  - ref: orbits/nrho
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: orbits/multi-body-constellation
    relation: related
  - ref: orbits/stationkeeping
    relation: related
  - ref: dynamics/foundations/orbital-element-drift
    relation: related
  - ref: navigation/lunar-global-positioning-satellite-constellation
    relation: related
  - ref: orbits/llo
    relation: related
---

# 椭圆月球冻结轨道（Elliptical Lunar Frozen Orbit, ELFO）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

ELFO 是绕月球运行的一类高偏心、高倾角椭圆轨道，近月点较低，远月点显著抬高。它的平均偏心率、平均倾角与平均近月点幅角在摄动下长期近乎不变，轨道形状与拱线方向因此得以保持 \cite{elyStableConstellationsFrozen2005,nieLunarFrozenOrbits2018}。

这里的冻结指平均根数的长期不变，不是航天器在空间中静止。瞬时根数始终围绕冻结解做有界准周期振荡，振荡幅度随轨道高度与摄动模型而变化 \cite{nieLunarFrozenOrbits2018}。ELFO 是月心惯性系中接近开普勒运动的椭圆轨道，不属于 NRHO、DRO 那样的三体周期轨道族，冻结是对平均根数的长期约束，不是周期轨道的闭合条件 \cite{elyStableConstellationsFrozen2005}。

与地球冻结轨道相比，两者都叫冻结轨道，主导摄动却不同。地球冻结轨道由 J2 与临界倾角决定，ELFO 的冻结主要由地球第三体引力与月球非球形引力共同造成 \cite{liTrajectoryDesignOptimization2026,nieLunarFrozenOrbits2018}。

## 冻结机制

摄动量级。月球 J2 项与 C22 扇谐项引起的加速度同量级，C31、C32、C33 等项低一个量级。对环月轨道，地球第三体摄动在轨道高度约 1500 km 以上成为最大摄动 \cite{nieLunarFrozenOrbits2018}。ELFO 的典型高度正落在这个第三体占优的区间，冻结解由月球 J2、C22 与地球第三体共同决定 \cite{elyStableConstellationsFrozen2005,nieLunarFrozenOrbits2018}。

双平均与冻结条件。把摄动势对航天器轨道周期与地球绕月运行周期做双平均后，平均根数的长期变化只剩慢变量，冻结解要求平均偏心率、平均倾角与平均近月点幅角的变化率同时为零 \cite{nieLunarFrozenOrbits2018}。平均近月点幅角冻结在 90° 或 270°，远月点因此长期驻留在某一极上空，这是 ELFO 持续服务月球极区的几何基础 \cite{liTrajectoryDesignOptimization2026}。在 J2、C22 与第三体摄动同时计入时，满足冻结条件的平均轨道集中在两条倾角带，约 39.23° 至 63.43° 以及 116.56° 至 144.77°，偏心率由半长轴与倾角共同决定 \cite{nieLunarFrozenOrbits2018}。

冻结量不包含升交点赤经。月球 J2 引起的节点退行使轨道面持续缓慢转动，ELFO 锁住的是轨道形状与拱线方向，不是轨道面的空间朝向 \cite{nieLunarFrozenOrbits2018}。

平均与瞬时。冻结解是平均根数意义下的平衡点，瞬时根数围绕它做准周期振荡，振幅不可忽略。由平均根数生成初值时必须计入 C22 与第三体，只用 J2 一阶转换在高轨会带来明显偏差 \cite{nieLunarFrozenOrbits2018}。ELFO 的轨道设计以平均根数为设计量，定轨与控制在瞬时根数上闭环。

## 典型参数

- 高度与周期。地球摄动在月球周围 500 至 20,000 km 的高度区间占主导，ELFO 星座设计通常落在这一区间 \cite{elyStableConstellationsFrozen2005}。已报道的构型周期从 12 h 到 24 h。
- 12 h 构型。陈诗雨 2024 的构型取周期 12 h、近月点高度约 300 km，分南北两组覆盖两极 \cite{chenOrbitDesignMethod2024}。按二体关系换算，其半长轴约 6,140 km，偏心率约 0.67，远月点高度约 8,500 km。
- 大椭圆构型。天都试验星采用环月大椭圆冻结轨道，远月点长期保持在月球南极上空 \cite{liTrajectoryDesignOptimization2026}。工程报道称其周期为 24 h。
- 倾角与偏心率。冻结解集中在约 39° 至 63° 与 117° 至 145° 两条倾角带内，偏心率随半长轴增大而增大，12 h 星座构型约 0.67 \cite{nieLunarFrozenOrbits2018,chenOrbitDesignMethod2024}。

## 工程用法

- 极区覆盖。Ely 2005 用 3 颗 ELFO 组成星座，使从月面观测极区时始终有 2 颗卫星可见 \cite{elyStableConstellationsFrozen2005}。陈诗雨 2024 的三阶段方案最终用 12 颗 12 h ELFO 分南北两组覆盖两极 \cite{chenOrbitDesignMethod2024}。Zhang 2025 的 22 星地月空间星座中含 8 颗 ELFO \cite{zhangCislunarSpaceConstellation2025}。
- 中继与导航。远月点长期驻留极区上空，链路几何稳定。LunaNet、Moonlight 等月球中继计划与中国鹊桥通导遥综合星座都面向极区服务，Li 等 2026 据此把 ELFO 列为月球南极中继与导航的优选轨道类型 \cite{liTrajectoryDesignOptimization2026}。
- 维持代价。冻结消除了平均根数的长期漂移，常规位置保持需求低于需要定期位保的 NRHO \cite{liTrajectoryDesignOptimization2026}。Park 等 2025 在保真度逐级提升的模型下设计与精化 ELFO 星座，说明低阶模型给出的冻结解需要在高保真模型中校核与修正 \cite{parkEllipticalLunarFrozen2025}。
- 天都试验星。2024 年 3 月 29 日，天都试验星进入参数偏置 ELFO，Li 等 2026 称其为首个在该类轨道运行的航天器 \cite{liTrajectoryDesignOptimization2026}。参数偏置在保持冻结特性的同时扩大设计空间并降低入轨速度增量，三脉冲捕获用于该任务的转移设计 \cite{liTrajectoryDesignOptimization2026}。

## 术语变体对照

| 术语 | 含义 | 出处 |
|------|------|------|
| ELFO | 椭圆月球冻结轨道，本文主题 | \cite{elyStableConstellationsFrozen2005} |
| 椭圆冻结轨道 | 中文简称，常省略月球限定 | \cite{liTrajectoryDesignOptimization2026} |
| 大椭圆冻结轨道 / 月球冻结大椭圆轨道 | 工程报道中的叫法，强调高偏心率与大远月点 | \cite{liTrajectoryDesignOptimization2026} |
| 参数偏置 ELFO | 在标称冻结参数上偏离以换取入轨或工程约束，仍保持冻结特性 | \cite{liTrajectoryDesignOptimization2026} |
| 冻结轨道 | 平均根数长期不变的轨道总称，地球冻结轨道由 J2 与临界倾角主导 | \cite{nieLunarFrozenOrbits2018} |

## 相关概念

- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [星座（Multi-Body Constellation）](/glossary/orbits/multi-body-constellation/)
- [轨道保持（Stationkeeping）](/glossary/orbits/stationkeeping/)
- [轨道要素漂移（Orbital Element Drift）](/glossary/dynamics/foundations/orbital-element-drift/)
- [月球全球定位卫星星座（Lunar Global Positioning Satellite Constellation）](/glossary/navigation/lunar-global-positioning-satellite-constellation/)
- [低月球轨道（Low Lunar Orbit, LLO）](/glossary/orbits/llo/)

## 参考文献

- Todd A. Ely. Stable Constellations of Frozen Elliptical Inclined Lunar Orbits. The Journal of the Astronautical Sciences, 2005, 53(3): 301-316.
- Tao Nie, Pini Gurfil. Lunar Frozen Orbits Revisited. Celestial Mechanics and Dynamical Astronomy, 2018, 130(10): 61.
- Beom Park, Kathleen C. Howell, Shaun Stewart. Elliptical Lunar Frozen Orbit Constellation Design within a Model of Evolving Fidelity. 35th AAS/AIAA Space Flight Mechanics Meeting, Kaua'i, HI, 2025.
- Haiyang Li, Wei Zhang, Yingjie Zhao, Donghua Wei, Junpo Niu, Huixin Zheng. Trajectory Design and Optimization for Elliptical Lunar Frozen Orbit Mission. Acta Astronautica, 2026, 238: 1095-1110.
- 陈诗雨, 倪彦硕, 彭兢. 近月空间星座轨道设计方法. 中国空间科学技术, 2024, 44(3): 15-29.
- Xiao Zhang, Zhaowei Sun, Dong Ye. Cislunar Space Constellation Design for Future Lunar Resource Development and Utilization. IFAC-PapersOnLine, 2025, 59(20): 1043-1047.
