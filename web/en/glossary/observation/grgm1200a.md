---
title: GRGM1200A Lunar Gravity Field Model
description: A spherical harmonic model of the lunar gravity field released by NASA's Goddard Space Flight Center, expanded to a maximum degree and order of 1200. Some cislunar studies truncate it to degree and order 8 when calculating lunar gravitational acceleration.
keywords: GRGM1200A lunar gravity field model, GRGM1200A Lunar Gravity Field Model, GRGM1200A, visibility, coverage, optics, observation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: GRGM1200A Lunar Gravity Field Model
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: GRGM1200A Lunar Gravity Field Model Explained | Term Definition
  description: A spherical harmonic model of the lunar gravity field released by NASA's Goddard Space Flight Center, expanded to a maximum degree and order of 1200. Some cislunar studies truncate it to degree and order 8 when calculating lunar gravitational acceleration.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: GRGM1200A Lunar Gravity Field Model Explained | Term Definition
  description: A spherical harmonic model of the lunar gravity field released by NASA's Goddard Space Flight Center, expanded to a maximum degree and order of 1200. Some cislunar studies truncate it to degree and order 8 when calculating lunar gravitational acceleration.
  image: /logo.png
permalink: /en/glossary/observation/grgm1200a/
---

# GRGM1200A Lunar Gravity Field Model

## Definition

GRGM1200A is a spherical harmonic model of the lunar gravity field released by NASA's Goddard Space Flight Center from Gravity Recovery and Interior Laboratory (GRAIL) mission data, expanded to a maximum degree and order of 1200 \cite{goossensGlobalDegreeOrder2016}. Some cislunar studies that only need a rough lunar gravity truncate it to degree and order 8 when calculating lunar gravitational acceleration.

## Physical Mechanism and Engineering Value

As a spherical harmonic model, GRGM1200A describes how the lunar potential varies with latitude and longitude through a set of normalized Stokes coefficients: low-degree terms give the overall shape and flattening of the Moon, odd zonal terms reflect the near-side and far-side and north-south shape asymmetry, the degree-one terms give the center-of-mass offset when the origin is the center of figure, and high-degree terms map local anomalies such as mass concentrations. Each term decays as a power of the distance from the Moon's center, faster for higher degrees, so a low-degree truncation stays accurate far from the Moon while low lunar orbits and descent phases require the high-degree terms. Compared with the earlier GRGM900C and the JPL degree-660 model, degree and order 1200 provides finer spatial resolution \cite{lemoineGRGM900CDegree9002014,konoplivJPLLunarGravity2013}.

In engineering GRGM1200A has three uses. First, precision orbit determination of lunar satellites and stability analysis of low lunar orbits, where high-degree anomalies directly shape long-term evolution. Second, evaluating observation performance and constellation deployment of cislunar probes, where the Moon is only one of the perturbation sources and a low-degree truncation suffices, which is why such a degree-8 truncation appears. Third, constraining the Moon's interior structure and physical libration. The truncation degree is a trade between computation and fidelity and is adjusted with the spacecraft's distance from the lunar surface.

## Related Concepts

- [Solar Synodic Period](/en/glossary/observation/tsun/)
- Coverage Time Percentage (CTP)
- Surface Coverage Percentage (SCP)
- [Spherical Harmonic Gravity](/en/glossary/dynamics/perturbation-models/spherical-harmonic-gravity/)
- [GRAIL Gravity Field Model](/en/glossary/observation/grgm660prim/)
- [Lunar Solid Tide](/en/glossary/dynamics/perturbation-models/lunar-solid-tide/)
