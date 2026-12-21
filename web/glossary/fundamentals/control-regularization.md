---
title: 控制正则化（Control Regularization）
description: 将不连续的最优控制（如 bang-off-bang）替换为光滑的参数化函数，消除控制的间断性，使优化问题可微可解。是平滑技术的另一种说法。
keywords: 控制正则化, Control Regularization
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 控制正则化（Control Regularization）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 控制正则化详解 | 术语定义
  description: 将不连续的最优控制（如 bang-off-bang）替换为光滑的参数化函数，消除控制的间断性，使优化问题可微可解。是平滑技术的另一种说法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 控制正则化详解 | 术语定义
  description: 将不连续的最优控制（如 bang-off-bang）替换为光滑的参数化函数，消除控制的间断性，使优化问题可微可解。是平滑技术的另一种说法。
  image: /logo.png
permalink: /glossary/fundamentals/control-regularization/
---

# 控制正则化（Control Regularization）

## 定义

控制正则化是间接法低推力轨迹优化中的一种处理方法：把由开关函数符号决定的分段常值推力（bang-off-bang 结构）替换为推力大小与方向的光滑参数化函数，使控制量、状态与协态沿轨迹连续可微，打靶法的残差函数因而能被牛顿型迭代稳定求解。它也叫平滑技术 \cite{zhangSmoothingTechniqueIndirect2025}。

## 物理机制与工程价值

间接法按庞特里亚金极值原理取控制：开关函数为正时推力幅值取上限，为负时取零，在开关点处跳变。这种不连续使残差对初始协态的偏导数在开关点附近不存在，雅可比矩阵病态，单次打靶很难从远离解的初值收敛。控制正则化用双曲正切或指数型函数把推力幅值写成开关函数的光滑函数，在远离开关点处几乎与 bang-bang 解重合，在开关点附近以可调宽度过渡，再按延拓思路逐步收窄过渡宽度，让解序列逼近真实的开关结构 \cite{taheriEnhancedSmoothingTechnique2016}。代价是过渡区内的解不再严格满足极值原理，需要在收敛性与最终精度之间取舍。地月空间的小推力转移弧段长、开关次数多，还受日地月相位和食窗口约束，高斯型平滑等技术已用于这类多模态轨迹优化 \cite{zhangGaussianSmoothingTechnique2026}。

## 相关概念

- Cholesky因子分解（Cholesky Factorization）
- [SPICE 星历工具包（Spacecraft Planet Instrument C-matrix Events）](/glossary/other/spice/)
- 抛物线轨道（Parabolic Orbit）
- 地外行星（Exterior Planet）
- [庞特里亚金极值原理（Pontryagin's Maximum Principle）](/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [间接打靶法（Indirect Shooting）](/glossary/dynamics/optimal-control/indirect-shooting/)
- [同伦方法（Homotopy Method）](/glossary/dynamics/numerical-methods/homotopy-method/)
- [Bang-bang 控制（Bang-bang Control）](/glossary/dynamics/optimal-control/bang-bang-control/)
