---
title: 强跟踪滤波（Strong Tracking Filter）
description: 在卡尔曼滤波框架下用渐消因子放大一步预测协方差、提高当前量测权重，并按正交性条件保持新息序列近似正交的自适应鲁棒滤波方法。模型失配或目标机动时提高增益抑制发散，模型匹配时渐消因子取 1，滤波退化为常规卡尔曼滤波。
keywords: strong tracking filter, Strong Tracking Filter, STF, 强跟踪滤波, 强跟踪滤波器, 渐消因子, fading factor, 正交性原理, orthogonality principle, 鲁棒滤波, 卡尔曼滤波, 仅测角跟踪, angles-only tracking, 非合作机动目标, 观测间隙, 地月空间
author: 天疆说
date: 2026-12-20
lastUpdated: 2026-12-20
wechatShare:
  title: 强跟踪滤波（Strong Tracking Filter）
  desc: 用渐消因子放大预测协方差并按正交性条件保持新息近似正交的自适应鲁棒滤波方法。
  image: /logo.png
og:
  title: 强跟踪滤波（Strong Tracking Filter）详解 | 术语定义
  description: 在卡尔曼滤波框架下用渐消因子放大一步预测协方差、提高当前量测权重，按正交性条件保持新息近似正交的自适应鲁棒滤波方法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 强跟踪滤波（Strong Tracking Filter）详解 | 术语定义
  description: 用渐消因子放大预测协方差并按正交性条件保持新息近似正交的自适应鲁棒滤波方法。
  image: /logo.png
permalink: /glossary/navigation/strong-tracking-filter/
aliases:
  - Strong Tracking Filter
  - strong tracking filter
  - STF
  - 强跟踪滤波
  - 强跟踪滤波器
related:
  - ref: navigation/ekf
    relation: related
  - ref: fundamentals/ukf
    relation: related
  - ref: navigation/variable-range-pointing-vector
    relation: related
  - ref: navigation/angles-only-orbit-determination
    relation: related
---

# 强跟踪滤波（Strong Tracking Filter）

> 本文作者：天疆说
>
> 术语来源：Strong Tracking Filtering of Nonlinear Time-Varying Stochastic Systems with Coloured Noise: Application to Parameter Estimation and Empirical Robustness Analysis (Zhou and Frank, 1996)
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

强跟踪滤波（Strong Tracking Filter，STF）是在卡尔曼滤波框架下用渐消因子放大一步预测协方差并提高当前量测权重的自适应鲁棒滤波方法。它依据正交性原理在线调整渐消因子，在模型失配、未建模动力学或目标机动使新息异常增大时提高滤波增益，使新息序列保持近似正交，抑制状态突变后的估计发散。模型与系统匹配时渐消因子取 1，滤波退化为常规卡尔曼滤波 \cite{zhouStrongTrackingFiltering1996}。

## 渐消因子与协方差更新

记状态转移矩阵为 $\boldsymbol{\Phi}_{k+1,k}$，量测矩阵为 $\boldsymbol{H}_{k+1}$，过程噪声与量测噪声协方差分别为 $\boldsymbol{Q}_k$ 与 $\boldsymbol{R}_{k+1}$。强跟踪滤波在一步预测协方差中乘入渐消因子 $\lambda_{k+1}$：

$$\hat{\boldsymbol{x}}_{k+1|k} = \boldsymbol{\Phi}_{k+1,k}\hat{\boldsymbol{x}}_{k|k}, \qquad \boldsymbol{P}_{k+1|k} = \lambda_{k+1}\boldsymbol{\Phi}_{k+1,k}\boldsymbol{P}_{k|k}\boldsymbol{\Phi}_{k+1,k}^{\mathsf{T}} + \boldsymbol{Q}_k.$$

滤波增益与状态更新为

$$\boldsymbol{K}_{k+1} = \boldsymbol{P}_{k+1|k}\boldsymbol{H}_{k+1}^{\mathsf{T}}\left(\boldsymbol{H}_{k+1}\boldsymbol{P}_{k+1|k}\boldsymbol{H}_{k+1}^{\mathsf{T}} + \boldsymbol{R}_{k+1}\right)^{-1},$$

$$\hat{\boldsymbol{x}}_{k+1|k+1} = \hat{\boldsymbol{x}}_{k+1|k} + \boldsymbol{K}_{k+1}\boldsymbol{\nu}_{k+1}, \qquad \boldsymbol{\nu}_{k+1} = \boldsymbol{z}_{k+1} - \boldsymbol{H}_{k+1}\hat{\boldsymbol{x}}_{k+1|k}.$$

渐消因子只乘在预测协方差上。$\lambda_{k+1}$ 越大，$\boldsymbol{P}_{k+1|k}$ 与 $\boldsymbol{K}_{k+1}$ 越大，滤波器对当前量测的响应越快，对历史量测的依赖被削弱 \cite{zhouStrongTrackingFiltering1996}。

## 正交性条件与渐消因子的确定

