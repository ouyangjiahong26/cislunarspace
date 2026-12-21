---
title: 球谐引力（Spherical Harmonic Gravity）
description: 用球谐函数展开表示真实地球引力位的模型，考虑了地球非球形引力效应。展开系数包括带谐系数（Jl）和扇谐系数（Clm, Slm），用于高精度轨道计算。
keywords: 球谐引力, Spherical Harmonic Gravity, 轨道力学, 姿态控制, 相对运动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 球谐引力（Spherical Harmonic Gravity）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 球谐引力详解 | 术语定义
  description: 用球谐函数展开表示真实地球引力位的模型，考虑了地球非球形引力效应。展开系数包括带谐系数（Jl）和扇谐系数（Clm, Slm），用于高精度轨道计算。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 球谐引力详解 | 术语定义
  description: 用球谐函数展开表示真实地球引力位的模型，考虑了地球非球形引力效应。展开系数包括带谐系数（Jl）和扇谐系数（Clm, Slm），用于高精度轨道计算。
  image: /logo.png
permalink: /glossary/dynamics/perturbation-models/spherical-harmonic-gravity/
---

# 球谐引力（Spherical Harmonic Gravity）

## 定义

球谐引力是用球谐函数展开表示天体真实引力位的模型，它考虑了天体的非球形引力效应。展开系数按阶和次排列：与经度无关的带谐系数（如 J2、J3），以及随经度变化的田谐和扇谐系数（Clm、Slm），用于高精度轨道计算 \cite{valladoFundamentalsAstrodynamicsApplications2022}。

## 物理机制与工程价值

球谐展开把引力位写成中心项加各阶次项的级数，每一项由归一化系数、连带勒让德函数和到天体中心距离的负幂次组成，阶数越高衰减越快。引力加速度是引力位的梯度，数值上用递推公式计算，例如 Pines 递推，以避免直接计算高阶勒让德函数带来的溢出和截断误差 \cite{martinGpgpuImplementationPines2021}。截断阶数由轨道高度决定：低轨需要高阶场，距离天体很远时低阶项已足够。截断过低引入模型误差，保留过多则白白耗费计算。

在地月空间，球谐引力主要用于三处：地球的非球形引力位是高轨航天器和地月转移的主要摄动源之一，其中 J2 项决定近地轨道的长期演化。月球重力场由重力恢复与内部结构实验室（GRAIL）等探测给出高阶模型，低月轨道的稳定性、着陆导航和月球卫星定轨都依赖它。定轨力模型中球谐项的截断阶数要与观测精度匹配，否则高阶误差会混入解算的状态量。地球与月球的引力位常写成同一种球谐形式，太阳则按质点引力处理，以便在同一次数值积分中统一处理 \cite{valladoFundamentalsAstrodynamicsApplications2022}。

## 相关概念

- 逆行（Retrograde Motion）
- [绝对相位偏置（Absolute Phase Bias）](/glossary/dynamics/libration-point-orbits/phase-deviation/)
- 相对姿态四元数（Relative Attitude Quaternion）
- 径向-切向-法向坐标系（Radial-Tangential-Normal Coordinate System, RTN）
- [带谐项（Zonal Harmonic）](/glossary/dynamics/perturbation-models/zonal-harmonic/)
- [球谐函数（Spherical Harmonics）](/glossary/dynamics/perturbation-models/spherical-harmonics/)
- [非球形引力摄动（Non-Spherical Gravity Perturbation）](/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)
- [GRGM1200A 月球重力场模型（GRGM1200A Lunar Gravity Field Model）](/glossary/observation/grgm1200a/)
