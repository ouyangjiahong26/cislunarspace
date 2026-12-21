---
title: 控制曲线（Control Curve, U_i）
description: 低推力弧上低推力哈密顿量随推力角变化的曲线，用于判断给定推力加速度下能否穿越平动点颈部。
keywords: 控制曲线, Control Curve, U_i, 轨道力学, 动力学建模, 数值积分
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 控制曲线（Control Curve, U_i）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 控制曲线详解 | 术语定义
  description: 低推力弧上低推力哈密顿量随推力角变化的曲线，用于判断给定推力加速度下能否穿越平动点颈部。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 控制曲线详解 | 术语定义
  description: 低推力弧上低推力哈密顿量随推力角变化的曲线，用于判断给定推力加速度下能否穿越平动点颈部。
  image: /logo.png
permalink: /glossary/dynamics/foundations/control-curve-ui/
---

## 定义

控制曲线是在低推力弧的某个点上，把低推力哈密顿量写成推力角 $\alpha$ 的函数得到的曲线：$H_{lt}=H_{nat,i}-a_{lt}(x_i\cos\alpha+y_i\sin\alpha)$，其中 $H_{nat,i}$ 是该点的自然哈密顿量，$a_{lt}$ 是低推力加速度，$x_i$、$y_i$ 是该点的坐标。推力角在一个圆周上变化时，$H_{lt}$ 沿一条正弦形曲线起伏，曲线的极值决定了该点能否通过推力改变能量层面 \cite{coxTransitCapturePlanar2021}。

## 物理机制与工程价值

Cox 等用控制曲线定义低推力转移的转移性：在给定的 $a_{lt}$ 与推力角范围内，若控制曲线在颈部附近能把哈密顿量推到穿越所需的阈值，则存在穿越 L1 或 L2 的可行轨道，否则该参数组合不可行。这样只需在少数点上画曲线，就能筛查整个参数空间，避免在不可行区域做积分。控制曲线也说明了低推力加速度与推力方向的权衡：加速度越大，曲线振幅越大，可行的推力角范围越宽。

## 相关概念

- [李雅普诺夫稳定性（Lyapunov Stability）](/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [Adams-Cowell积分器（Adams-Cowell Integrator）](/glossary/dynamics/numerical-methods/adams-cowell-integrator/)
- 拼接圆锥曲线法（Patched Conics Method）
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [能量水平（Energy Level）](/glossary/dynamics/libration-point-orbits/energy-level/)
