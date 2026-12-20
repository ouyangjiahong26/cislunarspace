---
title: 拟周期远距离逆行轨道（Quasi-Periodic Distant Retrograde Orbit, QPDRO）
description: 环绕远距离逆行轨道的二维拟周期轨道，在 CR3BP 中由不变环面延拓得到，星历模型下 DRO 的真实形态，经黏附区转移可低成本进入。
keywords: 拟周期远距离逆行轨道, 准周期远距离逆行轨道, Quasi-Periodic Distant Retrograde Orbit, QPDRO, quasi-DRO, 拟周期DRO, 准周期DRO, 不变环面, 环面延拓, 两级微分修正, 黏附区, DRO
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 拟周期远距离逆行轨道（QPDRO）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 拟周期远距离逆行轨道（QPDRO）详解 | 术语定义
  description: 环绕远距离逆行轨道的二维拟周期轨道，在 CR3BP 中由不变环面延拓得到，星历模型下 DRO 的真实形态，经黏附区转移可低成本进入。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 拟周期远距离逆行轨道（QPDRO）详解 | 术语定义
  description: 环绕远距离逆行轨道的二维拟周期轨道，在 CR3BP 中由不变环面延拓得到，星历模型下 DRO 的真实形态，经黏附区转移可低成本进入。
  image: /logo.png
permalink: /glossary/orbits/quasi-periodic-dro/
aliases:
  - 拟周期远距离逆行轨道
  - 准周期远距离逆行轨道
  - 拟周期 DRO
  - 准周期 DRO
  - quasi-periodic distant retrograde orbit
  - quasi-periodic DRO
  - quasi-DRO
  - QPDRO
related:
  - ref: orbits/distant-retrograde-orbit-dro
    relation: broader
  - ref: fundamentals/invariant-torus
    relation: related
  - ref: orbits/trajectory-section-width
    relation: related
  - ref: dynamics/libration-point-orbits/poincare-section
    relation: related
  - ref: dynamics/libration-point-orbits/sticky-region
    relation: related
  - ref: dynamics/foundations/gmos-algorithm
    relation: related
---

# 拟周期远距离逆行轨道（Quasi-Periodic Distant Retrograde Orbit, QPDRO）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

拟周期远距离逆行轨道是环绕远距离逆行轨道（DRO）运动的二维拟周期轨道，文献缩写 quasi-DRO 或 QPDRO。它不严格闭合，相点密布在围绕某条 DRO 的二维不变环面上，与庞加莱截面相交得到一条封闭的不变曲线，而不是周期轨道的孤立点 \cite{wangFamily212024,scottTransfersStickyDistant2010}。中文文献也写作准周期远距离逆行轨道，本词条统一用拟周期。

在圆型限制性三体问题（CR3BP）中，拟周期 DRO 是 DRO 邻域相空间的结构性成分，周期 DRO 可看作环面族在频率比有理时的共振切片。DRO 的线性稳定性使这条中心流形长期存在，环面上的运动因此有界。进入星历模型后，太阳引力与月球偏心率等真实摄动破坏严格周期性，DRO 成为拟周期轨道，任务轨道的真实形态就是它 \cite{chenCalculatingQuasiperiodicDistant2024}。

术语辨析：Scott 与 Spencer 在日地系用 QPDRO 指稳定区内环绕 SPDRO 的拟周期轨道，与地月系 DRO 邻域的二维拟周期族同类，但两者的动力学系统不同，算例不可直接对照，见黏附区转移一节。

## CR3BP 中的二维拟周期族

2:1 共振 DRO 是地月系任务关注的对象，按月球恒星周期 27.32 天计周期约 13.66 天，Wang 等原文记 13.65 天。共振比的两种基准见[远距离逆行轨道](/glossary/orbits/distant-retrograde-orbit-dro/)。Wang 等在其邻域计算了两类二维拟周期族，面内族与垂直族，方法是环面延拓。环面先由中心流形的复特征向量给出初值，再在频闪映射上参数化不变曲线并解修正方程，方法结构见 [GMOS 算法](/glossary/dynamics/foundations/gmos-algorithm/) \cite{wangFamily212024}。

延拓经过共振区时环面变形加剧，需要增加表征环面的离散节点数，步长不当会使修正方程奇异、程序中断。Wang 等的自适应延拓框架按当前环面精度自动调整步长与节点数，面内族的节点数从 11 增至 251，垂直族从 11 增至 791。伪弧长延拓与自然参数延拓并行使用，互为校验。

