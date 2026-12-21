---
title: 无迹最优控制估计器（Unscented OCBE, U-OCBE）
description: 把无迹卡尔曼滤波的采样传播与最优控制估计的机动模型结合的估计器，用于非线性、非平稳机动的自主光学相对导航。
keywords: 无迹最优控制估计器, Unscented OCBE, U-OCBE, U-OCBE, 导航, 交会对接, 制导
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 无迹最优控制估计器（Unscented OCBE, U-OCBE）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 无迹最优控制估计器详解 | 术语定义
  description: 把无迹卡尔曼滤波的采样传播与最优控制估计的机动模型结合的估计器，用于非线性、非平稳机动的自主光学相对导航。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 无迹最优控制估计器详解 | 术语定义
  description: 把无迹卡尔曼滤波的采样传播与最优控制估计的机动模型结合的估计器，用于非线性、非平稳机动的自主光学相对导航。
  image: /logo.png
permalink: /glossary/navigation/u-ocbe/
related:
  - ref: navigation/collision-avoidance-maneuver
    relation: related
---

## 定义

无迹最优控制估计器把两类方法接在一起：用无迹卡尔曼滤波的无迹变换处理非线性观测与动力学的均值和协方差传播，避免扩展卡尔曼滤波的线性化误差与雅可比推导；用最优控制估计器把目标的未知机动建模为最优控制问题的解，把控制量增广进状态向量一起估计，从而在目标做非平稳机动时仍保持跟踪 \cite{greavesAutonomousOpticalonlySpacecrafttospacecraft2023}。它面向仅有角度观测的场景，例如航天器间仅用光学相机的相对导航。

## 物理机制与工程价值

估计器在每个滤波周期执行三步：按当前估计生成西格玛点集合并通过动力学传播与观测模型，更新均值与协方差；由最优控制估计器估计目标加速度，并把估计出的控制量作为下一步预测的输入；用观测残差调节过程噪声，以在机动段保持收敛。工程上它比扩展卡尔曼滤波更少发散，比粒子滤波计算量小，适合星上实时运行。限制在于机动模型必须能用控制问题的形式表达，长时间强机动仍会漂移，需要与机动检测逻辑配合。

## 相关概念

- 保持点（Holding Point）
- 安全球（Keep-Out Sphere）
- 最终接近球（Final Approach Sphere）
- [碰撞规避机动（Collision Avoidance Maneuver, CAM）](/glossary/navigation/collision-avoidance-maneuver/)
- [无迹卡尔曼滤波（Unscented Kalman Filter, UKF）](/glossary/fundamentals/ukf/)
- [最优控制估计器（Optimal Control Based Estimator, OCBE）](/glossary/navigation/ocbe/)
