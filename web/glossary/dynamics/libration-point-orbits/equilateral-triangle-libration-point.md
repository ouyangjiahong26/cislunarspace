---
title: 等边三角形平动点（Equilateral Triangle Libration Point）
description: 与地球、月球构成等边三角形关系的平动点，即L4和L5点，位于月球轨道上与地月连线成60度夹角的位置，是稳定的平衡点。
keywords: 等边三角形平动点, Equilateral Triangle Libration Point, , 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 等边三角形平动点（Equilateral Triangle Libration Point）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 等边三角形平动点详解 | 术语定义
  description: 与地球、月球构成等边三角形关系的平动点，即L4和L5点，位于月球轨道上与地月连线成60度夹角的位置，是稳定的平衡点。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 等边三角形平动点详解 | 术语定义
  description: 与地球、月球构成等边三角形关系的平动点，即L4和L5点，位于月球轨道上与地月连线成60度夹角的位置，是稳定的平衡点。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/equilateral-triangle-libration-point/
---

# 等边三角形平动点（Equilateral Triangle Libration Point）

## 定义

等边三角形平动点是限制性三体问题中与两个主天体构成等边三角形的两个平衡点，即 L4 和 L5。在地月系统里它们位于月球轨道上，分别超前和滞后月球 60 度，到地球与月球的距离都等于地月距离，是圆型限制性三体问题中仅有的两个线性稳定的平动点 \cite{LiYanJunLiYongLaGeLangRiDianDeShenKongTanCeJiShu2015}。

## 物理机制与工程价值

稳定性来自引力、离心力与科氏力的平衡：当两个主天体的质量比小于 Routh 临界值时，L4、L5 附近的线性化系统有两对纯虚特征值，对应短周期和长周期两种振荡模态，小扰动不会指数发散，只形成围绕平衡点的蝌蚪形准周期运动 \cite{szebehelyTheoryOrbitRestricted1967}。地月质量比远小于临界值，所以圆型模型中这两点稳定。但真实地月系统受太阳摄动，月球轨道有偏心率和倾角变化，L4、L5 不再是固定平衡点，其附近仍存在稳定的准周期运动 \cite{schechterThreedimensionalNonlinearStability1968}\cite{houStableMotionsTriangular2015}。

工程上，L4、L5 的价值在于位置：它们随月球一起公转，与月球保持固定距离，从这里看地球和月球都没有遮挡，能同时覆盖月球正面与背面的一部分，因此常被评估作为通信中继、导航参考和长期驻留的候选站点。从地球到达这两点的时间与窗口取决于日地月相位，需要与转移轨道联合设计。

## 相关概念

- 渐近解（Asymptotic Solution）
- [近月点数据库（Perilune Database）](/glossary/dynamics/foundations/perilune-database/)
- [平动点轨道编目（Libration Point Orbit Cataloging）](/glossary/orbits/libration-point-periodic-orbit/)
- [Floquet模态法（Floquet Modal Method）](/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [三角平动点（Triangular Libration Points）](/glossary/dynamics/libration-point-orbits/l4-l5/)
- [三角平动点附近的长周期、短周期与双周期运动](/glossary/dynamics/libration-point-orbits/long-period-motion/)
- [蝌蚪轨道（Tadpole Orbit）](/glossary/orbits/tadpole-orbit/)
- [地月三角平动点转移网络](/glossary/orbits/earth-moon-triangular-libration-point-transfer-network/)