两类族的边界由庞加莱截面确定。面内族在 $y=0$ 截面上投影 $(x,\dot x)$，族成员呈壳状曲线簇，延拓在 6/17 共振附近终止，截面上以三倍周期轨道 P3DRO 为宽松意义上的边界。垂直族在截面上投影 $(x,\dot z,z)$，边界为四倍周期轨道 P4DRO。在雅可比常数 $C=2.93052$ 下，数值积分 2000 圈确认 P3DRO 与 P4DRO 分别是两类族的几何边界。P4DRO 只在能量接近该值时成立，垂直中心流形相位接近 1/5 或 1/6 时，边界可能换为其他共振 DRO \cite{wangFamily212024}。

稳定性按环面的 Floquet 乘子判定。二维环面在自治系统中有两对乘子等于 1，剩余一对为模 1 的共轭复根，对应中心方向，两类族因此长期稳定。族在截面上的展布范围见[轨迹截面宽度](/glossary/orbits/trajectory-section-width/)，截面的构造见[庞加莱截面](/glossary/dynamics/libration-point-orbits/poincare-section/)。

## 星历模型下的实现

星历模型下没有严格闭合的解，拟周期 DRO 由分段轨迹拼接求得。在轨道上取拼接点，先做第一层修正保证位置连续，允许段间速度跳变，再做第二层修正调整拼接点位置与飞行时间以消除速度不连续，两层交替迭代直到速度不连续小于阈值 \cite{chenCalculatingQuasiperiodicDistant2024}。方法本身见[两级微分修正](/glossary/dynamics/numerical-methods/two-level-differential-correction/)。

拼接点通常按等时间间隔取，DRO 状态随振幅变化大，等间隔对多数轨道并非最优。陈昱桔等用差分进化先搜索拼接点位置，再执行两级修正。期刊算例为 15 个周期约一年、60 个拼接点，自适应方法耗时 623.01 s、轨道闭合差距 40,462.98 km，传统等时间间隔方法耗时 1,629.87 s、差距 50,323.93 km。单周期约 25 天的算例中，自适应方法耗时 23.65 s、差距 15,321.01 km，传统方法为 24.93 s 与 16,172.74 km \cite{chenCalculatingQuasiperiodicDistant2024}。

陈昱桔的学位论文另给 24 个周期约一年、每周期 4 个拼接点共 96 个的算例，自适应方法耗时 1,366.46 s、闭合差距 26,143.21 km，传统方法耗时 1,875.05 s、差距 39,974.56 km。两套算例的拼接点数与时长不同，引用时不可互相替换 \cite{ChenYuJieMianXiangDiYueKongJianTaiShiGanZhiDeDROGuiDaoSheJiYuKongZhiYanJiu2024}。

## 黏附区转移

黏附区是稳定区外缘由同宿缠结与瓣状结构支配的区域，进入其中的轨道寿命远超 Lyapunov 时间。Scott 与 Spencer 在日地系把地月合并为次主天体，稳定区边界为 Hénon g3 族的三倍周期不稳定轨道，其流形形成瓣状结构，控制进出黏附区的输运 \cite{scottTransfersStickyDistant2010}。

转移分两步。单脉冲从 200 km 圆停泊轨道出发，沿 F5 转移族进入瓣内，滑行若干年后在一次穿越 x 轴时施加小脉冲稳定入轨，目标是稳定拟周期 DRO。雅可比常数 1.4997 的算例在滑行 2.6 年后用约 8 m/s 稳定，1.4990 的算例滑行 5.8 年后用 18.7 m/s 稳定，相对直接注入 SPDRO 分别省 82% 与 85% 的速度增量。任务接受拟周期轨道而非严格周期轨道时，这是低成本进入途径。地月系的对应对象与 P3DRO 输运见[黏附区](/glossary/dynamics/libration-point-orbits/sticky-region/)，两者系统不同，结论不可直接搬用。

## 相关概念

- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [不变环面与准周期轨道（Invariant Torus & Quasi-Periodic Tori）](/glossary/fundamentals/invariant-torus/)
- [轨迹截面宽度（Trajectory Section Width）](/glossary/orbits/trajectory-section-width/)
- [庞加莱截面（Poincaré Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [黏附区（Sticky Region）](/glossary/dynamics/libration-point-orbits/sticky-region/)
- [GMOS 算法（GMOS Algorithm）](/glossary/dynamics/foundations/gmos-algorithm/)
- [两级微分修正（Two-Level Differential Correction）](/glossary/dynamics/numerical-methods/two-level-differential-correction/)
- [准周期轨道（Quasi-Periodic Orbit, QPO）](/glossary/orbits/qpo/)
