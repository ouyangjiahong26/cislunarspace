---
title: 强制滑行（Forced Coast）
description: 推力中断分析中的建模手段：在参考轨迹的指定历元把计划推力替换为一段固定时长的滑行，模拟一次推力中断事件。历元与时长由分析者指定，不来自最优性条件。
keywords: 强制滑行, Forced Coast, 滑行弧, 推力中断, 推力中断事件, 低推力轨迹, 螺旋转移, NRHO, Gateway
aliases:
  - 强制滑行
  - 强制滑行段
  - Forced Coast
  - forced-coast
author: 天疆说
date: 2026-11-27
lastUpdated: 2026-11-27
wechatShare:
  title: 强制滑行（Forced Coast）详解
  desc: 在指定历元用固定时长滑行替代推力，模拟一次推力中断事件。
  image: /logo.png
og:
  title: 强制滑行（Forced Coast）详解 | 术语定义
  description: 推力中断分析中的建模手段：在参考轨迹的指定历元把计划推力替换为一段固定时长的滑行，模拟一次推力中断事件。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 强制滑行（Forced Coast）详解 | 术语定义
  description: 在指定历元把计划推力替换为固定时长的滑行，模拟一次推力中断事件。
  image: /logo.png
permalink: /glossary/dynamics/perturbation-models/forced-coast/
related:
  - ref: fundamentals/coast-arc
    relation: related
  - ref: orbits/low-thrust-orbit-transfer
    relation: related
  - ref: orbits/missed-thrust-event
    relation: related
---

# 强制滑行（Forced Coast）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

强制滑行（Forced Coast）是低推力轨迹推力中断分析中的建模手段：在参考轨迹的指定历元，把原本计划的推力替换为一段固定时长的滑行，用这次人为设定的关机模拟一次推力中断事件\cite{karnMissedThrustFramework2026,mccartyMissedThrustAnalysis2021}。中断历元与中断时长是分析的输入，滑行段内发动机不工作，航天器只受引力作用。

强制滑行的位置与长度不来自最优性条件。它把中断事件参数化，使同一条参考轨迹可以按不同的历元与时长组合逐一评估。

## 与滑行弧的区别

[滑行弧](/glossary/fundamentals/coast-arc/)是轨迹中发动机关闭的自由飞行区段。在小推力最优轨迹中，滑行弧的位置与长度由开关函数和最优性条件决定，是优化结果。强制滑行相反，它是分析的输入，由分析者在给定历元固定，并强制持续给定时间。

两者在轨迹上表现为同样的无推力区间，物理上没有区别，区别在成因与用途。前者描述一条最优轨迹的结构，后者构造一条被中断的轨迹，用于回答中断之后是否还能到达目标。

## 在推力中断分析中的用法

推力中断事件指计划中的推力弧完全未执行或提前终止，航天器由此偏离参考轨迹。用强制滑行表示一次中断后，比较中断轨迹与参考轨迹在剩余飞行中的状态偏差，以及到达目标轨道所需的速度增量与推进剂，就得到这次中断的代价。

按历元与时长扫描强制滑行，可得到中断影响随发生时刻变化的分布。中断发生得越早，剩余飞行时间越长，可用于修正的机会越多，偏差累积的时间也越长，影响要按具体轨迹评估\cite{mccartyMissedThrustAnalysis2021}。

Karn 与 Wentzel-Long 2026 把这类分析纳入端到端优化。研究对象是月球门户（Gateway）初始能力从中地球轨道（MEO）送到近直线晕轨道（NRHO）的 Lunar Transit 转移，整条低推力螺旋分三段设计，每段按各自的动力学环境与任务目标取法。框架在保持中断事件可分析的前提下完成多圈螺旋的端到端优化，并用大规模中断分析检验整条转移在全部候选发射日期上的鲁棒性\cite{karnMissedThrustFramework2026}。

## 与运行约束滑行的区别

运行约束也会要求在指定时段关机，例如地面站可见性、热控与电源限制，这类轨迹常按占空比（duty cycle）约束求解。强制滑行与它在形式上都是把无推力区间固定在指定时刻的处理，可以复用同一套区间约束方法。区别在用途与评估指标。运行约束滑行是任务正常执行的组成部分，关注任务可行性与推进剂。强制滑行表示故障，关注偏离程度与恢复能力。

## 工程意义

低推力螺旋转移的推力弧可持续数月，推力中断造成的能量损失难以靠剩余弧段补回。用强制滑行得到的中断影响分布，可用于确定推进系统的可靠性指标、在轨迹设计阶段留出恢复裕度，并支持发射窗口选择\cite{karnMissedThrustFramework2026}。

## 术语辨析

- 滑行弧（Coast Arc）：最优轨迹中由开关律决定的零推力弧段，是优化的结果。强制滑行是分析者指定的零推力弧段，是分析的输入。
- [推力中断事件（Missed Thrust Event）](/glossary/orbits/missed-thrust-event/)：实际发生的推力未执行或提前终止。强制滑行是它在分析中的确定性模型，一次事件对应一段强制滑行。
- 运行约束滑行：为满足可见性、热控等运行条件安排的滑行，属于正常任务流程。
- 随机中断：按概率分布抽样中断历元与时长，用于统计评估。强制滑行给出单次确定事件的结果。

## 相关概念

- [滑行弧（Coast Arc）](/glossary/fundamentals/coast-arc/)
- [低推力轨道转移（Low-thrust Orbit Transfer）](/glossary/orbits/low-thrust-orbit-transfer/)
- [近直线晕轨道（NRHO）](/glossary/orbits/nrho/)
- [月球门户（Lunar Gateway）](/glossary/programs/lunar-gateway/)
- [推力中断事件（Missed Thrust Event）](/glossary/orbits/missed-thrust-event/)
