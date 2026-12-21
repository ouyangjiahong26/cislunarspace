---
title: 微重力机动（Microgravity Mobility）
description: 在微重力环境下的移动技术，微重力既可被利用（如跳跃式平台），也构成挑战（如传统轮式或腿式移动受限）。
keywords: 微重力机动, Microgravity Mobility, 轨道动力学, 多体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 微重力机动（Microgravity Mobility）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 微重力机动详解 | 术语定义
  description: 在微重力环境下的移动技术，微重力既可被利用（如跳跃式平台），也构成挑战（如传统轮式或腿式移动受限）。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 微重力机动详解 | 术语定义
  description: 在微重力环境下的移动技术，微重力既可被利用（如跳跃式平台），也构成挑战（如传统轮式或腿式移动受限）。
  image: /logo.png
permalink: /glossary/dynamics/perturbation-models/microgravity-mobility/
---

# 微重力机动（Microgravity Mobility）

## 定义

微重力机动是在微重力环境下让平台在小天体表面或附近移动的技术。微重力既可被利用，例如让跳跃式平台做长距离弹道飞行，也构成挑战，例如依赖正压力的轮式移动和需要锚定的腿式移动都受到限制 \cite{starekSpacecraftAutonomyChallenges2016}。

## 物理机制与工程价值

小行星和彗星的表面重力加速度比月球表面低若干量级，探测器对表面的压力极小，车轮与地表之间的摩擦牵引力随之减小，车轮容易打滑甚至把平台推离表面。腿式移动则需要锚固，且每次接触都可能激起尘土。跳跃式平台用弹簧或飞轮蓄能后瞬间释放，使平台以低速离开表面，在弱引力场中做长距离弹道飞行，落地后再重复。飞行中靠反作用轮或推力器调整姿态，保证着陆姿态和落点可控。自由飞行器和系留绞车式移动是另外两类思路。

工程上要权衡地形、能源和自主性：弱重力下一次跳跃的飞行时间很长，平台必须自主选择落点并修正姿态，地面因时延难以闭环介入。太阳能输入、蓄能机构寿命和尘土黏附决定机动频次。在地月空间语境下，月球表面重力约为地球的六分之一，轮式移动仍可接受，而对经过地月空间的小天体探测和采样则必须依靠微重力机动。这类移动被列为下一代任务自主系统的优先技术之一，难点集中在接触动力学的不确定和自主导航 \cite{starekSpacecraftAutonomyChallenges2016}。

## 相关概念

- 平动点轨道（Libration Point Orbit）
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- 脉冲机动（Impulsive Maneuver）
- Halo轨道（Halo Orbit）
