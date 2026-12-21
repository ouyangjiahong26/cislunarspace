---
title: 伪谱凸优化（Pseudospectral Convex Optimization）
description: 利用伪谱法对最优控制问题进行离散化，再通过凸优化方法求解的轨迹优化技术。相比欧拉法和龙格库塔法具有更高的收敛阶和求解精度。
keywords: 伪谱凸优化, Pseudospectral Convex Optimization, 轨道动力学, 轨道优化, 非线性动力学
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 伪谱凸优化（Pseudospectral Convex Optimization）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 伪谱凸优化详解 | 术语定义
  description: 利用伪谱法对最优控制问题进行离散化，再通过凸优化方法求解的轨迹优化技术。相比欧拉法和龙格库塔法具有更高的收敛阶和求解精度。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 伪谱凸优化详解 | 术语定义
  description: 利用伪谱法对最优控制问题进行离散化，再通过凸优化方法求解的轨迹优化技术。相比欧拉法和龙格库塔法具有更高的收敛阶和求解精度。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/pseudospectral-convex-optimization/
---

# 伪谱凸优化（Pseudospectral Convex Optimization）

## 定义

伪谱凸优化（Pseudospectral Convex Optimization）是一类把伪谱离散化与凸优化求解结合起来的轨迹优化技术：先用正交配点把连续时间的最优控制问题离散成有限维问题，再通过变量替换与约束松弛把非凸的部分化为凸的形式，交给二阶锥规划或半定规划求解，相比欧拉法和龙格库塔法具有更高的收敛阶和求解精度\cite{Song2021}。

## 物理机制与工程价值

伪谱法把状态和控制用全局正交多项式逼近，配点取多项式的根或极值点，动力学约束只在这些配点上施加，精度随多项式阶数指数提高。离散化后的通常是非凸问题：推力幅值的上下界形成非凸的环形区域，推力方向与幅值相乘出现双线性项，接近速度等约束对状态也是非凸的。凸化的办法是引入新的控制变量替换推力矢量，把幅值约束写成二阶锥约束，并把非凸的不等式约束松弛成凸约束。在合理条件下松弛是精确的，即凸问题的解满足原问题的非凸约束，不满足时通过迭代修正系数逼近。

凸问题有成熟的内点法求解器，多项式时间收敛，并能可靠地判断不可行，这使伪谱凸优化适合多阶段、带大量路径约束的问题，例如着陆制导中的燃料最优与避障约束。在地月空间，它用于低能量转移和有限推力制导的快速求解，求解速度快，可以作为星上重新规划的基础。限制在于凸化依赖具体约束类型，每种非凸约束的松弛都要单独论证精确性，长飞行时间或多圈问题需要分段处理伪谱节点。

## 相关概念

- [伪谱法（Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [序列凸规划（Successive Convex Programming）](/glossary/dynamics/optimal-control/scp/)
- [逐次凸优化（Successive Convex Optimization）](/glossary/dynamics/optimal-control/successive-convex-optimization/)
- 希尔球半径（Hill Sphere Radius）
- [庞加莱映射表示（Poincaré Map Representation）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [最小范数靶点法（Minimum Norm Targeting）](/glossary/dynamics/numerical-methods/differential-correction/)
- [差分动态规划与灵敏度矩阵方法（Hybrid Differential Dynamic Programming, HDDP）](/glossary/dynamics/optimal-control/hddp/)
