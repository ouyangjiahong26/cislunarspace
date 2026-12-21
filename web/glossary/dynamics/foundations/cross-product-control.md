---
title: 叉积控制（Cross-product Control）
description: 令应增速度矢量与自身导数共线，利用叉积信号作为自动驾驶仪速率信号的制导控制技术，在Q系统中用于使应增速度趋近于零。
keywords: 叉积控制, Cross-product Control, 轨道力学, 姿态控制, 相对运动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 叉积控制（Cross-product Control）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 叉积控制详解 | 术语定义
  description: 令应增速度矢量与自身导数共线，利用叉积信号作为自动驾驶仪速率信号的制导控制技术，在Q系统中用于使应增速度趋近于零。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 叉积控制详解 | 术语定义
  description: 令应增速度矢量与自身导数共线，利用叉积信号作为自动驾驶仪速率信号的制导控制技术，在Q系统中用于使应增速度趋近于零。
  image: /logo.png
permalink: /glossary/dynamics/foundations/cross-product-control/
---

# 叉积控制（Cross-product Control）

## 定义

叉积控制是一种制导控制技术，它令应增速度矢量与自身的导数共线，并把两者的叉积作为自动驾驶仪的速率信号，在 Q 制导系统中用来使应增速度趋于零 \cite{battinIntroductionMathematicsMethods1999}。

## 物理机制与工程价值

应增速度是当前速度与到达目标所需速度之差，Q 制导用 Q 矩阵描述所需速度随时间的变化，使应增速度满足一个线性微分方程。若推力方向始终沿应增速度，应增速度就能沿一条固定方向线性地缩短到零，这是线性切线律的来源。但 Q 矩阵的作用会不断把应增速度转离原来的方向，叉积信号的大小恰好度量这种偏离，把它反馈给姿态回路作为速率指令，可以让推力轴持续跟随应增速度，使应增速度与自身导数保持共线。

Lambert 制导例程把目标的位置和速度同时作为终端条件，使飞行器在燃烧结束时与弹道目标相匹配 \cite{burnsLambertGuidanceRoutine2004}，叉积控制则负责让燃烧期间的推力轴始终对准应增速度。地月转移的入轨燃烧和月球着陆的制动燃烧都是大推力、长时间的机动，用叉积控制可以压低燃烧过程中累积的方向误差，减少燃烧结束时的位置偏移，再配合瞄准点偏置就能把落点或入轨精度提高到满足任务要求的水平。

## 相关概念

- 逆行（Retrograde Motion）
- [绝对相位偏置（Absolute Phase Bias）](/glossary/dynamics/libration-point-orbits/phase-deviation/)
- 相对姿态四元数（Relative Attitude Quaternion）
- 径向-切向-法向坐标系（Radial-Tangential-Normal Coordinate System, RTN）
- [Lambert 制导例程（Lambert Guidance Routine）](/glossary/dynamics/relative-guidance-control/lambert-guidance-routine/)
- [位置偏移补偿（Position Offset Compensation）](/glossary/dynamics/foundations/position-offset-compensation/)
