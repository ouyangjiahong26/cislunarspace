---
title: 事件相机（Event Camera）
description: 异步记录像素亮度变化的神经形态视觉传感器，动态范围远高于常规 RGB 相机（文献中报 120 dB 量级），恶劣光照下仍能成像，低相对运动时信噪比下降，与 RGB 融合用于航天器位姿估计。
keywords: 事件相机, event camera, 神经形态相机, event-based sensor, 动态视觉传感器, DVS, 动态范围, 事件数据, 位姿估计, Event-RGB 融合
aliases:
  - event camera
  - event-based camera
  - 事件相机
  - 神经形态相机
  - 动态视觉传感器
  - DVS
author: 天疆说
date: 2026-12-07
lastUpdated: 2026-12-07
wechatShare:
  title: 事件相机（Event Camera）
  desc: 异步记录亮度变化的神经形态传感器，恶劣光照下仍能成像。
  image: /logo.png
og:
  title: 事件相机（Event Camera）详解 | 术语定义
  description: 异步记录像素亮度变化的神经形态视觉传感器，动态范围远高于常规 RGB 相机，恶劣光照下仍能成像，与 RGB 融合用于航天器位姿估计。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 事件相机（Event Camera）详解 | 术语定义
  description: 异步记录亮度变化的神经形态传感器，恶劣光照下仍能成像。
  image: /logo.png
permalink: /glossary/navigation/event-camera/
related:
  - ref: navigation/pnp
    relation: related
  - ref: fundamentals/random-sample-consensus
    relation: related
  - ref: navigation/contrast-maximization
    relation: related
  - ref: navigation/image-of-warped-events
    relation: related
---

# 事件相机（Event Camera）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

事件相机（Event Camera）又称神经形态相机或动态视觉传感器，其像素各自异步工作，检测并记录亮度变化而不是按固定帧率输出整幅图像\cite{jawaidEventRGBFusion2026}。传感器的动态范围远高于常规 RGB 相机，文献中报告约 120 dB 对 50 dB 的量级差异，Lichtsteiner 等提出的第一代异步时间对比传感器即达到 120 dB 动态范围与微秒级延迟\cite{jawaidEventRGBFusion2026,lichtsteinerLatency2008}。

高动态范围使事件相机在恶劣光照下仍能分辨场景结构：强光直射造成的眩光、过曝、光晕与镜头眩光会把常规 RGB 相机的像素削顶或遮挡目标，而事件相机能给出被遮挡目标的结构轮廓。代价是空间分辨率较低，且在相对运动较低时亮度变化少，事件信号的信噪比固有地下降，影响位姿估计精度\cite{jawaidEventRGBFusion2026}。

## 与 RGB 相机的融合

两类传感器互补。RGB 相机分辨率高、算法生态成熟，但受恶劣光照影响大。事件相机抗恶劣光照，却在低相对运动时退化。融合的工程要点是两条光路的对齐，Jawaid 等用分光棱镜把 RGB 相机与事件相机的视点精确对齐，实现光路与时间上的同步采集\cite{jawaidEventRGBFusion2026}。

在位姿估计管线中，两通道的关键点观测拼接后由[随机抽样一致](/glossary/fundamentals/random-sample-consensus/)（RANSAC）联合过滤外点，内点交给[透视 n 点位姿求解](/glossary/navigation/pnp/)（PnP）解出最终位姿，另以不确定性估计检测某一通道失效的极端条件\cite{jawaidEventRGBFusion2026}。

## 相关概念

- [透视 n 点位姿求解（Perspective-n-Point, PnP）](/glossary/navigation/pnp/)
- [随机抽样一致（RANSAC）](/glossary/fundamentals/random-sample-consensus/)
- [对比度最大化（Contrast Maximization, CMax）](/glossary/navigation/contrast-maximization/)
- [扭曲事件图像（Image of Warped Events, IWE）](/glossary/navigation/image-of-warped-events/)
