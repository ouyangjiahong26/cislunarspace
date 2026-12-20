---
title: 动力月球借力飞行（Powered Lunar Swing-By）
description: 在月球借力飞越的近月点附近施加一次速度增量的机动，通过改变相对月球的双曲线超速度调整飞越后的地心轨道。JAXA 的 NRHO 转移方案用它减速进入长椭圆绕月轨道，或配合 NRHO 入轨机动降低进入 NRHO 的代价。
keywords: 动力月球借力飞行, Powered Lunar Swing-By, PLSB, 近月点制动, 地月转移, NRHO入轨, orbits
author: 天疆说
date: 2026-11-04
lastUpdated: 2026-11-12
wechatShare:
  title: 动力月球借力飞行（Powered Lunar Swing-By）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 动力月球借力飞行详解 | 术语定义
  description: 在月球借力飞越的近月点附近施加一次速度增量的机动，通过改变相对月球的双曲线超速度调整飞越后的地心轨道。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 动力月球借力飞行详解 | 术语定义
  description: 在月球借力飞越的近月点附近施加一次速度增量的机动，通过改变相对月球的双曲线超速度调整飞越后的地心轨道。
  image: /logo.png
permalink: /glossary/orbits/plsb/
aliases:
  - PLSB
  - Powered Lunar Swing-By
  - Powered Lunar Swing By
  - 动力月球借力飞行
related:
  - ref: orbits/eprm
    relation: related
  - ref: dynamics/relative-guidance-control/nrhoi
    relation: related
  - ref: dynamics/perturbation-models/lunar-flyby
    relation: broader
  - ref: orbits/nrho
    relation: related
  - ref: orbits/indirect-transfer
    relation: related
---

# 动力月球借力飞行（Powered Lunar Swing-By）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

动力月球借力飞行（powered lunar swing-by，PLSB）是在月球借力飞越的近月点附近施加一次速度增量的机动。无动力月球借力只靠月球引力改变相对速度的方向，PLSB 则用发动机脉冲改变航天器相对月球的双曲线超速度的大小，从而改变飞越后的地心轨道能量与速度方向。沿速度方向的分量主要改变能量，面外分量等效于一次轨道面变换。近月点是月球借力过程中速度最大的位置，同样的速度增量在这里对轨道能量的改变最大。

在 JAXA 为 Gateway 货运补给设计的近月点交会法（PRM）中，PLSB 取减速制动：航天器经地月转移注入（TLI）飞抵近月点后施加反向脉冲，把相对月球的速度降到月球逃逸速度以下，被月球捕获并进入长半轴较大的椭圆月球轨道\cite{kikuchiPeriluneRendezvousMethod2022}。

## 力学机制

设近月点半径为 $r_p$，制动前近月点速度为 $v_p$，则相对月球的双曲线超速度为 $v_\infty=\sqrt{v_p^2-2\mu_M/r_p}$，其中 $\mu_M$ 为月球引力常数。近月点处 $v_p$ 最大，切向脉冲对标量能量 $\mathcal{E}=v_p^2/2-\mu_M/r_p$ 的能量变化 $\Delta\mathcal{E}\approx v_p\Delta v$ 也最大，这是 PLSB 能量效率高于远处机动的来源。制动使 $v_p$ 降为 $v_p-\Delta v$，双曲线偏心率 $e=1+r_p v_\infty^2/\mu_M$ 随之减小，转向角 $\delta=2\arcsin(1/e)$ 增大。制动足够大时 $v_\infty$ 消失，月心轨道由双曲线变为椭圆，航天器被月球捕获。若脉冲方向相反，则提高 $v_\infty$，改变出射方向与地心轨道能量，增减取决于飞越几何。

PLSB 的脉冲沿速度方向施加时，全部用于改变速度大小，不产生无用的方向偏转。JAXA 的 NRHO 转移设计利用这一点：PRM 中 PLSB 与 NRHO 入轨（NRHOI）都只含速度方向分量，而[间接转移（IDT）](/glossary/orbits/indirect-transfer/)的 NRHOI 含较大的非速度方向分量，代价更高\cite{kikuchiExtendedPeriluneRendezvous2024}。

## 在 NRHO 转移中的作用

地月转移至 NRHO 的典型路线中，PLSB 承担不同的角色。

- 月球飞越法（LFM，NASA 载人任务采用）：TLI 后在近月点执行 PLSB，借助月球借力转向后飞向 NRHO，转移时间较短\cite{kikuchiPeriluneRendezvousMethod2022}。
- 近月点交会法（PRM）：PLSB 作为减速制动把航天器捕获到长椭圆绕月轨道。航天器在轨道上等待约两周，待轨道面与 NRHO 对齐，再在近月点施加 NRHOI 进入 NRHO\cite{kikuchiPeriluneRendezvousMethod2022}。
- 扩展近月交会法（EPRM）：在 PRM 基础上延长椭圆轨道上的等待时间，利用地球摄动降低转移代价，并通过多次小推力机动调整轨道面与近月点高度，把 PLSB 与 NRHOI 的组合代价进一步压低\cite{kikuchiExtendedPeriluneRendezvous2024}。
- Gateway 货运补给：Nakamura 等为 HTV-X 补给任务设计地球至 NRHO 的转移、交会与近距操作方案，转移段以 PLSB 进入月球附近，并用蒙特卡洛仿真评估导航与控制误差的影响\cite{nakamuraRendezvousTrajectoryDesign2023}。

## 概念辨析

PLSB 与动力月球飞越（PLF）都指在近月点附近施加脉冲的月球飞越，力学上属于同一类机动。地月转移与 NRHO 文献多用 swing-by 与 PLSB，强调借力后进入绕月椭圆轨道的用法，本站[月球飞越与月球引力辅助](/glossary/dynamics/perturbation-models/lunar-flyby/)词条以 PLF 叙述通用力学。

PLSB 与 NRHO 入轨（NRHOI）的分工在于，PLSB 发生在月球借力段，改变的是飞越后的地心轨道。NRHOI 发生在转移末段，把航天器从绕月椭圆轨道送入 NRHO。PRM 与 EPRM 把两者都设计成沿速度方向的脉冲，以降低总速度增量。

## 相关概念

- [间接转移（Indirect Transfer）](/glossary/orbits/indirect-transfer/)
- [扩展近月交会法](/glossary/orbits/eprm/)
- [NRHO入轨](/glossary/dynamics/relative-guidance-control/nrhoi/)
- [月球飞越与月球引力辅助](/glossary/dynamics/perturbation-models/lunar-flyby/)
- [近直线晕轨道](/glossary/orbits/nrho/)
