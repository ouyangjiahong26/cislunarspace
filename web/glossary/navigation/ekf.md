---
title: 扩展卡尔曼滤波（Extended Kalman Filter）
description: 将非线性系统的状态方程和量测方程在当前估计点处作一阶Taylor展开线性化，再套用标准卡尔曼滤波递推公式的估计算法。论文将EKF用于平动点轨道天文导航：状态方程为三体问题动力学方程，量测方程为星光角距与位置的非线性关系，一阶线性化的一步转移阵足以满足精度要求。仿真结果表明EKF在质心旋转系下可将定位误差收敛至约7.5 
keywords: 扩展卡尔曼滤波, Extended Kalman Filter, EKF, navigation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-20
wechatShare:
  title: 扩展卡尔曼滤波（Extended Kalman Filter）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 扩展卡尔曼滤波详解 | 术语定义
  description: 将非线性系统的状态方程和量测方程在当前估计点处作一阶Taylor展开线性化，再套用标准卡尔曼滤波递推公式的估计算法。论文将EKF用于平动点轨道天文导航：状态方程为三体问题动力学方程，量测方程为星光角距与位置的非线性关系，一阶线性化的一步转移阵足以满足精度要求。仿真结果表明EKF在质心旋转系下可将定位误差收敛至约7.5 
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 扩展卡尔曼滤波详解 | 术语定义
  description: 将非线性系统的状态方程和量测方程在当前估计点处作一阶Taylor展开线性化，再套用标准卡尔曼滤波递推公式的估计算法。论文将EKF用于平动点轨道天文导航：状态方程为三体问题动力学方程，量测方程为星光角距与位置的非线性关系，一阶线性化的一步转移阵足以满足精度要求。仿真结果表明EKF在质心旋转系下可将定位误差收敛至约7.5 
  image: /logo.png
permalink: /glossary/navigation/ekf/
related:
  - ref: navigation/vlbi
    relation: related
  - ref: navigation/orbit-improvement
    relation: related
  - ref: navigation/kinematic-orbit-determination
    relation: related
  - ref: navigation/variable-range-pointing-vector
    relation: related
  - ref: navigation/strong-tracking-filter
    relation: related
---

# 扩展卡尔曼滤波（Extended Kalman Filter）

> 本文作者：天疆说
>
>本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

将非线性系统的状态方程和量测方程在当前估计点处作一阶Taylor展开线性化，再套用标准卡尔曼滤波递推公式的估计算法。论文将EKF用于平动点轨道天文导航：状态方程为三体问题动力学方程，量测方程为星光角距与位置的非线性关系，一阶线性化的一步转移阵足以满足精度要求。仿真结果表明EKF在质心旋转系下可将定位误差收敛至约7.5 km（2颗导航恒星、10 s采样周期）\cite{ZhaoShuGeRiDiXiTongL2DianHaloGuiDaoZiZhuTianWenDaoHangJiJingDuFenXi2013}。

## 应用价值

扩展卡尔曼滤波通过线性化处理非线性问题，在平动点轨道天文导航中应用广泛，可收敛至较高精度\cite{colagrossiGuidanceNavigationControl2021}\cite{pesceModernSpacecraftGuidance2023}。

## 相关概念

- [精度衰减因子（Dilution of Precision, DOP）](/glossary/navigation/dilution-of-precision/)
- [甚长基线干涉测量（Very Long Baseline Interferometry）](/glossary/navigation/vlbi/)
- [深空网络（Deep Space Network）](/glossary/communication/deep-space-network/)
- [运动学法定轨（Kinematic Orbit Determination）](/glossary/navigation/kinematic-orbit-determination/)
- [可变距离指向矢量（Variable Range Pointing Vector）](/glossary/navigation/variable-range-pointing-vector/)
- [强跟踪滤波（Strong Tracking Filter）](/glossary/navigation/strong-tracking-filter/)
