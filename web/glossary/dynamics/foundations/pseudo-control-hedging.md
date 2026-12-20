---
title: 伪控制补偿（Pseudo-Control Hedging）
description: 执行器受限时，用实际可达伪控制与指令伪控制之差修正参考模型信号，使自适应律不把饱和差额当成逆误差的一类补偿方法。
keywords: 伪控制补偿, Pseudo-Control Hedging, PCH, 伪控制保护, 执行器饱和, 抗积分饱和, 自适应控制, 非线性动态逆, 参考模型, 地月空间
author: 天疆说
date: 2026-11-04
lastUpdated: 2026-11-05
wechatShare:
  title: 伪控制补偿（Pseudo-Control Hedging）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 伪控制补偿详解 | 术语定义
  description: 执行器受限时，用实际可达伪控制与指令伪控制之差修正参考模型信号，使自适应律不把饱和差额当成逆误差的一类补偿方法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 伪控制补偿详解 | 术语定义
  description: 执行器受限时，用实际可达伪控制与指令伪控制之差修正参考模型信号，使自适应律不把饱和差额当成逆误差的一类补偿方法。
  image: /logo.png
permalink: /glossary/dynamics/foundations/pseudo-control-hedging/
aliases:
  - Pseudo-Control Hedging
  - Pseudo Control Hedging
  - PCH
  - 伪控制保护
related:
  - ref: dynamics/foundations/feedback-linearization
    relation: related
  - ref: dynamics/optimal-control/bang-bang-control
    relation: related
  - ref: navigation/lyapunov-optimal-feedback-guidance
    relation: related
  - ref: dynamics/foundations/single-hidden-layer-neural-network
    relation: related
---

# 伪控制补偿（Pseudo-Control Hedging）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

伪控制补偿（Pseudo-Control Hedging，PCH）是模型参考自适应控制中的一种执行器受限补偿方法。它把控制器要求的伪控制与执行器实际能达到的伪控制之差作为对冲信号，回注参考模型，使参考模型的响应按执行器的实际能力演化。这样跟踪误差不再含执行器饱和造成的差额，自适应单元只学习真实的模型不确定性，不会把饱和差额当成逆误差去补偿\cite{johnsonPseudoControlHedging2000,johnsonLimitedAuthorityAdaptive2003}。

伪控制（pseudo-control）指控制器给出的期望最高阶导数，例如非线性动态逆结构里的期望加速度或期望角加速度。它不是执行器指令本身，执行器指令要再由模型逆映射得到。PCH 处理的是伪控制通道上的差额，不是执行器指令通道上的差额。

该方法由 Johnson 与 Calise 在 2000 年提出，最初用于飞行器的自适应飞行控制\cite{johnsonPseudoControlHedging2000}。

## 信号流

常规自适应动态逆结构分三层。参考模型给出期望响应，自适应单元（神经网络、PID 自适应律等）补偿逆误差，模型逆把伪控制映射为执行器指令：

$$u_c = \hat{g}^{-1}(\mathbf{x},\nu)$$

其中 $\nu$ 是参考模型与自适应单元合成的伪控制，$u_c$ 是执行器指令。

执行器受幅值或速率限制时，实际输出 $u_{act}$ 不等于 $u_c$。把 $u_{act}$ 代入输入动态模型，得到实际可达的伪控制：

$$\nu_{act} = \hat{g}(\mathbf{x}, u_{act})$$

对冲信号取两者之差：

$$\nu_h = \nu - \nu_{act}$$

一种常见实现把参考模型的指令由 $y_c^{(r)}$ 改为 $y_c^{(r)} - \nu_h$，参考模型状态随之调整。执行器未饱和且输入动态模型准确时 $\nu_{act}$ 等于 $\nu$，$\nu_h$ 为零，结构退化为普通模型参考自适应控制。

对冲信号只说明指令中有多少是执行器做不到的，不说明系统离可控边界还有多远。它也不恢复被饱和削掉的操纵能力，系统输出仍然受执行器能力限制。

