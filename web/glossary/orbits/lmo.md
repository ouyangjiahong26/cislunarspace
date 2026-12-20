---
title: 低火星轨道（Low Mars Orbit, LMO）
description: 环绕火星的低高度近圆轨道，是火星运输与着陆任务的常用终点。载人火星运输方案把它作为质量比评价的终端，角色与近地轨道、低月球轨道在各自任务中的停泊轨道相当。
keywords: 低火星轨道, Low Mars Orbit, LMO, 火星低轨, 环火低轨, 地火转移, 质量比, 火星捕获
author: 天疆说
date: 2026-11-21
lastUpdated: 2026-11-21
wechatShare:
  title: 低火星轨道（Low Mars Orbit, LMO）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 低火星轨道（LMO）详解 | 术语定义
  description: 环绕火星的低高度近圆轨道，是火星运输与着陆任务的常用终点。载人火星运输方案把它作为质量比评价的终端，角色与近地轨道、低月球轨道在各自任务中的停泊轨道相当。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 低火星轨道（LMO）详解 | 术语定义
  description: 环绕火星的低高度近圆轨道，是火星运输与着陆任务的常用终点。载人火星运输方案把它作为质量比评价的终端，角色与近地轨道、低月球轨道在各自任务中的停泊轨道相当。
  image: /logo.png
permalink: /glossary/orbits/lmo/
aliases:
  - LMO
  - LMO (Low Mars Orbit)
  - Low Mars Orbit
  - 低火星轨道
  - 火星低轨
  - 环火低轨
related:
  - ref: orbits/llo
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: orbits/low-energy-transfer
    relation: related
  - ref: dynamics/perturbation-models/atmospheric-drag
    relation: related
  - ref: dynamics/perturbation-models/non-spherical-gravity-perturbation
    relation: related
---

# 低火星轨道（Low Mars Orbit, LMO）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

低火星轨道（Low Mars Orbit, LMO）是环绕火星运行、高度在数百千米量级的近圆轨道。它与近地轨道（LEO）、低月球轨道（LLO）同属按中心天体表面高度定义的停泊轨道，角色都是运输与着陆任务的到达、出发和交会终端，区别只在中心天体、引力参数和摄动环境。

在 Zhang 与 Zhang 的载人火星运输方案里，LMO 是质量比评价的终端。论文比较地球直接到火星、在地月 DRO 空间站补氧后到火星、在 DRO 补氢氧后到火星三种方案，用 LEO 出发质量与到达 LMO 的质量比衡量运输代价。表 1 给出 LEO 到 LMO 的 ΔV 为 5.76 km/s、飞行时间 202 天，DRO 到 LMO 为 3.29 km/s、206 天 \cite{zhangDeepSpaceExploration2021}。

## 轨道量

LMO 的轨道速度与周期由火星引力常数和轨道半径按二体关系决定。火星引力常数取 42828 km³/s²，赤道半径约 3 396 km，高度 400 km 的圆轨道半径为 3 796 km，速度约 3.36 km/s，周期约 118 min。与 400 km 高度的近地轨道（约 7.67 km/s）和 100 km 高度的低月球轨道（约 1.63 km/s）相比，LMO 的速度介于两者之间，差别来自三者引力常数与半径的不同。

## 工程用法

- 火星捕获与环火运行。天问一号经过 202 天的地火转移，在 2021 年 2 月 10 日实施近火制动，被火星捕获进入环火轨道 \cite{DuanHuoXingTanCeQiXingXingJiZhuanYiDuanDingGuiJingDuPingGu2023}。
- 高精度定轨。火星低轨的定轨需要计入火星非球形引力、火卫一与火卫二的三体摄动以及火星大气阻力，上海天文台的火星定轨软件用 MEX 与 MRO 实测数据验证后用于天问一号环火轨道 \cite{DanQuanHuoXingTanCeQiDongLiXueMoXingYouHuaJiTianWenYiHaoTanCeQiDingGuiYanJiu2023}。
- 深空运输的终端。从地月 L1/L2 平动点轨道前往火星已有流形转移与直接转移两类方案 \cite{kakoiAccessMarsEarth2014}。DRO 空间站补给方案则把地火运输拆成地球到 DRO、DRO 到 LMO 两段，先在地月空间加注再出发 \cite{zhangDeepSpaceExploration2021}。

## 术语变体对照

| 术语 | 含义 | 出处 |
|------|------|------|
| 低火星轨道、火星低轨 | 本文主题，环火低高度近圆轨道 | \cite{zhangDeepSpaceExploration2021} |
| 环火轨道 | 中文工程文献对绕火轨道的统称，不限定高度 | \cite{DuanHuoXingTanCeQiXingXingJiZhuanYiDuanDingGuiJingDuPingGu2023} |
| 近地轨道（LEO） | 质量比的出发端，环绕地球的低高度轨道 | \cite{zhangDeepSpaceExploration2021} |

## 相关概念

- [低月球轨道（Low Lunar Orbit, LLO）](/glossary/orbits/llo/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)
- [大气阻力摄动（Atmospheric Drag Perturbation）](/glossary/dynamics/perturbation-models/atmospheric-drag/)
- [非球形引力摄动（Non-Spherical Gravity Perturbation）](/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)
