---
title: 李变换（Lie Transformation）
description: 哈密顿系统中的正则变换方法，通过构造生成函数 G 将原哈密顿函数化为更简单的形式。论文用该方法将双曲方向与中心方向解耦。
keywords: 李变换, Lie Transformation, 轨道设计, 最优控制, 动力学建模, 脉冲机动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 李变换（Lie Transformation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 李变换详解 | 术语定义
  description: 哈密顿系统中的正则变换方法，通过构造生成函数 G 将原哈密顿函数化为更简单的形式。论文用该方法将双曲方向与中心方向解耦。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 李变换详解 | 术语定义
  description: 哈密顿系统中的正则变换方法，通过构造生成函数 G 将原哈密顿函数化为更简单的形式。论文用该方法将双曲方向与中心方向解耦。
  image: /logo.png
permalink: /glossary/dynamics/relative-guidance-control/lie-transformation/
---

# 李变换（Lie Transformation）

## 定义

李变换（Lie Transformation）是哈密顿系统理论中的一种正则变换方法，它以一个生成函数 G 为核心，通过逐阶求解同调方程把原哈密顿函数化成更简单的正则形式，同时给出新旧坐标之间的显式关系\cite{gomezDynamicsMissionDesign2001f}。在地月平动点研究中，论文用该方法把哈密顿函数中的双曲方向与中心方向解耦\cite{qiaoOrbitalParameterCharacterization2025}。

## 物理机制与工程价值

平动点附近的哈密顿函数按偏差展开后包含二次项与高阶项，二次项描述线性化的双曲模态与中心模态，高阶项把各个方向耦合在一起。李变换把坐标写成一个恒等项加上由生成函数导出的高阶修正，要求变换后的哈密顿函数在每一阶都满足特定的简化形式，由此逐阶得到关于生成函数的线性偏微分方程，即同调方程。解出各阶生成函数后，双曲部分与中心部分在变换后的哈密顿函数里分开，中心部分成为只含作用量的函数，可以积分出周期轨道族和拟周期轨道族的形式表达式。

在地月空间的用途有两类：一是解析地构造平动点附近的周期轨道、Lissajous 轨道与 Halo 轨道族，得到以振幅为参数的半解析表达式，不用逐条数值微分修正就能给出轨道几何、周期与稳定性随振幅的变化。二是把不变流形的渐近展开写成解析形式，为低能转移的流形拼接提供初值。代价是展开只在平动点附近的小振幅范围内收敛，振幅大时高阶项收敛慢，而真实星历模型中不存在严格的平动点，变换结果只能作为初值再由数值方法修正。

## 相关概念

- [对偶控制变换（Adjoint-Control Transformation）](/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- [Lyapunov轨道（Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- [Halo轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- 状态转移矩阵（State Transition Matrix）
