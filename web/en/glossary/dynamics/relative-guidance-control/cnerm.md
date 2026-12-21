---
title: Circular Non-linear Equations of Relative Motion (CNERM)
description: A set of nonlinear equations of relative motion based on the CR3BP assumption, neglecting the eccentricity effect of the primary bodies. It has good accuracy near apolune, with errors at the centimeter level, and can meet the requirements of short-range rendezvous guidance.
keywords: Circular Non-linear Equations of Relative Motion, CNERM, cislunar space, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Circular Non-linear Equations of Relative Motion (CNERM)
  desc: A one-stop resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Circular Non-linear Equations of Relative Motion Explained | Term Definition
  description: A set of nonlinear equations of relative motion based on the CR3BP assumption, neglecting the eccentricity effect of the primary bodies. It has good accuracy near apolune, with errors at the centimeter level, and can meet the requirements of short-range rendezvous guidance.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Circular Non-linear Equations of Relative Motion Explained | Term Definition
  description: A set of nonlinear equations of relative motion based on the CR3BP assumption, neglecting the eccentricity effect of the primary bodies. It has good accuracy near apolune, with errors at the centimeter level, and can meet the requirements of short-range rendezvous guidance.
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/cnerm/
---

# Circular Non-linear Equations of Relative Motion

## Definition

The Circular Non-linear Equations of Relative Motion (CNERM) are a set of nonlinear equations written directly in the position and velocity of a chaser relative to a target under the circular restricted three-body problem assumption. They keep the full nonlinearity of the gravity terms and neglect only the time-varying effects caused by the eccentricity of the primary orbit. Their accuracy is good near apolune, with errors at the centimeter level, which meets the needs of short-range rendezvous guidance \cite{innocentiDynamicsControlAnalysis2022}.

## Physical Mechanism and Engineering Value

In the synodic frame, write the acceleration of the chaser and of the target under Earth and Moon gravity and the inertial terms of the rotating frame, subtract the two, and replace the chaser position by the target position plus the relative position. The result is CNERM. Unlike the linearized equations there is no first-order truncation, so the second- and higher-order dependence of the gravity on the relative position is kept in full and the equations remain valid at larger relative distances. The assumption of circular primary orbits makes the equations autonomous in the synodic frame. Near apolune the spacecraft is far from the Moon, the lunar gravity gradient is weak, the nonlinear terms are comparatively weak, and the main error comes from neglecting the eccentricity of the lunar orbit. Numerical tests reach centimeter-level accuracy.

CNERM is used for short-range rendezvous guidance near distant retrograde orbits and near-rectilinear halo orbits: it serves as the prediction model inside a guidance law, the relative state is integrated directly for a given impulse sequence, and the impulse magnitudes and directions are solved for. It is more complex than the linearized equations but needs no second-order partial derivatives of the target orbit, is simple to implement, and is more accurate than a linearized model at relative distances of tens of kilometers. The limit is that it holds only under the circular restricted three-body problem assumption. Near the Moon or through perilune the eccentricity effect cannot be neglected, and the equations under the elliptic restricted three-body problem or direct integration of the full nonlinear dynamics must be used instead.

## Related Concepts

- [Relative Motion](/en/glossary/dynamics/relative-guidance-control/relative-motion/)
- [Elliptic Linearized Equations of Relative Motion (ELERM)](/en/glossary/dynamics/relative-guidance-control/elliptic-linearized-equations-of-relative-motion/)
- [Multi-Impulsive Staging Guidance (MISG)](/en/glossary/dynamics/relative-guidance-control/misg/)
- [Planar Circular Restricted Three-Body Problem (PCRTBP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- Libration Point Orbit
- State Transition Matrix
- Six-Degree-of-Freedom
- [Gauss Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
