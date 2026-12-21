---
title: 双层星间链路（Dual-Layer Inter-Satellite Link）
description: 混合星座中建立的二层星间网络：第一层连接NRHO与DRO卫星实现月球近域自主导航。第二层连接NRHO/DRO卫星与BDS GEO/IGSO卫星，提供地球参考框架并增强系统可观测性。
keywords: 双层星间链路, Dual-Layer Inter-Satellite Link, Dual-layer ISL, 导航, 定轨, GNSS, 卡尔曼滤波
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 双层星间链路（Dual-Layer Inter-Satellite Link）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 双层星间链路详解 | 术语定义
  description: 混合星座中建立的二层星间网络：第一层连接NRHO与DRO卫星实现月球近域自主导航。第二层连接NRHO/DRO卫星与BDS GEO/IGSO卫星，提供地球参考框架并增强系统可观测性。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 双层星间链路详解 | 术语定义
  description: 混合星座中建立的二层星间网络：第一层连接NRHO与DRO卫星实现月球近域自主导航。第二层连接NRHO/DRO卫星与BDS GEO/IGSO卫星，提供地球参考框架并增强系统可观测性。
  image: /logo.png
permalink: /glossary/navigation/dual-layer-isl/
---

# 双层星间链路（Dual-Layer Inter-Satellite Link）

## 定义

双层星间链路是混合导航星座中的两层星间网络：第一层连接近直线晕轨道（NRHO）与远距离逆行轨道（DRO）上的导航星，实现月球近域的自主导航。第二层把这些地月导航星与北斗的地球静止轨道（GEO）与倾斜地球同步轨道（IGSO）卫星连接起来，提供地球参考框架并增强系统可观测性 \cite{chenAutonomousNavigationMethods2026}。

## 物理机制与工程价值

只用第一层链路时，星间测距确定的是地月导航星座内部的相对几何，星座整体相对地心参考架的朝向和钟差要靠动力学不对称性慢慢估计，可观测性弱、收敛慢。第二层链路把北斗 GEO/IGSO 卫星作为锚点引入：这些卫星的轨道和钟差由北斗地面段维持在地球参考框架和北斗时下，地月导航星与它们之间的长基线测距把地月星座与地球参考框架直接联系起来，既能传递时间，又能确定星座相对地心系的绝对位置。长基线还与第一层的视线方向形成互补，改善了观测几何和精度衰减因子。两层链路的数据在星上滤波器中联合处理，第一层保证月球附近用户的短期自主定位和星座自主定轨，第二层负责长期基准的维持。工程上要考虑的问题包括：GEO/IGSO 卫星天线主瓣指向地球，地月距离上的信号要依赖旁瓣或专门链路，链路预算紧张。月球遮挡和日地月几何会造成链路中断，需要按可见性调度。各层链路的测量噪声和钟差模型误差在联合滤波中相互影响，要合理分配权重。

## 相关概念

- [自主定轨（Autonomous Orbit Determination）](/glossary/navigation/aod/)
- [月球全球定位系统（Lunar Global Positioning System, LGPS）](/glossary/navigation/lgps/)
- [精度衰减因子（Dilution of Precision, DOP）](/glossary/navigation/dilution-of-precision/)
- 方向余弦矩阵（Direction Cosine Matrix）
- [星间测距（Inter-Satellite Ranging）](/glossary/navigation/inter-satellite-ranging/)
- [地月平动点轨道星座（LPO Constellation）](/glossary/navigation/lpo-constellation/)
- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
