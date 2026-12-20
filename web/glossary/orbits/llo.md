---
title: 低月球轨道（Low Lunar Orbit, LLO）
description: 环绕月球的低高度近圆轨道，典型停泊高度约 100 km。月球质量瘤与高阶引力项使低轨难以长期维持，长期驻留依赖冻结轨道设计与定期轨道保持。
keywords: 低月球轨道, Low Lunar Orbit, LLO, 月球停泊轨道, 环月低轨, 质量瘤, 轨道维持, 月球探测
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-21
wechatShare:
  title: 低月球轨道（Low Lunar Orbit, LLO）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 低月球轨道（LLO）详解 | 术语定义
  description: 环绕月球的低高度近圆轨道，典型停泊高度约 100 km。月球质量瘤与高阶引力项使低轨难以长期维持，长期驻留依赖冻结轨道设计与定期轨道保持。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 低月球轨道（LLO）详解 | 术语定义
  description: 环绕月球的低高度近圆轨道，典型停泊高度约 100 km。月球质量瘤与高阶引力项使低轨难以长期维持，长期驻留依赖冻结轨道设计与定期轨道保持。
  image: /logo.png
permalink: /glossary/orbits/llo/
aliases:
  - LLO
  - Low Lunar Orbit
  - 低月轨道
  - 环月低轨
  - 月球低轨
related:
  - ref: orbits/moon-centered-orbit
    relation: broader
  - ref: orbits/nrho
    relation: transfer
  - ref: orbits/distant-retrograde-orbit-dro
    relation: transfer
  - ref: orbits/elfo
    relation: related
  - ref: orbits/orbit-maintenance-cost
    relation: related
  - ref: dynamics/perturbation-models/non-spherical-gravity-perturbation
    relation: related
  - ref: navigation/lunar-global-positioning-satellite-constellation
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
  - ref: orbits/lmo
    relation: related
---

# 低月球轨道（Low Lunar Orbit, LLO）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

低月球轨道（Low Lunar Orbit, LLO）是环绕月球运行、高度在数十至数百千米量级的近圆轨道，任务设计中典型停泊高度取距月面约 100 km \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}。它在二体问题框架下描述，轨道要素由月球引力常数与半长轴决定，不属于圆型限制性三体问题中 Hénon f、g、g′ 三族的周期轨道 \cite{heReviewCislunarConstellation2026}。工程上 LLO 承担着陆任务的中转、月面与环月设施之间的交会、环月观测与中继等角色 \cite{parkerSurveyingBallisticTransfers2013,trofimovTransfersNearrectilinearHalo2020a}。

高度 100 km 的圆轨道半长轴约 1,837 km，周期约 118 min，轨道速度约 1.63 km/s。轨道周期与速度随高度单调变化，设计时按任务给出的高度直接换算，不需要三体模型。

## 摄动与稳定性

月球重力场与地球差异显著。GRAIL 任务把月球重力场展开到高阶，揭示大型撞击盆地下的质量瘤（mascon）与高阶系数的慢衰减 \cite{zuberGravityFieldMoon2013}。LLO 高度低，高阶项的相对贡献随高度下降迅速增大，定轨与轨道预报必须使用高阶重力场模型，低高度稳定周期轨道的构造也依赖 GRAIL 级模型 \cite{mcardleStableLowAltitude2020}。

低高度带来的直接后果是轨道要素漂移快。高度低于约 100 km 时，月球引力不规则性使单脉冲难以维持稳定轨道 \cite{trofimovTransfersNearrectilinearHalo2020a}。不施加轨道保持时，轨道面与近月点高度会持续偏离标称值，长期驻留因此需要定期修正。

长期驻留的常见对策是冻结轨道设计。Nie 与 Gurfil 在月球非球形引力与地球第三体摄动下求平均根数长期不变的冻结解，并给出平均根数到瞬时根数的转换方法 \cite{nieLunarFrozenOrbits2018}。Ely 的冻结椭圆轨道星座把轨道抬到 500 至 20,000 km，以地球摄动主导的构型换取稳定的极区覆盖 \cite{elyStableConstellationsFrozen2005}。近圆 LLO 与椭圆冻结轨道属于不同的设计分支，前者按高度与倾角选择保持策略，后者用冻结条件消除平均根数的长期漂移。

## 工程用法

- 着陆中转。LLO 长期是月球着陆任务的中转轨道，弹道转移与直接转移都以它作为到达段终点 \cite{parkerSurveyingBallisticTransfers2013}。从 NRHO 经低近月点轨道转入月面着陆的方案，也把低月轨道高度区间作为着陆段的起点 \cite{trofimovTransfersNearrectilinearHalo2020a}。
- 与平动点轨道的转移。Gateway 的 NRHO 到 LLO 之间存在直接转移与双脉冲最优转移，既有算例覆盖自由升交点赤经与指定升交点赤经两类目标 \cite{luDesignAnalysisDirect2021,sannaOptimalImpulsiveOrbit2024,harrisLocallyOptimalTrajectories2022}。
- 与 DRO 的转移。DRO 到 LLO 的转移把稳定的环月停泊轨道与低轨交会衔接起来，转移设计需同时满足倾角与到达位置约束 \cite{zhangTransfersDistantRetrograde2020}。
- 导航。LLO 卫星的自主定轨已有方案，利用 DRO 与 LLO 之间的星间测距配合月面激光测距，可在不依赖地面站的情况下把 LLO 卫星的位置精度做到 0.1 m 量级 \cite{chenAutonomousOrbitDetermination2025}。
- 维持代价。LLO 的轨道保持需求随高度下降而增大，长期驻留任务的推进剂预算按年均速度增量评估，与长期稳定的 DRO 和高轨冻结轨道形成对比，见[轨道维持代价](/glossary/orbits/orbit-maintenance-cost/)。

## 术语变体对照

| 术语 | 含义 | 出处 |
|------|------|------|
| 低月球轨道、低月轨道 | 本文主题，环月低高度近圆轨道 | \cite{parkerSurveyingBallisticTransfers2013} |
| 月球停泊轨道 | 承担停泊与交会功能的环月轨道，工程上常取 100 km 近圆 LLO | \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023} |
| 月球冻结轨道 | 在月球非球形引力与第三体摄动下平均根数长期不变的轨道 | \cite{nieLunarFrozenOrbits2018} |
| 椭圆月球冻结轨道（ELFO） | 高偏心、高倾角的冻结轨道，远月点长期驻留极区上空 | \cite{elyStableConstellationsFrozen2005} |

## 相关概念

- [月心轨道（Moon-Centered Orbit）](/glossary/orbits/moon-centered-orbit/)
- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [椭圆月球冻结轨道（Elliptical Lunar Frozen Orbit, ELFO）](/glossary/orbits/elfo/)
- [轨道维持代价（Orbit Maintenance Cost）](/glossary/orbits/orbit-maintenance-cost/)
- [非球形引力摄动（Non-Spherical Gravity Perturbation）](/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)
- [月球全球定位卫星星座](/glossary/navigation/lunar-global-positioning-satellite-constellation/)
- [近直线晕轨道交会对接（NRHO Rendezvous and Docking）](/glossary/navigation/nrho-rendezvous-and-docking/)
- [低火星轨道（Low Mars Orbit, LMO）](/glossary/orbits/lmo/)
