---
title: 地球返回轨道（Earth-Return Orbit）
description: Hénon在Hill修改的三体问题中发现的一类不稳定周期轨道族（a族）。航天器沿ERO周期性地接近并远离地球，当轨道继续延伸至L1点附近时，退化为简单的准椭圆HLO。ERO的半程路径可作为从LEO到DRO转移轨道的一部分，是Ocampo经典转移方法的基础。
keywords: 地球返回轨道, Earth-Return Orbit, ERO, orbits
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 地球返回轨道（Earth-Return Orbit）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 地球返回轨道详解 | 术语定义
  description: Hénon在Hill修改的三体问题中发现的一类不稳定周期轨道族（a族）。航天器沿ERO周期性地接近并远离地球，当轨道继续延伸至L1点附近时，退化为简单的准椭圆HLO。ERO的半程路径可作为从LEO到DRO转移轨道的一部分，是Ocampo经典转移方法的基础。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 地球返回轨道详解 | 术语定义
  description: Hénon在Hill修改的三体问题中发现的一类不稳定周期轨道族（a族）。航天器沿ERO周期性地接近并远离地球，当轨道继续延伸至L1点附近时，退化为简单的准椭圆HLO。ERO的半程路径可作为从LEO到DRO转移轨道的一部分，是Ocampo经典转移方法的基础。
  image: /logo.png
permalink: /glossary/orbits/ero/
---

# 地球返回轨道（Earth-Return Orbit）

## 定义

地球返回轨道是 Hénon 在 Hill 修正的三体问题中发现的一族不稳定周期轨道，即 a 族。航天器沿 ERO 周期性地接近并远离地球，当族延伸到 L1 附近时退化为简单的准椭圆 HLO。ERO 的半程路径可作为从近地轨道到远距离逆行轨道转移的一部分，是 Ocampo 经典转移方法的基础 \cite{demeyerTransferDistantRetrograde2007}。

## 物理机制与工程价值

ERO 在旋转坐标系中是围绕地球、穿过 L1 两侧的周期轨道族，族参数是雅可比常数或近地点距离。能量越低轨道越贴近地球。随着能量升高，轨道在 L1 附近停留的时间越长，最终与 L1 的不变流形相接。由于轨道不稳定，航天器沿它运动时对相位与能量误差敏感，但也正因如此，ERO 的流形与远距离逆行轨道的流形在 L1 附近相接，半圈 ERO 可以作为从近地段进入 DRO 入轨段的桥梁 \cite{demeyerTransferDistantRetrograde2007}。

经典转移方法把近地轨道到 DRO 的转移拆成三段：从近地轨道脉冲进入一段 ERO 弧，沿半圈 ERO 到达远离地球处，再用一次脉冲与 DRO 的稳定流形相接。Demeyer 与 Gurfil 用流形理论替代拼接圆锥曲线给出同类转移。工程意义在于三段都有解析或半解析的结构，便于参数化扫描和窗口搜索。限制是不稳定轨道上入轨精度要求高。

## 相关概念

- 地月转移窗口（Earth-Moon Transfer Window）
- 近月轨道（Lunar Orbit）
- [Hénon f族轨道（Hénon f-Family Orbits）](/glossary/dynamics/libration-point-orbits/hnon-f-family-orbits/)
- [流形连接（Manifold Connection）](/glossary/orbits/manifold-connection/)
- [地月转移轨道（Earth-Moon Transfer Orbit）](/glossary/orbits/earth-moon-transfer-orbit/)
