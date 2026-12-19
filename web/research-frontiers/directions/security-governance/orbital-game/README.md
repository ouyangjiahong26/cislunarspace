---
title: 轨道博弈
description: 地月空间轨道博弈的问题定义、研究内容与代表文献
keywords: 轨道博弈, 追逃博弈, 微分对策, 地月空间安全, 可达域, 强化学习
author: 天疆说
date: 2026-03-07
lastUpdated: 2026-12-19
permalink: /research-frontiers/directions/security-governance/orbital-game/
wechatShare:
  title: 地月空间研究方向与前沿热点 | 轨道博弈
  desc: 地月空间轨道博弈的问题定义、研究内容与代表文献。
  image: /logo.png
og:
  title: 地月空间研究方向与前沿热点 | 轨道博弈
  description: 地月空间轨道博弈的问题定义、研究内容与代表文献。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 地月空间研究方向与前沿热点 | 轨道博弈
  description: 地月空间轨道博弈的问题定义、研究内容与代表文献。
  image: /logo.png
---

# 引言

地月空间轨道博弈研究多个行为体在地月多体引力环境中的竞争性轨道机动与信息决策问题。与近地轨道的相对运动不同，地月空间中的航天器可以借助平动点、近直线晕轨道与低能转移通道实现大范围机动，博弈双方的行动空间、时间尺度与可观测性都受到强非线性动力学的约束。本页概述该方向的问题背景、研究内容与已整理页面。

## 研究背景

地月空间中的战略轨道位置具有稀缺性。地月 L1 与 L2 平动点附近可以覆盖地球与月球之间的通信和监视视线，近直线晕轨道适合长期驻留中继与门户设施，远距离逆行轨道则以较低的轨道保持代价提供稳定平台。对这些位置的接近、伴随检查、占位与防御，可能形成新的竞争场景\cite{fotiadisAdversarialPursuits2025}。

博弈研究关注的核心问题是，在双方轨道能力、传感器覆盖与决策信息不完全相同的条件下，如何描述各自的可达域、应对策略与收益。地月动力学带来的长传播时间与多解轨道，使传统基于二体相对运动的追逃结论需要重新检验。

## 主要研究内容

- 可达域与占领区分析：计算航天器在给定时间与速度增量约束下能够到达的轨道集合，评估其对关键轨道与通信链路的覆盖能力。
- 微分对策与追逃博弈：建立追逃双方的状态方程与终端条件，求解鞍点策略或安全策略，分析捕获半径、规避能力与燃料约束对均衡结果的影响\cite{boMultiplepursuerOneevaderOrbital2021}。
- 学习型在线决策：利用深度强化学习在复杂多体环境中学习追逃或拦截策略，并与传统微分对策方法比较可扩展性与鲁棒性\cite{chenPursuitevasionGameOnline2025}。
- 交会与伴随检查：研究非合作目标附近的交会轨迹、观测几何与安全距离控制，为态势感知与在轨检查任务提供轨迹基础\cite{bucchioniRendezvousCislunarHalo2023}。

## 代表性文献

[1] Fotiadis F, et al. Adversarial Pursuits in Cislunar Space, 2025.

[2] Pang B, et al. Multiple-Pursuer/One-Evader Orbital Pursuit-Evasion Game Based on Reachable Set Method, 2021.

[3] Chen Y, et al. Pursuit-Evasion Game with Online Planning Using Deep Reinforcement Learning, 2025.

## 已整理页面

- [地月空间轨道博弈：非合作博弈与伴随检查](/research-frontiers/directions/security-governance/orbital-game/orbital-game-inspection/)
- [阿尔忒弥斯计划](/research-frontiers/directions/security-governance/orbital-game/artemis/)

## 相关方向

- [安全与治理](/research-frontiers/directions/security-governance/)
- [空间态势感知](/research-frontiers/directions/ssa/)
- [研究方向总览](/research-frontiers/directions/)
