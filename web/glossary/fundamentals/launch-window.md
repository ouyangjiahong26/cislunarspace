---
title: 发射窗口（Launch Window）
description: 允许发射且满足任务约束的连续日期集合。地月交会任务的窗口由相位几何与光照、测控等工程约束共同决定，交会点选择、停泊相位调整、延迟策略都能展宽或移动窗口。
keywords: 发射窗口, Launch Window, launch window, launch windows, 发射机会, 任务设计, 交会, 相位角
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 发射窗口（Launch Window）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 发射窗口详解 | 术语定义
  description: 允许发射且满足任务约束的连续日期集合。地月交会任务的窗口由相位几何与光照、测控等工程约束共同决定，交会点选择、停泊相位调整、延迟策略都能展宽或移动窗口。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 发射窗口详解 | 术语定义
  description: 允许发射且满足任务约束的连续日期集合。地月交会任务的窗口由相位几何与光照、测控等工程约束共同决定，交会点选择、停泊相位调整、延迟策略都能展宽或移动窗口。
  image: /logo.png
permalink: /glossary/fundamentals/launch-window/
aliases:
  - Launch Window
  - launch window
  - launch windows
  - 发射窗口
  - 发射机会
related:
  - ref: programs/lunar-landing-window
    relation: related
  - ref: dynamics/foundations/offset
    relation: related
  - ref: navigation/phasing-maneuver
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: fundamentals/synodic-period
    relation: related
---

# 发射窗口（Launch Window）

> 本文作者：天疆说
>
>本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

发射窗口（launch window）是允许发射且满足任务约束的连续日期集合。约束来自两方面。一是相位几何，包括太阳相位角、近月借力段的几何、目标航天器相位角。二是工程约束，包括光照、测控可见性、能源。运载与转移方案允许的出发条件也归入这一类，它决定哪些日期在工程上可以发射。DRO 交会任务里，窗口就是可以发射的连续若干天，Murakami 与 Yamanaka 的原句是 “Here, the term 'launch window' is used to refer to these continuous days.” \cite{murakamiTrajectoryDesignRendezvous2015}。

窗口的写法随任务层级不同。长期 DRO 的窗口写成初值条件的可行集。给定 DRO 寿命 T，决定长期有界性的是太阳初始相位角 ψ_S，其可行集合即发射窗口，寿命越长窗口越窄 \cite{minghuTransferLongTerm2014}。任务级的 [登月窗口（Lunar Landing Window）](/glossary/programs/lunar-landing-window/) 则以此为前提，在发射日期之外还包含转移轨道约束与环月交会条件。

## 窗口的决定因素

地月交会任务的窗口由相位几何与工程约束共同决定。相位几何包括太阳相位角、近月借力段的几何、目标航天器的相位角。太阳相位角决定地月系统相对太阳的方向，牵连光照条件与借力段相对来流的方位。目标航天器相位角决定访问飞行器到达时目标所在的位置，因而决定交会点。工程约束包括光照、测控可见性、能源，它们把几何上可行的日期再裁掉一部分。

双发射环月交会任务把窗口求解写成约束的时间几何。飞行方案给定后，各约束在时间轴上的可行区间被逐层解出，得到标称发射窗口 \cite{dongLaunchWindowDesign2026}。一箭双星部署任务的窗口分布则直接按出发时刻的太阳相位角统计，一个朔望月被分为 30 个子区间，逐段考察可行解的数量 \cite{WangYangXinYiJianShuangXingXieTongGuiDaoYouHuaDROLLODiNengZhuanYiSheJi2025}。

## 展宽与移动窗口

近地轨道交会靠调相增加可发射的日期。飞行器进入较低的停泊轨道，等目标相位合适再抬升，见 [调相机动（Phasing Maneuver）](/glossary/navigation/phasing-maneuver/)。地月交会沿用同一思路，访问飞行器在停泊轨道上等待，可以改变到达目标时的相位，代价是停泊段的时间与推进剂。

DRO 附近引力场太浅，近地轨道那套调相办法不成立。Murakami 与 Yamanaka 给出两条展宽窗口的途径，一是改变 DRO 上的交会点，二是选目的地相同而飞行时间不同的轨迹 \cite{murakamiTrajectoryDesignRendezvous2015}。交会点变化同时改变交会时刻与飞行时间，因此同一条到达几何可以覆盖多个出发日期。

