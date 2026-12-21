---
title: GRGM1200A 月球重力场模型（GRGM1200A Lunar Gravity Field Model）
description: NASA戈达德太空飞行中心发布的月球重力场球谐模型，最高展开至1200阶次。部分地月空间研究只截取前8阶次用于计算月球引力加速度。
keywords: GRGM1200A 月球重力场模型, GRGM1200A Lunar Gravity Field Model, GRGM1200A, 可见性, 覆盖, 光学, 观测
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: GRGM1200A 月球重力场模型（GRGM1200A Lunar Gravity Field Model）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: GRGM1200A 月球重力场模型详解 | 术语定义
  description: NASA戈达德太空飞行中心发布的月球重力场球谐模型，最高展开至1200阶次。部分地月空间研究只截取前8阶次用于计算月球引力加速度。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: GRGM1200A 月球重力场模型详解 | 术语定义
  description: NASA戈达德太空飞行中心发布的月球重力场球谐模型，最高展开至1200阶次。部分地月空间研究只截取前8阶次用于计算月球引力加速度。
  image: /logo.png
permalink: /glossary/observation/grgm1200a/
---

# GRGM1200A 月球重力场模型（GRGM1200A Lunar Gravity Field Model）

## 定义

GRGM1200A 是 NASA 戈达德太空飞行中心基于重力恢复与内部结构实验室（GRAIL）任务数据发布的月球重力场球谐模型，最高展开至 1200 阶次 \cite{goossensGlobalDegreeOrder2016}。部分地月空间研究只需要粗略的月球引力，只截取前 8 阶次用于计算月球引力加速度。

## 物理机制与工程价值

作为球谐模型，GRGM1200A 用一组归一化的斯托克斯系数描述月球引力位随纬度和经度的变化：低阶项给出月球的整体形状和扁率，奇次带谐项反映月球正面与背面以及南北半球的形状不对称，以几何中心为原点时一阶项给出质心的偏移，高阶项刻画质量瘤等局部异常。每一项随到月心距离的幂次衰减，阶数越高衰减越快，所以低阶截断在远离月球处仍能保持精度，而低月轨道和着陆段必须使用高阶项。与早期的 GRGM900C 和 JPL 的 660 阶模型相比，1200 阶次提供了更高的空间分辨率 \cite{lemoineGRGM900CDegree9002014,konoplivJPLLunarGravity2013}。

工程上 GRGM1200A 有三类用法。一是月球卫星精密定轨和低月轨道稳定性分析，高阶异常直接决定轨道的长期演化。二是评估地月空间探测器的观测性能和星座部署方案，此时月球只是摄动源之一，低阶截断即可，这就是截取 8 阶次这类用法出现的原因。三是为月球内部结构和物理天平动研究提供约束。截断阶数要在计算量与保真度之间折中，并随航天器到月面的距离调整。

## 相关概念

- [太阳会合周期（Solar Synodic Period）](/glossary/observation/tsun/)
- 覆盖时间百分比（Coverage Time Percentage, CTP）
- 表面覆盖百分比（Surface Coverage Percentage, SCP）
- [球谐引力（Spherical Harmonic Gravity）](/glossary/dynamics/perturbation-models/spherical-harmonic-gravity/)
- [GRAIL重力场模型（GRAIL Gravity Field Model）](/glossary/observation/grgm660prim/)
- [月球固体潮（Lunar Solid Tide）](/glossary/dynamics/perturbation-models/lunar-solid-tide/)
