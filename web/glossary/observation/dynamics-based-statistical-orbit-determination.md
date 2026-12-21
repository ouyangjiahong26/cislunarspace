---
title: 动力学统计定轨
description: 将非线性观测方程在参考状态处线性化，通过迭代求解待估状态量改正值的定轨方法。以完备的动力学模型（N体摄动、非球形引力、太阳辐射压等）为基础，是地月空间精密定轨的标准算法。
keywords: 动力学统计定轨, Dynamics-Based Statistical Orbit Determination, 观测, 定轨, 传感器
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 动力学统计定轨
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 动力学统计定轨详解 | 术语定义
  description: 将非线性观测方程在参考状态处线性化，通过迭代求解待估状态量改正值的定轨方法。以完备的动力学模型（N体摄动、非球形引力、太阳辐射压等）为基础，是地月空间精密定轨的标准算法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 动力学统计定轨详解 | 术语定义
  description: 将非线性观测方程在参考状态处线性化，通过迭代求解待估状态量改正值的定轨方法。以完备的动力学模型（N体摄动、非球形引力、太阳辐射压等）为基础，是地月空间精密定轨的标准算法。
  image: /logo.png
permalink: /glossary/observation/dynamics-based-statistical-orbit-determination/
related:
  - ref: communication/space-based-tracking-station
    relation: related
  - ref: navigation/reduced-dynamic-orbit-determination
    relation: related
  - ref: navigation/kinematic-orbit-determination
    relation: related
---

# 动力学统计定轨

## 定义

动力学统计定轨是将非线性观测方程在参考状态处线性化、通过迭代求解待估状态量改正值的定轨方法。它以完备的动力学模型（N 体摄动、非球形引力、太阳辐射压等）为基础，在给出状态估计的同时给出其协方差，是地月空间精密定轨的标准算法 \cite{ChenYanLingDiYueKongJianBianMuXiTongGuanCeTiZhiYanJiu2025}。

## 物理机制与工程价值

一批观测对应一个弧段。定轨从参考状态出发，用动力学模型把状态和状态转移矩阵沿弧段传播到每个观测时刻，得到观测残差和观测对状态的偏导数矩阵，再按观测权重解法方程求出状态改正量，更新参考状态后重复，直到残差不再下降。统计二字体现在两层：观测按精度加权，解出的后验协方差由法方程矩阵的逆给出，用来评价定轨结果的可信程度并作为下一次定轨的先验。精度取决于观测几何（弧段长度、测站分布、观测类型）、力模型完备程度和权重设定。地月空间里目标距离远、几何弱、多体摄动复杂，这三项都更难保证。

在编目系统中，动力学统计定轨把零散的观测弧段连接成一个可外推的轨道根数，供探测、跟踪和编目维持使用 \cite{ChenYanLingDiYueKongJianBianMuXiTongGuanCeTiZhiYanJiu2025}。与简化动力学法定轨相比，它不引入经验加速度吸收模型误差，对力模型依赖更强。与运动学法定轨相比，它能外推和预报。编目定轨理论综述和空间态势感知定轨综述都把它作为地基与天基观测融合处理的基础方法 \cite{YangLeiKongJianMuBiaoBianMuDingGuiLiLunYuJiShuJinZhan2023,kazemiOrbitDeterminationSpace2024}。

## 相关概念

- 天基光学观测（Space-Based Optical Observation）
- [地月空间域感知（Cislunar Domain Awareness）](/glossary/observation/cda/)
- 星下点（Subsatellite Point）
- 轨道预报精度（Orbit Prediction Accuracy）
- [天基测控站（Space-based Tracking Station）](/glossary/communication/space-based-tracking-station/)
- [简化动力学法定轨（Reduced-Dynamic Orbit Determination）](/glossary/navigation/reduced-dynamic-orbit-determination/)
- [运动学法定轨（Kinematic Orbit Determination）](/glossary/navigation/kinematic-orbit-determination/)
- [批最小二乘微分修正](/glossary/navigation/batch-least-squares-differential-correction/)
- [引力非对称性（Gravitational Asymmetry）](/glossary/dynamics/perturbation-models/gravitational-asymmetry/)
