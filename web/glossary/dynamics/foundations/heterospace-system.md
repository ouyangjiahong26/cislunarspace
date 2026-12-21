---
title: 异系统（Heterospace System）
description: 指由不同主天体构成的三体系统，如日地系统和地月系统，两者可分别独立描述但可借助流形拼接实现轨道关联。
keywords: 异系统, Heterospace System, 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 异系统（Heterospace System）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 异系统详解 | 术语定义
  description: 指由不同主天体构成的三体系统，如日地系统和地月系统，两者可分别独立描述但可借助流形拼接实现轨道关联。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 异系统详解 | 术语定义
  description: 指由不同主天体构成的三体系统，如日地系统和地月系统，两者可分别独立描述但可借助流形拼接实现轨道关联。
  image: /logo.png
permalink: /glossary/dynamics/foundations/heterospace-system/
---

# 异系统（Heterospace System）

## 定义

异系统指由不同主天体构成的三体系统，例如日地系统和地月系统。它们各自是一套圆型限制性三体问题，有自己的质量参数、平动点与无量纲单位，可以分别独立描述，但航天器在日地与地月空间之间的转移要靠流形拼接把两套系统的轨道关联起来 \cite{LiChenShuoJiYuRuoWenDingBianJieLiLunDeDiNengDiYueZhuanYiGuiDaoSheJi2024}。

## 物理机制与工程价值

拼接三体系统方法把日地系统 L1 或 L2 平动点轨道的不稳定流形延伸到地球附近，把地月系统平动点轨道的稳定流形也延伸到地球附近，两者在地球附近的位置和速度一致时就能连接，连接处的速度差就是机动代价。两个系统的长度和时间单位不同，拼接前要把状态从一套无量纲单位换算到另一套。日地系统的动力学时间尺度比地月系统长得多，日地流形接近地球的几天到几周内太阳方向几乎不变，所以可以把日地流形在地球附近的段当作地月系统中的稳定流形使用，两者的耦合可以用日地与地月两个圆型限制性三体问题的拼接来描述 \cite{koonHeteroclinicConnectionsPeriodic2000}，也可以用双圆或四体模型统一处理。

日地平动点航天器进入地月空间或地月航天器低成本返回地球附近时，异系统拼接提供低能路径：沿一个系统的流形离开，在地球附近做小脉冲接入另一个系统的流形，最终被月球弹道捕获或进入地月平动点轨道。设计时在两个系统中分别生成流形和庞加莱截面，在地球附近的截面上按速度差匹配并优化拼接点 \cite{canaliasComputingNaturalTransfers2008}。拼接忽略了另一个系统的引力和联合摄动，需要在四体或星历模型中微分修正，日地流形的几何关系随日地月相位变化，窗口受相位约束。

## 相关概念

- [系统平移（System Translation）](/glossary/dynamics/foundations/system-translation/)
- [不变流形](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)
- [拼接点（Patch Point）](/glossary/dynamics/foundations/patch-point/)
- [弹道捕获（Ballistic Capture）](/glossary/dynamics/foundations/ballistic-capture/)
- [惯性参考系](/glossary/fundamentals/inertial-reference-frames/)
- [运行轨道库（Operational Orbit Library）](/glossary/orbits/operational-orbit-library/)
