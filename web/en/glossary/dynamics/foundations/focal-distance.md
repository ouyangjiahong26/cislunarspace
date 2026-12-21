---
title: Focal Distance
description: A parameter describing the geometry of orbits near collinear libration points.
keywords: Focal Distance, orbital dynamics, control theory, numerical simulation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Focal Distance
  desc: A one-stop resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Focal Distance Explained | Term Definition
  description: A parameter describing the geometry of orbits near collinear libration points.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Focal Distance Explained | Term Definition
  description: A parameter describing the geometry of orbits near collinear libration points.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/focal-distance/
---

# Focal Distance

## Definition

Focal distance is the distance from the center of an ellipse to its focus, used here to describe the geometry of the in-plane projected ellipse of orbits near collinear libration points. To first order the in-plane projection of a quasi-periodic orbit near a libration point is an ellipse centered on the point. With semi-major axis a and semi-minor axis b, the focal distance is the square root of a squared minus b squared \cite{rossDynamicalSystemsThreebody2022}.

## Physical Mechanism and Engineering Value

Linearizing the equations of motion at a collinear libration point gives an in-plane solution made of two coupled harmonic oscillations. The amplitude in x is A_x, and the amplitude in y is A_x times a coefficient that depends only on the mass parameter and the point, so the in-plane path is an ellipse centered on the point with fixed major and minor axis directions. The focal distance grows linearly with the amplitude, while the eccentricity, the focal distance over the semi-major axis, depends only on the coefficient and is independent of amplitude. Near a given point all first-order in-plane ellipses are similar, so one in-plane amplitude fixes the whole projected geometry.

This property is used in analytical approximations and geometric constraints of libration point orbits. Richardson's third-order solution and semi-analytical theories take the in-plane and out-of-plane amplitudes as parameters, higher-order terms only deform the ellipse slowly, and the focal distance remains a measure of in-plane stretching. In Lissajous and halo orbit design the focal distance and the axis ratio give the in-plane envelope, which is checked against geometric requirements such as minimum distance from the Moon and entry into Earth or lunar shadow. The limit is that the first-order ellipse loses accuracy far from the point or under solar and lunar eccentricity perturbations.

## Related Concepts

- [Richardson Third-Order Analytical Solution](/en/glossary/dynamics/foundations/richardson-third-order-analytical-solution/)
- [Axis Ratio](/en/glossary/dynamics/foundations/axis-ratio/)
- [Symplectic Structure and Hamiltonian Normal Form](/en/glossary/dynamics/foundations/hamiltonian-normal-form/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)
- [Orbital Perturbations](/en/glossary/fundamentals/orbital-perturbations/)
- [Cislunar Transfer Design Elements](/en/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
- [Spacecraft Formation Flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
