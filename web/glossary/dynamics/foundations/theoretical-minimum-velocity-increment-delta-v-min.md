---
title: 理论最小速度增量
description: 根据两条轨道之间的雅可比常数差计算的速度增量下限。用两轨道在近月点的速度和雅可比常数差表示，给出任意转移所需的能量下界。相关研究中 PRM 的总速度增量（365 m/s）比LFM（459.6 m/s）更接近理论最小值（279.2 m/s）。
keywords: 理论最小速度增量, Theoretical Minimum Velocity Increment, delta-V min
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 理论最小速度增量
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 理论最小速度增量详解 | 术语定义
  description: 根据两条轨道之间的雅可比常数差计算的速度增量下限。用两轨道在近月点的速度和雅可比常数差表示，给出任意转移所需的能量下界。相关研究中 PRM 的总速度增量（365 m/s）比LFM（459.6 m/s）更接近理论最小值（279.2 m/s）。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 理论最小速度增量详解 | 术语定义
  description: 根据两条轨道之间的雅可比常数差计算的速度增量下限。用两轨道在近月点的速度和雅可比常数差表示，给出任意转移所需的能量下界。相关研究中 PRM 的总速度增量（365 m/s）比LFM（459.6 m/s）更接近理论最小值（279.2 m/s）。
  image: /logo.png
permalink: /glossary/dynamics/foundations/theoretical-minimum-velocity-increment-delta-v-min/
---

# 理论最小速度增量

## 定义

理论最小速度增量是根据两条轨道之间雅可比常数差算出的速度增量下限。它用两条轨道在近月点的速度和雅可比常数差来表示，给出任意转移所需能量的下界。该研究中 PRM 的总速度增量 365 m/s 比 LFM 的 459.6 m/s 更接近理论最小值 279.2 m/s \cite{kikuchiPeriluneRendezvousMethod2022}。

## 物理机制与工程价值

圆型限制性三体问题里雅可比常数等于两倍有效势减去速度平方，在同一位置施加脉冲时位置不变，速度大小的改变直接对应雅可比常数的改变。要把探测器从一条轨道送到雅可比常数不同的另一条轨道，至少要在某个位置把速度从旧轨道的值改到新轨道的值，这个差值就是速度增量的下限。下限用两轨道在近月点的速度来算，是因为近月点速度最大，同一常数差对应的速度变化最小。实际转移还要改变轨道面、调整相位和满足飞行时间约束，所以真实速度增量一定高于这个下限。

理论最小值给转移方案提供了一个绝对标尺。地球到近直线晕轨道的货运转移中，近月点交会法（Perilune Rendezvous Method，PRM）先减速进入椭圆环月轨道，等轨道面与目标轨道重合后再用小脉冲进入近直线晕轨道，总速度增量比飞月法（Lunar Fly-by Method，LFM）更接近理论最小值，说明前者在能量上更高效。设计时先算出下限，再比较候选方案的差距，可以快速剔除明显偏离最优的方案，也可以判断继续优化还有多少余地。

## 相关概念

- [航迹角γ（Flight-Path Angle）](/glossary/dynamics/foundations/flight-path-angle/)
- [球谐函数模型（Spherical Harmonic Model）](/glossary/dynamics/perturbation-models/spherical-harmonic-model/)
- 星历模型（Ephemeris Model）
- [人工平动点（Artificial Libration Point）](/glossary/dynamics/libration-point-orbits/artificial-libration-point/)
- [雅可比积分（Jacobi Integral / Jacobi Constant）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [近月点数据库（Perilune Database）](/glossary/dynamics/foundations/perilune-database/)
