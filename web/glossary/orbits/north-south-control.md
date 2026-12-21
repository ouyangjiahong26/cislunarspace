---
title: 南北控制（North-South Control）
description: 卫星定点保持中的纬度方向控制策略。通过在轨道面法向施加小推力修正轨道倾角，从而控制航天器相对轨道面的法向漂移。文中三角平动点保持的法向推力取为4×10⁻⁹(i_Moon - i) 。
keywords: 南北控制, North-South Control, 轨道设计, 转移轨道, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 南北控制（North-South Control）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 南北控制详解 | 术语定义
  description: 卫星定点保持中的纬度方向控制策略。通过在轨道面法向施加小推力修正轨道倾角，从而控制航天器相对轨道面的法向漂移。文中三角平动点保持的法向推力取为4×10⁻⁹(i_Moon - i) 。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 南北控制详解 | 术语定义
  description: 卫星定点保持中的纬度方向控制策略。通过在轨道面法向施加小推力修正轨道倾角，从而控制航天器相对轨道面的法向漂移。文中三角平动点保持的法向推力取为4×10⁻⁹(i_Moon - i) 。
  image: /logo.png
permalink: /glossary/orbits/north-south-control/
related:
  - ref: other/geo
    relation: related
---

# 南北控制（North-South Control）

## 定义

南北控制是卫星定点保持中的纬度方向控制策略：在轨道面法向施加小推力修正轨道倾角与升交点赤经，从而控制航天器相对标称轨道面的法向漂移。在地月系三角平动点附近，探测器定点保持的法向推力可取为与月球轨道倾角和探测器轨道倾角之差成正比的小量 \cite{LiuLinDiYueXiZhongTanCeQiDingDianZaiSanJiaoPingDongDianFuJinDeWeiZhiPiaoYiJiQiKongZhiWenTi2008}。

## 物理机制与工程价值

对地球静止轨道，南北方向的漂移来自太阳和月球引力对轨道面的力矩，它使轨道倾角矢量持续转动。若不修正，卫星相对赤道的偏离逐年增大，星下点呈 8 字形在南北方向摆动。南北控制在升交点或降交点附近沿轨道面法向施力，改变倾角矢量，把纬度偏差压在给定的死区之内。它是静止轨道卫星推进剂消耗的主要项目之一，直接决定寿命。静止轨道共位控制策略把南北控制与东西控制一起编排，以满足多星共位的隔离要求 \cite{LiHengNianDiQiuJingZhiGuiDaoGongWeiKongZhiCeLueYanJiu2009}。

在三角平动点附近，探测器相对地月旋转坐标系的漂移主要由月球轨道倾角引起的摄动驱动。刘林与刘慧根指出法向漂移与月球轨道倾角和探测器轨道倾角之差成正比，用法向小推力持续抵消该差值，即可把探测器保持在三角平动点附近。控制律的设计要在死区大小、机动频率与推进剂之间折中，死区越小精度越高，机动越频繁。

## 相关概念

- [异宿轨道转移（Heteroclinic Orbit Transfer）](/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/)
- 月球借力（Lunar Flyby）
- 地球同步轨道（Geosynchronous Orbit, GSO）
- 部署轨迹（Deployment Trajectory）
- [地球静止轨道（Geostationary Orbit, GEO）](/glossary/other/geo/)
- [轨道保持（Stationkeeping）](/glossary/orbits/stationkeeping/)
- [轨道维持（Station-Keeping / Orbit Maintenance）](/glossary/dynamics/relative-guidance-control/station-keeping/)
