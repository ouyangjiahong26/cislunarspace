---
title: 赤经偏差（Right Ascension Deviation）
description: 航天器与目标天体在地心赤道惯性坐标系中赤经之差。分层搜索第一层用赤经偏差和赤纬偏差接近零作为相遇条件，确保地月转移轨道瞄准月球方向。
keywords: 赤经偏差, Right Ascension Deviation, , 基础理论, 轨道力学, 摄动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 赤经偏差（Right Ascension Deviation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 赤经偏差详解 | 术语定义
  description: 航天器与目标天体在地心赤道惯性坐标系中赤经之差。分层搜索第一层用赤经偏差和赤纬偏差接近零作为相遇条件，确保地月转移轨道瞄准月球方向。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 赤经偏差详解 | 术语定义
  description: 航天器与目标天体在地心赤道惯性坐标系中赤经之差。分层搜索第一层用赤经偏差和赤纬偏差接近零作为相遇条件，确保地月转移轨道瞄准月球方向。
  image: /logo.png
permalink: /glossary/fundamentals/right-ascension-deviation/
---

# 赤经偏差（Right Ascension Deviation）

## 定义

赤经偏差是航天器地心位置矢量与目标天体（地月转移中通常是月球）地心位置矢量在地心赤道惯性坐标系中赤经之差，表示两个方向沿赤经方向的角距离。分层搜索的第一层以赤经偏差与赤纬偏差同时接近零作为相遇条件，保证地月转移轨道瞄准月球方向 \cite{GaoYuDongDiYueKongJianFeiXingGuiDaoFenCengSouSuoSheJi2006}。

## 物理机制与工程价值

赤经偏差只与方向有关，与航天器到月球的距离无关，它把航天器与月球是否处于同一视线这个几何问题从距离和速度约束中分离出来。分层搜索的第一层在二体假设下把从停泊轨道出发的地心段外推到预定到达时刻，只比较航天器与月球的赤经和赤纬，两个偏差都归零即认为航天器将飞向月心方向，由此快速筛出候选。第二层再在候选附近用 Lambert 问题或微分修正满足近月点高度、轨道倾角等真实约束，并在更高精度的模型中校正。月球赤经随时间变化，赤经偏差天然是到达时刻的函数，发射窗口搜索因此可归结为对少量参数的扫描。赤经沿天球赤道量度，换算成真实角距离要乘以赤纬的余弦，所以两个偏差分开判断比只用总角距更便于控制修正方向。

## 相关概念

- [微分修正法（Differential Correction Method）](/glossary/dynamics/numerical-methods/differential-correction/)
- 拉瓦尔喷管（Laval Nozzle）
- [拉格朗日点（Lagrange Point）](/glossary/dynamics/libration-point-orbits/libration-point/)
- 轨道根数（Orbital Elements）
- [赤纬偏差（Declination Deviation）](/glossary/fundamentals/declination-deviation/)
- [兰伯特问题（Lambert's Problem）](/glossary/fundamentals/lamberts-problem/)
- [发射窗口（Launch Window）](/glossary/fundamentals/launch-window/)
- [地月转移轨道设计要素（Cislunar Transfer Design Elements）](/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
