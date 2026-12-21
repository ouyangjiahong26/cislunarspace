---
title: 终点映射（Endpoint Mapping）
description: 把控制函数映射到终端状态的非线性映射，其临界点对应满足庞特里亚金最大原理的最优控制。
keywords: 终点映射, Endpoint Mapping, 轨道力学, 动力学建模, 数值积分
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 终点映射（Endpoint Mapping）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 终点映射详解 | 术语定义
  description: 把控制函数映射到终端状态的非线性映射，其临界点对应满足庞特里亚金最大原理的最优控制。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 终点映射详解 | 术语定义
  description: 把控制函数映射到终端状态的非线性映射，其临界点对应满足庞特里亚金最大原理的最优控制。
  image: /logo.png
permalink: /glossary/dynamics/foundations/endpoint-mapping/
---

## 定义

终点映射把一个容许控制函数映射到按该控制从给定初值积分得到的终端状态：$\Theta_{t_f}(u)=x(t_f;u)$。它是控制函数空间到状态空间的无穷维非线性映射。最小时间控制问题的最优控制对应终点映射的临界点：在临界点处终点映射的微分不满秩，由此退化条件推出协态方程与控制极小化条件，即庞特里亚金最大原理 \cite{Caillau2012}。

## 物理机制与工程价值

终点映射把最优控制问题转化为非线性分析问题：时间最优轨迹是映射到达给定目标集的最小时间水平集，流形的奇异性对应轨迹的共轭点与焦点。这一观点在平动点附近低推力转移中有直接应用，因为映射的微分由状态转移矩阵给出，临界点条件等价于与目标相切的横截条件。工程上终点映射的微分也是直接法中约束雅可比的来源，理解它的奇异性有助于选择配点与修正策略。

## 相关概念

- [李雅普诺夫稳定性（Lyapunov Stability）](/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [Adams-Cowell积分器（Adams-Cowell Integrator）](/glossary/dynamics/numerical-methods/adams-cowell-integrator/)
- [控制曲线（Control Curve, U_i）](/glossary/dynamics/foundations/control-curve-ui/)
- [最优控制与轨迹优化](/glossary/dynamics/optimal-control/)
- [状态转移矩阵](/glossary/fundamentals/stm/)
