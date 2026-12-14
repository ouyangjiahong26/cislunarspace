---
title: 透视 n 点位姿求解（Perspective-n-Point, PnP）
description: 由 n 组 2D 图像点与已知 3D 物体点的对应关系求解相机位姿的问题与一类算法。EPnP 给出对应点数线性复杂度的高精度解法，是航天器视觉位姿估计的主流实现之一。
keywords: PnP, EPnP, Perspective-n-Point, perspective-n-point, 透视 n 点, PnP 问题, 位姿估计, 相机位姿, 关键点, 视觉导航, 航天器位姿估计
aliases:
  - PnP
  - EPnP
  - PnP 问题
  - Perspective-n-Point
  - perspective-n-point
  - 透视 n 点问题
  - EPnP 算法
  - efficient perspective-n-point
author: 天疆说
date: 2026-12-07
lastUpdated: 2026-12-07
wechatShare:
  title: 透视 n 点位姿求解（Perspective-n-Point, PnP）
  desc: 由 2D 与 3D 对应点求解相机位姿，EPnP 给出线性复杂度解法。
  image: /logo.png
og:
  title: 透视 n 点位姿求解（Perspective-n-Point, PnP）详解 | 术语定义
  description: 由 n 组 2D 图像点与已知 3D 物体点的对应关系求解相机位姿的问题与一类算法。EPnP 给出对应点数线性复杂度的高精度解法，是航天器视觉位姿估计的主流实现之一。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 透视 n 点位姿求解（Perspective-n-Point, PnP）详解 | 术语定义
  description: 由 2D 与 3D 对应点求解相机位姿，EPnP 给出线性复杂度解法。
  image: /logo.png
permalink: /glossary/navigation/pnp/
related:
  - ref: fundamentals/random-sample-consensus
    relation: related
  - ref: navigation/event-camera
    relation: related
---

# 透视 n 点位姿求解（Perspective-n-Point, PnP）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

透视 n 点（Perspective-n-Point, PnP）位姿求解是由 n 组 2D 图像点与已知 3D 物体点的对应关系求解相机位姿的问题：目标航天器表面预先选定若干 3D 位置点，视觉算法回归这些点在图像中的 2D 位置，建立 2D 与 3D 的对应关系后即可解出相机的旋转与平移。在航天应用中，求解对象通常是跟踪相机相对目标航天器的六自由度位姿\cite{jawaidEventRGBFusion2026}。

航天器位姿估计的典型两段式流程先回归 2D 关键点（直接回归或经热图回归），再用 2D 与 3D 对应关系解位姿。关键点预测不可避免地混入外点，PnP 求解通常与 RANSAC 配合。由[随机抽样一致](/glossary/fundamentals/random-sample-consensus/)（RANSAC）过滤外点并最大化内点数，内点集随后交给 PnP 算法求出最终位姿\cite{jawaidEventRGBFusion2026}。

## EPnP 解法

EPnP 是 Lepetit、Moreno-Noguer、Fua 提出的 PnP 求解算法，求解复杂度与对应点数 n 成线性关系，即 O(n)\cite{lepetitEPnP2009}。OpenCV 提供该算法的实现，是航天器位姿估计研究的常用选择：Jawaid 等 2026 年的 Event-RGB 融合位姿估计流程即采用 OpenCV 的 EPnP 实现完成最终位姿求解\cite{jawaidEventRGBFusion2026}。

该实现的行为有一个值得注意的细节。当 RANSAC 找到的内点数少于 4 时，求解器无法给出唯一结果，OpenCV 的 EPnP 实现会输出默认的零旋转与零平移，读结果时须检查该退化情形\cite{jawaidEventRGBFusion2026}。

## 相关概念

- [随机抽样一致（RANSAC）](/glossary/fundamentals/random-sample-consensus/)
- [事件相机（Event Camera）](/glossary/navigation/event-camera/)
