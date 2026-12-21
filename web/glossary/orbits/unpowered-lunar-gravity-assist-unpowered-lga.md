---
title: 无动力月球引力辅助
description: 航天器仅依靠月球引力场改变轨道参数的飞越方式，飞越期间不施加推力。可实现速度大小和方向的改变，包括大幅轨道面重定向，且不消耗推进剂。
keywords: 无动力月球引力辅助, Unpowered Lunar Gravity Assist, Unpowered LGA, 轨道设计, 轨道力学, 转移轨道, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 无动力月球引力辅助
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 无动力月球引力辅助（Unpowered Lunar Gravity Assist, Unpowered LGA）详解 | 术语定义
  description: 航天器仅依靠月球引力场改变轨道参数的飞越方式，飞越期间不施加推力。可实现速度大小和方向的改变，包括大幅轨道面重定向，且不消耗推进剂。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 无动力月球引力辅助（Unpowered Lunar Gravity Assist, Unpowered LGA）详解 | 术语定义
  description: 航天器仅依靠月球引力场改变轨道参数的飞越方式，飞越期间不施加推力。可实现速度大小和方向的改变，包括大幅轨道面重定向，且不消耗推进剂。
  image: /logo.png
permalink: /glossary/orbits/unpowered-lunar-gravity-assist-unpowered-lga/
---

# 无动力月球引力辅助

## 定义

无动力月球引力辅助是航天器仅依靠月球引力场改变轨道参数的飞越方式，飞越期间不施加推力。它可以改变航天器相对地球的速度大小和方向，包括大幅轨道面重定向，且不消耗推进剂 \cite{zhangLunargravityassistedLowenergyTransfer2023}。

## 物理机制与工程价值

在月心框架里，航天器沿双曲线轨道进入并离开月球引力作用球，相对月球的双曲线超速度大小不变，只有方向被转动，转向角由近月点距离与超速度决定。把这一转向叠加到月球的公转速度上，地心速度的大小和方向都发生变化，变化量取决于转向角和月球速度矢量在转向前后的投影差。近月点越低、超速度越小，转向角越大，地心速度改变也越大。轨道面的改变则与飞越的出射渐近线方向有关 \cite{davisProgradeLunarFlyby2015}。

工程上，地月空间的月球飞越能在不耗燃料的情况下改变轨道能量与轨道面，用于把远地点抬入弱稳定区、实现月球极轨或高倾角轨道的平面变换，以及从远距离逆行轨道出发的顺行飞越。设计问题转化为搜索满足近月点高度和出射几何的转移段，再用高精度模型修正 \cite{mcelrathUsingGravityAssists2012}。无动力意味着轨道改变在飞越瞬间完成，之后的轨迹无法再调整，因此对入射状态的精度要求高，飞越前的修正机动不可省略。

## 相关概念

- 最小时间轨迹（Minimum-Time Trajectory）
- [轨道维持代价（Orbit Maintenance Cost）](/glossary/orbits/orbit-maintenance-cost/)
- [月球飞越与月球引力辅助（Lunar Flyby and Lunar Gravity Assist）](/glossary/dynamics/perturbation-models/lunar-flyby/)
- [借力转移（Gravity Assist / Swingby）](/glossary/orbits/gravity-assist-swingby/)
- [LGA+WSB转移（LGA+WSB Transfer）](/glossary/orbits/lgawsb/)
