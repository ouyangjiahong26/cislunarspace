---
title: 引力光线偏折（Gravitational Light Deflection）
description: 广义相对论效应之一。电磁信号经过大质量天体附近时，引力场使信号传播路径发生弯曲，导致实际传输距离大于直线距离。在地月空间单程测距建模中，需考虑太阳、地球、月球等天体引起的引力偏折修正。
keywords: 引力光线偏折, Gravitational Light Deflection, 三体问题, 坐标系, 积分
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 引力光线偏折（Gravitational Light Deflection）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 引力光线偏折详解 | 术语定义
  description: 广义相对论效应之一。电磁信号经过大质量天体附近时，引力场使信号传播路径发生弯曲，导致实际传输距离大于直线距离。在地月空间单程测距建模中，需考虑太阳、地球、月球等天体引起的引力偏折修正。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 引力光线偏折详解 | 术语定义
  description: 广义相对论效应之一。电磁信号经过大质量天体附近时，引力场使信号传播路径发生弯曲，导致实际传输距离大于直线距离。在地月空间单程测距建模中，需考虑太阳、地球、月球等天体引起的引力偏折修正。
  image: /logo.png
permalink: /glossary/fundamentals/gravitational-light-deflection/
---

# 引力光线偏折（Gravitational Light Deflection）

## 定义

引力光线偏折是广义相对论效应之一：电磁信号经过大质量天体附近时，引力场使信号传播路径向天体方向弯曲，实际传播路径比连接发射端与接收端的直线更长，到达方向也发生偏移。在地月空间单程测距建模中，需要考虑太阳、地球、月球等天体引起的引力偏折修正 \cite{CaoJianFengDiYueKongJianDanChengCeLiangGuanCeJianMoYuSuanFaShiXian2025a}。

## 物理机制与工程价值

在弱场近似下，光线经过质量为 M 的天体、碰撞参数为 b 时，偏折角正比于 (1+γ) GM/(c² b)，γ 为后牛顿参数，广义相对论下太阳边缘的偏折约为 1.75 角秒。偏折在几何上带来两个后果：光程比直线距离多出一段，表现为传播时间延迟。接收端看到的信号来向与发射端的几何方向不一致，影响测角观测。地球和月球的偏折角远小于太阳，但信号路径离它们更近，各项改正量都随路径与天体的距离和夹角变化，路径靠近太阳方向时太阳项急剧增大。单程测距只有接收端记录时刻，钟差和光行时都要靠模型计算，光行时迭代中必须把引力偏折引起的额外路径算进去，否则改正误差会直接进入测距残差并被轨道参数吸收。地月空间单程测量观测模型的实现一般按国际地球自转服务规范的思路分别计算各天体的偏折改正，再叠加到几何光程上。时空参考系的理论给出了这些改正的推导与适用条件 \cite{michaelsoffelShiKongCanKaoXi2015}。

## 相关概念

- 轨道力学（Orbital Mechanics）
- 坐标系（Coordinate Frame）
- 积分（Integration）
- [引力时延（Gravitational Delay）](/glossary/observation/gravitational-delay/)
- [后牛顿参数（Post-Newtonian Parameter, gamma）](/glossary/fundamentals/gamma/)
- [星间测距（Inter-Satellite Ranging）](/glossary/navigation/inter-satellite-ranging/)
