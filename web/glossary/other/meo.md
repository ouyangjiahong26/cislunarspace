---
title: 中地球轨道（Medium Earth Orbit, MEO）
description: 轨道高度介于低地球轨道与地球静止轨道之间的绕地轨道，是导航卫星星座的主要运行区带。覆盖高度范围、动力学特征、辐射环境，以及它在地月空间导航与转移中的角色。
keywords: 中地球轨道, Medium Earth Orbit, MEO, 导航卫星, GNSS, 范艾伦辐射带, 地球轨道, 地月转移
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 中地球轨道（Medium Earth Orbit, MEO）
  desc: 介于低地球轨道与地球静止轨道之间的绕地轨道，导航卫星星座的主要运行区带。
  image: /logo.png
og:
  title: 中地球轨道（Medium Earth Orbit, MEO）详解 | 术语定义
  description: 中地球轨道的定义、高度范围、动力学特征与辐射环境，以及它在地月空间导航与转移中的角色。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 中地球轨道（Medium Earth Orbit, MEO）详解 | 术语定义
  description: 中地球轨道的定义、高度范围、动力学特征与辐射环境，以及它在地月空间导航与转移中的角色。
  image: /logo.png
permalink: /glossary/other/meo/
aliases:
  - 中地球轨道
  - Medium Earth Orbit
  - MEO
  - 中轨道
related:
  - ref: other/leo
    relation: related
  - ref: other/geo
    relation: related
  - ref: fundamentals/orbital-perturbations
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: navigation/gnss-sidelobe-signal-navigation
    relation: related
  - ref: other/heo
    relation: related
---

# 中地球轨道（Medium Earth Orbit, MEO）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

中地球轨道（Medium Earth Orbit, MEO）是轨道高度介于低地球轨道（LEO）与地球静止轨道（GEO）之间的绕地球轨道，通常取地面高度 2000 km 至 35786 km。高度下界取 LEO 的上界，上界取 GEO 的轨道高度，因此中地球轨道没有唯一的圆轨道，而是一段连续的轨道高度带\cite{valladoFundamentalsAstrodynamicsApplications2022}。

由开普勒第三定律，中地球轨道的周期介于 LEO 的约 2 小时与 GEO 的一个恒星日之间。2000 km 高度处约 127 分钟，20000 km 高度附近约 12 小时，接近 35786 km 时趋近 24 小时。导航卫星星座普遍部署在这一区带，利用与地球自转呈简单整数比的周期实现重复的地面轨迹，便于地面测控与星座维持。

## 动力学特征

中地球轨道的动力学以地球非球形引力场为主导。J2 项引起升交点赤经进动与近地点幅角漂移，其量级显著高于大气阻力，大气阻力在这一高度已可忽略\cite{valladoFundamentalsAstrodynamicsApplications2022}。随高度增加，日月第三体引力与太阳光压相对地球中心引力的比重上升，成为定轨与长期预报不可忽略的摄动来源，见[轨道摄动](/glossary/fundamentals/orbital-perturbations/)。

中地球轨道穿越范艾伦辐射带，导航星座常用的高度主要处于外带，高能粒子辐射是卫星电子器件与太阳能电池设计的主要约束。导航星座的轨道高度与倾角选取因此需要在覆盖性能与辐射环境之间权衡。

## 在地月空间任务中的角色

中地球轨道是导航卫星星座的主要运行区带。GPS、GLONASS、Galileo、北斗的 MEO 卫星分布在这一高度，向下提供全球定位、导航与授时服务。地月空间探测器可以接收这些卫星的旁瓣信号，把地面导航系统的服务延伸到近地轨道之外，见[GNSS旁瓣信号导航（GNSS Sidelobe Signal Navigation）](/glossary/navigation/gnss-sidelobe-signal-navigation/)。

中地球轨道也是地月转移可选取的到达高度。以远距离逆行轨道（DRO）为停泊轨道的任务，其返回地球的转移可瞄准 LEO、MEO 或地球同步轨道，中地球轨道是其中一档\cite{zhangTransfersLunarDROs2021}，见[远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)。

## 相关概念

- [低地球轨道（Low Earth Orbit, LEO）](/glossary/other/leo/)
- [地球静止轨道（Geostationary Orbit, GEO）](/glossary/other/geo/)
- [高地球轨道（High Earth Orbit, HEO）](/glossary/other/heo/)
- [轨道摄动（Orbital Perturbations）](/glossary/fundamentals/orbital-perturbations/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [GNSS旁瓣信号导航（GNSS Sidelobe Signal Navigation）](/glossary/navigation/gnss-sidelobe-signal-navigation/)
