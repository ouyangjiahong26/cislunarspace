---
title: Sub-Optimal Feedback Control
description: A near-optimal control strategy for multi-revolution low-thrust transfers. Based on a large number of numerical solutions to the minimum-time transfer problem between non-coplanar elliptical and circular orbits in a central gravitational field, the optimal thrust direction angles (pitch and yaw) are expressed as a lookup-table interpolation function of instantaneous orbital elements (perigee radius, apogee radius, and inclination). It approaches the average optimal solution under perturbation-free conditions and is robust to perturbation accelerations and control errors. This article extends it to low-thrust transfers to cislunar libration points and Halo orbits.
keywords: Sub-Optimal Feedback Control, SOFC, sub-optimal feedback control, navigation, orbit determination, GNSS, Kalman filter
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Sub-Optimal Feedback Control
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Sub-Optimal Feedback Control Explained | Term Definition
  description: A near-optimal control strategy for multi-revolution low-thrust transfers. Based on a large number of numerical solutions to the minimum-time transfer problem between non-coplanar elliptical and circular orbits in a central gravitational field, the optimal thrust direction angles (pitch and yaw) are expressed as a lookup-table interpolation function of instantaneous orbital elements (perigee radius, apogee radius, and inclination). It approaches the average optimal solution under perturbation-free conditions and is robust to perturbation accelerations and control errors. This article extends it to low-thrust transfers to cislunar libration points and Halo orbits.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Sub-Optimal Feedback Control Explained | Term Definition
  description: A near-optimal control strategy for multi-revolution low-thrust transfers. Based on a large number of numerical solutions to the minimum-time transfer problem between non-coplanar elliptical and circular orbits in a central gravitational field, the optimal thrust direction angles (pitch and yaw) are expressed as a lookup-table interpolation function of instantaneous orbital elements (perigee radius, apogee radius, and inclination). It approaches the average optimal solution under perturbation-free conditions and is robust to perturbation accelerations and control errors. This article extends it to low-thrust transfers to cislunar libration points and Halo orbits.
  image: /logo.png
permalink: /en/glossary/navigation/sofc/
---

# Sub-Optimal Feedback Control

## Definition

A near-optimal control strategy for multi-revolution low-thrust transfers. Based on a large number of numerical solutions to the minimum-time transfer problem between non-coplanar elliptical and circular orbits in a central gravitational field, the optimal thrust direction angles (pitch and yaw) are expressed as a lookup-table interpolation function of instantaneous orbital elements (perigee radius, apogee radius, and inclination). It approaches the average optimal solution under perturbation-free conditions and is robust to perturbation accelerations and control errors. This article extends it to low-thrust transfers to cislunar libration points and Halo orbits, simplifying the trajectory computation problem to a one-parameter boundary value problem (when initial mass is specified) or a Cauchy problem (when final mass is specified)\cite{ivanyukhinLowenergySuboptimalLowthrust2019}.

## Application Value

Sub-optimal feedback control provides precise positioning capability for cislunar spacecraft and is a key technology for achieving autonomous navigation.

## Related Concepts

- [Autonomous Orbit Determination](/en/glossary/navigation/aod/)
- [Lunar Global Positioning System, LGPS](/en/glossary/navigation/lgps/)
- [Dilution of Precision, DOP](/en/glossary/navigation/dilution-of-precision/)
- Direction Cosine Matrix

## References

- Petukhov, 2011, Cosmic Res., 49(2), 121-130
