---
title: 非线性调优（Nonlinear Tuning）
description: 通过调节Lindstedt-Poincaré展开中的参数使面内与垂向频率相等，从而获得真正的周期轨道。
keywords: 非线性调优, Nonlinear Tuning, 轨道动力学, 控制理论, 数值仿真
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 非线性调优（Nonlinear Tuning）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 非线性调优详解 | 术语定义
  description: 通过调节Lindstedt-Poincaré展开中的参数使面内与垂向频率相等，从而获得真正的周期轨道。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 非线性调优详解 | 术语定义
  description: 通过调节Lindstedt-Poincaré展开中的参数使面内与垂向频率相等，从而获得真正的周期轨道。
  image: /logo.png
permalink: /glossary/dynamics/foundations/nonlinear-tuning/
---

# 非线性调优（Nonlinear Tuning）

## 定义

非线性调优指在 Lindstedt-Poincaré 展开中调节频率扰动量和振幅，使面内频率与垂直频率相等，从而把一般的拟周期解调成为真正的周期轨道 \cite{gomezDynamicsMissionDesign2001f}。

## 物理机制与工程价值

Lindstedt-Poincaré 技术把解按小振幅展开，为了消除长期项，频率本身也要展开成待定系数的级数，每一阶通过消除共振项确定这些系数。共线平动点附近的线性化问题里面内频率与垂直频率不相等，通解是两类频率叠加的李萨如轨道，不是封闭曲线。要得到周期轨道，必须让两个频率在某一阶相等，而这一等式只有在振幅超过某个下限、非线性项把频率推移到合适位置时才有解，晕轨道正是这样产生的，调优的每一步都依赖振幅与频率之间的非线性耦合。

随着阶数提高，相邻两阶解的间距逐步缩小，四阶与五阶解的间距已经小于三阶与四阶的间距 \cite{shethFifthOrderSolution2021}。地月 L1 与 L2 附近的晕轨道因此可以先用解析展开给出初值，再用微分修正收敛到数值解。工程上，解析解给出的振幅与周期关系用来挑选满足通信和观测几何的轨道、估算相位与交会窗口，频率不等的李萨如解则描述未调优时的拟周期运动，两者共同构成平动点轨道族的初始模型。

## 相关概念

- [相对论效应修正（Relativistic Correction）](/glossary/fundamentals/orbital-perturbations/)
- [直接飞越转移（Direct Fly-By Transfer, DFBT）](/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
- [安全转移编队（Safe Transfer Formation）](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [Lindstedt-Poincaré 方法（Lindstedt-Poincaré Method）](/glossary/fundamentals/lindstedt-poincare-method/)
- [Halo轨道计算（Halo Orbit Computation）](/glossary/dynamics/libration-point-orbits/halo-orbit-computation/)
- [李萨如轨道（Lissajous Orbit）](/glossary/orbits/lissajous-orbit/)
