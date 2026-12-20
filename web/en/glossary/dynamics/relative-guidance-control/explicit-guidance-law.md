---
title: Explicit Guidance Law
description: A guidance method that computes the control quantity in real time from the spacecraft's current motion state according to an explicit expression of a functional. Unlike nominal-trajectory guidance, which requires storing the optimal trajectory in advance, explicit guidance has a small onboard computational load and good real-time performance, making it suitable for onboard computers. In the powered descent phase, analytical expressions for acceleration and thrust direction angle can be derived by introducing the Hamiltonian function and costate variables.
keywords: explicit guidance law, Explicit Guidance Law, orbital dynamics, three-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Explicit Guidance Law
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Explicit Guidance Law Explained | Term Definition
  description: A guidance method that computes the control quantity in real time from the spacecraft's current motion state according to an explicit expression of a functional. Unlike nominal-trajectory guidance, which requires storing the optimal trajectory in advance, explicit guidance has a small onboard computational load and good real-time performance, making it suitable for onboard computers. In the powered descent phase, analytical expressions for acceleration and thrust direction angle can be derived by introducing the Hamiltonian function and costate variables.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Explicit Guidance Law Explained | Term Definition
  description: A guidance method that computes the control quantity in real time from the spacecraft's current motion state according to an explicit expression of a functional. Unlike nominal-trajectory guidance, which requires storing the optimal trajectory in advance, explicit guidance has a small onboard computational load and good real-time performance, making it suitable for onboard computers. In the powered descent phase, analytical expressions for acceleration and thrust direction angle can be derived by introducing the Hamiltonian function and costate variables.
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/explicit-guidance-law/
---

# Explicit Guidance Law

## Definition

A guidance method that computes the control quantity in real time from the spacecraft's current motion state according to an explicit expression of a functional. Unlike nominal-trajectory guidance, which requires storing the optimal trajectory in advance, explicit guidance has a small onboard computational load and good real-time performance, making it suitable for onboard computers. In the powered descent phase, analytical expressions for acceleration and thrust direction angle can be derived by introducing the Hamiltonian function and costate variables\cite{ZhaoHongQianJiYuDongTaiGuiHuaDeYueMianDingDianZhaoLuKuaiSuZhiDaoFangFa2021}.

## Application Value

In spacecraft control system design, this method can be used to design attitude control laws or guidance laws to achieve precise control of spacecraft attitude and orbit. In actual missions, controllers based on this method can improve attitude stability and trajectory tracking accuracy.

## Related Concepts

- Lunar Free-Return Orbit (LFO)
- Constraint Conversion to Nonlinear Programming
- [Global Search](/en/glossary/fundamentals/global-search/)
- Attitude Determination and Control System
