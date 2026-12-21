---
title: 径向振幅（Radial Amplitude）
description: Halo轨道在旋转坐标系中沿x轴（大天体到小天体连线方向）的最大偏移量。与面外振幅 A_z 和平面振幅 A_y 不同，A_x 反映轨道在两个主天体连线方向上的伸展范围。Richardson三阶近似解析解中，A_x 由 A_z 唯一确定，三者之间的约束关系是Halo轨道设计的基本约束。
keywords: 径向振幅, Radial Amplitude, A_x, 轨道, Halo轨道, DRO, 共振轨道, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 径向振幅（Radial Amplitude）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 径向振幅详解 | 术语定义
  description: Halo轨道在旋转坐标系中沿x轴（大天体到小天体连线方向）的最大偏移量。与面外振幅 A_z 和平面振幅 A_y 不同，A_x 反映轨道在两个主天体连线方向上的伸展范围。Richardson三阶近似解析解中，A_x 由 A_z 唯一确定，三者之间的约束关系是Halo轨道设计的基本约束。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 径向振幅详解 | 术语定义
  description: Halo轨道在旋转坐标系中沿x轴（大天体到小天体连线方向）的最大偏移量。与面外振幅 A_z 和平面振幅 A_y 不同，A_x 反映轨道在两个主天体连线方向上的伸展范围。Richardson三阶近似解析解中，A_x 由 A_z 唯一确定，三者之间的约束关系是Halo轨道设计的基本约束。
  image: /logo.png
permalink: /glossary/orbits/ax/
---

# 径向振幅（Radial Amplitude）

## 定义

径向振幅是晕轨道在旋转坐标系中沿 x 轴（两个主天体连线方向）的最大偏移量。与面外振幅 A_z 和平面内振幅 A_y 不同，A_x 反映轨道在地月连线方向上的伸展范围。在 Richardson 三阶近似解析解中，A_x 由 A_z 唯一确定，三者之间的约束关系是晕轨道设计的基本约束 \cite{howellApplicationDynamicalSystems1997}。

## 物理机制与工程价值

在平动点附近的线性化模型中，面内运动与面外运动的频率一般不相等，只有两者相等时才存在晕轨道，这个频率条件给出 A_x 与 A_y 的线性约束。三阶展开后，约束成为 A_x 关于 A_z 的多项式关系，A_x 随 A_z 的变化方向取决于族所在的能量范围，而 A_y 与 A_x 之比由频率条件确定。因此晕轨道族只有一个自由参数，通常取 A_z，A_x 随之确定，族以 A_z 为参数延拓 \cite{gomezDynamicsMissionDesign2001Vol1}。

工程上 A_x 决定晕轨道在两个主天体连线方向上靠近或远离小天体的程度，影响近月点距离、与月面的通信几何以及从地球的可见性。设计者先用 A_x 与 A_z 的关系筛选满足几何要求的族成员，再用微分修正在三体或星历模型下精确化。三阶解析解给出的 A_x 在大幅值处偏差增大，只作为初始猜测使用。

## 相关概念

- [初始周期轨道（Initial Periodic Orbit）](/glossary/orbits/ipo/)
- 低推力转移（Low-Thrust Transfer）
- [z方向运动振幅（z-direction Motion Amplitude）](/glossary/orbits/zm/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [Halo轨道计算（Halo Orbit Computation）](/glossary/dynamics/libration-point-orbits/halo-orbit-computation/)
