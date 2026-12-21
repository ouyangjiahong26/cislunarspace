---
title: 构造流函数法（Flow Function Construction Method）
description: 利用圆形限制性三体问题的对称性构造流函数，通过求解流函数与x轴交点来计算周期轨道的新方法，可在近似解析解失效时求取数值解。
keywords: 构造流函数法, Flow Function Construction Method, 轨道力学, 最优控制, 非线性动力学
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 构造流函数法（Flow Function Construction Method）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 构造流函数法详解 | 术语定义
  description: 利用圆形限制性三体问题的对称性构造流函数，通过求解流函数与x轴交点来计算周期轨道的新方法，可在近似解析解失效时求取数值解。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 构造流函数法详解 | 术语定义
  description: 利用圆形限制性三体问题的对称性构造流函数，通过求解流函数与x轴交点来计算周期轨道的新方法，可在近似解析解失效时求取数值解。
  image: /logo.png
permalink: /glossary/dynamics/foundations/flow-function-construction-method/
---

# 构造流函数法（Flow Function Construction Method）

## 定义

构造流函数法是利用圆型限制性三体问题的对称性构造流函数，再通过求流函数与 x 轴的交点计算周期轨道的数值方法。近似解析解在大振幅或远离平动点时失效，该方法仍能给出数值解 \cite{LiYanJunLiYongLaGeLangRiDianDeShenKongTanCeJiShu2015}。

## 物理机制与工程价值

圆型限制性三体问题的运动方程关于 x 轴对称，关于 xz 平面镜像对称。对称周期轨道在半个周期后回到 x 轴并与 x 轴垂直相交，所以从 x 轴上一点以垂直于 x 轴的初速度出发，积分到下一次回到 x 轴，返回时的横向速度为零就是周期条件。构造流函数法把返回点的状态组合成一个标量函数，流函数的零点对应垂直穿越，周期轨道的计算化为在 x 轴上求函数零点。利用对称性构造流函数，使零点搜索可以在 x 轴的一段区间内系统进行，不必依赖三阶解析解的振幅估计。

工程上该方法用于地月平动点附近周期轨道族的整体搜索，特别是大振幅的晕轨道和 Lyapunov 轨道的初始猜测，因为近似解析解在这些位置误差大，直接微分修正的初值容易落在不收敛的区域。得到的周期轨道再作为延拓与转移设计的起点。限制是流函数的构造依赖模型的对称性，在椭圆型限制性三体问题和星历模型中对称性被破坏，需要改用延拓或微分修正过渡。

## 相关概念

- [流函数法（Stream Function Method）](/glossary/dynamics/foundations/stream-function-method/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [镜像构型（Mirror Configuration）](/glossary/dynamics/foundations/mirror-configuration/)
- [平动点周期轨道（Libration Point Orbit, LPO）](/glossary/orbits/libration-point-periodic-orbit/)
- [Richardson三阶解析解](/glossary/dynamics/foundations/richardson-third-order-analytical-solution/)
- [燃料最优控制（Fuel-optimal Control）](/glossary/dynamics/optimal-control/fuel-optimal/)
- [双向对发星间测距（Bidirectional Inter-Satellite Ranging）](/glossary/navigation/bidirectional-inter-satellite-ranging/)
