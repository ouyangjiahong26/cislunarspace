---
title: 最优控制估计器（Optimal Control Based Estimator, OCBE）
description: 通过动态链接测量更新与最优控制估计来处理未建模动力学和机动检测的滤波器，能够在单一线性滤波器内重建未建模事件。
keywords: 最优控制估计器, Optimal Control Based Estimator, OCBE, OCBE, 导航, 交会对接, 制导
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 最优控制估计器（Optimal Control Based Estimator, OCBE）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 最优控制估计器详解 | 术语定义
  description: 通过动态链接测量更新与最优控制估计来处理未建模动力学和机动检测的滤波器，能够在单一线性滤波器内重建未建模事件。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 最优控制估计器详解 | 术语定义
  description: 通过动态链接测量更新与最优控制估计来处理未建模动力学和机动检测的滤波器，能够在单一线性滤波器内重建未建模事件。
  image: /logo.png
permalink: /glossary/navigation/ocbe/
related:
  - ref: navigation/collision-avoidance-maneuver
    relation: related
---

# 最优控制估计器（Optimal Control Based Estimator, OCBE）

## 定义

最优控制估计器（OCBE）是一种把未建模加速度（典型的是目标航天器未知的机动）当作待估控制量、把测量更新与最优控制估计动态链接起来的滤波器。它把估计问题写成以控制量惩罚项和测量残差为代价的最优控制问题，在单一线性滤波器内同时重建目标状态和未建模事件，而不需要为每种机动假设各开一个滤波器 \cite{greavesAutonomousOpticalonlySpacecrafttospacecraft2023}。

## 物理机制与工程价值

传统滤波器在目标突然机动时新息会超出统计门限，常见处理是增大过程噪声、重置滤波器或启动多模型自适应估计，前两者抹平机动信息，后者要为每个机动假设并行运行一组滤波器。OCBE 把动力学方程中未建模的部分写成控制输入 u，以 u 的范数和测量残差共同构成代价函数，求使代价最小的控制历程。在线性化模型下这是一个线性二次型问题，可以递推求解，控制估计与状态估计在同一框架内相互修正。得到的 u 的时间历程本身就是对机动的重建：幅度、方向和持续时间可以直接读出，据此能对脉冲机动、持续机动等类型分类。Greaves 与 Scheeres 将其用于仅依靠光学观测的地月空间航天器间绝对跟踪，表明在只有角度类观测的条件下仍能维持机动目标的轨道确定并识别其机动 \cite{greavesAutonomousOpticalonlySpacecrafttospacecraft2023}。工程上 OCBE 适合观测几何弱、模型误差与目标机动并存的地月空间非合作目标监视与交会接近段，一个滤波器同时给出状态和机动估计，计算量远低于多模型方法。基于卷积神经网络的脉冲机动检测则是从观测序列直接识别机动的另一条途径 \cite{zhangImpulsiveManeuverDetection2025}。

## 相关概念

- 保持点（Holding Point）
- 安全球（Keep-Out Sphere）
- 最终接近球（Final Approach Sphere）
- [碰撞规避机动（Collision Avoidance Maneuver, CAM）](/glossary/navigation/collision-avoidance-maneuver/)
- [无迹最优控制估计器（Unscented OCBE, U-OCBE）](/glossary/navigation/u-ocbe/)
- [O-C 残差（OC Residual）](/glossary/navigation/oc-residual/)
- [扩展卡尔曼滤波（Extended Kalman Filter）](/glossary/navigation/ekf/)
- [纯角度定轨（Angles-Only Orbit Determination）](/glossary/navigation/angles-only-orbit-determination/)
