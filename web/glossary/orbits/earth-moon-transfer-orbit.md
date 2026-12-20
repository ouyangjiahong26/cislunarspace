---
title: 地月转移轨道（Earth-Moon Transfer Orbit）
description: 航天器从地球附近飞向月球附近目标轨道的转移弧段统称。出发端是近地停泊轨道上的月转移入射，到达端是近月制动、直接入轨或弹道捕获。直接转移用时约 3 至 6 天，低能转移可达数月。
keywords: 地月转移轨道, Earth-Moon Transfer Orbit, LTO, 月球转移轨道, Lunar Transfer Orbit, 月转移入射, TLI, 直接转移, 低能转移, 弹道月球转移, 自由返回轨道
author: 天疆说
date: 2026-11-21
lastUpdated: 2026-11-21
wechatShare:
  title: 地月转移轨道（Earth-Moon Transfer Orbit）
  desc: 从地球附近飞向月球附近目标轨道的转移弧段，直接转移约 3 至 6 天，低能转移可达数月。
  image: /logo.png
og:
  title: 地月转移轨道（Earth-Moon Transfer Orbit）详解 | 术语定义
  description: 地月转移轨道的定义、飞行剖面、参数取舍与相邻概念辨析。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 地月转移轨道（Earth-Moon Transfer Orbit）详解 | 术语定义
  description: 地月转移轨道的定义、飞行剖面、参数取舍与相邻概念辨析。
  image: /logo.png
permalink: /glossary/orbits/earth-moon-transfer-orbit/
aliases:
  - 地月转移轨道
  - Earth-Moon Transfer Orbit
  - Earth-Moon Transfer Orbit (LTO)
  - LTO (Earth-Moon Transfer Orbit)
  - Lunar Transfer Orbit
  - 月球转移轨道
  - LTO
related:
  - ref: orbits/trans-lunar-injection
    relation: related
  - ref: orbits/geocentric-segment
    relation: related
  - ref: orbits/selenocentric-segment
    relation: related
  - ref: orbits/low-energy-transfer
    relation: related
  - ref: orbits/direct-transfer
    relation: related
  - ref: orbits/ballistic-lunar-transfer
    relation: related
  - ref: orbits/free-return-trajectory
    relation: related
  - ref: orbits/tcm
    relation: related
  - ref: dynamics/foundations/cislunar-transfer-design-elements
    relation: related
---

# 地月转移轨道（Earth-Moon Transfer Orbit）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

地月转移轨道（Earth-Moon Transfer Orbit, LTO）是航天器从地球附近飞向月球附近目标轨道的转移弧段。出发端通常是近地停泊轨道，航天器在近地点附近施加[月转移入射（Trans-Lunar Injection, TLI）](/glossary/orbits/trans-lunar-injection/)进入该轨道。到达端在月球附近，以近月制动、目标轨道直接入轨或弹道捕获结束 \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}。

LTO 是任务剖面的第一段。载人登月任务中，乘员飞船与着陆器可以一同直接送入 LTO，再借月球引力进入远距离逆行轨道一类目标轨道 \cite{zhangDeepSpaceExploration2021}。目标轨道、到达方式与发射窗口都在这一段约束下确定，因此 LTO 设计常被当作整个地月任务的方案起点。

## 飞行剖面

出发段的核心是月转移入射。TLI 在近地点附近施加一次脉冲，把轨道远地点抬到月球附近，脉冲大小由出发能量要求决定。出发能量、入射时刻与入射方向共同确定转移轨道的能量、飞行时间，以及到达月球时的近月距与轨道面几何 \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}。发射窗口与测控保障在这一约束下确定 \cite{BaiYuZhuZaiRenDengYueGuiDaoSheJiXiangGuanWenTiYanJiu2010}。

转移段按引力主导天体分为两段。地球引力为主的一段称[地心段](/glossary/orbits/geocentric-segment/)，它在 EML1 平动点附近与月球引力为主的[月心段](/glossary/orbits/selenocentric-segment/)衔接 \cite{yoonMinimumfuelLowthrustTrajectories2023}。二体近似下两段都是开普勒弧，实际设计在多体模型或分段拼接模型中进行，出发条件、到达条件与拼接点条件同时进入设计约束 \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}。实际飞行还要安排[轨迹修正机动](/glossary/orbits/tcm/)。

