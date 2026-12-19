---
title: L1 Near-Rectilinear Halo Orbit
description: Geometric characteristics, dynamical constraints, and typical mission applications of near-rectilinear halo orbits about the Earth-Moon L1 point.
wechatShare:
  title: L1 Near-Rectilinear Halo Orbit
  desc: Geometric characteristics, dynamical constraints, and typical mission applications of near-rectilinear halo orbits about the Earth-Moon L1 point.
  image: /logo.png
keywords: L1 NRHO, L1 halo orbit, Earth-Moon L1 point, halo orbit design
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-10-01
permalink: /en/cislunar-orbits/nrho/l1-nrho/
---

> Article author: 天疆说
>
> Article edit source: [CislunarSpace](https://cislunarspace.cn)
>
> Source: <https://cislunarspace.cn>

# L1 Near-Rectilinear Halo Orbit

## Location and Geometry

The Earth-Moon L1 libration point lies on the Earth-Moon line at about 15% of the Earth-Moon distance from the Moon, about 326,400 km from Earth, i.e., about 85% of the Earth-Moon distance. At this point, Earth's gravity, the Moon's gravity, and the centrifugal inertial force of the rotating frame reach equilibrium; a spacecraft can remain relatively stationary nearby or oscillate with small amplitude.

The L1 NRHO has a near-rectilinear shape in the synodic frame: the spacecraft oscillates back and forth near the L1 point along a nearly straight but slightly curved path. Unlike standard circular or elliptical orbits, the NRHO trajectory projected in the rotating frame is a highly elongated, slender closed curve lying approximately perpendicular to the plane of the Earth-Moon line\cite{zimovanCharacteristicsDesignStrategies2017}.

## Dynamical Characteristics

The core dynamical constraint of the L1 NRHO comes from conservation of the CR3BP Jacobi constant:

$$C_J = 2 - v^2 + \frac{2(1-\mu)}{r_1} + \frac{2\mu}{r_2}$$

where $\mu = 0.0121505853$ is the Earth-Moon mass ratio parameter.

The quasi-periodicity of the NRHO originates from the intersection of the local stable and unstable manifolds near the L1 point. In the linearized system, perturbations along the stable manifold direction decay exponentially. However, in a real ephemeris model, perturbations such as solar gravity and lunar nonspherical terms cause the orbit to drift gradually, requiring periodic stationkeeping\cite{gimenoEffectiveStabilityNearrectilinear2026}.

Another dynamical feature of the L1 NRHO is its near-polar geometry: southern family members pass over the north side of the Moon and remain visible to the polar regions over long periods, which is one of the reasons missions such as Gateway value NRHOs\cite{williams2017targeting}.

## Design Constraints

NRHO orbit design must satisfy the following key constraints:

1. Amplitude constraint: the amplitude ratio $A_z/A_x$ of an NRHO must be greater than a certain threshold to maintain near-rectilinear character; this threshold is usually taken as $A_z/A_x > 0.5$
2. Jacobi constant: the value of $C_J$ must lie within the range where stable manifolds exist; values too high or too low both lead to orbit escape
3. Lunar collision avoidance: the orbit design must ensure the spacecraft does not descend below the lunar surface

A typical L1 NRHO has a period of about 6.5 to 10 days, varying with family member, and a perilune altitude typically on the order of hundreds to thousands of kilometers\cite{zimovanCharacteristicsDesignStrategies2017}.

## Typical Missions

1. Early missions: the 1978 ISE-3 was not strictly an NRHO, but its orbit design already embodied the idea of halo orbits near L1. Later, the 1997 ACE mission's L1 orbit in the Sun-Earth system was a similar application of the same idea
2. Gateway mission: NASA's selected Gateway operational orbit lies on the L2 southern 9:2 synodic-resonant NRHO, with a period of about 6.56 days. The L1 NRHO was systematically compared as one of the alternative families during planning\cite{williams2017targeting,zimovanCharacteristicsDesignStrategies2017}.
