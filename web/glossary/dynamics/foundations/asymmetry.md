---
title: 非对称度（Asymmetry）
description: 引力非对称性的量化指标，定义为第三体摄动加速度大小与所有加速度大小之和的比值，取值范围0到1，值越大表示引力非对称性越强。
keywords: 非对称度, Asymmetry, 动力学, 控制, 优化, 稳定性分析
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 非对称度（Asymmetry）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 非对称度（Asymmetry）详解 | 术语定义
  description: 引力非对称性的量化指标，定义为第三体摄动加速度大小与所有加速度大小之和的比值，取值范围0到1，值越大表示引力非对称性越强。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 非对称度（Asymmetry）详解 | 术语定义
  description: 引力非对称性的量化指标，定义为第三体摄动加速度大小与所有加速度大小之和的比值，取值范围0到1，值越大表示引力非对称性越强。
  image: /logo.png
permalink: /glossary/dynamics/foundations/asymmetry/
---

# 非对称度（Asymmetry）

## 定义

非对称度是引力非对称性的量化指标，定义为第三体摄动加速度的大小与所有加速度大小之和的比值，取值在 0 到 1 之间，数值越大表示引力场的不对称性越强 \cite{HuangYongDiYueKongJianTanCeQiXingJianCeJuZiZhuDingGui2023a}。

## 物理机制与工程价值

在地球附近，中心引力压倒一切，月球和太阳的摄动加速度只占极小份额，非对称度接近 0。此时引力场近似是中心对称的，一组卫星整体平移或旋转后星间距离几乎不变，只靠星间测距无法确定星座的绝对位置，这就是地球附近卫星仅用星间测距不能自主定轨的原因。进入地月空间后，地球与月球对探测器的加速度大小趋于相当，第三体摄动所占比重上升，非对称度向 1 靠近，对称性被打破，星间距离的变化才开始携带绝对轨道的信息。

因此非对称度被用来筛选适合基于星间测距自主定轨的轨道区域，平动点与远距离逆行轨道附近的非对称度较高，是地月空间自主导航星座的候选区域。仿真结果表明，非对称度的强弱和轨道动力学约束的强弱是影响定轨精度的两个主要因素，非对称度高的区域用来级星间测距就能取得较好的定轨精度。使用时要注意比值依赖中心天体的选取，同一位置在地心坐标系和月心坐标系下的数值不同，比较时要在同一坐标系下进行。

## 相关概念

- [雅可比积分（Jacobi Integral）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [科氏定理（Coriolis Theorem）](/glossary/dynamics/foundations/coriolis-theorem/)
- 速度函数（Velocity Function）
- [引力非对称性（Gravitational Asymmetry）](/glossary/dynamics/perturbation-models/gravitational-asymmetry/)
- [平动点引力不对称（Gravitational Asymmetry at Libration Points）](/glossary/fundamentals/gravitational-asymmetry-at-libration-points/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
