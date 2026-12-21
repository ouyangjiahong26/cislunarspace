---
title: Drift Trajectory
description: An orbit constructed using the direction corresponding to a singular value close to 1 in the Cauchy-Green tensor, so that the spacecraft maintains a controlled drift near the target Halo orbit without diverging.
keywords: drift trajectory, Drift Trajectory, orbit design, periodic orbit, transfer orbit, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Drift Trajectory
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Drift Trajectory Explained | Term Definition
  description: An orbit constructed using the direction corresponding to a singular value close to 1 in the Cauchy-Green tensor, so that the spacecraft maintains a controlled drift near the target Halo orbit without diverging.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Drift Trajectory Explained | Term Definition
  description: An orbit constructed using the direction corresponding to a singular value close to 1 in the Cauchy-Green tensor, so that the spacecraft maintains a controlled drift near the target Halo orbit without diverging.
  image: /logo.png
permalink: /en/glossary/orbits/drift-trajectory/
---

# Drift Trajectory

## Definition

A drift trajectory is a relative-motion orbit built along the direction that corresponds to the singular value close to 1 of the Cauchy-Green tensor: when the chaser is offset from the target halo orbit along that direction, it keeps drifting in a controlled way near the target without diverging \cite{liuRendezvousDockingOperations2025}.

## Physical Mechanism and Engineering Value

The Cauchy-Green tensor is the product of the state transition matrix and its transpose. Its singular values give the factor by which initial separations along each direction are stretched or compressed over a time span. A halo orbit has strong unstable and stable directions, with singular values far above and far below 1, so any offset with components along them grows or decays exponentially within days and leads to departure or collision. The direction paired with a singular value near 1 is neutral: it neither grows nor shrinks, and an offset along it stays within a bounded region around the target for a long time, forming a slow drift.

In engineering this gives a passively safe approach and hold: the chaser parks on the drift trajectory before the final approach, cannot run into the target without maneuvers, and the ground can inspect the state and wait for the window. The limit is that the neutral direction depends on the chosen time span. Changing the span changes the direction, and the offset must be updated with the phase on the target orbit.

## Related Concepts

- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Cauchy-Green Tensor Method](/en/glossary/dynamics/foundations/cauchy-green-tensor-method/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Far Rendezvous](/en/glossary/orbits/far-rendezvous/)
- [Proximity Operations](/en/glossary/navigation/proximity-operations/)
