---
title: 保守系统（Conservative System）
description: 相空间体积保持不变的动力系统。判定条件为雅可比矩阵行列式绝对值等于1。保守系统不可引入耗散项。
keywords: 保守系统, Conservative System, 轨道, 动力学, 控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 保守系统（Conservative System）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 保守系统详解 | 术语定义
  description: 相空间体积保持不变的动力系统。判定条件为雅可比矩阵行列式绝对值等于1。保守系统不可引入耗散项。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 保守系统详解 | 术语定义
  description: 相空间体积保持不变的动力系统。判定条件为雅可比矩阵行列式绝对值等于1。保守系统不可引入耗散项。
  image: /logo.png
permalink: /glossary/dynamics/foundations/conservative-system/
---

# 保守系统（Conservative System）

## 定义

保守系统是相空间体积随流保持不变的动力系统，辛流一定保体积但保体积不一定辛，判定条件是状态转移矩阵（流对初值的雅可比矩阵）行列式的绝对值等于 1。保守系统不能引入耗散项，一旦加入阻尼或大气阻力这类单向能量交换，行列式不再等于 1，系统就成为耗散系统 \cite{cellettiStabilityChaosCelestial2010}。

## 物理机制与工程价值

哈密顿系统是保守系统的典型代表，相空间流满足刘维尔定理：一团初始相点的体积在演化中保持不变。线性化的流是辛的状态转移矩阵，行列式恒为 1，平动点轨道单值矩阵的行列式为 1 就是这一性质。体积守恒决定了系统的长期行为类型：相空间没有吸引子，轨道不能渐近收敛到一个吸引集，只能出现周期、准周期或混沌运动。圆型限制性三体问题是保守系统，有雅可比积分，相点被限制在能量面上。

保守性直接影响地月空间的轨道设计方法。没有自然动力学把航天器拉向目标轨道的机制，轨道保持只能靠机动主动消除误差，所以平动点轨道的稳定性讨论的是误差不增长而不是误差衰减。保守系统中周期轨道和准周期轨道以族的形式出现，随雅可比常数或振幅连续延拓，这是延拓法搜索地月空间轨道族的基础 \cite{doedelComputationPeriodicSolutions2003}。保守模型的单值矩阵特征值成倒数对，误差沿不稳定方向指数增长、沿稳定方向指数收缩，稳定流形正来自收缩方向，只是没有耗散系统那种所有方向都收缩的趋同。

## 相关概念

- [耗散系统（Dissipative System）](/glossary/dynamics/foundations/dissipative-system/)
- [哈密顿函数（Hamiltonian）](/glossary/dynamics/foundations/hamiltonian/)
- [零速度曲面（Zero-Velocity Surface, ZVS）](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [李雅普诺夫稳定性（Lyapunov Stability）](/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [空间流形动力学（Space Manifold Dynamics）](/glossary/dynamics/libration-point-orbits/space-manifold-dynamics/)
- [航天器局部轨道坐标系（RSW / LVLH / VNC / Hill / Euler-Hill Frame）](/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)
