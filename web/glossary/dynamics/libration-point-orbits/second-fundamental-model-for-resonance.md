---
title: 第二基本共振模型（Second Fundamental Model for Resonance）
description: 描述第一阶平均运动共振的单自由度约化 Andoyer 哈密顿模型，只保留摄动函数的一阶谐波，余弦项振幅随作用量平方根变化。覆盖哈密顿量形式、共振参数、相空间拓扑、与第一基本共振模型的区别、对高阶共振的推广，以及单谐波近似无法给出外部共振非对称平动中心的局限。
keywords: Second Fundamental Model for Resonance (SFMR), Second Fundamental Model for Resonance, Second Fundamental Model of Resonance, Second Fundamental Model of Resonance (SFMR), SFMR, 第二基本共振模型, 共振第二基本模型, Andoyer 哈密顿量, Andoyer Hamiltonian, 一阶平均运动共振, first-order mean motion resonance, 共振参数, 共振捕获, 相空间, 平动, 非对称平动, 分界线
author: 天疆说
date: 2026-12-21
lastUpdated: 2026-12-21
wechatShare:
  title: 第二基本共振模型（Second Fundamental Model for Resonance）
  desc: 第一阶平均运动共振的单谐波约化 Andoyer 哈密顿模型、相空间结构与适用范围。
  image: /logo.png
og:
  title: 第二基本共振模型（Second Fundamental Model for Resonance）详解 | 术语定义
  description: 描述第一阶平均运动共振的单自由度约化 Andoyer 哈密顿模型，只保留摄动函数的一阶谐波，余弦项振幅随作用量平方根变化。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 第二基本共振模型（Second Fundamental Model for Resonance）详解 | 术语定义
  description: 第一阶平均运动共振的单谐波约化 Andoyer 哈密顿模型、相空间结构与适用范围。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/second-fundamental-model-for-resonance/
aliases:
  - Second Fundamental Model for Resonance
  - Second Fundamental Model for Resonance (SFMR)
  - Second Fundamental Model of Resonance
  - Second Fundamental Model of Resonance (SFMR)
  - SFMR
  - 第二基本共振模型
  - 共振第二基本模型
related:
  - ref: dynamics/libration-point-orbits/orbital-resonance
    relation: related
  - ref: dynamics/libration-point-orbits/separatrix
    relation: related
  - ref: dynamics/libration-point-orbits/resonance-transition
    relation: related
  - ref: dynamics/libration-point-orbits/andoyer-hamiltonian
    relation: related
---

# 第二基本共振模型（Second Fundamental Model for Resonance）

> 术语来源：A second fundamental model for resonance (Henrard and Lemaitre, 1983)

## 定义

第二基本共振模型（Second Fundamental Model for Resonance，SFMR）是 Henrard 与 Lemaitre 1983 年为描述第一阶平均运动共振提出的单自由度约化 Andoyer 哈密顿模型\cite{henrardSecondFundamentalModel1983}。它从平均化后的限制性三体问题出发，只保留摄动函数中与共振临界角有关的一阶谐波，并把开普勒项在共振附近展开到作用量的二阶，得到完全可积的解析模型。

在适当的归一化单位下，取正则变量 $(R,\sigma)$，其中 $\sigma$ 为共振临界角，$R$ 为共轭动量，低偏心率下 $R$ 与 $e^2$ 同阶，哈密顿量可写为

$$H = R^2 - 3(\delta + 1)R - 2\sqrt{2R}\cos\sigma.$$

其中 $\delta$ 为自由参数，表示系统与精确共振的偏离程度\cite{leiMultiharmonicHamiltonianModels2020}。标准 SFMR 的平衡点只在 $\sigma = 0$ 或 $\sigma = \pi$ 的对称轴上，单谐波近似无法复现外部共振中的非对称平动中心\cite{beauge1994asymmetric}。

## 与第一基本共振模型的区别

