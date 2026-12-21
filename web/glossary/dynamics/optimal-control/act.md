---
title: 伴随控制变换（Adjoint Control Transformation, ACT）
description: 将敏感情形变量映射为物理可实现参数的变换方法，用于降低间接法求解两点边值问题的初值猜测难度。
keywords: 伴随控制变换, Adjoint Control Transformation, ACT, ACT, 地月空间, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 伴随控制变换（Adjoint Control Transformation, ACT）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 伴随控制变换详解 | 术语定义
  description: 将敏感情形变量映射为物理可实现参数的变换方法，用于降低间接法求解两点边值问题的初值猜测难度。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 伴随控制变换详解 | 术语定义
  description: 将敏感情形变量映射为物理可实现参数的变换方法，用于降低间接法求解两点边值问题的初值猜测难度。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/act/
---

# 伴随控制变换（Adjoint Control Transformation, ACT）

## 定义

伴随控制变换（Adjoint Control Transformation，ACT）是间接法中最常用的一类变量变换，它把初始协态向量替换为推进剂消耗比例、推力方向角或指向矢量等具有物理意义的量，使最优控制问题的未知数变成可以直接估计的参数，从而降低求解两点边值问题的初值猜测难度\cite{ozimekLowthrustTransfersEarthmoon2010}。

## 物理机制与工程价值

间接法根据庞特里亚金极大值原理把最优推力方向表示为协态变量的函数，对状态与协态的微分方程组积分，用打靶法调整未知的初始协态使终端条件得到满足。困难在于协态没有物理单位，取值范围随问题和归一化方式剧烈变化，随机猜测的初值几乎总导致积分发散。ACT 反过来问：什么样的初始协态对应一个给定的初始质量、初始推力方向或指向矢量，把这些物理量当作迭代变量，协态由它们解析地算出。这些量的可行范围已知，迭代中也能直观判断解是否合理。

地月低推力转移飞行时间长达数月，切换时刻对初值极其敏感，所以 ACT 多与同伦方法配合：先解容易收敛的能量最优问题，再逐步过渡到燃料最优问题，每一步的初值由上一步的解给出。限制在于变换只对推力幅值沿最优弧为常值或特定形式的问题有解析表达式，推力上限随时间变化或含多种约束时需要改用映射形式或数值求解。

## 相关概念

- [间接法（Indirect Methods）](/glossary/dynamics/optimal-control/indirect-methods/)
- [间接打靶法（Indirect Shooting）](/glossary/dynamics/optimal-control/indirect-shooting/)
- [协态变量与共轭方程（Costate Variables and Adjoint Equations）](/glossary/dynamics/optimal-control/co-state-variables/)
- [对偶控制变换（Adjoint-Control Transformation）](/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- 利差点轨道（Libration Point Orbit）
- 状态转移矩阵（State Transition Matrix）
- [高斯伪谱法（Gauss Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
