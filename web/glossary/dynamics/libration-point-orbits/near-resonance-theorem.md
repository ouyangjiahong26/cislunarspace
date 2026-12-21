---
title: 共振定理（Near Resonance Theorem）
description: 将刘维尔定理和哈特曼定理推广到近共振情况的理论，证明了中心流形的存在及其与稳定、不稳定流形的相互作用。
keywords: 共振定理, Near Resonance Theorem, , 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 共振定理（Near Resonance Theorem）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 共振定理详解 | 术语定义
  description: 将刘维尔定理和哈特曼定理推广到近共振情况的理论，证明了中心流形的存在及其与稳定、不稳定流形的相互作用。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 共振定理详解 | 术语定义
  description: 将刘维尔定理和哈特曼定理推广到近共振情况的理论，证明了中心流形的存在及其与稳定、不稳定流形的相互作用。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/near-resonance-theorem/
---

# 共振定理（Near Resonance Theorem）

## 定义

共振定理是把刘维尔定理和哈特曼定理推广到近共振情况的理论，它证明了在频率接近通约的条件下中心流形仍然存在，并且中心流形与稳定、不稳定流形之间的相互作用可以继续刻画 \cite{marchalThreebodyProblem1990}。

## 物理机制与工程价值

经典的中心流形约化和规范化过程通常要求特征频率满足非共振条件，即频率之间不能整数比通约。平动点附近线性化系统的平面频率与竖向频率随雅可比常数变化，在特定能量处两者之比通过有理数，例如平面 Lyapunov 轨道族在 1:1 共振处分岔出晕轨道族，这类分岔正好落在经典论证失效的点上。共振定理放宽非共振条件，说明频率足够接近通约时不变流形结构不会突然消失，只是需要把共振项纳入规范形来描述 \cite{jorbaDynamicsCenterManifold1999}。

工程上，这为在共振能量附近使用中心流形约化、Floquet 模态分析和流形拼接提供了依据：晕轨道、轴向轨道等从分岔延伸出的轨道族，其附近的转移轨道设计仍可沿用基于不变流形的工具。但共振区里不同流形之间可能出现同宿或异宿连接，轨道对初值更敏感，数值上需要延拓而不是局部线性化。

## 相关概念

- 渐近解（Asymptotic Solution）
- [近月点数据库（Perilune Database）](/glossary/dynamics/foundations/perilune-database/)
- [平动点轨道编目（Libration Point Orbit Cataloging）](/glossary/orbits/libration-point-periodic-orbit/)
- [Floquet模态法（Floquet Modal Method）](/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [中心流形与法向双曲不变流形（Center Manifold & NHIM）](/glossary/dynamics/libration-point-orbits/center-manifold/)
- [轨道共振（Orbital Resonance）](/glossary/dynamics/libration-point-orbits/orbital-resonance/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [积分不变量（Integral Invariant）](/glossary/dynamics/numerical-methods/integral-invariant/)
