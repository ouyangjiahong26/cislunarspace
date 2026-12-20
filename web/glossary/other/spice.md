---
title: SPICE 星历工具包（Spacecraft Planet Instrument C-matrix Events）
description: 由 NASA 喷气推进实验室 NAIF 开发维护的空间科学任务几何观测信息系统，以软件库、星历内核、姿态内核、时间内核提供航天器、天体的位置速度、指向、几何事件数据。
keywords: SPICE 星历工具包, SPICE, SpiceyPy, NAIF, 星历内核, 几何观测, other
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: SPICE 星历工具包（Spacecraft Planet Instrument C-matrix Events）
  desc: NASA NAIF 的空间科学任务几何观测系统，含星历、时间、姿态内核的用法。
  image: /logo.png
permalink: /glossary/other/spice/
aliases:
  - SPICE 星历工具包
  - SPICE
  - SpiceyPy
  - Spacecraft Planet Instrument C-matrix Events
related:
  - ref: dynamics/libration-point-orbits/ephemeris-based-n-body-model
    relation: related
  - ref: other/stk
    relation: related
  - ref: other/gmat
    relation: related
---

# SPICE 星历工具包（Spacecraft Planet Instrument C-matrix Events）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

SPICE 星历工具包（Spacecraft、Planet、Instrument、C-matrix、Events，SPICE）是由美国国家航空航天局（NASA）喷气推进实验室（JPL）的导航与辅助信息设施（Navigation and Ancillary Information Facility, NAIF）开发并维护的空间科学任务几何观测信息系统\cite{actonLookFutureHandling2018}。它由三部分组成：可移植的软件库、称为内核的数据文件、配套文档。官方定位是空间科学任务的观测几何系统（Observation Geometry System for Space Science Missions）。

SPICE 处理的问题是任务几何。给定时刻，它计算航天器、天体、仪器之间的相对位置、姿态指向、可见性。它本身不做动力学积分，也不做轨迹优化，只提供这些计算所需的星历、姿态、参考系、时间数据。

## 组成与机制

内核按内容分工，常用的类型包括：

- SPK（Spacecraft and Planet Ephemeris Kernel）：航天器与天体的位置速度历表，JPL 的 DE 系列行星星历以这种形式发布。
- PCK（Planetary Constants Kernel）：天体半径、扁率、自转模型、参考系定向参数。
- CK（Camera Kernel）：航天器或可动部件的姿态，历史上称指向矩阵（C-matrix）。
- LSK（Leapseconds Kernel）：闰秒表与各时间系统之间的换算参数。
- SCLK（Spacecraft Clock Kernel）：航天器时钟计数与地面时间的对应关系。
- IK（Instrument Kernel）：仪器视场、安装指向、光学参数。
- FK（Frames Kernel）：参考系定义与参考系之间的连接关系。
- EK（Events Kernel）：观测计划、仪器状态等事件数据。

工具包提供四类基础计算：位置速度查询、参考系变换、时间系统转换、几何事件检索。几何事件包括星下点、相位角、光照、遮挡、视场相交、视距可见性。同一套内核可由 C、Fortran、IDL、MATLAB 版本的工具包读取，SpiceyPy 是 Python 封装。

## 地月空间任务中的用法

高保真动力学模型。日月地三体历表模型把地球、太阳、木星等天体的瞬时位置作为摄动源，这些位置由 SPK 内核读出。分层模型研究把基于完整星历的 SPICE 限制性 n 体问题放在模型层级的顶端，用来检验简化模型的解\cite{deitosAdvantagesExploitingHierarchical2017}。历表版本的选择会影响月球探测器的位置精度，各版本 DE 历表的行星与月球位置精度已有对比\cite{LiuWanYiJPLXingXingLiBiaoDeFaZhanJiBiJiao2022}。

简化模型的精化。圆型限制性三体问题下的周期轨道与转移轨道要在历表模型中重新收敛，才能用于任务设计。地月转移轨道在简化模型下设计后向 JPL 星历精化，是进入任务分析前的常规步骤\cite{alessiTransferOrbitsEarthmoon2009}。

轨道确定与测控。地月空间导航星座的在轨自主定轨需要简化行星摄动模型，30 天外推维持 10 米精度只需保留月球、太阳、少数行星的引力项，星历可用固定步长的 Hermite 插值简化\cite{lvPreciseOrbitDetermination2025}。时间系统与天球参考系的统一同样依赖历表与相应的换算参数，深空任务的时空基准体系把行星历表列为基础之一\cite{XiaoWeiGangTaiKongHuoDongShiKongJiZhunDeFaZhanXianZhuangYuQiShi2022}。

交会与观测几何。近直线晕轨道交会的相对运动可以直接由 SPICE 内核给出的几何量构造，用于鲁棒轨迹优化\cite{cunninghamRobustTrajectoryOptimization2025}。光照、遮挡、视距窗口的计算也属于同一类查询。

## 与相关概念的辨析

与任务级仿真平台的区别。[系统工具包（Systems Tool Kit, STK）](/glossary/other/stk/)与[通用任务分析工具（General Mission Analysis Tool, GMAT）](/glossary/other/gmat/)是任务级平台，提供轨道传播、优化、覆盖分析、任务流程编排。SPICE 位于更底层，只提供几何与星历数据以及读取这些数据的计算函数，不含传播器与优化器。

与历表模型的关系。[日月地三体历表模型（Ephemeris-Based N-Body Model）](/glossary/dynamics/libration-point-orbits/ephemeris-based-n-body-model/)是动力学模型，说明如何把历表数据写进运动方程并积分。SPICE 是读取与使用历表的工具，历表本身是数据，两者一个在模型层，一个在数据接口层。

与 SpiceyPy 的关系。SpiceyPy 不是独立的数据源，它封装同一套内核读取与几何计算接口，查询结果与工具包其他语言版本一致。

## 相关概念

- [日月地三体历表模型（Ephemeris-Based N-Body Model）](/glossary/dynamics/libration-point-orbits/ephemeris-based-n-body-model/)
- [系统工具包（Systems Tool Kit, STK）](/glossary/other/stk/)
- [通用任务分析工具（General Mission Analysis Tool, GMAT）](/glossary/other/gmat/)

## 参考文献

- Acton C H, Bachman N, Semenov B, et al. A look towards the future in the handling of space science mission geometry. Planetary and Space Science, 2018, 150: 9-12.
