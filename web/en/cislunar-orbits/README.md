---
title: Cislunar Orbits
description: An overview of cislunar orbital dynamics, covering the circular restricted three-body problem, libration point orbit families, near-rectilinear halo orbits, distant retrograde orbits, and transfer corridors.
keywords: cislunar orbits, CR3BP, libration point, NRHO, DRO, halo orbit, transfer orbit
author: 天疆说
date: 2026-03-07
lastUpdated: 2026-08-27
permalink: /en/cislunar-orbits/
wechatShare:
  title: Cislunar Orbit System
  desc: Typical orbit families and design principles in the context of three-body dynamics.
  image: /logo.png
og:
  title: Overview of the Cislunar Orbit System
  description: Typical orbit families and design principles in the context of three-body dynamics.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Overview of the Cislunar Orbit System
  description: Typical orbit families and design principles in the context of three-body dynamics.
  image: /logo.png
---

# Cislunar Orbit System

In near-Earth space, spacecraft are governed mainly by Earth's single central gravity, and orbit shapes are strict Keplerian ellipses. Once entering cislunar space, the gravity of Earth and the Moon couple with each other, and the Keplerian two-body model no longer holds. Spacecraft motion follows restricted three-body problem dynamics, and periodic and quasi-periodic orbit families of diverse shapes evolve in phase space.

Mastering the physical origins and geometric characteristics of these orbit families is the core foundation for lunar mission design, deep-space stationkeeping, and space station orbit selection.

## Essential Differences from Near-Earth Orbits

In transitioning from two-body Keplerian orbits to three-body dynamical systems, orbit design exhibits three fundamental changes:

1. The motion reference frame changes from inertial to rotating synodic: in the rotating coordinate system based on the Earth-Moon line, centrifugal inertial force and Coriolis force are introduced, and the net effective force on a spacecraft at specific equilibrium positions (Lagrange libration points) is zero.
2. The form of energy conservation changes from two-body mechanical energy to the Jacobi integral: the sum of the squared velocity and the effective potential energy of the system forms a conserved quantity; the Jacobi constant precisely delimits the zero-velocity boundaries that the spacecraft can reach or is forbidden to enter.
3. Orbit shapes change from closed planar ellipses to three-dimensional orbit families: there exist halo orbits crossing the Earth-Moon rotating plane, axial orbits perpendicular to the plane, and large-scale retrograde orbits around the Moon.

## Typical Core Mission Orbit Families

| Orbit type | Dynamical characteristics | Typical period and stationkeeping cost | Applicable mission scenarios |
| :--- | :--- | :---: | :--- |
| Near-Rectilinear Halo Orbit (NRHO) | Large-amplitude halo orbit around the L1/L2 points, with very low perilune and very high apolune | Period on the order of a week (6.56 days for the 9:2 synodic-resonant member), annual stationkeeping delta-V of a few m/s | Continuous communications for the lunar south pole, space station gateway orbit, lunar landing transit |
| Distant Retrograde Orbit (DRO) | Retrograde around the Moon in the Earth-Moon rotating plane, period lengthens as amplitude grows (typical mission member about two weeks) | Typical period 10 to 15 days, linearly stable in CR3BP, almost no stationkeeping required | Long-term stable parking stations, deep-space supply storage, space astronomical observation |
| Libration point halo orbit (Halo) | Three-dimensional periodic orbits around the L1/L2/L3 libration points, divided into northern and southern families | Period 10 to 16 days, requiring periodic small maneuvers to maintain stability | Lunar far-side relay communications (e.g., Queqiao), scientific observation platforms |
| Low-energy transfer corridor | Evolves along invariant manifold tubes in three-body phase space, using weak stability boundary capture | Transfer time of weeks to months, delta-V reduced by more than 15% compared with Hohmann transfer | Cargo resupply, micro/nano-satellite lunar exploration, propellant-limited missions |

## Topic Reading Navigation

This section provides in-depth derivations and numerical examples for the three orbit types most widely used in engineering practice:

- Near-rectilinear halo orbit details: Go to [NRHO (Near-Rectilinear Halo Orbit)](/en/cislunar-orbits/nrho/) to learn about bifurcation evolution, design parameters, and high-precision ephemeris multi-revolution correction.
- Distant retrograde orbit details: Go to [DRO (Distant Retrograde Orbit)](/en/cislunar-orbits/dro/) to master dynamical stability mechanisms, phasing strategies, and formation design.
- Earth-Moon transfer orbit design: Go to [Earth-Moon Transfer Orbits](/en/cislunar-orbits/transfer/) to learn about fast Hohmann transfers, weak stability boundary low-energy capture, and launch window analysis.

## Fundamental Theory and Algorithm Support

When deriving orbit computation methods in depth, you can read the background theory sections provided on this site alongside:

- Differential correction and shooting algorithms: [Shooting Method](/en/background/math/shooting-method/)
- Parameter branching and continuation algorithms: [Arclength Continuation Method](/en/background/math/continuation/)
- Long-time structure-preserving integration: [Symplectic Integrator](/en/background/math/symplectic-integrator/)
- Three-body perturbation analysis theory: [Perturbation Theory](/en/background/mechanics/perturbation/)

## Next Steps

After mastering the typical orbit families, you can proceed to [Research Frontiers](/en/research-frontiers/) to review research progress on these orbits in low-energy transfers, space situational awareness, formation flying, and space governance; when encountering unfamiliar terms, you can directly use the site search or consult the [Glossary](/en/glossary/).
