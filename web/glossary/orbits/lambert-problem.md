---
title: Lambert问题（Lambert Problem）
description: 已知两端点位置与飞行时间求连接轨道的两点边值问题，是脉冲转移设计与交会制导的基础。
keywords: Lambert问题, Lambert Problem, 轨道设计, 周期轨道, 转移轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Lambert问题（Lambert Problem）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: Lambert问题详解 | 术语定义
  description: 已知两端点位置与飞行时间求连接轨道的两点边值问题，是脉冲转移设计与交会制导的基础。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lambert问题详解 | 术语定义
  description: 已知两端点位置与飞行时间求连接轨道的两点边值问题，是脉冲转移设计与交会制导的基础。
  image: /logo.png
permalink: /glossary/orbits/lambert-problem/
---

## 定义

Lambert 问题是轨道力学的经典两点边值问题：给定航天器在两个时刻的位置矢量 $\mathbf{r}_1$、$\mathbf{r}_2$ 和飞行时间 $\Delta t$，求连接两点的开普勒轨道，即确定半长轴、偏心率以及两端速度 $\mathbf{v}_1$、$\mathbf{v}_2$。Lambert 定理指出 $\Delta t$ 只取决于半长轴 $a$、两端点向径之和 $r_1+r_2$ 与弦长 $c$，与轨道面取向无关，问题因此化为单个变量的方程求解 \cite{XiaoYeLunHangTianQiDongLiXue2006}。同一组输入一般对应多条解，按飞行路径的长短分为短程与长程，按绕行圈数分为零圈与多圈解。

## 物理机制与工程价值

求解 Lambert 问题的常用方法有普适变量法与半长轴迭代法，前者用 Stumpff 函数统一处理椭圆、抛物线与双曲线，收敛域宽。地月空间的两类用法：一是脉冲式直接转移，用零圈解确定从近地轨道到近月轨道或平动点轨道的两脉冲方案，并由 $\Delta v_1+\Delta v_2$ 的极小值挑选发射窗口；二是交会与返程设计，用多圈解在给定时间内匹配目标航天器的相位。Lambert 解只在二体假设下严格成立，地月系统中把 Lambert 弧作为初值，再用微分修正纳入月球引力、太阳摄动与非球形位场，就得到可飞行的转移。两脉冲地月转移的全局最优解就是在 Lambert 族上搜索得到的 \cite{topputoOptimalTwoimpulseEarth2013a}。

## 相关概念

- 同宿轨道连接（Homoclinic Connection）
- [z振幅（Z-amplitude）](/glossary/orbits/halo-orbit/)
- [标称轨道（Nominal Orbit）](/glossary/orbits/nominal-orbit/)
- 平面窗口（Plane Window）
- [通用变量算法（Universal Variable Algorithm）](/glossary/dynamics/foundations/universal-variable-algorithm/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [地月转移轨道（Earth-Moon Transfer Orbit）](/glossary/orbits/earth-moon-transfer-orbit/)
