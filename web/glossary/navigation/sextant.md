---
title: 六分仪（Sextant）
description: 一种测量两个目标视线夹角的便携式光学仪器，由分度弧、动镜、固定镜与望远镜组成。航海与航空用其测量天体相对地平线的高度角，航天任务用天体之间或天体与行星边缘之间的夹角确定航天器位置。名称来自分度弧为圆周的六分之一。
keywords: 六分仪, Sextant, 空间六分仪, 天文导航, 光学导航, 自主导航, 夹角测量, 地月空间导航
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 六分仪（Sextant）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 六分仪详解 | 术语定义
  description: 一种测量两个目标视线夹角的便携式光学仪器，用于天文导航与自主定位。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 六分仪详解 | 术语定义
  description: 一种测量两个目标视线夹角的便携式光学仪器，用于天文导航与自主定位。
  image: /logo.png
permalink: /glossary/navigation/sextant/
aliases:
  - Sextant
  - space sextant
  - 空间六分仪
  - 航海六分仪
related:
  - ref: navigation/starlight-angle
    relation: related
  - ref: navigation/angles-only-orbit-determination
    relation: related
  - ref: navigation/aod
    relation: related
---

# 六分仪（Sextant）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

六分仪（Sextant）是一种测量两个目标视线夹角的便携式光学仪器，由分度弧、动镜、固定镜与望远镜组成。测量时转动动镜，使一个目标的像与另一个目标的像在视场中重合，从分度弧读出夹角。分度弧为圆周的六分之一，度盘读数按两倍镜面转角标定，因此可测至约 120°。名称即来自这段 60° 的弧长。航海与航空用六分仪测量天体相对地平线的高度角，航天任务用天体之间或天体与行星边缘之间的夹角确定航天器位置\cite{rossPulsarbasedOrbitDetermination2025}。

## 测量原理

六分仪的核心是两次镜面反射。动镜随指标臂转动，固定镜把另一个目标的视线折入望远镜。动镜转过 $\alpha$ 时，两束视线的夹角变化 $2\alpha$，度盘因此按两倍转角刻度。设航天器到两个天体或天体边缘的单位视线矢量分别为 $\boldsymbol{u}_1$ 与 $\boldsymbol{u}_2$，测得夹角满足

$$\cos\theta = \boldsymbol{u}_1 \cdot \boldsymbol{u}_2 .$$

天体方向由星表与星历给出，随航天器位置变化的是视线矢量之间的几何关系，角度观测因此隐含位置信息。在海上，固定镜直接对准可见的海地平。在航空测量或看不见地平线的高纬海区，人工地平由气泡水准或陀螺地平仪提供。在空间，地平线换成月球、地球或行星的边缘，边缘检测精度、光照条件与星历误差直接限制测量精度\cite{topolcsikEfficientOpticalNavigation2025}。

## 在航天任务中的用法

Apollo 计划的指令舱装有六分仪，航天员在飞行中测量恒星与月球边缘或月面地标的夹角，把结果送入制导计算机修正惯性导航的漂移。该手段在 Apollo 上取得成功，但受当时弹载计算机存储与人工作业限制，全程自主导航没有实现\cite{rossPulsarbasedOrbitDetermination2025}。

现代航天任务用星敏感器与光学相机实现同类观测，由星图识别确定姿态，由天体边缘或天体之间的夹角确定位置。地月空间远离 GNSS 主瓣覆盖，深空测控资源有限，基于地平线的光学导航与天体夹角测量成为自主导航的主要候选\cite{topolcsikEfficientOpticalNavigation2025,qiAnalysisAutonomousOrbit2023}。地月转移与平动点轨道上，测地球与月球边缘的夹角、测多个可见天体之间的夹角，都可以在滤波器中更新位置与速度\cite{ceccarelliSpacecraftLocalizationAngle2007,raymondkarimiInterplanetaryAutonomousNavigation2015,zhaoAutonomousCelestialNavigation2013}。

## 局限与辨析

六分仪给出的是角度，单个时刻只约束垂直于视线的两个方向，沿视线方向的斜距弱可观测。仅靠角度观测定轨需要多个天体、长时间弧段或动力学约束，参见纯角度定轨。地平线基准还受边缘不规则、反照率变化、曝光与姿态误差影响，地月距离上很小的测角误差会放大为可观的位置误差\cite{topolcsikEfficientOpticalNavigation2025}。

六分仪与星敏感器不同。星敏感器测恒星在星敏坐标系中的方向，主要用于定姿。六分仪测两个目标之间的夹角，服务于定位。六分仪也不同于 NASA 的 SEXTANT 任务。后者全称 Station Explorer for X-ray Timing and Navigation Technology，是安装在国际空间站 NICER 载荷上的 X 射线脉冲星计时导航演示，与光学角度测量无关\cite{winternitzHighfidelityPerformanceSensitivity}。

## 相关概念

- [星光角距（Starlight Angle）](/glossary/navigation/starlight-angle/)
- [纯角度定轨（Angles-Only Orbit Determination）](/glossary/navigation/angles-only-orbit-determination/)
- [自主定轨（Autonomous Orbit Determination）](/glossary/navigation/aod/)
