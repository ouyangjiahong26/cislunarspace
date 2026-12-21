---
title: 引力非对称性（Gravitational Asymmetry）
description: 探测器所处位置的第三体摄动加速度与所有加速度之和的比值。是决定星间测距能否实现自主定轨的关键因素。
keywords: 引力非对称性, Gravitational Asymmetry, 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 引力非对称性（Gravitational Asymmetry）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 引力非对称性详解 | 术语定义
  description: 探测器所处位置的第三体摄动加速度与所有加速度之和的比值。是决定星间测距能否实现自主定轨的关键因素。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 引力非对称性详解 | 术语定义
  description: 探测器所处位置的第三体摄动加速度与所有加速度之和的比值。是决定星间测距能否实现自主定轨的关键因素。
  image: /logo.png
permalink: /glossary/dynamics/perturbation-models/gravitational-asymmetry/
---

# 引力非对称性（Gravitational Asymmetry）

## 定义

引力非对称性是探测器所处位置的第三体摄动加速度与所有加速度之和的比值。它衡量星间测距中动力学信息的强弱，是决定仅凭星间测距能否实现自主定轨的关键因素 \cite{HuangYongDiYueKongJianTanCeQiXingJianCeJuZiZhuDingGui2023a}。

## 物理机制与工程价值

星间测距只给出两颗航天器之间的距离，对两者共同承受的加速度不敏感：所受加速度相同时，距离变化里不含任何动力学信息。真正进入观测的是两颗航天器所受第三体摄动加速度之差在视线方向上的投影，它相对于主天体引力这个总加速度的比例决定了测距对轨道状态的敏感程度，这正是引力非对称性的含义。比值越大，测距随轨道状态的变化越明显，自主定轨的可观测性越好。比值越小，测距方程越接近秩亏，仅靠测距的定轨会漂移。

地月空间不同轨道上的非对称性差别很大：低地球轨道和低月轨道上主天体引力占绝对主导，第三体摄动相对量级很小，单靠星间测距的自主定轨难以收敛。远距离逆行轨道、平动点轨道和地月转移轨道远离主天体，地球、月球和太阳引力的相对权重相当，非对称性显著提高。星间测距自主定轨因此把轨道选取和星座构型作为首要问题，让链路两端处在非对称性差异大的位置，例如一端近地、一端近月，或用不同轨道族配对 \cite{HuangYongDiYueKongJianTanCeQiXingJianCeJuZiZhuDingGui2023a}。星间链路定轨能力的评估也以这一比值为判据之一 \cite{CaoJianFengDiYueKongJianTanCeQiXingJianLianLuDingGuiNengLiFenXi2025}。

## 相关概念

- [地心天体参考框架（Geocentric Celestial Reference Frame）](/glossary/fundamentals/inertial-reference-frames/)
- 机动重构（Maneuver Reconstruction）
- [内部频率（Inner Frequencies）](/glossary/dynamics/foundations/inner-frequencies/)
- 功能连接理论（Theory of Functional Connections）
- [星间测距（Inter-Satellite Ranging）](/glossary/navigation/inter-satellite-ranging/)
- [动力学统计定轨（Dynamics-Based Statistical Orbit Determination）](/glossary/observation/dynamics-based-statistical-orbit-determination/)
