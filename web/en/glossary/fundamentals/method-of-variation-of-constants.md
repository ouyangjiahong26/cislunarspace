---
title: Method of Variation of Constants
description: A solution technique that replaces constant parameters in a differential equation with unknown functions. In this article, the amplitude and phase of the first-order approximate solution of a periodic orbit near a libration point are treated as time-varying functions, fitting the spiral character of transfer trajectories by polynomials.
keywords: method of variation of constants, Method of Variation of Constants, libration point, periodic orbit, polynomial fitting, Gauss pseudospectral method
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Method of Variation of Constants
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Method of Variation of Constants Explained | Term Definition
  description: A solution technique that replaces constant parameters in a differential equation with unknown functions. In this article, the amplitude and phase of the first-order approximate solution of a periodic orbit near a libration point are treated as time-varying functions, fitting the spiral character of transfer trajectories by polynomials.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Method of Variation of Constants Explained | Term Definition
  description: A solution technique that replaces constant parameters in a differential equation with unknown functions. In this article, the amplitude and phase of the first-order approximate solution of a periodic orbit near a libration point are treated as time-varying functions, fitting the spiral character of transfer trajectories by polynomials.
  image: /logo.png
permalink: /en/glossary/fundamentals/method-of-variation-of-constants/
---

# Method of Variation of Constants

## Definition

A solution technique that replaces constant parameters in a differential equation with unknown functions. In this article, the amplitude and phase of the first-order approximate solution of a periodic orbit near a libration point are treated as time-varying functions, fitting the spiral character of transfer trajectories by polynomials to construct shape functions suitable for the Gauss pseudospectral method \cite{ZhouJingPingDongDianZhouQiGuiDaoJianXiaoTuiLiZhuanYiDeGaussWeiPuFa2020}.

## Application Value

The method of variation of constants is an important bridge between analytical approximations and numerical computation. In transfer trajectory design for libration-point periodic orbits, the linearized periodic-orbit solution has fixed amplitude and phase, whereas actual transfer trajectories often spiral gradually away from or toward the periodic orbit. By treating constants as time-varying functions and fitting their variation with polynomials, shape functions consistent with actual dynamics can be constructed for numerical optimization methods such as the Gauss pseudospectral method. This method effectively reduces the difficulty of solving periodic-orbit transfer problems and has important application value in Halo orbit deployment and L1/L2 halo-orbit insertion missions.

## Related Concepts

- [Gauss Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- Periodic Orbit
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- Shape Function
