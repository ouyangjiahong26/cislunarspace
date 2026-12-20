---
title: Adaptive Trajectory Design (ATD)
description: An efficient interactive orbit design and numerical optimization computing environment developed at Purdue University for complex multi-body gravitational environments in cislunar space and deep space.
keywords: adaptive trajectory design, Adaptive Trajectory Design, ATD, other
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Adaptive Trajectory Design (ATD)
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/other/atd/
---

# Adaptive Trajectory Design (ATD)

## Definition

Adaptive Trajectory Design (ATD) is a high-performance interactive trajectory design and manifold analysis software platform developed by the Dynamical Systems and Astrodynamics team at Purdue University, aimed at nonlinear multi-body gravitational fields. The tool integrates a circular restricted three-body problem periodic orbit database, invariant manifold generation algorithms, a two-level multiple-shooting differential corrector, and an adaptive continuous transition algorithm to high-fidelity multi-body ephemeris models.

## Physical Mechanism and Engineering Value

In cislunar and deep-space trajectory design, a huge dynamical gap exists between simplified theoretical three-body dynamics and real, complex, perturbed ephemeris models; ATD provides a systematic engineering bridge:

1. Smooth continuation from theoretical models to high-fidelity ephemeris: ATD allows orbit designers to invoke low-energy dynamics catalogs (such as NRHO, Halo orbits, and manifold tubes) in an interactive interface; by applying multi-node variable constraints and adaptive grid refinement, and using a damped Newton multiple-shooting method to rapidly eliminate position and velocity discontinuities, theoretical trajectories converge seamlessly to a real ephemeris integration model including Sun/Moon perturbations, planetary gravity, and non-spherical gravity.
2. Modular trajectory splicing and optimization: supports mixed splicing of low-thrust electric propulsion arcs and multi-impulse propulsion arcs, automatically solves for optimal switching points, and can directly output standardized orbit files for interfacing with high-precision mission verification software (such as GMAT and STK).
3. Accelerating space mission architecture studies: ATD has played a key supporting role in the Gateway space station orbit maintenance in cislunar space, the ARTEMIS Earth-Moon libration-point exploration, and the CAPSTONE CubeSat low-energy Earth-Moon transfer architecture studies\cite{foltaEarthMoonLibration2014}.

## Related Concepts

- [General Mission Analysis Tool (GMAT)](/en/glossary/other/gmat/)
- [Systems Tool Kit (STK)](/en/glossary/other/stk/)
- [Orbit Chain](/en/glossary/orbits/orbit-chain/)
- [Reference Orbit](/en/glossary/navigation/reference-orbit/)

## References

- Howell K C, Pavlak T A, Woodard M. Trajectory design and targeting in the Earth-Moon system using Adaptive Trajectory Design. *AAS/AIAA Space Flight Mechanics Meeting*, Charleston, SC, 2012: AAS 12-164.
