---
title: 变长设计空间（Variable-Size Design Space, VSDS）
description: 离散决策变量的取值改变连续变量与约束的个数和类型，使搜索空间维度随优化过程变化的一类优化问题。内容覆盖定义、变长的两个来源、求解困难、变长染色体与贝叶斯优化的处理路线、地月态势感知架构用例与规模边界。
keywords: 变长设计空间, Variable-Size Design Space, VSDS, 变长设计空间问题, variable-size design space problem, 变长决策向量, 混合变量优化, 混合整数优化, 隐藏基因, 隐藏基因遗传算法, 地月空间态势感知, 架构优化, 多级运载器
aliases:
  - Variable-Size Design Space
  - Variable-size design space
  - VSDS
  - 变长设计空间问题
  - 变长设计空间优化
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-11-13
wechatShare:
  title: 变长设计空间（Variable-Size Design Space, VSDS）
  desc: 离散选择改变连续变量个数的优化问题类，及其在地月空间架构设计中的用例。
  image: /logo.png
og:
  title: 变长设计空间（Variable-Size Design Space, VSDS）详解 | 术语定义
  description: 决策向量长度由离散决策变量决定的一类优化问题。给出定义、求解困难、变长染色体与贝叶斯优化路线，以及地月态势感知架构设计用例。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 变长设计空间（Variable-Size Design Space, VSDS）详解 | 术语定义
  description: 搜索空间维度随离散选择变化的一类优化问题，隐藏基因遗传算法与贝叶斯优化的处理对象。
  image: /logo.png
permalink: /glossary/fundamentals/variable-size-design-space/
related:
  - ref: fundamentals/hidden-genes-genetic-algorithm
    relation: related
  - ref: fundamentals/nsga-ii
    relation: related
---

# 变长设计空间（Variable-Size Design Space, VSDS）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

变长设计空间（variable-size design space）指决策向量的有效长度本身由离散决策变量决定的一类优化问题。连续变量与离散变量同时出现时，若离散变量的取值改变参与评价的连续变量个数与类型，也改变约束的个数与类型，搜索空间的维度就不是常数，而随离散选择在优化过程中变化 \cite{pelamatti2021bayesian}。定长混合变量问题的决策向量长度固定，变长设计空间在此之外多一层耦合，变量集合本身成为设计对象。

Visonneau 等给出同一性质的工程表述：离散变量的取值直接影响连续变量的个数，由此形成变长设计空间问题 \cite{visonneau2023optimizing}。

## 变长从哪里来

多级运载器总体设计是典型例子。级数是离散选择，每一级激活一组连续变量，包括各级质量、推力、结构参数，级数一变，活跃变量与对应的子问题集合都变。Pelamatti 等的算例把这类问题拆成六个子问题，子问题的取舍由架构决策决定 \cite{pelamatti2021bayesian}。

多航天器系统的架构设计是另一类例子。每颗航天器占若干个连续变量，轨道族分配是离散变量，它决定架构里有多少颗航天器，连续变量的总数随之变化 \cite{visonneau2023optimizing}。

## 求解困难

离散分配的枚举组合数随规模迅速增长，不同拓扑之间的解通常不连通，梯度类方法与定长染色体的传统进化算法都难以直接搜索这类设计空间 \cite{visonneau2023optimizing}。

嵌套优化把外层拓扑与内层参数分开处理，外层每换一个拓扑就要重跑一次内层寻优，计算量随拓扑数量累积。

代理模型与机器学习方法还面临输入维度不固定：同一模型要处理来自不同维度子空间的数据，常规回归与高斯过程不能直接套用 \cite{pelamatti2021bayesian}。

## 处理路线

变长染色体与隐藏基因。染色体固定取最大长度，每个基因带一个标签位，表示该基因处于激活还是隐藏状态，隐藏基因不参与目标函数评价，有效设计变量个数随离散选择改变。这条路线源自多引力借力序列优化与系统架构优化，隐藏基因遗传算法是代表 \cite{visonneau2023optimizing}。多目标情形下把标签位的交叉变异与基因的交叉变异分开执行，外层再套非支配排序。

贝叶斯优化的变长扩展。对每个变长函数各建一个高斯过程，核函数定义在不同维度样本之间，使模型能利用不同子空间的数据。另一条路线按离散取值划分子问题，在子问题之间分配计算预算，再比较各子问题的最优解 \cite{pelamatti2021bayesian}。

## 地月空间中的应用

多航天器地月态势感知架构设计是变长设计空间在地月空间的直接用例。设计变量有两类，一类是五类轨道族各自的航天器分配个数，另一类是每颗航天器的轨道周期、初始相位角。轨道族分配是离散变量，五类轨道的分配个数求和得到航天器总数。隐藏基因算法用固定长度染色体承载变长设计向量。论文的染色体最大长度取 30，考察的架构规模最大 15 颗航天器，分配数在染色体中的排布论文未给出。优化同时追求观测覆盖率最大、轨道稳定性指标之和最小、航天器数量最少三个目标，结果给出三者的帕累托前沿 \cite{visonneau2023optimizing}。

该方法也有规模边界：元启发式在决策变量过多时性能退化，同样的框架不适用于由上千颗卫星组成的巨型星座 \cite{visonneau2023optimizing}。

## 与相邻概念的辨析

变长设计空间是问题类，隐藏基因遗传算法是处理它的一种算法。同一问题类也可以由贝叶斯优化或分解式方法处理，两者不是同义词。

非支配排序遗传算法 II 使用定长染色体，隐藏基因遗传算法在它的交叉变异与选择框架上增加标签位机制，用它来承载变长设计空间。

降维在一个固定的变量集合内减少有效维度，变长设计空间的维度由离散选择决定，降维处理的是同一集合内部的冗余，变长设计空间处理的是集合本身的增减。

## 相关概念

- [隐藏基因遗传算法（Hidden-Genes Genetic Algorithm）](/glossary/fundamentals/hidden-genes-genetic-algorithm/)
- [非支配排序遗传算法 II（NSGA-II）](/glossary/fundamentals/nsga-ii/)
- [全局搜索（Global Search）](/glossary/fundamentals/global-search/)
- [降维（Dimensionality Reduction）](/glossary/fundamentals/dimensionality-reduction/)
