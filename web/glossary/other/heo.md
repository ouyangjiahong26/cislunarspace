---
title: 高地球轨道（High Earth Orbit, HEO）
description: 轨道高度高于地球静止轨道的绕地轨道区带，覆盖高度判据、动力学与辐射环境、地月空间任务中的应用，并辨析 HEO 同时指大椭圆轨道的缩写歧义。
keywords: 高地球轨道, High Earth Orbit, HEO, 高轨, 地球静止轨道, 地球轨道, 范艾伦辐射带, 地月空间
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 高地球轨道（High Earth Orbit, HEO）
  desc: 高于地球静止轨道高度的绕地轨道区带，辨析高地球轨道与大椭圆轨道两种 HEO 用法。
  image: /logo.png
og:
  title: 高地球轨道（High Earth Orbit, HEO）详解 | 术语定义
  description: 高地球轨道的高度判据、动力学与辐射环境，以及它在地月空间任务中的角色。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 高地球轨道（High Earth Orbit, HEO）详解 | 术语定义
  description: 高地球轨道的高度判据、动力学与辐射环境，以及它在地月空间任务中的角色。
  image: /logo.png
permalink: /glossary/other/heo/
aliases:
  - 高地球轨道
  - High Earth Orbit
  - HEO
related:
  - ref: other/leo
    relation: related
  - ref: other/meo
    relation: related
  - ref: other/geo
    relation: related
  - ref: fundamentals/orbital-perturbations
    relation: related
---

# 高地球轨道（High Earth Orbit, HEO）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

高地球轨道（High Earth Orbit, HEO）指轨道高度高于地球静止轨道（GEO）的绕地轨道区带。GEO 的轨道高度约 35786 km，常用作 HEO 的高度下界\cite{valladoFundamentalsAstrodynamicsApplications2022}。不同来源的边界取法不完全一致，有的按近圆轨道高度划分，有的按远地点高度划分，后者允许近地点低于 GEO 高度。GEO 本身位于这一边界上，通常作为独立区带讨论。

对近圆轨道，轨道高度高于 GEO 意味着半长轴大于约 42164 km，对应的轨道周期长于一个恒星日（约 23 小时 56 分 4 秒）。这是近圆 HEO 与 GEO 的分界。高地球轨道没有统一的上界，轨道高度接近月球轨道时，月球与太阳的第三体作用成为主导，通常转入地月空间轨道的讨论。缩写 HEO 在文献中也常指大椭圆轨道（Highly Elliptical Orbit），也有文献译作高椭圆轨道，两者的区别见下文缩写歧义一节。

## 缩写歧义

HEO 在文献中还有另一种展开，即大椭圆轨道（Highly Elliptical Orbit），也有文献译作高椭圆轨道。这一用法按轨道形状划分，指偏心率较高的椭圆轨道，典型例子是莫尼亚轨道（Molniya Orbit）与冻原轨道（Tundra Orbit）。莫尼亚轨道的周期约 12 小时，倾角约 63.4 度，远地点位于北半球高纬上空，用于高纬地区的通信与覆盖。冻原轨道的周期约一个恒星日，同样采用约 63.4 度的临界倾角\cite{valladoFundamentalsAstrodynamicsApplications2022}。

高地球轨道按高度划分，不要求偏心率高，近圆轨道也可以属于高地球轨道。大椭圆轨道按形状划分，近地点可以低至近地轨道高度。两者共用缩写 HEO，阅读文献时需要按上下文判断所指。地月空间导航增强研究中的 HEO 星座，其 HEO 指大椭圆轨道\cite{CuiZhiYingJiYuHEOXingZuoZengQiangDeDiYueKongJianBeiDouGNSSDingWeiXingNengFenXi2025}，地月空间共振轨道研究中的 HEO 也按大椭圆轨道定义\cite{PengChaoDiYueKongJianDROYuHEO3121GongZhenGuiDaoYanTuoQiuJieJiQiWenDingXingFenXi2018}。

## 动力学与环境

随着轨道高度增加，地球非球形引力场的高阶项迅速衰减，J2 等摄动的绝对量级下降。日月第三体引力与太阳光压相对地球中心引力的比重上升，成为定轨与长期预报不可忽略的摄动来源\cite{valladoFundamentalsAstrodynamicsApplications2022}，见[轨道摄动](/glossary/fundamentals/orbital-perturbations/)。在 GEO 高度附近，日月引力引起轨道倾角长期漂移，地球田谐项引起经度漂移，地球同步轨道上的卫星需要南北与东西方向的定点保持。

高地球轨道的低段穿越外范艾伦辐射带，高能电子环境是航天器电子器件与太阳能电池设计的主要约束之一，外辐射带的动态变化还带来深层充电风险\cite{brunetImprovingElectronRadiation2023}。轨道周期长，单圈的地影时间与地面可见弧段通常都长于近地轨道，测控覆盖、热环境与电源分系统需要按长周期任务设计。高地球轨道上的静电扰动还会影响近距离操作与相对运动\cite{wilsonImpactElectrostaticPerturbations2021}。

## 在地月空间任务中的角色

高地球轨道是地球轨道中靠近地月空间的一段，轨道能量高于近地轨道，是连接两片区域的高轨平台。天基光学观测是典型应用。高轨平台可以对地月空间进行长时间观测，跟踪 L2 近直线晕轨道等暗弱目标。Thornton 等评估了 GEO 与 HEO 光学传感器对地月空间暗弱目标的跟踪可用率，给出了观测星座构型、月球规避角与目标信噪比之间的关系\cite{darrenthorntonDimCislunarTarget2022}。

大椭圆轨道星座可以利用远地点附近的长驻留时间，增强北斗与 GNSS 信号在地月转移轨道和月面场景中的可见性与几何构型\cite{CuiZhiYingJiYuHEOXingZuoZengQiangDeDiYueKongJianBeiDouGNSSDingWeiXingNengFenXi2025}。这类星座属于上一节辨析的大椭圆轨道，与高地球轨道的高度区带不同。

高地球轨道与地月空间相邻，是地月转移设计中需要考虑的高能出发区带。轨道能量随高度增加，高度更高的高地球轨道具有更高的转移能量，但出发条件、测控可见性与辐射环境需要一并权衡。

## 相关概念

- [低地球轨道（Low Earth Orbit, LEO）](/glossary/other/leo/)
- [中地球轨道（Medium Earth Orbit, MEO）](/glossary/other/meo/)
- [地球静止轨道（Geostationary Orbit, GEO）](/glossary/other/geo/)
- [轨道摄动（Orbital Perturbations）](/glossary/fundamentals/orbital-perturbations/)
