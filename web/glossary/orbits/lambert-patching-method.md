---
title: Lambert 拼接法（Lambert patching method）
description: 将 Lambert 转移段与主拉伸方向的逆向积分轨迹拼接，构成低能转移的混合策略。拼接点处施加脉冲完成两段轨迹的衔接，可通过调节两段时长的占比来平衡转移时间与燃料消耗。
keywords: Lambert 拼接法, Lambert patching method, 轨道, 周期轨道, Halo轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Lambert 拼接法（Lambert patching method）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: Lambert 拼接法详解 | 术语定义
  description: 将 Lambert 转移段与主拉伸方向的逆向积分轨迹拼接，构成低能转移的混合策略。拼接点处施加脉冲完成两段轨迹的衔接，可通过调节两段时长的占比来平衡转移时间与燃料消耗。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lambert 拼接法详解 | 术语定义
  description: 将 Lambert 转移段与主拉伸方向的逆向积分轨迹拼接，构成低能转移的混合策略。拼接点处施加脉冲完成两段轨迹的衔接，可通过调节两段时长的占比来平衡转移时间与燃料消耗。
  image: /logo.png
permalink: /glossary/orbits/lambert-patching-method/
---

# Lambert 拼接法（Lambert patching method）

## 定义

Lambert 拼接法是把一段 Lambert 转移弧与沿目标轨道主拉伸方向逆向积分得到的轨迹在拼接点对接的混合策略，用于构造低能转移。拼接点处施加一次脉冲完成两段轨迹的衔接，通过调节两段时长的占比来平衡转移时间与燃料消耗 \cite{PengLeiJiYuSanTiWenTiDeDiYueKongJianZhongZhuanZhanGuiDaoSheJi2024}。

## 物理机制与工程价值

目标轨道（如平动点周期轨道或中转站轨道）的不稳定流形沿主拉伸方向向外伸展，逆向积分就是沿稳定方向回溯，得到流形上远离目标轨道的点。从出发轨道到该点用 Lambert 问题求解一段二体弧，两条弧在拼接点的速度不相等，差值就是拼接脉冲。拼接点越靠近目标轨道，流形段越短、Lambert 弧越长，脉冲越大而飞行时间越短。拼接点越远则相反。扫描拼接点位置与两段时长比，就得到转移时间与速度增量的权衡曲线 \cite{PengLeiJiYuSanTiWenTiDeDiYueKongJianZhongZhuanZhanGuiDaoSheJi2024}。

工程价值在于把高非线性的三体转移问题化为一个 Lambert 问题加一段积分，初值容易获得且便于批量求解，适合中转站轨道的方案筛选。限制是 Lambert 弧段基于二体模型，在平动点附近不准确，拼接点应选在摄动较弱的区域。拼接脉冲与两段轨迹最后要在三体或星历模型下用微分修正统一修正。

## 相关概念

- [异系统Halo轨道（Heterospace-system Halo Orbit）](/glossary/orbits/halo-orbit/)
- [晕轨道族（Halo Orbit Family）](/glossary/orbits/halo-orbit/)
- 转移-停泊-交会一体化轨道设计（Integrated Transfer-Parking-Rendezvous Orbit Design）
- [EL1-Lyapunov轨道（EL1 Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- [摄动 Lambert 问题（Perturbed Lambert Problem）](/glossary/dynamics/perturbation-models/perturbed-lambert-problem/)
- [Lambert问题（Lambert Problem）](/glossary/orbits/lambert-problem/)
- [流形连接（Manifold Connection）](/glossary/orbits/manifold-connection/)
