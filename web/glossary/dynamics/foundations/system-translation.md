---
title: 系统平移（System Translation）
description: 将一个三体系统中计算的周期轨道和转移轨迹，通过质量参数连续延拓直接迁移到另一个三体系统的方法，无需在新系统中从头求解轨道，但稳定性与流形要在新系统中重新计算。
keywords: 系统平移, System Translation, 轨道力学, 动力学建模, 数值积分
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 系统平移（System Translation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 系统平移详解 | 术语定义
  description: 将一个三体系统中计算的周期轨道和转移轨迹，通过质量参数连续延拓直接迁移到另一个三体系统的方法，无需在新系统中从头求解轨道，但稳定性与流形要在新系统中重新计算。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 系统平移详解 | 术语定义
  description: 将一个三体系统中计算的周期轨道和转移轨迹，通过质量参数连续延拓直接迁移到另一个三体系统的方法，无需在新系统中从头求解轨道，但稳定性与流形要在新系统中重新计算。
  image: /logo.png
permalink: /glossary/dynamics/foundations/system-translation/
---

# 系统平移（System Translation）

## 定义

系统平移是把在一个三体系统中算出的周期轨道和转移轨迹通过质量参数的连续延拓直接迁移到另一个三体系统的方法，迁移过程中不必在新系统中从头求解轨道，但稳定性与流形要在新系统中重新计算 \cite{vaqueroLeveragingResonantorbitManifolds2014}。

## 物理机制与工程价值

圆型限制性三体问题的运动方程只通过质量参数和旋转角速度依赖主天体。把质量参数作为延拓参数，从源系统的值逐步改变到目标系统的值，每一步用微分修正把上一条轨道修正为新质量参数下满足周期性约束的轨道，雅可比矩阵要用状态转移矩阵对质量参数的偏导数扩展。方程的形式不变，轨道在延拓中保持所属的族、对称性和稳定性类型的定性特征，直到遇到分岔或撞向主天体。源系统与目标系统的质量参数越接近，延拓路径越短，解的变化越平滑。转移轨迹的迁移同样处理，把各弧段和拼接点上的约束一起对质量参数延拓，得到的轨迹在新系统中满足同样的边界约束 \cite{abadEvolutionCharacteristicCurves2023}。

工程上，某些周期轨道族和转移在质量参数不同的系统中更容易识别和计算，计算结果经系统平移进入地月系统，省去从头搜索初值的过程，也为在不同天体系统之间比较轨道族提供统一视角。限制是延拓经过分岔时族的结构改变，需要切换分支或增加约束。迁移后的轨道要按目标系统的单位换算，稳定性向量要在新系统中重新计算，流形不能直接照搬。

## 相关概念

- [异系统（Heterospace System）](/glossary/dynamics/foundations/heterospace-system/)
- [零向量（Null Vector）](/glossary/dynamics/foundations/null-vector/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [圆形限制性三体问题（Circular Restricted Three-Body Problem）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [李雅普诺夫稳定性（Lyapunov Stability）](/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [Adams-Cowell积分器（Adams-Cowell Integrator）](/glossary/dynamics/numerical-methods/adams-cowell-integrator/)
- [控制曲线（Control Curve, U_i）](/glossary/dynamics/foundations/control-curve-ui/)
