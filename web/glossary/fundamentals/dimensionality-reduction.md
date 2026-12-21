---
title: 降维（Dimensionality Reduction）
description: 在空间CR3BP双脉冲转移设计中，通过固定初始速度大小并变化速度方向角，在截面上搜索距月球最近的投影点，从而将三个未知参数（初始速度、速度方向角、飞行时间）的耦合求解问题简化为两个参数的估计问题。
keywords: 降维, Dimensionality Reduction, 轨道力学, 基础概念, 参考系
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 降维（Dimensionality Reduction）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 降维详解 | 术语定义
  description: 在空间CR3BP双脉冲转移设计中，通过固定初始速度大小并变化速度方向角，在截面上搜索距月球最近的投影点，从而将三个未知参数（初始速度、速度方向角、飞行时间）的耦合求解问题简化为两个参数的估计问题。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 降维详解 | 术语定义
  description: 在空间CR3BP双脉冲转移设计中，通过固定初始速度大小并变化速度方向角，在截面上搜索距月球最近的投影点，从而将三个未知参数（初始速度、速度方向角、飞行时间）的耦合求解问题简化为两个参数的估计问题。
  image: /logo.png
permalink: /glossary/fundamentals/dimensionality-reduction/
---

# 降维（Dimensionality Reduction）

## 定义

在空间圆型限制性三体问题的双脉冲地月转移设计中，待求的未知量是初始速度大小、速度方向角和飞行时间。降维指固定初始速度大小，只变化速度方向角，把轨道外推到月球附近的截面，在截面上搜索距月球最近的投影点，从而把三个参数耦合求解的问题简化为两个参数（面内与面外方向角）的估计问题，飞行时间由最近点确定 \cite{ZhangKeYuanXingXianZhiXingSanTiWenTiZhongShuangMaiChongDiYueZhuanYiGuiDaoSheJiYanJiu2015}。

## 物理机制与工程价值

从停泊轨道出发的双脉冲转移，第一次脉冲使航天器进入地月转移轨道，第二次脉冲在月球附近制动。出发速度的大小决定地心段的能量，进而决定转移轨道能到达的距离。方向角决定轨道面相对白道的倾斜。飞行时间决定航天器与月球的相位能否在到达时刻对上。三者与终端约束耦合，直接做三维搜索计算量大且初值难以选取。固定速度大小后，每一个方向角都对应一条确定的转移轨道，沿轨道积分到月球轨道所在的截面，记录航天器与月球中心的最近距离和对应时刻，这样飞行时间不再作为独立变量，而是作为方向角的函数被读出，搜索空间降低一维。在截面上最近距离接近月球半径的方向角组合，就是第二层微分修正的初值。这一做法把初值生成从猜测整条轨道变成扫描两个角度：对一组速度大小重复该过程，就能画出转移速度增量随飞行时间和方向角变化的图谱，用于筛选发射窗口和比较不同能量下的转移族。

## 相关概念

- 月心旋转坐标系（Moon-Centered Rotating Frame）
- [有效势能（Effective Pseudo-Potential）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- 比冲（Specific Impulse）
- 月球二体能量（Two-Body Energy with Respect to the Moon）
- [兰伯特问题（Lambert's Problem）](/glossary/fundamentals/lamberts-problem/)
- [网格搜索（Grid Search）](/glossary/fundamentals/grid-search/)
- [地月转移轨道设计要素（Cislunar Transfer Design Elements）](/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
- [地月转移轨道（Earth-Moon Transfer Orbit）](/glossary/orbits/earth-moon-transfer-orbit/)
