---
title: Libration Point Orbit (LPO)
description: A collective term for periodic orbits around libration points. In the narrow sense it refers to a subset of unstable periodic orbits in the three-body problem (the collinear case); in the broad sense it covers the Lyapunov, vertical, halo, Lissajous, and quasi-halo families at collinear points and the short-period, long-period, and vertical families at triangular points.
keywords: libration point orbit, Libration Point Orbit, LPO, libration orbit, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Libration Point Orbit (LPO)
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Libration Point Orbit (LPO) Explained | Term Definition
  description: A collective term for periodic orbits around libration points. In the narrow sense it refers to a subset of unstable periodic orbits in the three-body problem (the collinear case); in the broad sense it covers the Lyapunov, vertical, halo, Lissajous, and quasi-halo families at collinear points and the short-period, long-period, and vertical families at triangular points.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Libration Point Orbit (LPO) Explained | Term Definition
  description: A collective term for periodic orbits around libration points. In the narrow sense it refers to a subset of unstable periodic orbits in the three-body problem (the collinear case); in the broad sense it covers the Lyapunov, vertical, halo, Lissajous, and quasi-halo families at collinear points and the short-period, long-period, and vertical families at triangular points.
  image: /logo.png
permalink: /en/glossary/orbits/libration-point-periodic-orbit/
---

# Libration Point Orbit (LPO)

## Definition

A libration point orbit is the collective name for periodic orbits moving around libration points. The narrow definition takes a subset of unstable periodic orbits in the three-body problem (\cite{renOptimalLowthrustTransfers2012}, whose study is limited to the planar collinear case). The broad collective term covers all periodic orbit families near collinear and triangular libration points (the family tree of \cite{qiaoOrbitalParameterCharacterization2025,heDesignCislunarNavigation2025}). In the literature, a collinear Lagrangian point orbit refers to a periodic or quasi-periodic orbit around L1/L2 (and L3), such as a Lissajous or halo orbit \cite{bucchioniRendezvousCislunarSpace2021}.

## Saddle-Periodic Structure and Family Tree of Collinear Points

The motion modes at a collinear equilibrium point are saddle × center × center: the periodic component produces periodic motion around the point, and the saddle component produces motion toward and away from these periodic solutions, namely the stable and unstable invariant manifolds. At the same energy, different libration point periodic orbits can be connected by manifolds for zero-cost transfers \cite{renOptimalLowthrustTransfers2012} and results such as Koon 2000 cited therein. \cite{qiaoOrbitalParameterCharacterization2025}.

Family tree \cite{qiaoOrbitalParameterCharacterization2025,heDesignCislunarNavigation2025}: the collinear points L1/L2/L3 each have Lyapunov, southern/northern halo, and vertical families, as well as Lissajous, quasi-halo, and quasi-Lyapunov orbits (quasi-Lyapunov orbits are the boundary between Lissajous and quasi-halo orbits). The triangular points L4/L5 each have planar (short-period/long-period) and vertical families, see [tadpole orbit](/en/glossary/orbits/tadpole-orbit/).

## Replacement in the Four-Body Model

In the bicircular four-body problem, the equilibrium points and periodic orbits are replaced respectively by periodic orbits and invariant tori: the libration point is replaced by a periodic orbit ([dynamical substitute orbit](/en/glossary/orbits/dynamical-substitute/), continued from small ε to 1), and the periodic orbit is replaced by an invariant torus \cite{renOptimalLowthrustTransfers2012}.

## Cataloging Applications

In the context of cislunar space situational awareness, cataloging space objects in the libration point region (identification, tracking, recording, and classification) can use a characteristic-parameter method: a symplectic transformation decomposes the motion into hyperbolic, in-plane central, and vertical central modes, yielding six characteristic parameters [q₁,p₁,I₂,θ₂,I₃,θ₃] in one-to-one correspondence with the state vector, supplemented by a Poincaré section at θ₃=π/2 as the cataloging base map; orbit identification becomes an optimization problem that is robust to errors on the order of 100 km/1 m/s under an ephemeris model \cite{qiaoOrbitalParameterCharacterization2025}.

## Terminology Variants

| Terminology | Meaning | Source |
|------|------|------|
| Libration point orbit (LPO) | Collective term for libration point periodic orbits (narrowly, a subset of unstable periodic orbits) | \cite{renOptimalLowthrustTransfers2012} |
| Collinear libration point orbit | Periodic/quasi-periodic orbits around collinear points (Lissajous, halo, etc.) | \cite{bucchioniRendezvousCislunarSpace2021} |
| Libration point orbit cataloging | Space object identification and classification method based on six characteristic parameters | \cite{qiaoOrbitalParameterCharacterization2025} |

## Related Concepts

- [Libration Point](/en/glossary/orbits/lagrangian-point/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Vertical Orbit](/en/glossary/orbits/vertical-orbit/)
- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)
