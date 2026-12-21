---
title: 月球固体潮（Lunar Solid Tide）
description: 地球对月球引力导致的月球固体表面弹性形变，对月球附近轨道产生附加引力摄动，在高精度定轨中不可忽略。
keywords: 月球固体潮, Lunar Solid Tide, 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 月球固体潮（Lunar Solid Tide）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 月球固体潮详解 | 术语定义
  description: 地球对月球引力导致的月球固体表面弹性形变，对月球附近轨道产生附加引力摄动，在高精度定轨中不可忽略。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 月球固体潮详解 | 术语定义
  description: 地球对月球引力导致的月球固体表面弹性形变，对月球附近轨道产生附加引力摄动，在高精度定轨中不可忽略。
  image: /logo.png
permalink: /glossary/dynamics/perturbation-models/lunar-solid-tide/
---

# 月球固体潮（Lunar Solid Tide）

## 定义

月球固体潮是地球引潮力使月球固体本体发生的弹性形变。形变改变月球引力场的低阶位系数，对月球附近的轨道产生附加引力摄动，在月球卫星的高精度定轨和月球重力场解算中不可忽略 \cite{GaoBuXiChaoXiNengLiangHaoSanYuDiYueXiTongYanHua2020}。

## 物理机制与工程价值

月球被地球锁定在同步自转状态，月面上固定点所受的地球引潮力主体上是常量，随时间变化的部分来自月球轨道偏心率造成的地月距离变化和月球的天平动，因此月球固体潮以约一个月量级的周期缓慢变化。弹性月球的响应用勒夫数描述：二阶位勒夫数刻画形变引起的引力位变化，二阶位移勒夫数刻画表面位移。月球的二阶勒夫数比地球小得多，说明月球本体更为刚硬，其虚部对应潮汐耗散，与月球内部是否存在熔融核相关。

对月球轨道器而言，固体潮相当于在月球重力场的二阶项上叠加一个随潮汐相位缓慢变化的分量，其引力位贡献随到月心距离的三次方衰减，在低月轨道上能被观测到，在地月空间远处可以忽略。高精度定轨按带勒夫数的时变斯托克斯系数建模，与月球重力场模型的静态位系数和天平动模型一起使用，否则潮汐项会被错误地吸收到轨道初值或位系数改正中 \cite{goossensGlobalDegreeOrder2016}。在地月系统尺度上，固体潮耗散与地球潮汐一起进入系统长期演化的能量和角动量收支 \cite{GaoBuXiChaoXiNengLiangHaoSanYuDiYueXiTongYanHua2020}。

## 相关概念

- [运行轨道库（Operational Orbit Library）](/glossary/orbits/operational-orbit-library/)
- 月球自由返回轨道（Lunar Free-Return Orbit, LFO）
- 临界轨道（Critical Orbit）
- [拟周期远距离逆行轨道（Quasi-Periodic Distant Retrograde Orbit, QPDRO）](/glossary/orbits/quasi-periodic-dro/)
- [球谐引力（Spherical Harmonic Gravity）](/glossary/dynamics/perturbation-models/spherical-harmonic-gravity/)
- [GRGM1200A 月球重力场模型（GRGM1200A Lunar Gravity Field Model）](/glossary/observation/grgm1200a/)
