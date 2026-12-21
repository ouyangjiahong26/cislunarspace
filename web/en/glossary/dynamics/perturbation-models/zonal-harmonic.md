---
title: Zonal Harmonic
description: Harmonic function terms in Earth's gravitational potential that are independent of longitude and depend only on latitude, such as J2, J3, and J4.
keywords: zonal harmonic, Zonal Harmonic, dynamics, orbit, control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Zonal Harmonic
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Zonal Harmonic Explained | Term Definition
  description: Harmonic function terms in Earth's gravitational potential that are independent of longitude and depend only on latitude, such as J2, J3, and J4.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Zonal Harmonic Explained | Term Definition
  description: Harmonic function terms in Earth's gravitational potential that are independent of longitude and depend only on latitude, such as J2, J3, and J4.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/zonal-harmonic/
---

# Zonal Harmonic

## Definition

A zonal harmonic is a term of order zero in the spherical harmonic expansion of a body's gravity potential. It varies only with latitude and is independent of longitude. The J2, J3, and J4 terms of Earth's potential are examples \cite{ZhangRenWeiWeiXingGuiDaoZiTaiDongLiXueYuKongZhi1998}.

## Physical Mechanism and Engineering Value

Zonal harmonics describe the axisymmetric part of a body's shape and density distribution: J2 corresponds to flattening and is the largest nonspherical term in Earth's potential, J3 reflects the north-south asymmetry or pear shape, and higher zonal terms add finer latitude structure. Their effect on an orbit splits into secular, long-period, and short-period parts. J2 makes the orbital plane precess and the argument of perigee drift, with rates proportional to powers of the semi-major axis and eccentricity, which is the basis of repeating-ground-track, Sun-synchronous, and frozen orbit design. Long-period terms swing the orbital elements slowly, and short-period terms oscillate within each revolution.

In cislunar space Earth's J2 is the first-order correction to high-altitude spacecraft, Earth-Moon transfers, and restricted three-body models. Adding zonal terms to the perturbed restricted three-body problem shifts the libration points and changes the amplitudes of periodic orbits \cite{abouelmagdEffectOblatenessPerturbed2013}. The Moon's own J2 affects the frozen condition and long-term stability of low lunar polar orbits. In practice, averaging methods keep only the secular J2 terms for long-arc prediction and constellation design, the relative motion equations for formation flight have J2-including linearized forms, and precision orbit determination truncates zonal terms together with the other degrees at a level consistent with observation accuracy \cite{ZhangRenWeiWeiXingGuiDaoZiTaiDongLiXueYuKongZhi1998}.

## Related Concepts

- Bivariate Gaussian Distribution
- Midcourse Impulse
- Zero-Thrust Reference Trajectory
- [Co-state Variables](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Spherical Harmonic Gravity](/en/glossary/dynamics/perturbation-models/spherical-harmonic-gravity/)
- [Non-Spherical Gravity Perturbation](/en/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)
