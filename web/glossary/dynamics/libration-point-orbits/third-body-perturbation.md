---
title: 第三体摄动（Third-Body Perturbation）
description: 除中心天体和航天器之外的第三个天体（如太阳、月球）引力对航天器轨道产生的摄动。文中停泊轨道段考虑太阳和月球的第三体摄动，地月段同样计入其影响，是精密轨道计算的必要项。
keywords: 轨道, 动力学, 控制, 稳定性
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 第三体摄动（Third-Body Perturbation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 第三体摄动详解 | 术语定义
  description: 除中心天体和航天器之外的第三个天体（如太阳、月球）引力对航天器轨道产生的摄动。文中停泊轨道段考虑太阳和月球的第三体摄动，地月段同样计入其影响，是精密轨道计算的必要项。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 第三体摄动详解 | 术语定义
  description: 除中心天体和航天器之外的第三个天体（如太阳、月球）引力对航天器轨道产生的摄动。文中停泊轨道段考虑太阳和月球的第三体摄动，地月段同样计入其影响，是精密轨道计算的必要项。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/third-body-perturbation/
---

# 第三体摄动（Third-Body Perturbation）

## 定义

第三体摄动是除中心天体和航天器之外的第三个天体（如太阳、月球）对航天器轨道产生的引力摄动。在地月空间轨道设计中，停泊轨道段要考虑太阳和月球的第三体摄动，地月转移段同样计入其影响，它是精密轨道计算和长期演化分析的必要项 \cite{GaoYuDongDiYueKongJianFeiXingGuiDaoFenCengSouSuoSheJi2006}。

## 物理机制与工程价值

第三体造成的相对加速度由直接项和间接项之差给出：直接项是第三体对航天器的引力，间接项是第三体对中心天体的引力，后者要扣掉，因为轨道是相对中心天体描述的。摄动量级取决于航天器到中心天体的距离与第三体距离之比，近地轨道上月球和太阳是最主要的第三体，环月轨道上则是地球和太阳。地月空间中部没有明确的主导中心体，通常直接采用三体或四体模型而不是摄动展开。

工程上，数值积分时第三体位置取自行星历表，作为点质量加入力模型，受摄 Lambert 问题的动力学也要计入这一项 \cite{criscolaApplicationTheoryFunctional2024}。长期分析则用平均法把第三体摄动化成轨道要素的长期变化率，用于评估高椭圆轨道的偏心率与倾角演化、轨道寿命和稳定性边界 \cite{nieSemianalyticalModelThirdbody2019}。太阳摄动还会明显改变地月共线平动点附近的运动 \cite{nicholsonEffectSolarPerturbation1967}，使圆型模型中的周期轨道在真实模型中变成拟周期轨道，这是平动点轨道必须在星历模型中做微分修正和轨道保持的原因之一。

## 相关概念

- [L4（L4）](/glossary/dynamics/foundations/l4/)
- 轨道内分量（In-Plane）
- Hill方程（Hill's Equations）
- [雅可比能量（Jacobi Energy）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [间接引力（Indirect Gravitational Perturbation）](/glossary/dynamics/perturbation-models/indirect-gravitational-perturbation/)
- [太阳引力（Solar Gravity）](/glossary/dynamics/perturbation-models/solar-gravity/)
- [完整力模型（Full Force Model）](/glossary/dynamics/perturbation-models/full-force-model/)
- [雅可比分解（Jacobi Decomposition）](/glossary/dynamics/libration-point-orbits/jacobi-decomposition/)
