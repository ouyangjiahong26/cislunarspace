---
title: 模型参数噪声（Unmodelled Acceleration）
description: 动力学模型中未显式建模的加速度扰动，如太阳辐射压和太阳引力联合效应。在定轨中作为过程噪声处理，用于吸收模型误差和未建模扰动的影响。
keywords: 轨道, 动力学, 控制, 稳定性
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 模型参数噪声（Unmodelled Acceleration）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 模型参数噪声详解 | 术语定义
  description: 动力学模型中未显式建模的加速度扰动，如太阳辐射压和太阳引力联合效应。在定轨中作为过程噪声处理，用于吸收模型误差和未建模扰动的影响。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 模型参数噪声详解 | 术语定义
  description: 动力学模型中未显式建模的加速度扰动，如太阳辐射压和太阳引力联合效应。在定轨中作为过程噪声处理，用于吸收模型误差和未建模扰动的影响。
  image: /logo.png
permalink: /glossary/dynamics/perturbation-models/unmodelled-acceleration/
---

# 模型参数噪声（Unmodelled Acceleration）

## 定义

未建模加速度是动力学模型中没有显式建模、或建模时被简化截断后残留的加速度扰动，例如太阳辐射压和太阳引力的联合效应中被忽略的部分。在定轨中它不作为确定量求解，而是作为过程噪声进入滤波器，用来吸收模型误差和未建模扰动的影响 \cite{qiAnalysisAutonomousOrbit2023}。

## 物理机制与工程价值

定轨时状态由动力学模型外推，模型没有描述的加速度会以观测残差的形式暴露：预报的星间距离或多普勒与实测值之间出现随时间增长的偏差。把它当作过程噪声，就是在每个滤波周期给预报协方差加上一个谱密度项，相当于承认外推不可全信，让滤波器更倚重新观测。在批处理最小二乘中则等价于估计一组经验加速度参数。谱密度取小了滤波器过于自信而发散，取大了滤波器跟着噪声走、预报精度下降，因此自适应估计过程噪声成为一类专门方法 \cite{staceyAdaptiveDynamicallyConstrained2020}。

地月空间的自主定轨尤其依赖这一处理：以星间测距为唯一观测的近月周期轨道自主定轨中，面质比和姿态的不确定使太阳辐射压成为主要的未建模源，月球重力场误差和第三体引力截断误差次之，它们直接进入测距残差，不给过程噪声时长弧段定轨会失真 \cite{qiAnalysisAutonomousOrbit2023}。工程上常把未建模加速度与观测精度之比作为可自主定轨时长的判据，超过这一时长就要引入外部测量或机动来重置误差。

## 相关概念

- [L4（L4）](/glossary/dynamics/foundations/l4/)
- 轨道内分量（In-Plane）
- Hill方程（Hill's Equations）
- [雅可比积分（Jacobi Integral / Jacobi Constant）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [太阳辐射压摄动（Solar Radiation Pressure, SRP）](/glossary/dynamics/perturbation-models/srp/)
- [简化动力学法定轨（Reduced-Dynamic Orbit Determination）](/glossary/navigation/reduced-dynamic-orbit-determination/)
