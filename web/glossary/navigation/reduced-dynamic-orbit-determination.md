---
title: 简化动力学法定轨（Reduced-Dynamic Orbit Determination）
description: 在确定性运动方程基础上把未模型化加速度表示为逐历元随机参数、与轨道状态一起估计的定轨方法。过程噪声水平决定解在动力学约束与观测拟合之间的取向，介于动力学法定轨与运动学法定轨之间。
keywords: 简化动力学法定轨, Reduced-Dynamic Orbit Determination, 简化动力学定轨, 过程噪声, 伪随机参数, 精密定轨, 导航
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-11-13
wechatShare:
  title: 简化动力学法定轨（Reduced-Dynamic Orbit Determination）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 简化动力学法定轨详解 | 术语定义
  description: 在确定性运动方程基础上把未模型化加速度表示为逐历元随机参数，与轨道状态一起估计的定轨方法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 简化动力学法定轨详解 | 术语定义
  description: 在确定性运动方程基础上把未模型化加速度表示为逐历元随机参数，与轨道状态一起估计的定轨方法。
  image: /logo.png
permalink: /glossary/navigation/reduced-dynamic-orbit-determination/
aliases:
  - Reduced-Dynamic Orbit Determination
  - reduced-dynamic orbit determination
  - Simplified Dynamic Orbit Determination
  - 简化动力学定轨
  - 简化动力学轨道确定
related:
  - ref: observation/dynamics-based-statistical-orbit-determination
    relation: related
  - ref: navigation/ground-space-joint-orbit-determination
    relation: related
  - ref: navigation/dilution-of-precision
    relation: related
  - ref: navigation/kinematic-orbit-determination
    relation: related
---

# 简化动力学法定轨（Reduced-Dynamic Orbit Determination）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

简化动力学法定轨（Reduced-Dynamic Orbit Determination）是在确定性运动方程的基础上，把未模型化的加速度表示为逐历元的随机参数，与轨道状态一起估计的定轨方法。随机参数取零均值，先验协方差由过程噪声水平给定。观测量既约束轨道状态，也约束这些随机参数，解算结果因此同时受动力学模型与观测数据的约束，介于完全依赖力模型的动力学法定轨与完全不用动力学的运动学法定轨之间\cite{yunckFirstAssessmentGPS1994}。

## 解算方式与噪声先验

设 $t_k$ 历元的随机参数为 $\boldsymbol{\epsilon}_k$，先验满足 $\mathrm{E}[\boldsymbol{\epsilon}_k] = \boldsymbol{0}$，$\mathrm{Cov}[\boldsymbol{\epsilon}_k] = \sigma_k^2 \boldsymbol{I}$。批处理最小二乘把随机参数作为伪观测量的待估量写入法方程，序贯滤波则把它作为过程噪声协方差加到状态预测上。$\sigma_k$ 是这一方法的核心设置：取值小，随机参数被强约束，解接近纯动力学解。取值大，随机参数几乎自由，解逐历元跟随观测，接近运动学解。过程噪声水平直接决定解的精度与稳定性，实际应用中可按观测残差自适应调整\cite{staceyAdaptiveDynamicallyConstrained2020}。

## 与相邻方法的差别

动力学统计定轨假定力模型完备，观测只用于改正参考轨道，整段弧由同一组动力学参数连贯求解\cite{WangXiaoYaDaoHangWeiXingJingMiDingGuiJiShu2017}。力模型误差会作为系统误差进入解算结果。

运动学法定轨不使用动力学方程，逐历元由观测几何直接解算位置，只在有观测的历元有解，历元之间靠插值或滤波连接。它对观测几何与观测噪声敏感，但不受力模型误差影响。

简化动力学法定轨保留确定性运动方程，用随机参数吸收未模型化的加速度。它不像动力学解那样要求力模型完全准确，也不像运动学解那样丢掉历元之间的动力学连续性，代价是解的质量取决于过程噪声水平的设置。三者是三类独立的估计策略，不互为别名。

## 地月空间中的应用

低轨卫星的星载 GNSS 精密定轨是简化动力学法的主要应用场景，星载 GNSS 定轨是低轨卫星精密定轨的关键技术之一\cite{LiJiuYangDiGuiWeiXingXingZuoJingMiDingGuiJiYunXingKongZhiFaZhanZongShu2020}。这类任务的力模型里，大气阻力等非保守力难以精确建模，随机参数用于吸收未模型化的加速度。

地月空间的观测条件更差。星载 GNSS 在距地球 30 万 km 以上的区域面临可用卫星不足、几何构型差、伪距观测噪声大、载波相位测量不可用的问题\cite{ZhaoLiQianJiYuXingZaiGNSSDeDiYueKongJianHangTianQiDingWeiDingGuiFenXi2026}。观测几何差时，逐历元几何解算的发散风险上升，动力学约束的价值更大。地月空间力模型里的月球非球形引力与太阳光压误差同样难以完全建模，简化动力学用过程噪声吸收这部分误差，是这类观测条件下的折中方案。

## 相关概念

- [动力学统计定轨（Dynamics-Based Statistical Orbit Determination）](/glossary/observation/dynamics-based-statistical-orbit-determination/)
- [星地联合定轨（Ground-Space Joint Orbit Determination）](/glossary/navigation/ground-space-joint-orbit-determination/)
- [精度衰减因子（Dilution of Precision, DOP）](/glossary/navigation/dilution-of-precision/)
- [运动学法定轨（Kinematic Orbit Determination）](/glossary/navigation/kinematic-orbit-determination/)
