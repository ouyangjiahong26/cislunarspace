---
title: Elliptic Linearized Equations of Relative Motion (ELERM)
description: Linearized relative motion equations obtained in the elliptic restricted three-body problem framework, with time-varying coefficients depending on the target spacecraft motion.
keywords: Elliptic Linearized Equations of Relative Motion, ELERM, Elliptic Linearized Equations of Relative Motion, orbital mechanics, dynamics, control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Elliptic Linearized Equations of Relative Motion (ELERM)
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Elliptic Linearized Equations of Relative Motion (ELERM) Explained | Term Definition
  description: Linearized relative motion equations obtained in the elliptic restricted three-body problem framework, with time-varying coefficients depending on the target spacecraft motion.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Elliptic Linearized Equations of Relative Motion (ELERM) Explained | Term Definition
  description: Linearized relative motion equations obtained in the elliptic restricted three-body problem framework, with time-varying coefficients depending on the target spacecraft motion.
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/elliptic-linearized-equations-of-relative-motion/
---

# Elliptic Linearized Equations of Relative Motion (ELERM)

## Definition

The Elliptic Linearized Equations of Relative Motion (ELERM) are a set of linear time-varying equations obtained by linearizing the equations of motion of a chaser relative to a target about the target orbit within the elliptic restricted three-body problem. Their coefficients vary with time and depend on the target motion, so they can only be used once the target orbit is given \cite{cuevasdelvalleRelativeDynamicsModern2022}.

## Physical Mechanism and Engineering Value

Expanding the difference of the restricted three-body gravitational accelerations of the two spacecraft in the relative position and keeping the first-order terms yields ELERM. The equations consist of a tidal term built from the partial derivatives of the gravity at the target with respect to position, Coriolis and centrifugal terms from the rotating frame, and a known forcing term from the residual acceleration of the target orbit. In the elliptic restricted three-body problem the primary separation and the angular velocity vary with the true anomaly, so these coefficients are periodic in time, the equations are not time-invariant, eigen-decomposition cannot split the modes directly, and the relative motion is described by a state transition matrix.

ELERM is used for rendezvous and formation design near libration point orbits: the target flies on a libration point orbit, the chaser approaches from a few to tens of kilometers away, and the linear equations evaluate quickly where a given initial relative state will be after several revolutions, which lets the impulse times and magnitudes be chosen. They also serve as the model for a linear quadratic regulator. Compared with the linearized equations under the circular restricted three-body problem, ELERM keeps the periodic variation caused by the eccentricity of the lunar orbit and is more accurate for long arcs spanning several primary periods. The limit is that linearization holds only when the relative distance is much smaller than the target's distance to the primaries, and the time-varying coefficients make closed-form solutions hard to obtain.

## Related Concepts

- [Relative Motion](/en/glossary/dynamics/relative-guidance-control/relative-motion/)
- [Circular Non-linear Equations of Relative Motion (CNERM)](/en/glossary/dynamics/relative-guidance-control/cnerm/)
- [Elliptic Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/er3bp/)
- [Planar Circular Restricted Three-Body Problem (PCRTBP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Monte Carlo Trajectory Shooting (MCTS)](/en/glossary/dynamics/numerical-methods/mcts/)
- Powered Lunar Flyby (PLF)
- Insertion Delta-V