到达段由目标轨道与到达方式决定。进入低月圆轨道要先用近月制动消除相对月球的双曲超速。进入 DRO、NRHO 等特殊轨道可以直接入轨，也可以用月球飞越改变到达条件，或借弹道捕获降低入轨代价 \cite{welchMissionConsiderationsTransfers2015a,topputoOptimalTwoimpulseEarth2013a}。到达几何按飞行时间与近月点位置分[短程到达](/glossary/orbits/short-reach-arrival/)与长程到达，短程到达在能量和时间上都更省 \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}。

## 分类与参数

LTO 方案比较的主要参数是飞行时间、出发能量、到达近月距、入轨速度增量与月面可达区域，这些参数互相牵制，不能单独优化 \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}。方案选择通常先定目标轨道与到达方式，再在发射窗口内反解出发条件。

按能量与飞行时间，LTO 分成两类：

- 直接转移用较高出发能量换取短飞行时间。地月直接转移约 3 至 6 天，进入 DRO 的方案在飞行时间、出发能量与入轨速度增量之间权衡 \cite{parker2014low,welchMissionConsiderationsTransfers2015a}。
- 低能转移用数月飞行时间换取更低的出发与入轨代价，典型 2.5 至 4 个月 \cite{parker2014low}。见[低能转移](/glossary/orbits/low-energy-transfer/)。

地球到 NRHO 的转移是这一取舍的实例。间接转移约 7 天，所需速度增量大于 400 m/s，弱稳定边界转移把时间拉长到 100 天以上，速度增量降到 100 m/s 以下 \cite{kikuchiComparisonTransferTrajectory2024}。

按构型，还有两类常见特例。[弹道月球转移](/glossary/orbits/ballistic-lunar-transfer/)利用太阳摄动与月球借力构造低能到达，[自由返回轨道](/glossary/orbits/free-return-trajectory/)在月球借力后无需机动即可返回地球。两类构型都仍是 LTO，区别在出发与到达条件的取法，不在于是否属于转移轨道。

## 与相邻概念的辨析

LTO 与 TLI 不是同义词。TLI 是把航天器送入 LTO 的入射机动，LTO 是这次机动产生的轨道段。地月转移研究常以 TLI 为初值条件，例如从 TLI 出发转移到月球冻结轨道 \cite{genovaTransfersTLILunar2024}。

低能转移、直接转移是 LTO 按能量与飞行时间的分类，不是 LTO 的同义词。弹道月球转移与自由返回轨道是 LTO 的特定构型。文献中的英文缩写 LTO 也写作 Lunar Transfer Orbit，中文也写作月球转移轨道，几种写法在检索时指向同一词条。

## 任务应用

Apollo 以来的载人月球任务把自由返回轨道作为 LTO 的安全构型。服务舱发动机失效时，乘组仍可沿该轨道返回地球，这一性质决定了转移轨道的设计约束 \cite{BaiYuZhuZaiRenDengYueGuiDaoSheJiXiangGuanWenTiYanJiu2010}。

DRO 空间站方案把乘员飞船与着陆器直接送入 LTO，再借月球引力进入 DRO。方案在近地点、月球转向与 DRO 切入三处分别施加 3280 m/s、170 m/s 与 130 m/s 的速度脉冲，用月球引力分担减速代价 \cite{zhangDeepSpaceExploration2021}。

NASA 的商业月球载荷服务与 Artemis 计划同样以 TLI 进入 LTO，再转移到月球冻结轨道 \cite{genovaTransfersTLILunar2024}。

## 相关概念

- [月转移入射（Trans-Lunar Injection, TLI）](/glossary/orbits/trans-lunar-injection/)
- [地心段（Geocentric Segment）](/glossary/orbits/geocentric-segment/)
- [月心段（Selenocentric Segment）](/glossary/orbits/selenocentric-segment/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)
- [直接转移（Direct Transfer）](/glossary/orbits/direct-transfer/)
- [弹道月球转移（Ballistic Lunar Transfer）](/glossary/orbits/ballistic-lunar-transfer/)
- [自由返回轨道（Free-Return Trajectory）](/glossary/orbits/free-return-trajectory/)
- [轨迹修正机动（Trajectory Correction Maneuver）](/glossary/orbits/tcm/)
- [地月转移轨道设计要素（Cislunar Transfer Design Elements）](/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
