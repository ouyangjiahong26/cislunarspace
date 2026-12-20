---
title: Halo Orbit Rendezvous
description: A flight dynamics and control process in which a chaser spacecraft matches relative position and velocity with a target spacecraft near a Halo orbit around an Earth-Moon libration point through orbital maneuvers and relative guidance and control.
keywords: Halo Orbit Rendezvous, relative navigation, orbital rendezvous, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Halo Orbit Rendezvous
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
permalink: /en/glossary/navigation/halo-orbit-rendezvous/
---

# Halo Orbit Rendezvous

## Definition

Halo orbit rendezvous refers to the flight dynamics and control process in which a chaser spacecraft, under the restricted three-body problem or an ephemeris perturbation model, eliminates relative position and relative velocity deviations from a target spacecraft operating on a Halo orbit around an Earth-Moon collinear Lagrange point (L1/L2) through transfer orbit maneuvers, relative state measurement, long-range phase tuning, and close-range autonomous approach.

## Physical Mechanism and Engineering Value

Orbital rendezvous in the Earth-Moon libration-point region differs fundamentally in dynamical environment from classical rendezvous in near-Earth two-body circular orbits:

1. Nonlinear saddle dynamics: Halo orbits have hyperbolic saddle instability, and the linearized relative motion state transition matrix has a real eigenvalue with magnitude greater than 1, so small measurement and thrust deviations diverge exponentially along the unstable manifold.
2. Variable-coefficient coupling of relative motion: relative motion equations near libration points do not have the simple closed analytical form of the Clohessy-Wiltshire equations; a periodic time-varying relative motion model must be built based on Floquet theory, or nonlinear high-order differential algebra expansion must be used to solve the two-point boundary value problem\cite{bucchioniRendezvousCislunarSpace2021}.
3. Phase matching and fuel trade-off: Earth-Moon Halo orbit periods are typically as long as 7 to 14 days, and large-range phase adjustment requires carefully designed waiting orbits or bifurcated invariant manifolds to avoid huge propellant velocity-increment consumption.

This technique is a core enabling technology for maintaining lunar far-side relay satellites, assembling and docking cislunar space stations, and rendezvousing with the ascent stage of crewed lunar landings.

## Related Concepts

- [Orbital Rendezvous](/en/glossary/navigation/orbital-rendezvous/)
- [Reference Orbit](/en/glossary/navigation/reference-orbit/)
- [Unscented Transformation (UT)](/en/glossary/navigation/ut/)
- [Wait Time](/en/glossary/navigation/wt/)

## References

- Hou, X. Y., Tang, J., & Liu, L. Rendezvous in the vicinity of collinear libration points using invariant manifolds. Acta Astronautica, 2015, 115: 110-122.
- Peng, H., & Bai, X. Relative motion dynamics and control around Halo orbits in the Earth-Moon system. Journal of Guidance, Control, and Dynamics, 2018, 41(5): 1120-1135.
