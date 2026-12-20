---
title: Earth-Moon Barycenter Rotating Frame
description: A pulsating or quasi-inertial synodic reference frame with its origin at the Earth-Moon system barycenter and rotating synchronously with the revolution of the Earth-Moon primary bodies.
keywords: Earth-Moon barycenter rotating frame, Earth-Moon Barycenter Rotating Frame, coordinate frame, CR3BP, synodic frame
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Earth-Moon Barycenter Rotating Frame
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
permalink: /en/glossary/navigation/earth-moon-barycenter-rotating-frame/
---

# Earth-Moon Barycenter Rotating Frame

## Definition

The Earth-Moon barycenter rotating frame (also called the Earth-Moon synodic frame) is a non-inertial moving reference frame whose origin is the system barycenter of the Earth and Moon primaries and which rotates synchronously with the Earth-Moon line around their common barycenter. Its basic definition: the $X$ axis points from the Earth center to the Moon center; the $Z$ axis is parallel to the Earth-Moon relative orbital angular momentum vector; the $Y$ axis lies in the Earth-Moon orbital plane and forms a right-handed Cartesian frame with the $X$ and $Z$ axes\cite{szebehelyTheoryOrbitRestricted1967}.

## Physical Mechanism and Engineering Value

In an inertial reference frame, because both the Earth and Moon revolve rapidly around their barycenter, spacecraft equations of motion exhibit extremely complex periodic time-varying characteristics. The Earth-Moon barycenter rotating frame transforms the time-varying system into an autonomous or nearly autonomous dynamical system through a non-inertial transformation:

1. Fixes the positions of the two primaries and equilibrium points: in the dimensionless circular restricted three-body problem (CR3BP), the Earth and Moon coordinates in the rotating frame are strictly fixed at $(-\mu, 0, 0)$ and $(1-\mu, 0, 0)$ ($\mu \approx 0.01215$ is the Earth-Moon mass ratio), and the Lagrange libration points $L_1-L_5$ become static mechanical equilibrium points in phase space.
2. Explicitly introduces inertial centrifugal force and Coriolis force: the effective gravitational potential of the system includes true Earth gravitation, Moon gravitation, and the inertial centrifugal potential derived from frame rotation, establishing the unique scalar constant of motion, the Jacobi integral $C_j$.
3. Intuitively reveals orbital geometric topology: halo orbits, NRHO orbits, DRO orbits, and invariant manifold tubes appear as clear static closed or bifurcated geometric surfaces in the rotating frame, greatly simplifying space situational awareness, rendezvous corridor design, and formation configuration control.

This frame is the standard reference framework for all cislunar orbit dynamics analysis, mission orbit selection, and flight guidance and control.

## Related Concepts

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)
- [Barycentric Rotating Frame](/en/glossary/navigation/barycentric-rotating-frame/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

## References

- Roy, A. E. Orbital Motion (4th Edition). Institute of Physics Publishing, 2005.
