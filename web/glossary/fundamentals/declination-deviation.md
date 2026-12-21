---
title: 赤纬偏差（Declination Deviation）
description: 航天器与目标天体在地心赤道惯性坐标系中赤纬之差。与赤经偏差配合使用，构成分层搜索第一层的两个终端约束条件。
keywords: 坐标系, 轨道, 物理, 天文
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 赤纬偏差（Declination Deviation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 赤纬偏差详解 | 术语定义
  description: 航天器与目标天体在地心赤道惯性坐标系中赤纬之差。与赤经偏差配合使用，构成分层搜索第一层的两个终端约束条件。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 赤纬偏差详解 | 术语定义
  description: 航天器与目标天体在地心赤道惯性坐标系中赤纬之差。与赤经偏差配合使用，构成分层搜索第一层的两个终端约束条件。
  image: /logo.png
permalink: /glossary/fundamentals/declination-deviation/
---

# 赤纬偏差（Declination Deviation）

## 定义

赤纬偏差是航天器地心位置矢量与目标天体（地月转移中为月球）地心位置矢量在地心赤道惯性坐标系中赤纬之差，表示两个方向在天球上沿赤纬方向的角距离。它与赤经偏差配合使用，构成分层搜索第一层的两个终端约束条件 \cite{GaoYuDongDiYueKongJianFeiXingGuiDaoFenCengSouSuoSheJi2006}。

## 物理机制与工程价值

赤纬偏差只依赖方向，与航天器到月球的距离无关，因此可以在二体近似下把停泊轨道出发的地心段外推到到达时刻，直接比较航天器与月球的赤纬是否一致，而不必先解边值问题。分层搜索的第一层以赤经偏差和赤纬偏差同时归零作为相遇条件，在发射时刻、飞行时间和出发方向参数构成的空间里扫描出候选。第二层再在候选附近引入近月点高度、轨道倾角等真实约束，用 Lambert 问题或微分修正得到满足要求的转移轨道。两个偏差分别对应天球上赤经和赤纬两个方向，单独衡量比只用总角距更有利于控制修正方向：赤纬偏差不为零，说明转移轨道面相对月球方向存在倾斜，需要在出发点速度方向上加面外分量，或者改选停泊轨道倾角与发射时刻。赤经偏差不为零，则对应飞行时间或出发相位需要调整。月球赤纬随它沿白道运动而变化，转移轨道能到达的赤纬又受停泊轨道倾角和出发时刻的限制，因此搜索前可以先按赤纬范围排除不可行的发射时刻。

## 相关概念

- [月心惯性坐标系（Moon-Centered Inertial Frame）](/glossary/fundamentals/inertial-reference-frames/)
- NRLMSISE-00大气模型（NRLMSISE-00 Atmospheric Model）
- [会合参考系（Synodical Reference System）](/glossary/fundamentals/synodic-frame/)
- [线性周期系统（Linear Time-Periodic System）](/glossary/fundamentals/ltp/)
- [赤经偏差（Right Ascension Deviation）](/glossary/fundamentals/right-ascension-deviation/)
- [地月转移轨道设计要素（Cislunar Transfer Design Elements）](/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
- [地月转移轨道（Earth-Moon Transfer Orbit）](/glossary/orbits/earth-moon-transfer-orbit/)