强跟踪滤波要求新息序列满足正交性条件，即不同时刻的新息互不相关，$\mathbb{E}[\boldsymbol{\nu}_{k+1}\boldsymbol{\nu}_{k+1+j}^{\mathsf{T}}] = \boldsymbol{0}$（$j \ge 1$），且当前新息协方差与模型给出的理论值一致。工程实现把强迫新息序列正交转化为调节 $\lambda_{k+1}$，使实际残差协方差与理论残差协方差匹配 \cite{zhouStrongTrackingFiltering1996}。常用标量次优形式取

$$\lambda_{k+1} = \max\left(1, \frac{\operatorname{tr}\boldsymbol{N}_{k+1}}{\operatorname{tr}\boldsymbol{M}_{k+1}}\right),$$

其中 $\boldsymbol{N}_{k+1} = \boldsymbol{V}_{0,k+1} - \boldsymbol{H}_{k+1}\boldsymbol{Q}_k\boldsymbol{H}_{k+1}^{\mathsf{T}} - \beta\boldsymbol{R}_{k+1}$，$\boldsymbol{M}_{k+1} = \boldsymbol{H}_{k+1}\boldsymbol{\Phi}_{k+1,k}\boldsymbol{P}_{k|k}\boldsymbol{\Phi}_{k+1,k}^{\mathsf{T}}\boldsymbol{H}_{k+1}^{\mathsf{T}}$。$\boldsymbol{V}_{0,k+1}$ 是残差协方差矩阵的递推估计，由历史残差外积与当前残差外积按遗忘因子加权得到。$\beta \ge 1$ 为弱化因子，用于调节渐消因子的调整幅度并保持矩阵正定 \cite{zhouStrongTrackingFiltering1996}。当比值不超过 1 时取 $\lambda_{k+1} = 1$，滤波保持常规卡尔曼递推。多量测维数或不同实现下，渐消因子也可按分量确定，具体形式以所引文献为准。

## 在地月空间仅测角跟踪中的应用

Luo、Yang、Li 与 Duan 2026 在地月圆型限制性三体问题下研究带观测间隙的天基仅测角跟踪，目标为非合作机动目标，提出视线区分自适应指向矢量滤波器（LD-APV）\cite{luoRobustAnglesOnlyTracking2026}。该滤波器把可变距离指向矢量残差变换到指向坐标系，分别评估径向与横向的渐消因子候选，横向检验排除放大的径向伪量测方差，最终标量渐消因子全局乘到协方差上，再以弱径向正则化限制视线方向上的卡尔曼增益 \cite{luoRobustAnglesOnlyTracking2026}。在观测间隙内目标机动使先验误差累积，常规强跟踪滤波缺少直接径向信息，测量重捕时容易出现超出合理范围的径向修正，这一背景说明仅测角场景下渐消因子需要与径向正则化配合使用 \cite{luoRobustAnglesOnlyTracking2026}。

Zhang 等 2023 针对仅测角观测下非合作连续推力机动航天器的轨道确定与推力估计，提出变维自适应交互式多模型强跟踪滤波算法（VAIMM-STEKF）\cite{zhangOrbitDeterminationThrust2023}。该算法用两个模型分别跟踪机动与非机动情形，其中增广状态的强跟踪滤波器作为机动模型子滤波器，自适应交互式多模型根据模型输出概率调整马尔可夫转移矩阵，说明强跟踪滤波在仅测角机动目标跟踪中的工程用法 \cite{zhangOrbitDeterminationThrust2023}。

## 与相邻概念的区别

强跟踪滤波与[扩展卡尔曼滤波](/glossary/navigation/ekf/)使用相同的一阶线性化与递推更新框架。扩展卡尔曼滤波在过程噪声协方差固定时按模型给出的增益更新，模型失配或目标机动会造成残差持续增大。强跟踪滤波保留这一框架，通过渐消因子在线放大预测协方差并提高当前量测权重，用正交性条件重新约束新息序列 \cite{zhouStrongTrackingFiltering1996}。

强跟踪滤波与[无迹卡尔曼滤波](/glossary/fundamentals/ukf/)的区别在于处理非线性的方式。无迹卡尔曼滤波用确定性采样点传播非线性分布，强跟踪滤波本身不依赖 Sigma 点，重点在于模型失配与状态突变下的鲁棒性，可与扩展卡尔曼滤波或交互式多模型框架结合使用 \cite{zhouStrongTrackingFiltering1996,zhangOrbitDeterminationThrust2023}。

强跟踪滤波与[可变距离指向矢量](/glossary/navigation/variable-range-pointing-vector/)不属于同一层面。可变距离指向矢量是仅测角跟踪中的观测建模与伪量测构造方式，强跟踪滤波是使用渐消因子调节协方差与增益的滤波方法。指向矢量给出量测及其噪声协方差，强跟踪滤波或自适应渐消策略给出协方差膨胀与增益调整规则，两者在仅测角跟踪中可以配合使用 \cite{luoRobustAnglesOnlyTracking2026}。

## 相关概念

- [扩展卡尔曼滤波（Extended Kalman Filter）](/glossary/navigation/ekf/)
- [无迹卡尔曼滤波（Unscented Kalman Filter, UKF）](/glossary/fundamentals/ukf/)
- [可变距离指向矢量（Variable Range Pointing Vector）](/glossary/navigation/variable-range-pointing-vector/)
- [纯角度定轨（Angles-Only Orbit Determination）](/glossary/navigation/angles-only-orbit-determination/)