## 与抗积分饱和的区别

两者都针对执行器饱和，但作用对象不同。

| 项目 | 抗积分饱和 | 伪控制补偿 |
| :--- | :--- | :--- |
| 作用对象 | 控制器内部的积分状态 | 参考模型的指令信号 |
| 处理的问题 | 饱和期间积分项继续累积 | 饱和差额被自适应律误判为模型误差 |
| 覆盖的约束 | 主要是幅值饱和 | 幅值限制、速率限制与输入动态 |
| 对自适应律的影响 | 不改变自适应律的输入误差 | 改变误差基准，自适应律只看到真实不确定性 |
| 依赖的信息 | 执行器是否饱和 | 执行器输入动态模型 |
| 适用结构 | 多为固定增益的 PID 或线性控制器 | 模型参考自适应、动态逆、L1 自适应等 |

抗积分饱和的常见做法包括反算、钳位与条件积分，目标是不让积分器在饱和期间累积出恢复时需要很长时间才能消退的量。它不改变参考信号，误差通道里的饱和差额仍会进入控制器。

PCH 改变的是误差基准。饱和差额经对冲信号进入参考模型，参考模型状态随之移动，跟踪误差的定义随之调整。自适应单元看到的误差仍对应真实的模型逆误差，权重不会因为饱和而漂移。代价是需要执行器输入动态模型，模型不准时对冲量会有偏差。

一种常见误解是把 PCH 当成让执行器不饱和的手段。执行器饱和是物理约束，PCH 不消除它，改变的是控制器如何解释饱和。

## 在自适应控制结构中的位置

PCH 位于参考模型与模型逆之间，跨越参考模型、自适应单元与执行器三个环节。参考模型决定期望响应，自适应单元补偿逆误差，PCH 负责让参考模型的演化与执行器可达集保持一致。

在非线性动态逆里，伪控制就是期望加速度。在轨道保持与编队控制里，它是期望控制加速度，经模型逆映射为推力指令。推力器有最小与最大推力，推力调节速率也有限，这些限制都在 PCH 的处理范围内。动态逆的线性化基础见[反馈线性化](/glossary/dynamics/foundations/feedback-linearization/)。

PCH 只修改参考模型一侧，不进入执行器。执行器模型 $\hat{g}$ 与实际输入动态的偏差会直接变成对冲误差，因此工程实现通常把执行器动态辨识与 PCH 设计放在一起考虑。

## 在深空编队飞行中的位置

深空编队飞行的高精度位置控制依赖自适应控制器补偿未知扰动。Yang 等以神经网络自适应控制器为基准分析这一问题，并给出参数更少的 PID 自适应控制器，仿真中两者的自适应能力接近\cite{yangAnalysisNeuralnetworkbasedAdaptive2021}。这类控制器在推力受限时的行为，取决于误差通道里是否混入执行器饱和造成的差额，PCH 是分离两者的常用手段\cite{johnsonLimitedAuthorityAdaptive2003}。

## 局限

对冲效果取决于执行器输入动态模型的精度。模型低估饱和量时对冲不足，高估时参考模型被过度修正。

PCH 不处理执行器之外的约束，例如敏感器延迟、通信中断与状态估计误差。这些误差仍按原方式进入跟踪误差。

对冲信号进入参考模型后改变闭环的动态，稳定性分析需要把参考模型与对冲回路一起考虑。忽略对冲回路的稳定性判据不能直接沿用。

## 相关概念

- [反馈线性化（Feedback Linearization）](/glossary/dynamics/foundations/feedback-linearization/)
- [Bang-bang 控制（Bang-bang Control）](/glossary/dynamics/optimal-control/bang-bang-control/)
- [Lyapunov最优反馈制导（Lyapunov Optimal Feedback Guidance）](/glossary/navigation/lyapunov-optimal-feedback-guidance/)
- [单隐层神经网络（Single-Hidden-Layer Neural Network）](/glossary/dynamics/foundations/single-hidden-layer-neural-network/)
