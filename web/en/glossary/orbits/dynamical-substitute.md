---
title: Dynamical Substitute
description: A family of quasi-periodic orbits that replaces collinear libration points under real perturbations and acts as time-varying equilibrium points. Covers amplitude and instability, computation of the quasi-periodic series, the seed role for Lissajous and Halo orbits, the ephemeris-model counterpart of periodic orbits, and the orbit-keeping implications of removing the unstable component.
keywords: dynamical substitute, dynamical substitute, dynamical substitutes, dynamical substitute, dynamical substitutes, time-varying equilibrium point, quasi-periodic orbit, real-force model, ephemeris model, collinear libration point, orbit keeping
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Dynamical Substitute
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Dynamical Substitute Explained | Term Definition
  description: Quasi-periodic orbits that replace collinear libration points under real perturbations and act as time-varying equilibrium points. Covers amplitude and instability, computation, ephemeris-model generalization, and orbit-keeping implications.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Dynamical Substitute Explained | Term Definition
  description: Quasi-periodic orbits that replace collinear libration points under real perturbations and act as time-varying equilibrium points. Covers amplitude and instability, computation, ephemeris-model generalization, and orbit-keeping implications.
  image: /logo.png
permalink: /en/glossary/orbits/dynamical-substitute/
aliases:
  - dynamical substitute
  - dynamical substitutes
  - 动力学替代
  - 动力学替身
  - 动力学替代点
related:
  - ref: fundamentals/invariant-torus
    relation: related
  - ref: fundamentals/numerical-ephemeris
    relation: related
  - ref: orbits/quasi-halo-orbit
    relation: related
---

# Dynamical Substitute

## Definition

A dynamical substitute is a quasi-periodic orbit that replaces a libration point under a real-force or ephemeris model. In the circular restricted three-body problem, collinear libration points are equilibrium points where a probe can remain or move periodically around. Once perturbations such as solar gravity and lunar orbital eccentricity are included, collinear libration points are no longer equilibrium points and retain only geometric meaning. When lunar motion is treated as quasi-periodic, a special family of quasi-periodic orbits exists near the geometric point; this family acts as a time-varying equilibrium point and is called a dynamical substitute \cite{houStationkeepingSmallAmplitude2011,houQuasiperiodicMotionsCollinear2011a}.

From a dynamical perspective, motion around a geometric libration point is actually motion around the dynamical substitute. When mission design refers to operating near L1 or L2, the object of motion in the real-force model is the dynamical substitute, not the geometric point \cite{houStationkeepingSmallAmplitude2011}.

## Amplitude and Instability

In the real Earth-Moon system, the dynamical substitutes of all three collinear points are very small relative to the length unit. Hou, Liu, and Tang take the mean Earth-Moon distance as the length unit $[L]=384\,747\,981$ m; the three frames of Figure 1 in the original paper use $[L]/10^6$, $[L]/10^5$, and $[L]/10^3$ as display units, corresponding to the substitutes of L1, L2, and L3, respectively \cite{houStationkeepingSmallAmplitude2011}.

A dynamical substitute is generally unstable. Linearizing in its vicinity decomposes the uncontrolled motion into unstable, stable, and center components. Keeping only the center component yields a Lissajous orbit, and Halo orbits appear as the amplitude increases. A common orbit-keeping approach is to remove the unstable component; on this basis, Hou et al. take the dynamical substitute itself as the nominal orbit and give two keeping strategies, comparing the keeping cost for amplitudes of 380 km and 3800 km in an L2 example \cite{houStationkeepingSmallAmplitude2011}.

## Computation

Hou and Liu construct the dynamical substitute under the assumption that lunar motion is quasi-periodic. It is written as a quasi-periodic series containing the fundamental frequencies of lunar motion, with the frequency set obtained by FFT analysis. When planetary terms are neglected, the set contains four frequencies, whose values in the normalized units adopted by Hou et al. are approximately 0.9915, 0.0748, 0.9252, and 1.0040 \cite{houStationkeepingSmallAmplitude2011}. For L1 and L2, they reduce the variational equations near the dynamical substitute to nearly constant-coefficient matrices, separate the three components using quasi-Floquet theory, construct higher-order analytical expressions for the center manifold, and then numerically compute Lissajous and Halo orbits using the analytical solutions as initial values \cite{houQuasiperiodicMotionsCollinear2011a}.

## Generalization to the Ephemeris Model

The same name is also used for the counterpart of periodic orbits in higher-fidelity models. In the elliptic restricted three-body problem (ER3BP), Baresi takes the (2:9) and (1:4) synodic-resonant near-rectilinear Halo orbits as the Gateway baseline, first computes the dynamical substitutes of these orbits, then uses a two-dimensional torus map to generate initial values for ephemeris-model orbits; trajectory optimization based on this yields continuous ballistic arcs around the Moon exceeding one year \cite{baresiTransitionTwodimensionalQuasiperiodic2023}.

Qiao et al. generalize the computation of dynamical substitutes to the ephemeris model. They decouple the forced motion in a Hamiltonian framework and compute the substitute trajectories, reconstruct a dynamical system that restores equilibrium-point characteristics, and use an iteration method based on frequency analysis to give approximate analytical solutions for the five libration points over a 360-year span \cite{qiaoCalculationDynamicalSubstitute2025}.

## Conceptual Distinctions

Versus libration points. A libration point is an equilibrium point of the CR3BP, with its position fixed by the mass ratio. A dynamical substitute is meaningful only in a real-force or ephemeris model; its position varies with lunar motion and it plays the role of a time-varying equilibrium point.

Versus general quasi-periodic orbits. A dynamical substitute is a specific family of quasi-periodic orbits, identified by its replacement of a geometric libration point and its role as a time-varying equilibrium point. Motion near a dynamical substitute can take the center component to yield Lissajous orbits, which transition to Halo orbits as the amplitude increases; these orbits are not the same object as the dynamical substitute itself \cite{houStationkeepingSmallAmplitude2011}.

Versus quasi-Halo orbits. A quasi-Halo orbit is a quasi-periodic orbit librating around a Halo orbit in the CR3BP \cite{gomezQuasihaloOrbitsAssociated1998}. A dynamical substitute is the replacement object for a libration point or reference periodic orbit in a high-fidelity model. Both are quasi-periodic motions, but they differ in model level and in the object being replaced.

Versus invariant tori. A dynamical substitute is a quasi-periodic orbit whose states densely fill an invariant torus; the former concerns the trajectory, while the latter concerns the geometric structure carrying it. This is also why a two-dimensional torus map can be used to generate initial values for ephemeris orbits \cite{baresiTransitionTwodimensionalQuasiperiodic2023}.

## Related Concepts

- [Collinear Libration Points](/en/glossary/dynamics/libration-point-orbits/collinear-libration-points/)
- [Libration Point / Lagrangian Point](/en/glossary/orbits/lagrangian-point/)
- [Invariant Torus & Quasi-Periodic Tori](/en/glossary/fundamentals/invariant-torus/)
- [Numerical Ephemeris](/en/glossary/fundamentals/numerical-ephemeris/)
- [Quasi-Halo Orbit](/en/glossary/orbits/quasi-halo-orbit/)
- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Near-Rectilinear Halo Orbit, NRHO](/en/glossary/orbits/nrho/)
- [Libration Point Periodic Orbit](/en/glossary/orbits/libration-point-periodic-orbit/)
