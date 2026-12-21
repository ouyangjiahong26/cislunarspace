---
title: 隐藏基因遗传算法（Hidden-Genes Genetic Algorithm）
description: Visonneau 等人开发的多目标优化算法，用于地月态势感知系统架构设计。通过在染色体中引入隐藏基因机制，允许轨道族多样性（如 Halo、L1/L2 轨道）和相位协同，生成帕累托最优解，极限视星等降幅超 50%。
keywords: 隐藏基因遗传算法, Hidden-Genes Genetic Algorithm, 参考系, 坐标变换, 基本概念
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 隐藏基因遗传算法（Hidden-Genes Genetic Algorithm）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 隐藏基因遗传算法详解 | 术语定义
  description: Visonneau 等人开发的多目标优化算法，用于地月态势感知系统架构设计。通过在染色体中引入隐藏基因机制，允许轨道族多样性（如 Halo、L1/L2 轨道）和相位协同，生成帕累托最优解，极限视星等降幅超 50%。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 隐藏基因遗传算法详解 | 术语定义
  description: Visonneau 等人开发的多目标优化算法，用于地月态势感知系统架构设计。通过在染色体中引入隐藏基因机制，允许轨道族多样性（如 Halo、L1/L2 轨道）和相位协同，生成帕累托最优解，极限视星等降幅超 50%。
  image: /logo.png
permalink: /glossary/fundamentals/hidden-genes-genetic-algorithm/
---

# 隐藏基因遗传算法（Hidden-Genes Genetic Algorithm）

## 定义

隐藏基因遗传算法是一种能处理变长设计空间的多目标优化算法：染色体中每个基因附带一个隐藏标记，被隐藏的基因保留在染色体里但不参与表型表达，于是固定长度的染色体可以编码卫星数量不同、轨道类型不同的多种方案。Visonneau 等人用它优化地月空间态势感知系统的多星架构，生成帕累托最优解，论文报告的极限视星等降幅超过 50% \cite{visonneau2023optimizing,SunCongDiYueKongJianTaiShiGanZhiJiShuYanJiuXianZhuangYuFaZhan2025a}。

## 物理机制与工程价值

标准遗传算法要求染色体长度固定，卫星数量、每颗卫星的轨道类型等规模参数必须在优化前给定，想比较不同规模就要分别运行多次。隐藏基因遗传算法给每个基因配一个取值为 0 或 1 的隐藏标记，标记本身也参与进化：选择、交叉和变异仍在等长染色体上进行，但适应度评估只使用未隐藏的基因，被隐藏的基因可以在后续变异中重新激活，于是搜索能在不同规模的子空间之间跳转，一次运行就覆盖整个变长设计空间。地月空间的态势感知星座设计正是这类问题：观测者放在 Halo、L1/L2 平动点轨道还是远距离逆行轨道上，放几颗，相位如何协同，都会改变对地月空间目标的可见性和探测亮度。隐藏基因遗传算法把架构变量与轨道参数一起编码，减少了重复运行，并能在前沿上给出少星高性能与多星高覆盖之间的折中。

## 相关概念

- [多重打靶法（Multiple Shooting Method）](/glossary/dynamics/numerical-methods/differential-correction/)
- [连续小推力（Continuous Low Thrust）](/glossary/fundamentals/ep/)
- [变长设计空间（Variable-Size Design Space, VSDS）](/glossary/fundamentals/variable-size-design-space/)
- 双向链路（Two-Way Link）
- 惯性坐标系（Inertial Coordinate System）
- [非支配排序遗传算法 II（NSGA-II）](/glossary/fundamentals/nsga-ii/)
- [非支配排序遗传算法 III（NSGA-III）](/glossary/fundamentals/nsga-iii/)
- [地月空间域感知（Cislunar Domain Awareness）](/glossary/observation/cda/)
- [空间态势感知（Space Domain Awareness, SDA）](/glossary/observation/space-domain-awareness/)
