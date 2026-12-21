---
title: 角度-距离截面法（Angle-Distance Section Method）
description: 以角度量和距离量作为庞加莱截面坐标的方法，截面坐标不随截面倾角变化而失效，比传统坐标表示更具几何特征。
keywords: 角度-距离截面法, Angle-Distance Section Method, , 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 角度-距离截面法（Angle-Distance Section Method）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 角度-距离截面法详解 | 术语定义
  description: 以角度量和距离量作为庞加莱截面坐标的方法，截面坐标不随截面倾角变化而失效，比传统坐标表示更具几何特征。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 角度-距离截面法详解 | 术语定义
  description: 以角度量和距离量作为庞加莱截面坐标的方法，截面坐标不随截面倾角变化而失效，比传统坐标表示更具几何特征。
  image: /logo.png
permalink: /glossary/dynamics/foundations/angle-distance-section-method/
---

# 角度-距离截面法（Angle-Distance Section Method）

## 定义

角度-距离截面法是一种选取庞加莱截面坐标的方法，它用一个角度量和一个距离量来标记轨道与截面的交点，而不是用两个直角坐标分量。这样得到的截面坐标在截面倾角改变时不会失效，并且比传统坐标表示更有几何意义 \cite{LiYanJunLiYongLaGeLangRiDianDeShenKongTanCeJiShu2015}。

## 物理机制与工程价值

庞加莱截面是与相流横截的超曲面，轨道每次穿过截面的状态构成离散的庞加莱映射，平面问题里需要两个坐标来标记交点。传统做法取截面上的两个位置分量或位置与速度分量的组合，当截面倾斜或者交点靠近坐标轴的奇异方向时，这种坐标对会退化，不同倾角的截面之间也难以直接比较。改用角度和距离后，角度给出交点相对于参考方向的方位，距离给出交点到主天体或平动点的远近，两个量都不依赖截面的放置方式，交点的几何含义一目了然。

在地月低能转移的设计中，这个方法用来展示不变流形在截面上的投影、挑选流形拼接点，也用来对飞越月球附近的轨道做分类。截面放在月球附近时，角度与近月点的方位直接对应，距离与近月点月心距直接对应，便于和近月点数据库联合使用，判断一次飞越后轨道是逃逸、被捕获还是返回地球附近。

## 相关概念

- 渐近解（Asymptotic Solution）
- [近月点数据库（Perilune Database）](/glossary/dynamics/foundations/perilune-database/)
- [平动点轨道编目（Libration Point Orbit Cataloging）](/glossary/orbits/libration-point-periodic-orbit/)
- [Floquet模态法（Floquet Modal Method）](/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [庞加莱截面（Poincaré Section / Surface of Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [θ-r截面法（θ-r Section Method）](/glossary/dynamics/foundations/r-section-method/)
