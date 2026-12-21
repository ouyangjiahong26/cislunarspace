---
title: 克比方法（Kozai Method）
description: 对第三体摄动的哈密顿量按快变量平均的摄动方法，给出偏心率与倾角长期耦合交换的解析结果。
keywords: 克比方法, Kozai Method, 轨道力学, 动力学建模, 数值积分
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 克比方法（Kozai Method）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 克比方法详解 | 术语定义
  description: 对第三体摄动的哈密顿量按快变量平均的摄动方法，给出偏心率与倾角长期耦合交换的解析结果。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 克比方法详解 | 术语定义
  description: 对第三体摄动的哈密顿量按快变量平均的摄动方法，给出偏心率与倾角长期耦合交换的解析结果。
  image: /logo.png
permalink: /glossary/dynamics/foundations/kozai-method/
---

## 定义

克比方法即 Kozai-Lidov 平均化方法，用于分析第三体摄动下卫星轨道的长期演化。它把摄动哈密顿量按卫星的平近点角（快变量）平均，消去短期项，得到只依赖半长轴、偏心率、倾角、近地点幅角与升交点赤经的长期哈密顿量，再由此推出偏心率与倾角的耦合演化 \cite{marchalThreebodyProblem1990}。最著名的结果是 Kozai-Lidov 机制：初始倾角高于约 39.2° 的轨道会发生偏心率与倾角的周期性交换，偏心率可以增长到使近地点半径缩小的程度。

## 物理机制与工程价值

平均化保留了共振项与长期项，因此能解析判断轨道在百年以上的时间尺度上的行为。在地月空间，这一方法及其推广用于三类问题：月球轨道器在地球与太阳摄动下的长期稳定性，平动点附近轨道在日月摄动下的长周期项分析，以及共轨共振（如平动点轨道与月球公转周期的整数比共振）的平均模型。限制性三体问题本身是自治系统，但在四体模型中太阳引入的时间周期项同样可按快变量平均，得到近可积系统，再用 KAM 理论判断不变环面的存留。工程上平均化结果用于选择冻结轨道、评估轨道寿命与设计轨道维持策略。

## 相关概念

- [李雅普诺夫稳定性（Lyapunov Stability）](/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [Adams-Cowell积分器（Adams-Cowell Integrator）](/glossary/dynamics/numerical-methods/adams-cowell-integrator/)
- [控制曲线（Control Curve, U_i）](/glossary/dynamics/foundations/control-curve-ui/)
- [阿诺德环面（Arnold Tori）](/glossary/dynamics/libration-point-orbits/arnold-tori/)
- [轨道共振](/glossary/dynamics/libration-point-orbits/orbital-resonance/)
- [摄动与力模型](/glossary/dynamics/perturbation-models/)
