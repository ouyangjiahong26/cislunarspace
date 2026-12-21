---
title: 相位引力辅助（Phasing Flyby）
description: 利用天体引力进行多次飞越以调整轨道相位的策略。在高雅可比常数（低能量）的地月转移中，相位引力辅助是连接地球和月球的主要手段之一。飞越对象可以是地球或月球，通过多次近旁通过逐步改变轨道形状。
keywords: 相位引力辅助, Phasing Flyby, 轨道动力学, 多体问题, 摄动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 相位引力辅助（Phasing Flyby）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 相位引力辅助详解 | 术语定义
  description: 利用天体引力进行多次飞越以调整轨道相位的策略。在高雅可比常数（低能量）的地月转移中，相位引力辅助是连接地球和月球的主要手段之一。飞越对象可以是地球或月球，通过多次近旁通过逐步改变轨道形状。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 相位引力辅助详解 | 术语定义
  description: 利用天体引力进行多次飞越以调整轨道相位的策略。在高雅可比常数（低能量）的地月转移中，相位引力辅助是连接地球和月球的主要手段之一。飞越对象可以是地球或月球，通过多次近旁通过逐步改变轨道形状。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/phasing-flyby/
---

# 相位引力辅助（Phasing Flyby）

## 定义

相位引力辅助是利用天体引力进行一次或多次近旁飞越来调整轨道相位的策略。在雅可比常数较高、能量较低的地月转移中，它是连接地球和月球的主要手段之一：飞越对象可以是地球或月球，通过多次近旁通过逐步改变轨道周期和形状，使航天器在合适的时刻与月球会合 \cite{andersonSurveyBallisticTransfers2012}。

## 物理机制与工程价值

低能转移的航天器相对月球的速度很小，飞越时月球引力对其地心轨道能量的改变有限，但足以改变轨道周期。周期改变累积几圈后，航天器回到月球附近的时刻被推前或推后，这正是相位一词的含义。设计上以飞越时的近月点高度和 B 平面角为搜索量，向前、向后积分检查飞越前后的轨道段是否满足出发与到达约束，多次飞越则把各段按飞越点拼接 \cite{gonzalez-franquesaMultilunarflybyTrajectoriesUsing2021}。

工程上，相位引力辅助无需额外脉冲就能把一段低能地球出发段接到月球捕获段，并可在到达前调整近月点位置与轨道倾角。代价是飞行时间成倍增加、发射窗口对日地月相位更敏感，飞越点附近的误差又被放大，对导航精度要求高。在弹道月球着陆转移的调研中，这类飞越被用来把低能转移与所需的月面到达条件连接起来 \cite{andersonSurveyBallisticTransfers2012}。

## 相关概念

- 月球飞越法（Lunar Fly-by Method）
- 最大能量逃逸轨迹（Maximum-Energy Escape Trajectory）
- [后向月球借力（Backward Lunar Gravity Assist）](/glossary/dynamics/perturbation-models/solar-perturbation-lga/)
- [月球飞越与月球引力辅助（Lunar Flyby and Lunar Gravity Assist）](/glossary/dynamics/perturbation-models/lunar-flyby/)
- [借力转移（Gravity Assist / Swingby）](/glossary/orbits/gravity-assist-swingby/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)
- [弹道月球转移（Ballistic Lunar Transfer）](/glossary/orbits/ballistic-lunar-transfer/)
