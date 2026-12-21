---
title: Lambert Problem
description: The classic two-point boundary value problem of finding the orbit connecting two positions in a given flight time, the basis of impulsive transfer design and rendezvous guidance.
keywords: Lambert problem, Lambert Problem, orbit design, periodic orbit, transfer orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Lambert Problem
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Lambert Problem Explained | Term Definition
  description: The classic two-point boundary value problem of finding the orbit connecting two positions in a given flight time, the basis of impulsive transfer design and rendezvous guidance.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lambert Problem Explained | Term Definition
  description: The classic two-point boundary value problem of finding the orbit connecting two positions in a given flight time, the basis of impulsive transfer design and rendezvous guidance.
  image: /logo.png
permalink: /en/glossary/orbits/lambert-problem/
---

## Definition

Lambert's problem is the classic two-point boundary value problem of orbital mechanics: given position vectors $\mathbf{r}_1$ and $\mathbf{r}_2$ at two times and the flight time $\Delta t$, find the Keplerian orbit connecting them, that is, the semi-major axis, eccentricity, and velocities $\mathbf{v}_1$ and $\mathbf{v}_2$. Lambert's theorem states that $\Delta t$ depends only on the semi-major axis $a$, the sum $r_1+r_2$, and the chord $c$, not on the orientation of the orbital plane, so the problem reduces to a single equation in one unknown \cite{XiaoYeLunHangTianQiDongLiXue2006}. A given input generally admits several solutions, classified as short or long way and as zero- or multi-revolution.

## Physical Mechanism and Engineering Value

Universal-variable and semi-major-axis iteration are the standard solvers. The universal-variable form uses Stumpff functions to treat ellipse, parabola, and hyperbola with one set of formulas and has a wide convergence domain. Cislunar applications fall into two classes: direct impulsive transfers, where zero-revolution solutions give two-impulse options from low Earth orbit to lunar orbit or libration-point orbits and the minimum of $\Delta v_1+\Delta v_2$ selects the launch window; and rendezvous and return design, where multi-revolution solutions match the target's phase within a given time. Lambert arcs hold strictly only in two-body dynamics. In the Earth-Moon system the arc serves as an initial guess for differential correction, which adds lunar gravity, solar perturbations, and non-spherical potentials to obtain a flyable transfer. The global optimum of two-impulse Earth-Moon transfers is found by searching the Lambert family \cite{topputoOptimalTwoimpulseEarth2013a}.

## Related Concepts

- Homoclinic Connection
- [Z-amplitude](/en/glossary/orbits/halo-orbit/)
- [Nominal Orbit](/en/glossary/orbits/nominal-orbit/)
- Plane Window
- [Universal Variable Algorithm](/en/glossary/dynamics/foundations/universal-variable-algorithm/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Earth-Moon Transfer Orbit](/en/glossary/orbits/earth-moon-transfer-orbit/)