第一基本共振模型把理想共振问题化为摆方程，余弦项振幅为常数。SFMR 的余弦项振幅为 $2\sqrt{2R}$，随作用量平方根变化，在低偏心率或小倾角极限下正比于偏心率或倾角，因此能描述共振宽度随偏心率增长的过程，也能给出低偏心率处平动结构随参数变化的全貌\cite{henrardSecondFundamentalModel1983,leiMultiharmonicHamiltonianModels2020}。

模型只有一个自由度，相空间由哈密顿量的等值线给出。平衡点由 $\partial H/\partial R = 0$ 与 $\partial H/\partial \sigma = 0$ 确定，后者要求 $\sin\sigma = 0$，因此标准 SFMR 的平衡点位于 $\sigma = 0$ 或 $\sigma = \pi$ 的对称轴上。稳定平衡点是平动中心，不稳定平衡点是鞍点，过鞍点的等值线构成分界线，把相空间分为平动区与循环区\cite{henrardSecondFundamentalModel1983,leiMultiharmonicHamiltonianModels2020}。

## 参数与捕获问题

改变 $\delta$ 使系统扫过共振。随着 $\delta$ 变化，共振区内平动中心的位置、平动区宽度与分界线形状都发生变化，可以通过相空间等值线直接读出。因为模型完全可积，作用量与共振区面积有解析表达式，配合绝热不变量可计算共振捕获概率、逃逸条件以及绝热迁移中的轨道演化，这比直接对未平均哈密顿量做数值积分更适合分析共振捕获问题\cite{henrardSecondFundamentalModel1983,beauge1994asymmetric}。

## 适用范围与扩展

Henrard 与 Lemaitre 1983 最初只针对一阶平均运动共振建立 SFMR，Lemaitre 1984 把基本模型推广到二阶、三阶与四阶共振。Breiter 2003 在哈密顿量中加入三次项，提出扩展基本共振模型，用来复现标准 SFMR 无法给出的分界线分岔与鞍点连接\cite{leiMultiharmonicHamiltonianModels2020}。

标准 SFMR 只保留一阶谐波，平衡点始终位于对称轴上，不能产生非对称平动中心。Beauge 1994 在外部平均运动共振的研究中指出，1/2 与 1/3 等外部共振存在偏离 $\sigma = 0$ 与 $\sigma = \pi$ 的非对称平动中心，单谐波 SFMR 在构造上无法复现这些解，必须保留摄动函数的二阶谐波才能得到正确的相空间拓扑\cite{beauge1994asymmetric}。二阶 Andoyer 哈密顿量在低到中等偏心率下能给出非对称平动中心，而在偏心率较大或共振贴近摄动体时，展开的高阶项影响显著，单谐波模型只能描述拓扑主结构，不能保证定量精度\cite{beauge1994asymmetric}。

## 与相邻概念的关系

SFMR 描述的对象是[轨道共振](/glossary/dynamics/libration-point-orbits/orbital-resonance/)中的第一阶平均运动共振，模型本身是约化后的解析近似，不对应某个具体任务轨道。它给出[分界线](/glossary/dynamics/libration-point-orbits/separatrix/)与平动区的拓扑，可以作为分析[共振跃迁](/glossary/dynamics/libration-point-orbits/resonance-transition/)与共振捕获的起点。在圆型限制性三体问题的数值相空间中观察到的共振结构，需要用包含高阶谐波的模型或数值平均化来与 SFMR 对照\cite{beauge1994asymmetric,leiMultiharmonicHamiltonianModels2020}。

## 相关概念

- [轨道共振（Orbital Resonance）](/glossary/dynamics/libration-point-orbits/orbital-resonance/)
- [分界线（Separatrix）](/glossary/dynamics/libration-point-orbits/separatrix/)
- [共振跃迁（Resonance Transition）](/glossary/dynamics/libration-point-orbits/resonance-transition/)
- [近共振定理（Near Resonance Theorem）](/glossary/dynamics/libration-point-orbits/near-resonance-theorem/)
- [Andoyer 哈密顿量（Andoyer Hamiltonian）](/glossary/dynamics/libration-point-orbits/andoyer-hamiltonian/)
