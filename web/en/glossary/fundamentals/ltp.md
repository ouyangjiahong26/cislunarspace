---
title: Linear Time-Periodic System
description: 'A linear system whose coefficient matrices vary periodically with time, satisfying A(t+T)=A(t) and B(t+T)=B(t). It is the simplest and most important class of time-varying systems; many time-varying systems in aerospace can be approximated as linear time-periodic systems (such as dynamics on elliptic orbits and attitude motion of spinning rigid bodies). The error dynamics of Halo orbit tracking acquire exactly this structure after first-order linearization: the state matrix A(t), obtained by taking partial derivatives of the dynamics equations along the nominal orbit, is a periodic function.'
keywords: linear time-periodic system, Linear Time-Periodic System, LTP, fundamentals
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Linear Time-Periodic System
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Linear Time-Periodic System Explained | Term Definition
  description: 'A linear system whose coefficient matrices vary periodically with time, satisfying A(t+T)=A(t) and B(t+T)=B(t). It is the simplest and most important class of time-varying systems; many time-varying systems in aerospace can be approximated as linear time-periodic systems (such as dynamics on elliptic orbits and attitude motion of spinning rigid bodies). The error dynamics of Halo orbit tracking acquire exactly this structure after first-order linearization: the state matrix A(t), obtained by taking partial derivatives of the dynamics equations along the nominal orbit, is a periodic function.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Linear Time-Periodic System Explained | Term Definition
  description: 'A linear system whose coefficient matrices vary periodically with time, satisfying A(t+T)=A(t) and B(t+T)=B(t). It is the simplest and most important class of time-varying systems; many time-varying systems in aerospace can be approximated as linear time-periodic systems (such as dynamics on elliptic orbits and attitude motion of spinning rigid bodies). The error dynamics of Halo orbit tracking acquire exactly this structure after first-order linearization: the state matrix A(t), obtained by taking partial derivatives of the dynamics equations along the nominal orbit, is a periodic function.'
  image: /logo.png
permalink: /en/glossary/fundamentals/ltp/
---

# Linear Time-Periodic System

## Definition

A linear system whose coefficient matrices vary periodically with time, satisfying A(t+T)=A(t) and B(t+T)=B(t). It is the simplest and most important class of time-varying systems; many time-varying systems in aerospace can be approximated as linear time-periodic systems (such as dynamics on elliptic orbits and attitude motion of spinning rigid bodies). The error dynamics of Halo orbit tracking acquire exactly this structure after first-order linearization: the state matrix A(t), obtained by taking partial derivatives of the dynamics equations along the nominal orbit, is a periodic function \cite{XuMingHaloGuiDaoWeiChiDeXianXingZhouQiKongZhiCeLue2008}.

## Application Value

Linear time-periodic system theory applies to elliptic orbit dynamics and periodic orbit tracking control problems, and is the theoretical basis for designing Halo orbit station-keeping control strategies.

## Related Concepts

- Variable Structure Sliding Mode Control
- [Pontryagin Minimum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- Error Function
