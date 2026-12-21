---
title: 漂移轨迹（Drift Trajectory）
description: 利用Cauchy-Green张量中接近1的奇异值对应的方向构造的轨道，使飞行器在目标晕轨道附近保持受控漂移而不发散。
keywords: 漂移轨迹, Drift Trajectory, 轨道设计, 周期轨道, 转移轨道, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 漂移轨迹（Drift Trajectory）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 漂移轨迹详解 | 术语定义
  description: 利用Cauchy-Green张量中接近1的奇异值对应的方向构造的轨道，使飞行器在目标晕轨道附近保持受控漂移而不发散。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 漂移轨迹详解 | 术语定义
  description: 利用Cauchy-Green张量中接近1的奇异值对应的方向构造的轨道，使飞行器在目标晕轨道附近保持受控漂移而不发散。
  image: /logo.png
permalink: /glossary/orbits/drift-trajectory/
---

# 漂移轨迹（Drift Trajectory）

## 定义

漂移轨迹是利用 Cauchy-Green 张量中接近 1 的奇异值所对应的方向构造的相对运动轨道：把追踪航天器沿该方向相对目标晕轨道偏置，它便在目标附近保持受控漂移而不发散 \cite{liuRendezvousDockingOperations2025}。

## 物理机制与工程价值

Cauchy-Green 张量是状态转移矩阵与其转置的乘积，它的奇异值给出一段时间内各方向初始偏差被拉伸或压缩的倍数。晕轨道有强烈的不稳定与稳定方向，对应远大于 1 和远小于 1 的奇异值，任何带有这两个方向分量的偏置都会在几天内指数放大或衰减，造成远离或碰撞。接近 1 的奇异值对应的中性方向，则既不放大也不收缩，沿它偏置出的相对运动长期保持在目标周围的有限范围内，形成慢速漂移。

工程上它给出了一种被动安全的接近与保持方式：追踪器在进入最终逼近前先停在漂移轨迹上，不施加保持机动也不会撞向目标，地面可以在这里检查状态、等待窗口。限制是中性方向的计算依赖选取的时间区间，区间改变后方向随之改变，偏置量也要随目标轨道上的相位更新。

## 相关概念

- [Halo轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [柯西-格林张量方法（Cauchy-Green Tensor Method）](/glossary/dynamics/foundations/cauchy-green-tensor-method/)
- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)
- [远距离交会（Far Rendezvous）](/glossary/orbits/far-rendezvous/)
- [接近操作（Proximity Operations）](/glossary/navigation/proximity-operations/)