多发射任务还要处理推迟。双发射环月交会方案先按任务几何给出标称发射窗口，再引入延迟策略，把两次发射的标称窗口组合成综合发射窗口（integrated launch window）\cite{dongLaunchWindowDesign2026}。延迟策略把窗口从单次发射的几何约束扩展到两次发射之间的时间关系，因此可以覆盖单次发射窗口之外的推迟情形。

## 典型任务

### 长期 DRO

长期 DRO 的窗口落在太阳初始相位角的可行集上。工程上用扰动 DRO 相对理想 DRO 的偏离量，即 [偏移量（Offset）](/glossary/dynamics/foundations/offset/)，在给定寿命内反推窗口边界 \cite{minghuTransferLongTerm2014}。

### DRO 交会

DRO 交会的窗口是可连续发射的日期集合。交会点在 DRO 上的位置用目标航天器相位角衡量，相位角越大，总速度增量越低，飞行时间越长。速度增量低于给定门限的候选轨迹，其飞行时间散布随相位角增大而变大，超过 270° 后重新收窄 \cite{murakamiTrajectoryDesignRendezvous2015}。

所引算例中窗口为连续 15 天，每天至少存在一次发射机会，窗口的长度取决于任务的总速度增量约束。窗口内部，早发射对应较长的飞行时间，晚发射对应较短的飞行时间。窗口前段次优，交会点在目标航天器相位角 270° 附近，轨迹远离地球与月球，总飞行时间也长。近地侧的交会点在测控上更有利 \cite{murakamiTrajectoryDesignRendezvous2015}。把交会点与轨迹选择结合起来，窗口可以在总速度增量约束下继续展宽。

### 双发射环月交会

双发射环月交会的载人任务分两次发射，在环月轨道上组装后实施登月。方案先由任务几何定出标称发射窗口，再叠加延迟策略得到综合发射窗口，覆盖一次发射推迟后仍能完成交会的日期 \cite{dongLaunchWindowDesign2026}。窗口设计因此分成两层，标称窗口管几何可行，综合窗口管任务鲁棒。

### 一箭双星部署

一箭双星把 DRO 卫星与 LLO 卫星送入不同目标轨道，两颗星的转移轨道在分离点耦合。在平面双圆限制型四体模型下求解并统计后，一个朔望月内的每一天都存在可行的双星发射窗口。窗口疏密随太阳相位角变化，相对稀疏的区间为 24° 到 48°、216° 到 240°，相对密集的区间为 120° 到 144°、300° 到 324° \cite{WangYangXinYiJianShuangXingXieTongGuiDaoYouHuaDROLLODiNengZhuanYiSheJi2025}。发射窗口不是少数离散日期，而是在整个朔望月上连续铺开，只是每天的可行解数量不同。

### 航班化往返

航班化往返运输要求地月空间站之间持续通航，时间窗口需求广泛。任务在给定时间窗口内安排多个飞行器的往返，需要同时规划 LEO 与 DRO 两侧的停泊时间窗口序列，用局部优化确定各飞行器的出发与返回时刻。优化结果里存在这样的窗口，晚出发的飞行器反而更早抵达 DRO 服务站，任务整体燃料消耗更低 \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}。窗口在这里不只是可行性条件，也是优化变量。

## 相关概念

- [登月窗口（Lunar Landing Window）](/glossary/programs/lunar-landing-window/)
- [偏移量（Offset）](/glossary/dynamics/foundations/offset/)
- [调相机动（Phasing Maneuver）](/glossary/navigation/phasing-maneuver/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [会合周期（Synodic Period）](/glossary/fundamentals/synodic-period/)

## 参考文献

- Murakami, N., Yamanaka, K. Trajectory design for rendezvous in lunar distant retrograde orbit. 2015 IEEE Aerospace Conference, 2015.
- Minghu, T., Ke, Z., Meibo, L., Chao, X. Transfer to Long Term Distant Retrograde Orbits around the Moon. Acta Astronautica, 2014, 98: 50-63.
- Dong, T., Ma, X., Zhou, W., Lu, L. Launch window design for crewed lunar mission with lunar orbit rendezvous and two launches. Acta Astronautica, 2026, 242: 58-73.
- 王扬鑫, 张晨, 张皓. 一箭双星协同轨道优化：DRO/LLO低能转移设计. 北京航空航天大学学报, 2025, 网络首发.
- 宝音贺西, 张楠, 武迪. 地月空间 DRO 航班化往返转移多脉冲轨迹优化. 飞控与探测, 2025, 网络首发.
