---
title: Lunar Solid Tide
description: The elastic deformation of the Moon's solid surface caused by Earth's gravitational pull, which produces additional gravitational perturbations on orbits near the Moon and cannot be neglected in high-precision orbit determination.
keywords: lunar solid tide, Lunar Solid Tide, orbital dynamics, three-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Lunar Solid Tide
  desc: A one-stop resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Lunar Solid Tide Explained | Term Definition
  description: The elastic deformation of the Moon's solid surface caused by Earth's gravitational pull, which produces additional gravitational perturbations on orbits near the Moon and cannot be neglected in high-precision orbit determination.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lunar Solid Tide Explained | Term Definition
  description: The elastic deformation of the Moon's solid surface caused by Earth's gravitational pull, which produces additional gravitational perturbations on orbits near the Moon and cannot be neglected in high-precision orbit determination.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/lunar-solid-tide/
---

# Lunar Solid Tide

## Definition

The lunar solid tide is the elastic deformation of the Moon's solid body under the tide-raising force of Earth. The deformation changes the low-degree coefficients of the lunar gravity field and adds a gravitational perturbation on orbits near the Moon. It cannot be neglected in precision orbit determination of lunar satellites or in lunar gravity field solutions \cite{GaoBuXiChaoXiNengLiangHaoSanYuDiYueXiTongYanHua2020}.

## Physical Mechanism and Engineering Value

The Moon is locked in synchronous rotation, so the Earth's tide-raising force at a fixed point on the lunar surface is mostly constant. The time-varying part comes from the changing Earth-Moon distance caused by the lunar orbital eccentricity and from the Moon's libration, so the lunar solid tide varies slowly on a roughly monthly cycle. The response of the elastic Moon is described by Love numbers: the degree-2 potential Love number measures the potential change caused by the deformation and the degree-2 displacement Love number the surface displacement. The Moon's degree-2 Love number is far smaller than Earth's, which says the lunar body is much more rigid. Its imaginary part corresponds to tidal dissipation and bears on whether the Moon has a molten core.

For a lunar orbiter the solid tide is a slowly varying component added to the degree-2 terms of the lunar gravity field. Its potential contribution falls off with the cube of the distance from the Moon's center, so it is observable in low lunar orbits and negligible far out in cislunar space. Precision orbit determination models it as time-dependent Stokes coefficients scaled by the Love numbers, together with the static coefficients of a lunar gravity model and a libration model. Otherwise the tidal term is wrongly absorbed into the orbit initial state or into coefficient corrections \cite{goossensGlobalDegreeOrder2016}. At the scale of the Earth-Moon system, its dissipation enters the energy and angular momentum budget of the system's long-term evolution along with Earth's tides \cite{GaoBuXiChaoXiNengLiangHaoSanYuDiYueXiTongYanHua2020}.

## Related Concepts

- [Operational Orbit Library](/en/glossary/orbits/operational-orbit-library/)
- Lunar Free-Return Orbit (LFO)
- Critical Orbit
- [Quasi-Periodic Distant Retrograde Orbit (QPDRO)](/en/glossary/orbits/quasi-periodic-dro/)
- [Spherical Harmonic Gravity](/en/glossary/dynamics/perturbation-models/spherical-harmonic-gravity/)
- [GRGM1200A Lunar Gravity Field Model](/en/glossary/observation/grgm1200a/)
