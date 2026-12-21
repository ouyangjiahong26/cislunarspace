---
title: 复合粒子群算法（Compound Particle Swarm Optimization）
description: 一种改进的粒子群优化算法，前期强调局部最优粒子的作用以提高全局搜索能力，后期强调全局最优粒子的作用以提高收敛性和精度。该算法用于求解三脉冲和四脉冲低能转移轨道的优化问题。
keywords: 复合粒子群算法, Compound Particle Swarm Optimization, CPSO, 轨道优化, 粒子群, 遗传算法, 控制理论
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 复合粒子群算法（Compound Particle Swarm Optimization）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 复合粒子群算法详解 | 术语定义
  description: 一种改进的粒子群优化算法，前期强调局部最优粒子的作用以提高全局搜索能力，后期强调全局最优粒子的作用以提高收敛性和精度。该算法用于求解三脉冲和四脉冲低能转移轨道的优化问题。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 复合粒子群算法详解 | 术语定义
  description: 一种改进的粒子群优化算法，前期强调局部最优粒子的作用以提高全局搜索能力，后期强调全局最优粒子的作用以提高收敛性和精度。该算法用于求解三脉冲和四脉冲低能转移轨道的优化问题。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/cpso/
---

# 复合粒子群算法（Compound Particle Swarm Optimization）

## 定义

复合粒子群算法（Compound Particle Swarm Optimization，CPSO）是一种在标准粒子群优化上改进的全局搜索算法：每个候选解是一个粒子，按自身历史最优、邻居局部最优和群体全局最优三类信息更新速度与位置，前期强调局部最优粒子的作用以维持群体多样性、提高全局搜索能力，后期强调全局最优粒子的作用以提高收敛性和精度。该算法用于求解三脉冲和四脉冲低能转移轨道的优化问题\cite{QiaoChenYuanDiYueL1DianDiNengZhuanYiGuiDaoSheJiYuYouHua2024}。

## 物理机制与工程价值

标准粒子群算法让所有粒子同时被全局最优吸引，收敛快但在多峰函数上容易过早聚到一个局部极小。CPSO 把局部最优定义在拓扑邻居上而非整个群体：每个粒子只与少数邻居比较得到局部最优，再以局部最优和全局最优的加权组合引导运动。前期给局部最优较大的权重，邻居之间信息传播慢，粒子分布在多个峰值附近，搜索范围得以保留。后期把权重转到全局最优，粒子向当前最好解集中，收敛速度与精度随之提高。

地月低能转移的设计变量是各脉冲的时刻、位置与方向，目标函数是总速度增量，需要数值积分多体动力学才能评估。三脉冲和四脉冲问题的目标函数有多个局部极小，梯度方法容易陷入附近的极小，CPSO 不需要梯度，适合在初值未知的阶段做全局搜索，再把结果交给局部优化精化。限制在于收敛所需的函数评估次数仍然较多，粒子数和迭代数要按问题维度设定，结果带有随机性，需要多组种子比较。

## 相关概念

- [隐藏基因遗传算法（Hidden-Genes Genetic Algorithm, HGGA）](/glossary/fundamentals/hidden-genes-genetic-algorithm/)
- [变长设计空间（Variable-Size Design Space, VSDS）](/glossary/fundamentals/variable-size-design-space/)
- [最优多脉冲机动（Optimal Multi-Impulse, Opt-MI）](/glossary/dynamics/optimal-control/opt-mi/)
- [稀疏最优控制轨迹优化软件（TOSOCS）](/glossary/dynamics/optimal-control/tosocs/)
- 马尔可夫决策过程（Markov Decision Process, MDP）
- RKF7(8)积分器（RKF7(8) Integrator）
- 平均运动共振（Mean Motion Resonance, MMR）
