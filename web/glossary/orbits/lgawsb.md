---
title: LGA+WSB转移（LGA+WSB Transfer）
description: 结合月球引力辅助（LGA）与弱稳定边界（WSB）的低能转移方式。卫星先经地月转移轨道掠飞月球借力，将远地点抬升至WSB区域，再利用太阳引力低能进入目标轨道。相比直接WSB转移，可降低60至70 m/s的火箭发射脉冲。
keywords: LGA+WSB转移, LGA+WSB Transfer, LGA+WSB, 轨道, Halo轨道, DRO, 共振轨道, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: LGA+WSB转移（LGA+WSB Transfer）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: LGA+WSB转移详解 | 术语定义
  description: 结合月球引力辅助（LGA）与弱稳定边界（WSB）的低能转移方式。卫星先经地月转移轨道掠飞月球借力，将远地点抬升至WSB区域，再利用太阳引力低能进入目标轨道。相比直接WSB转移，可降低60至70 m/s的火箭发射脉冲。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: LGA+WSB转移详解 | 术语定义
  description: 结合月球引力辅助（LGA）与弱稳定边界（WSB）的低能转移方式。卫星先经地月转移轨道掠飞月球借力，将远地点抬升至WSB区域，再利用太阳引力低能进入目标轨道。相比直接WSB转移，可降低60至70 m/s的火箭发射脉冲。
  image: /logo.png
permalink: /glossary/orbits/lgawsb/
---

# LGA+WSB转移（LGA+WSB Transfer）

## 定义

LGA+WSB转移是结合月球引力辅助与弱稳定边界的低能转移方式。航天器先经地月转移轨道掠飞月球借力，把远地点抬升至弱稳定区，再利用太阳引力低能进入目标轨道。相比直接把航天器送入弱稳定边界的转移，可降低 60 至 70 m/s 的火箭发射脉冲 \cite{ZhangChenJiYuYueQiuJieLiDeDiNengDRORuGuiCeLue2022}。

## 物理机制与工程价值

两次借力分工明确。月球借力在前：飞越期间月心双曲线超速度的方向被转动，叠加月球公转速度后，地心轨道的能量和近地点方向随之改变，远地点从月球轨道附近被推到弱稳定区，这一步替代了原本要由运载器提供的部分能量。太阳摄动在后：当远地点位于地球与太阳引力加旋转系离心力接近平衡的区域时，太阳的潮汐力在若干轨道周期内持续改变地心轨道能量，使航天器在远地点附近被月球捕获或进入目标轨道，入轨脉冲很小 \cite{belbrunoWeakStabilityBoundary2010}。

设计上先在二体模型下搜索满足近月点高度和出射方向的飞越条件，再用日地月四体模型做微分修正。飞行时间长达数月，飞越几何又依赖月球相位与日地相位，所以发射窗口稀疏。飞越高度对入轨精度影响大，需要多次中途修正。基于月球借力的低能 DRO 入轨策略就是这一思路的具体方案 \cite{zhangLunargravityassistedLowenergyTransfer2023}。

## 相关概念

- [初始周期轨道（Initial Periodic Orbit）](/glossary/orbits/ipo/)
- 低推力转移（Low-Thrust Transfer）
- [径向振幅（Radial Amplitude）](/glossary/orbits/ax/)
- [z方向运动振幅（z-direction Motion Amplitude）](/glossary/orbits/zm/)
- [月球飞越与月球引力辅助（Lunar Flyby and Lunar Gravity Assist）](/glossary/dynamics/perturbation-models/lunar-flyby/)
- [弱稳定性与弱稳定边界（Weak Stability Boundary, WSB）](/glossary/dynamics/libration-point-orbits/wsb/)
- [弱稳定区转移（Weak Stability Region Transfer）](/glossary/orbits/wsrt/)
- [无动力月球引力辅助（Unpowered LGA）](/glossary/orbits/unpowered-lunar-gravity-assist-unpowered-lga/)
