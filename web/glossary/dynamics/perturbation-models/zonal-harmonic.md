---
title: 带谐项（Zonal Harmonic）
description: 地球引力位函数中与经度无关、仅与纬度有关的调和函数项，如J2、J3、J4。
keywords: 带谐项, Zonal Harmonic, 动力学, 轨道, 控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 带谐项（Zonal Harmonic）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 带谐项详解 | 术语定义
  description: 地球引力位函数中与经度无关、仅与纬度有关的调和函数项，如J2、J3、J4。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 带谐项详解 | 术语定义
  description: 地球引力位函数中与经度无关、仅与纬度有关的调和函数项，如J2、J3、J4。
  image: /logo.png
permalink: /glossary/dynamics/perturbation-models/zonal-harmonic/
---

# 带谐项（Zonal Harmonic）

## 定义

带谐项是天体引力位球谐展开中次为零的项，它只随纬度变化而与经度无关，例如地球引力位中的 J2、J3 和 J4 \cite{ZhangRenWeiWeiXingGuiDaoZiTaiDongLiXueYuKongZhi1998}。

## 物理机制与工程价值

带谐项描述天体形状和密度分布的轴对称部分：J2 对应扁率，是地球非球形引力位中最大的项。J3 反映南北不对称的梨形。更高阶带谐项依次刻画更细的纬度分布。带谐项对轨道的作用分为长期、长周期和短周期三类：J2 使轨道面进动和近地点角距漂移，长期变化率与半长轴和偏心率的幂次成比例，是回归轨道、太阳同步轨道和冻结轨道设计的基础。长周期项引起轨道要素的缓慢摆动。短周期项是每一圈内的振荡。

在地月空间，地球 J2 是高轨航天器、地月转移轨道和限制性三体模型的一阶修正，把带谐项加入受摄限制性三体问题会改变平动点位置和周期轨道的振幅 \cite{abouelmagdEffectOblatenessPerturbed2013}。月球自身的 J2 则影响低月极轨道的冻结条件和长期稳定性。工程上常用平均化方法只保留 J2 的长期项做长弧预报和星座设计，编队飞行的相对运动方程也有含 J2 的线性化形式。高精度定轨则把带谐项与其他阶次一起截断到与观测精度相称的阶数 \cite{ZhangRenWeiWeiXingGuiDaoZiTaiDongLiXueYuKongZhi1998}。

## 相关概念

- 双变量高斯分布（Bivariate Gaussian Distribution）
- 中途脉冲（Midcourse Impulse）
- 零推力参考轨迹（Zero-Thrust Reference Trajectory）
- [协态变量（Co-state Variables）](/glossary/dynamics/optimal-control/co-state-variables/)
- [球谐引力（Spherical Harmonic Gravity）](/glossary/dynamics/perturbation-models/spherical-harmonic-gravity/)
- [非球形引力摄动（Non-Spherical Gravity Perturbation）](/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)
