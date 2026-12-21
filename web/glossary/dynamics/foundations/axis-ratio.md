---
title: 椭圆轴比（Axis Ratio）
description: 平动点附近椭圆轨道的半长轴与半短轴之比。在三角平动点附近，长周期运动的轴比约为16/3，短周期运动约为2。该比值决定了编队可行性和面内运动的拉伸程度。
keywords: Axis Ratio, 三体问题, 动力学分叉, 椭圆轴比, 轨道力学
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 椭圆轴比（Axis Ratio）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 椭圆轴比详解 | 术语定义
  description: 平动点附近椭圆轨道的半长轴与半短轴之比。在三角平动点附近，长周期运动的轴比约为16/3，短周期运动约为2。该比值决定了编队可行性和面内运动的拉伸程度。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 椭圆轴比详解 | 术语定义
  description: 平动点附近椭圆轨道的半长轴与半短轴之比。在三角平动点附近，长周期运动的轴比约为16/3，短周期运动约为2。该比值决定了编队可行性和面内运动的拉伸程度。
  image: /logo.png
permalink: /glossary/dynamics/foundations/axis-ratio/
---

# 椭圆轴比（Axis Ratio）

## 定义

椭圆轴比是平动点附近椭圆轨道半长轴与半短轴之比。在三角平动点附近，线性化运动分解为长周期与短周期两种椭圆运动，长周期运动的轴比约为 16/3，短周期运动约为 2 \cite{catlinEarthmoonTriangularLibration2007}。该比值决定了编队可行性和面内运动的拉伸程度。

## 物理机制与工程价值

在三角平动点处线性化运动方程，特征方程给出两个频率，分别对应短周期运动和长周期运动。每个频率的解是沿固定方向的椭圆，轴比是频率与质量参数的函数，与振幅无关。真实轨道是两种椭圆的叠加，轴比大的长周期分量使航天器沿长轴方向漂移得更远。质量参数越小时长周期频率越低，长周期椭圆的轴比越大，质量参数趋于临界值时两个频率趋于相等，线性化失去稳定。

轴比决定了平动点附近轨道的几何尺度关系。三角平动点附近的编队飞行中，两颗航天器若沿同一频率的椭圆运动，相对距离按轴比拉伸，长周期分量的轴比大，相对运动在长轴方向拉伸严重，编队构型难以在该方向保持，Catlin 与 McLaughlin 据此讨论以短周期运动为主的编队设计 \cite{catlinRelativeMotionTwo2004}。共线平动点附近面内椭圆的轴比同样由频率决定，一阶解中与振幅无关，用于把李萨如轨道和晕轨道的面内投影近似为椭圆。轴比是一阶线性化结果，振幅大时非线性项改变椭圆形状，太阳摄动与月球轨道偏心率还影响三角平动点附近的长期运动 \cite{gomezDynamicsMissionDesign2001Vol2}。

## 相关概念

- [L4（L4）](/glossary/dynamics/foundations/l4/)
- [L5（L5）](/glossary/dynamics/foundations/l5/)
- [焦点距（Focal Distance）](/glossary/dynamics/foundations/focal-distance/)
- [航天器编队飞行（Spacecraft Formation Flying）](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [李萨如轨道（Lissajous Orbit）](/glossary/orbits/lissajous-orbit/)
- [变长设计空间（Variable-Size Design Space, VSDS）](/glossary/fundamentals/variable-size-design-space/)
