---
title: 主拉伸方向（principal stretching direction）
description: 对 Cauchy-Green 张量作特征值分解，最大特征值对应的特征向量即主拉伸方向，该特征值等于状态转移矩阵最大奇异值的平方。沿该方向施加脉冲，对末状态的改变最显著，可用于替代不稳定流形来设计地月低能转移轨迹。
keywords: 主拉伸方向, principal stretching direction, , 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 主拉伸方向（principal stretching direction）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 主拉伸方向详解 | 术语定义
  description: 对 Cauchy-Green 张量作特征值分解，最大特征值对应的特征向量即主拉伸方向，该特征值等于状态转移矩阵最大奇异值的平方。沿该方向施加脉冲，对末状态的改变最显著，可用于替代不稳定流形来设计地月低能转移轨迹。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 主拉伸方向详解 | 术语定义
  description: 对 Cauchy-Green 张量作特征值分解，最大特征值对应的特征向量即主拉伸方向，该特征值等于状态转移矩阵最大奇异值的平方。沿该方向施加脉冲，对末状态的改变最显著，可用于替代不稳定流形来设计地月低能转移轨迹。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/principal-stretching-direction/
---

# 主拉伸方向（principal stretching direction）

## 定义

主拉伸方向是对 Cauchy-Green 张量作特征值分解后，最大特征值对应的特征向量，该特征值等于状态转移矩阵最大奇异值的平方，方向与该奇异值对应的右奇异向量一致。沿该方向施加脉冲，对末状态的改变最显著，可用于替代不稳定流形来设计地月低能转移轨迹 \cite{PengLeiJiYuSanTiWenTiDeDiYueKongJianZhongZhuanZhanGuiDaoSheJi2024}。

## 物理机制与工程价值

Cauchy-Green 张量由一段时间内的状态转移矩阵构成，它把初始时刻的一个小扰动映射到末端扰动的大小，其特征值给出各方向的拉伸率，特征向量给出对应的初始方向。取最大特征值对应的特征向量，就得到单位脉冲在末端产生最大位移的方向，这与拉格朗日相干结构的分析方法同源 \cite{shaddenDefinitionPropertiesLagrangian2005}。不稳定流形只存在于双曲不变集附近，而近直线晕轨道、远距离逆行轨道这类稳定或近稳定的轨道没有明显的流形结构，难以找到离开或进入的自然通道。主拉伸方向不依赖双曲性，对任何参考轨迹都能计算，所以在这些轨道的离开与到达设计中代替流形 \cite{muralidharanStretchingDirectionsCislunar2023}。

所引工作把 Lambert 弧段与沿主拉伸方向反向积分得到的轨迹拼接，求出施加转移脉冲的最有效方向，从而得到进入近直线晕轨道的低能转移 \cite{PengLeiJiYuSanTiWenTiDeDiYueKongJianZhongZhuanZhanGuiDaoSheJi2024}。工程上拉伸方向还用于轨道保持：在合适时机沿拉伸方向施加小脉冲，可用较小代价抵消误差增长。限制是结果依赖所取的时间窗口，窗口太短拉伸量不够，太长则非线性使线性估计失真。

## 相关概念

- 渐近解（Asymptotic Solution）
- [近月点数据库（Perilune Database）](/glossary/dynamics/foundations/perilune-database/)
- [平动点轨道编目（Libration Point Orbit Cataloging）](/glossary/orbits/libration-point-periodic-orbit/)
- [Floquet模态法（Floquet Modal Method）](/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [柯西-格林张量方法（Cauchy-Green Tensor Method）](/glossary/dynamics/foundations/cauchy-green-tensor-method/)
- [有限时间李雅普诺夫指数（Finite-Time Lyapunov Exponent）](/glossary/dynamics/libration-point-orbits/finite-time-lyapunov-exponent/)
- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
