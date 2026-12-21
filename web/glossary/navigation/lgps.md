---
title: 月球全球定位系统（Lunar Global Positioning System, LGPS）
description: 部署于地月空间平动点轨道或月球周围轨道的导航卫星星座，为月面用户提供测距和定位信息，目标是实现月球全球尤其是极区和背面的持续覆盖。类比地球GPS，服务于未来月球探测与开发任务。
keywords: 月球全球定位系统, Lunar Global Positioning System, LGPS, LGPS, 导航, 定轨, GNSS, 卡尔曼滤波
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 月球全球定位系统（Lunar Global Positioning System, LGPS）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 月球全球定位系统详解 | 术语定义
  description: 部署于地月空间平动点轨道或月球周围轨道的导航卫星星座，为月面用户提供测距和定位信息，目标是实现月球全球尤其是极区和背面的持续覆盖。类比地球GPS，服务于未来月球探测与开发任务。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 月球全球定位系统详解 | 术语定义
  description: 部署于地月空间平动点轨道或月球周围轨道的导航卫星星座，为月面用户提供测距和定位信息，目标是实现月球全球尤其是极区和背面的持续覆盖。类比地球GPS，服务于未来月球探测与开发任务。
  image: /logo.png
permalink: /glossary/navigation/lgps/
related:
  - ref: navigation/dilution-of-precision
    relation: related
---

# 月球全球定位系统（Lunar Global Positioning System, LGPS）

## 定义

月球全球定位系统是部署在地月空间平动点轨道或月球周围轨道上的导航卫星星座，向月面用户提供测距和定位信息，目标是实现包括极区和背面在内的月球全球持续覆盖。它类比地球的 GPS，服务于未来的月球探测与开发任务 \cite{JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}。

## 物理机制与工程价值

用户接收机通过测量到多颗导航星的伪距解算三维位置和自身钟差，至少需要四颗几何分布合理的可见星，导航星的位置来自星上自主定轨或地面注入的星历。月球全球定位系统的特殊之处在于轨道选择：月球背面看不到地球，地面测控和地球导航星座都不能直接服务，星座必须自身具备对背面的覆盖。近月圆轨道需要较多卫星且需频繁轨道保持，而地月平动点轨道与月球周围的特殊轨道各有所长。基于 NRHO 的星座利用其面外振幅大的特点，用少量卫星实现对极区的持续覆盖 \cite{JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}。部署在 DRO 上的环月定位星座利用 DRO 的长期稳定性，在不进行轨道保持的情况下提供全球覆盖 \cite{zhangDeploymentMethodLunar2024}。由 L1、L2 和 L3 Halo 轨道组成的星座则兼顾月面定位、授时与地月通信 \cite{contiDesignHaloOrbit2025}。工程上要权衡卫星数量、覆盖重数、几何精度衰减因子、信号功率与部署成本：平动点轨道距离月面远，信号弱、精度衰减因子大，适合作为增强或备份。近月轨道信号强但覆盖范围有限。星座的时间同步和自主定轨能力决定了能否减少对地面站的依赖。

## 相关概念

- [自主定轨（Autonomous Orbit Determination）](/glossary/navigation/aod/)
- [精度衰减因子（Dilution of Precision, DOP）](/glossary/navigation/dilution-of-precision/)
- 方向余弦矩阵（Direction Cosine Matrix）
- 精密定轨（Precision Orbit Determination）
- [月球全球定位卫星星座](/glossary/navigation/lunar-global-positioning-satellite-constellation/)
- [月球全球导航卫星系统（Lunar Global Navigation Satellite System）](/glossary/navigation/lgnss/)
- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
