---
title: Lorentz Contraction
description: A relativistic effect in the GCRS-to-BCRS coordinate transformation caused by the different definitions of time in the two reference frames, which shrinks the coordinate vector along the direction of Earth's orbital velocity. For Earth-Moon libration point targets, this effect is on the order of several meters.
keywords: Lorentz Contraction, coordinate frame, Lorentz contraction, spacecraft, orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Lorentz Contraction
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Lorentz Contraction Explained | Term Definition
  description: A relativistic effect in the GCRS-to-BCRS coordinate transformation caused by the different definitions of time in the two reference frames, which shrinks the coordinate vector along the direction of Earth's orbital velocity. For Earth-Moon libration point targets, this effect is on the order of several meters.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lorentz Contraction Explained | Term Definition
  description: A relativistic effect in the GCRS-to-BCRS coordinate transformation caused by the different definitions of time in the two reference frames, which shrinks the coordinate vector along the direction of Earth's orbital velocity. For Earth-Moon libration point targets, this effect is on the order of several meters.
  image: /logo.png
permalink: /en/glossary/fundamentals/lorentz-contraction/
---

# Lorentz Contraction

## Definition

Lorentz contraction here denotes a relativistic effect in the coordinate transformation between the Geocentric Celestial Reference System (GCRS) and the Barycentric Celestial Reference System (BCRS) that arises from the different definitions of time in the two frames: the component of a geocentric position vector along the Earth's orbital velocity is multiplied by a factor slightly different from 1, so the coordinate vector shrinks along that direction. For targets near the Earth-Moon libration points the effect is on the order of several meters \cite{CaoJianFengShiKongCanKaoXiDuiDiYueGuanCeJianMoYuYingYongDeYingXiang2025a}.

## Physical Mechanism and Engineering Value

BCRS is centered on the solar system barycenter with barycentric coordinate time, while GCRS is centered on the Earth with geocentric coordinate time. The two are related by a post-Newtonian transformation. Besides the translation and the terms from the external gravitational field, the transformation contains a term proportional to the dot product of the Earth's orbital velocity with the geocentric radius vector, projected along the orbital velocity, with a coefficient of the order of the orbital speed squared over the speed of light squared. This term changes only the component of the vector along the velocity and is the coordinate counterpart of length contraction: the same physical distance is measured with different simultaneity conventions in the two frames and yields different coordinate lengths. Over the Earth-Moon distance the factor accumulates to several meters, comparable to the accuracy of lunar laser ranging and high-precision orbit determination, so ephemeris computation for libration-point targets and lunar probes must keep this term. Omitting it introduces a systematic bias along the Earth's orbital velocity that varies with the Earth's orbital phase. Time and space transformations are components of the same Lorentz transformation, so clock modeling and range modeling must use the same set of transformation coefficients, whose complete form is given by space-time reference system theory \cite{michaelsoffelShiKongCanKaoXi2015}.

## Related Concepts

- Suborbital
- [Optimal Relative Motion Control](/en/glossary/dynamics/optimal-control/fuel-optimal/)
- Rocket Staging
- Cross-Product Matrix / Skew-Symmetric Matrix
- [Post-Newtonian Parameter, gamma](/en/glossary/fundamentals/gamma/)
- [Gravitational Light Deflection](/en/glossary/fundamentals/gravitational-light-deflection/)
- [Barycentric Inertial Frame](/en/glossary/navigation/barycentric-inertial-frame/)
- [High-Precision Cislunar Space-Time Benchmark](/en/glossary/navigation/high-precision-cislunar-space-time-benchmark/)
