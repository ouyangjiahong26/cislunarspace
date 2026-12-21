---
title: 真实力模型（Real Force Model）
description: 考虑月球轨道偏心率和太阳引力摄动的真实地月系统力学模型，相比圆型限制性三体问题更接近实际飞行环境。
keywords: 真实力模型, Real Force Model, 轨道力学, 最优控制, 轨迹优化
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 真实力模型（Real Force Model）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 真实力模型详解 | 术语定义
  description: 考虑月球轨道偏心率和太阳引力摄动的真实地月系统力学模型，相比圆型限制性三体问题更接近实际飞行环境。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 真实力模型详解 | 术语定义
  description: 考虑月球轨道偏心率和太阳引力摄动的真实地月系统力学模型，相比圆型限制性三体问题更接近实际飞行环境。
  image: /logo.png
permalink: /glossary/dynamics/perturbation-models/real-force-model/
---

# 真实力模型（Real Force Model）

## 定义

真实力模型是考虑月球轨道偏心率、轨道面倾角和太阳引力摄动的地月系统力学模型，相比圆型限制性三体问题更接近实际飞行环境。它以历表给出的天体位置为输入，运动方程显含时间，不再存在雅可比积分 \cite{liuApplicationTwoSpecial2014}。

## 物理机制与工程价值

圆型限制性三体问题把月球轨道简化为圆、忽略太阳并只保留两个主天体，换来旋转系下的自治性和一套几何工具。真实力模型去掉了这些假设：地月距离随偏心率变化，月球轨道面相对地球赤道面有倾角，太阳作为第三体直接施加引力，月球位置由历表插值得到。结果是原本封闭的周期轨道在真实力模型下变成拟周期或缓慢漂移的轨道，原封不动地积分会逐渐偏离设计值。

工程上的标准流程是分层使用：先在圆型限制性三体问题中搜索和筛选轨道，再用多重打靶或微分修正把解过渡到真实力模型，过渡后的轨道用于评估轨道保持需求、导航误差和发射窗口 \cite{parkAssessmentDynamicalModels2024}。真实力模型也是高精度定轨的基础，月球卫星定轨和真实力模型下 Halo 轨道的寻找都在这一模型下完成 \cite{liuApplicationTwoSpecial2014,ZhangShouYuTaiYangXiZhenShiLiMoXingXiaHaloGuiDaoDeXunZhao2009}。代价是计算量和对初值的敏感度明显增加，所以它一般放在设计链条末端而不用于全局搜索。

## 相关概念

- [混合差分动态规划（Hybrid Differential Dynamic Programming）](/glossary/dynamics/optimal-control/hddp/)
- [形状法（Shape Method）](/glossary/dynamics/optimal-control/shape-based-method/)
- 差分动态规划（Differential Dynamic Programming, DDP）
- 二阶锥规划（Second-Order Cone Programming, SOCP)
- [完整力模型（Full Force Model）](/glossary/dynamics/perturbation-models/full-force-model/)
- [圆形限制性三体问题（CR3BP）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [日月地三体历表模型（Ephemeris-Based N-Body Model）](/glossary/dynamics/libration-point-orbits/ephemeris-based-n-body-model/)
