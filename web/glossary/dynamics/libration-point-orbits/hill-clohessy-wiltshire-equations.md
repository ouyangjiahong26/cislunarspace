---
title: 希尔-克洛塞-威尔特希尔方程（Clohessy-Wiltshire Equations）
description: 目标航天器位于圆参考轨道时描述追踪航天器相对运动的线性化方程，参考系取目标为原点、x 轴沿径向、z 轴沿轨道角动量、y 轴沿轨道切向，是交会对接相对运动分析与连续推力相对轨道设计的基础。
keywords: 希尔-克洛塞-威尔特希尔方程, Clohessy-Wiltshire Equations, Clohessy–Wiltshire–Hill model, Clohessy-Wiltshire-Hill model, Clohessy-Wiltshire-Hill equations, CWH model, CWH 方程, CWH 模型, CW 方程, HCW 方程, Hill-Clohessy-Wiltshire, Hill's equations, 希尔方程, 相对运动, 交会对接, 线性化方程, 编队飞行
aliases:
  - Clohessy-Wiltshire Equations
  - Clohessy-Wiltshire equations
  - CW equations
  - CW 方程
  - HCW equations
  - HCW 方程
  - Hill-Clohessy-Wiltshire equations
  - Hill–Clohessy–Wiltshire equations
  - Clohessy–Wiltshire–Hill model
  - Clohessy-Wiltshire-Hill model
  - Clohessy–Wiltshire–Hill equations
  - Clohessy-Wiltshire-Hill equations
  - CWH model
  - CWH equations
  - CWH 方程
  - CWH 模型
  - Hill's equations
  - 希尔方程
  - 希尔-克洛塞-威尔特希尔方程
author: 天疆说
date: 2026-12-10
lastUpdated: 2026-12-15
wechatShare:
  title: 希尔-克洛塞-威尔特希尔方程（Clohessy-Wiltshire Equations）
  desc: 圆参考轨道相对运动的线性化方程，交会对接分析的基础。
  image: /logo.png
og:
  title: 希尔-克洛塞-威尔特希尔方程（Clohessy-Wiltshire Equations）详解 | 术语定义
  description: 目标航天器位于圆参考轨道时描述追踪航天器相对运动的线性化方程，是交会对接相对运动分析与连续推力相对轨道设计的基础。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 希尔-克洛塞-威尔特希尔方程（Clohessy-Wiltshire Equations）详解 | 术语定义
  description: 圆参考轨道相对运动的线性化方程，交会对接分析的基础。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/hill-clohessy-wiltshire-equations/
related:
  - ref: dynamics/relative-guidance-control/spacecraft-formation-flying
    relation: related
  - ref: dynamics/libration-point-orbits/orbital-coordinate-frames
    relation: related
  - ref: dynamics/libration-point-orbits/artificial-libration-point
    relation: related
---

# 希尔-克洛塞-威尔特希尔方程（Clohessy-Wiltshire Equations）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

希尔-克洛塞-威尔特希尔方程（Clohessy-Wiltshire Equations）描述目标航天器位于圆参考轨道时，追踪航天器相对目标的运动，由 Clohessy 与 Wiltshire 于 1960 年在卫星交会末制导研究中提出\cite{clohessy1960terminal}。文献中也称希尔方程（Hill's equations）或 Hill-Clohessy-Wiltshire（HCW）方程\cite{arnotOrbitPeriodModulation2018}。

参考系取目标航天器为原点：x 轴沿中心天体指向目标的径向，z 轴沿轨道角动量方向，y 轴沿目标绕中心天体运动的轨道切向\cite{arnotOrbitPeriodModulation2018}。该线性化方程是交会对接相对运动分析的基础，也与[航天器局部轨道坐标系](/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)一族的轴定义直接对应。

## 在连续低推力相对轨道设计中的用法

Arnot 等在 HCW 框架下用位置反馈直接操作系统特征值、改变线性化相对动力学的自然频率，生成了一族稳定的相对轨道：圆相对轨道、频率调制的面外运动，以及面向在轨检查的双周期柱面相对轨迹\cite{arnotOrbitPeriodModulation2018}。同样的极简位置反馈思路延伸到圆限制性三体问题，在拉格朗日点附近生成频率调制的相对轨道族。该文的框架对比见[人工平动点](/glossary/dynamics/libration-point-orbits/artificial-libration-point/)词条\cite{arnotOrbitPeriodModulation2018}。

## 术语辨析

希尔方程这一叫法与[希尔问题](/glossary/dynamics/libration-point-orbits/hills-problem/)（Hill's problem）同名，后者是限制性三体问题的变体，与本方程是不同概念，阅读文献时按上下文区分。

## 相关概念

- [航天器编队飞行（Spacecraft Formation Flying）](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [航天器局部轨道坐标系（RSW / LVLH / VNC / Hill / Euler-Hill Frame）](/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)
- [人工平动点（Artificial Libration Point）](/glossary/dynamics/libration-point-orbits/artificial-libration-point/)
- [希尔问题（Hill's Problem）](/glossary/dynamics/libration-point-orbits/hills-problem/)
- [平均相对轨道要素（Mean Relative Orbital Elements）](/glossary/dynamics/relative-guidance-control/mean-relative-orbital-elements/)
