---
title: 快速转移轨迹（Fast Transfer Trajectory）
description: 利用LL1点Lyapunov轨道不变流形实现向远距离逆行轨道（DRO）快速进入的转移轨道。探测器经两次加速进入Hohmann转移段，再进入大椭圆轨道（Lyapunov轨道稳定流形），最后经第三次加速进入DRO。转移时间短但燃料消耗较大。
keywords: 快速转移轨迹, Fast Transfer Trajectory, 轨道设计, 轨道转移, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 快速转移轨迹（Fast Transfer Trajectory）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 快速转移轨迹详解 | 术语定义
  description: 利用LL1点Lyapunov轨道不变流形实现向远距离逆行轨道（DRO）快速进入的转移轨道。探测器经两次加速进入Hohmann转移段，再进入大椭圆轨道（Lyapunov轨道稳定流形），最后经第三次加速进入DRO。转移时间短但燃料消耗较大。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 快速转移轨迹详解 | 术语定义
  description: 利用LL1点Lyapunov轨道不变流形实现向远距离逆行轨道（DRO）快速进入的转移轨道。探测器经两次加速进入Hohmann转移段，再进入大椭圆轨道（Lyapunov轨道稳定流形），最后经第三次加速进入DRO。转移时间短但燃料消耗较大。
  image: /logo.png
permalink: /glossary/orbits/fast-transfer-trajectory/
---

# 快速转移轨迹（Fast Transfer Trajectory）

## 定义

快速转移轨迹是利用 LL1 点 Lyapunov 轨道不变流形实现快速进入远距离逆行轨道（DRO）的转移轨道。探测器经两次加速进入 Hohmann 转移段，再进入大椭圆轨道（即 Lyapunov 轨道的稳定流形），最后经第三次加速进入 DRO。转移时间短，但燃料消耗较大 \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}。

## 物理机制与工程价值

直接 Hohmann 转移到 DRO 需要在远处把速度匹配到 DRO 的速度，脉冲很大。低能转移又需要数月的日地段飞行。快速转移在两者之间取折中：第一次脉冲把航天器送出停泊轨道，第二次把远地点抬到 LL1 附近，使航天器进入一条大椭圆轨道，其远地点段与 LL1 Lyapunov 轨道的稳定流形相切或相交。流形把航天器送过 L1 门户，到 DRO 附近时速度方向已与 DRO 接近，第三次脉冲只需补齐剩余的速度差。

飞行时间由 Hohmann 段决定，通常为数天，远短于低能转移。燃料主要花在前两次脉冲上。限制是流形插入点对出发相位敏感，窗口窄，且 Lyapunov 轨道的振幅要与目标 DRO 的尺寸匹配，否则第三次脉冲迅速增大。

## 相关概念

- 周期轨道（Periodic Orbit）
- 平动点轨道（Libration Point Orbit）
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [Lyapunov 轨道（Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)
- [直接转移（Direct Transfer）](/glossary/orbits/direct-transfer/)
- [月转移入射（Trans-Lunar Injection, TLI）](/glossary/orbits/trans-lunar-injection/)
- [两次机动转移设计（Two-maneuver transfer design）](/glossary/orbits/two-maneuver-transfer-design/)
