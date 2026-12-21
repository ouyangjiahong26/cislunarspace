---
title: 月球高纬度区域（Lunar High-Latitude Region）
description: 月球纬度绝对值较大的区域（通常指极区附近），是传统近月圆轨道覆盖最薄弱、定位精度最差的地带。NRHO因其大z方向振幅，对该区域的覆盖能力优于Halo轨道和近月圆轨道。
keywords: 月球高纬度区域, Lunar High-Latitude Region, 自主导航, 轨道确定, 星间测距
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 月球高纬度区域（Lunar High-Latitude Region）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 月球高纬度区域详解 | 术语定义
  description: 月球纬度绝对值较大的区域（通常指极区附近），是传统近月圆轨道覆盖最薄弱、定位精度最差的地带。NRHO因其大z方向振幅，对该区域的覆盖能力优于Halo轨道和近月圆轨道。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 月球高纬度区域详解 | 术语定义
  description: 月球纬度绝对值较大的区域（通常指极区附近），是传统近月圆轨道覆盖最薄弱、定位精度最差的地带。NRHO因其大z方向振幅，对该区域的覆盖能力优于Halo轨道和近月圆轨道。
  image: /logo.png
permalink: /glossary/navigation/lunar-high-latitude-region/
related:
  - ref: navigation/doppler-velocity-measurement
    relation: related
---

# 月球高纬度区域（Lunar High-Latitude Region）

## 定义

月球高纬度区域指月球纬度绝对值较大的区域，通常指极区附近。它是传统近月圆轨道覆盖最薄弱、定位精度最差的地带。近直线晕轨道（NRHO）因为面外振幅大，对该区域的覆盖能力优于 Halo 轨道和近月圆轨道 \cite{JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}。

## 物理机制与工程价值

月面用户能被导航星服务的前提是导航星在用户地平线以上且有足够的仰角，定位精度取决于多颗可见星相对用户的分布。倾角不高的低月圆轨道卫星大部分时间在月赤道附近上空飞行，极区用户看到的卫星仰角很低甚至不可见，可见星少且集中在同一方向，几何精度衰减因子大。Halo 轨道的面外振幅有限，对极区的覆盖优于低月轨道但仍不能长期保持高仰角。NRHO 的轨道面几乎垂直于地月连线，面外振幅大，航天器在近月点附近从月球北极或南极上空以高仰角掠过，使极区用户在大部分时间能看到高仰角的卫星，覆盖率和定位几何都明显改善。基于 NRHO 的月球全球定位系统星座研究正是利用这一特点，用少量 NRHO 卫星实现对极区的持续覆盖 \cite{JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}。覆盖特性的比较也表明，Halo 轨道对南北极覆盖好而对赤道地区覆盖差，DRO 则相反 \cite{gao2020coverage}，因此高纬度区域的导航星座通常以 NRHO 或 Halo 轨道为骨架，再用其他轨道补足中低纬度。

## 相关概念

- [联络导航（Liaison Navigation）](/glossary/navigation/liaison-navigation/)
- [秩亏（Deficient Rank）](/glossary/navigation/deficient-rank/)
- [多普勒测速（Doppler Velocity Measurement）](/glossary/navigation/doppler-velocity-measurement/)
- 天文测角量（Astronometric Angle Measurement）
- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [月球全球定位系统（Lunar Global Positioning System, LGPS）](/glossary/navigation/lgps/)
- [月面覆盖评估（Lunar Surface Coverage Assessment）](/glossary/observation/lunar-surface-coverage-assessment/)
