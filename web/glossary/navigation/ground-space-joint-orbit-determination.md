---
title: 星地联合定轨（Ground-Space Joint Orbit Determination）
description: 同时使用地面测站观测与天基观测解算航天器轨道的定轨方式。地面测站提供绝对位置与时间基准，星间链路、星载 GNSS 与天基测控补充观测几何与有效弧段。
keywords: 星地联合定轨, Ground-Space Joint Orbit Determination, 联合定轨, 星间链路, 地面测站, 精密定轨, 导航
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-13
wechatShare:
  title: 星地联合定轨（Ground-Space Joint Orbit Determination）
  desc: 地面测站与天基观测联合解算轨道的定轨方式。
  image: /logo.png
og:
  title: 星地联合定轨（Ground-Space Joint Orbit Determination）详解 | 术语定义
  description: 星地联合定轨的定义、观测数据与联合解算方式，以及与联合自主定轨的差别。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 星地联合定轨（Ground-Space Joint Orbit Determination）详解 | 术语定义
  description: 星地联合定轨的定义、观测数据与联合解算方式，以及与联合自主定轨的差别。
  image: /logo.png
permalink: /glossary/navigation/ground-space-joint-orbit-determination/
aliases:
  - Ground-Space Joint Orbit Determination
  - ground-space joint orbit determination
  - 星地联合精密定轨
related:
  - ref: navigation/laod
    relation: related
  - ref: navigation/cislunar-space-satellite-navigation-system
    relation: related
  - ref: navigation/deficient-rank
    relation: related
  - ref: navigation/inter-satellite-ranging
    relation: related
  - ref: navigation/orbital-amplitude
    relation: related
  - ref: navigation/close-range-rendezvous
    relation: related
  - ref: navigation/reduced-dynamic-orbit-determination
    relation: related
  - ref: navigation/orbit-improvement
    relation: related
  - ref: navigation/kinematic-orbit-determination
    relation: related
---

# 星地联合定轨（Ground-Space Joint Orbit Determination）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

星地联合定轨（Ground-Space Joint Orbit Determination）是同时使用地面测站观测与天基观测解算航天器轨道的定轨方式。地面测站给出测距、测速或测角数据，天基观测包括星间链路、星载 GNSS、天基测控。两类数据进入同一估计过程，联合估计轨道状态与观测模型参数，属于多源观测融合的定轨方法\cite{YangLeiKongJianMuBiaoBianMuDingGuiLiLunYuJiShuJinZhan2023}。地月空间的星地链路与星间链路测量都按单程测量建模，需要处理钟差消去与相对论改正\cite{CaoJianFengDiYueKongJianDanChengCeLiangGuanCeJianMoYuSuanFaShiXian2025a}。

## 观测数据与联合解算

地面测站以已知站址为基准，测距与测速直接约束视线方向的距离与距离率，测角约束视线方向，多站观测还能确定航天器在惯性系中的绝对位置。地月空间航天器的地基定轨常用双站跟踪，嫦娥四号中继星的定轨仿真就采用这一模式\cite{CaoJianFengShuangZhanGenZongMoShiXiaChangE4HaoZhongJiXingDingGuiFangZhenFenXi2019}。

天基观测不受地面站可见性限制。星间链路测量具备独立支持轨道计算的能力：仅用远距离逆行轨道卫星与共振轨道卫星之间的星间链路时，需要 10 天以上弧段才能获得优于百米的绝对轨道精度。加入近地轨道卫星后，弧段缩短到 5 天。融合近地轨道卫星的自定位数据后，进一步缩短到 1 天\cite{CaoJianFengDiYueKongJianTanCeQiXingJianLianLuDingGuiNengLiFenXi2025}。

两类观测在统一的时空参考系与观测模型中联合处理，用批处理最小二乘或序贯滤波求解\cite{WangXiaoYaDaoHangWeiXingJingMiDingGuiJiShu2017}。地面数据把解锚定到地球参考系，天基数据改善观测几何、延长有效弧段，并约束地面站不可见期间的轨道。

## 与联合自主定轨的差别

联合自主定轨只依靠星间测量与轨道动力学，不依赖地面测控网，目标是让星座在失去地面支持时仍能维持轨道。星地联合定轨不以摆脱地面为前提，地面测站始终提供绝对基准，天基观测用来增强几何与弧段。两者是同一测量体系下的两种工作模式，不是同一概念的不同名称。

仅用星间测距时，中心天体引力场的旋转对称性会造成观测信息矩阵秩不足，三个轨道取向参数无法唯一确定，见[秩亏](/glossary/navigation/deficient-rank/)。已知站址的地面测距与测速提供相对星间链路不对称的观测几何，可以补充这一信息。反过来，深空测控网同时支持的航天器数量有限，地月空间任务数量增长后，地基手段难以单独承担全部定轨需求\cite{awadAutonomousSmallSatellite2023}。

## 地月空间中的应用

地月空间目标距离远，地面测站的可见弧段短，单靠地基跟踪难以同时满足精度与时效。星地联合定轨把地面测站数据、星间链路数据、天基测控数据放在一起解算，在地月空间精密定轨中有直接应用价值。地月空间导航星座的设计通常以星间链路自主定轨降低地面依赖，见[地月空间卫星导航系统](/glossary/navigation/cislunar-space-satellite-navigation-system/)。地面站参与时，联合定轨承担绝对基准引入与精度校验。

## 相关概念

- [联合自主定轨](/glossary/navigation/laod/)
- [地月空间卫星导航系统（Cislunar Space Satellite Navigation System）](/glossary/navigation/cislunar-space-satellite-navigation-system/)
- [星间测距（Inter-Satellite Ranging）](/glossary/navigation/inter-satellite-ranging/)
- [秩亏（Deficient Rank）](/glossary/navigation/deficient-rank/)
- [轨道振幅（Orbital Amplitude）](/glossary/navigation/orbital-amplitude/)
- [近距离逼近（Close-Range Rendezvous）](/glossary/navigation/close-range-rendezvous/)
- [简化动力学法定轨（Reduced-Dynamic Orbit Determination）](/glossary/navigation/reduced-dynamic-orbit-determination/)
- [运动学法定轨（Kinematic Orbit Determination）](/glossary/navigation/kinematic-orbit-determination/)
