---
title: 随机抽样一致（RANSAC）
description: 从含粗差观测中稳健估计模型参数的迭代算法：反复抽取最小随机子集拟合模型并按一致判据划分内点与外点，取支持度最高的模型作为估计结果。是航天视觉位姿估计中过滤关键点外点的标准手段。
keywords: 随机抽样一致, RANSAC, random sample consensus, 随机采样一致, 内点, 外点, 离群点, 稳健估计, 位姿估计, 视觉导航
aliases:
  - RANSAC
  - random sample consensus
  - 随机抽样一致
  - 随机采样一致
author: 天疆说
date: 2026-12-07
lastUpdated: 2026-12-07
wechatShare:
  title: 随机抽样一致（RANSAC）
  desc: 从含粗差观测中稳健估计模型参数的迭代算法，视觉位姿估计的外点过滤标准手段。
  image: /logo.png
og:
  title: 随机抽样一致（RANSAC）详解 | 术语定义
  description: 从含粗差观测中稳健估计模型参数的迭代算法：反复抽取最小随机子集拟合模型并按一致判据划分内点与外点，取支持度最高的模型作为估计结果。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 随机抽样一致（RANSAC）详解 | 术语定义
  description: 从含粗差观测中稳健估计模型参数的迭代算法，视觉位姿估计的外点过滤标准手段。
  image: /logo.png
permalink: /glossary/fundamentals/random-sample-consensus/
related:
  - ref: navigation/batch-least-squares-differential-correction
    relation: related
  - ref: navigation/pnp
    relation: related
  - ref: navigation/event-camera
    relation: related
---

# 随机抽样一致（RANSAC）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

随机抽样一致（Random Sample Consensus, RANSAC）是 Fischler 与 Bolles 提出的稳健模型估计算法：在含粗差的观测集中反复随机抽取能确定模型参数的最小子集，用全体观测检验每个候选模型的一致性，把误差落在门限内的观测记为内点、其余记为外点，取内点数最多的模型，并用其内点集重新求解最终参数\cite{fischlerRandomSampleConsensus1981}。

算法只依赖随机采样与一致性检验，不假设粗差服从特定分布，外点比例较高时仍能给出与真实结构一致的估计\cite{fischlerRandomSampleConsensus1981}。

## 与最小二乘的关系

[批最小二乘微分修正](/glossary/navigation/batch-least-squares-differential-correction/)一类基于最小二乘的估计把全部观测一起代入，以整体残差平方和最小为目标，单个粗差即可把解拉偏。RANSAC 反其道而行：模型参数来自小样本试解，全体观测只参与一致程度投票，粗差被排除在最终估计之外\cite{fischlerRandomSampleConsensus1981,jawaidEventRGBFusion2026}。

## 在航天视觉位姿估计中的用法

航天器位姿估计求解目标航天器的六自由度位姿，即位置与姿态。典型的基于关键点的流程先回归 2D 关键点，再按 2D 与 3D 对应关系解位姿，其中 RANSAC 负责过滤关键点预测中的外点并最大化内点数，内点集随后交给 PnP 类算法求解最终位姿\cite{jawaidEventRGBFusion2026}。

Event-RGB 多传感器融合进一步扩展了 RANSAC 的输入：把 RGB 与事件两通道的关键点观测拼接后联合做一致性过滤，分光棱镜带来的光路与时间对齐使两通道观测可以合并，内点数量翻倍后再解位姿\cite{jawaidEventRGBFusion2026}。

## 相关概念

- [事件相机（Event Camera）](/glossary/navigation/event-camera/)
- [批最小二乘微分修正（Batch Least Squares Differential Correction）](/glossary/navigation/batch-least-squares-differential-correction/)
- [透视 n 点位姿求解（Perspective-n-Point, PnP）](/glossary/navigation/pnp/)
