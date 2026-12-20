---
title: Trajectory Section Width
description: A geometric metric describing the phase-point distribution range and dynamical stability boundary of cislunar distant retrograde orbits and neighboring quasi-periodic motions on a Poincaré section.
keywords: trajectory section width, Trajectory Section Width, orbit design, orbital mechanics, transfer orbit, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Trajectory Section Width
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/orbits/trajectory-section-width/
---

# Trajectory Section Width

## Definition

Trajectory Section Width refers to the maximum span and geometric envelope width of the position coordinates of all crossing points produced on a Poincaré section (such as the $y=0$ section along the Earth-Moon line) by bounded quasi-periodic trajectories moving around a periodic orbit (such as a Distant Retrograde Orbit, DRO) in the circular restricted three-body problem or a perturbed ephemeris model \cite{zhouDesignCircumlunarGlobal2024}.

## Physical Mechanism and Engineering Value

Trajectory section width is an important metric for quantitatively characterizing the local stability structure of phase space, the bounded motion range of orbits, and the divergence rate of manifolds:

1. Quasi-periodic motion and KAM torus topology: In a nonlinear Hamiltonian dynamical system, a dense family of KAM invariant tori exists around a stable periodic orbit. Trajectory section width directly reflects the projection span of the center manifold on the section. A smaller and convergent section width indicates that the periodic orbit at that energy has a tighter self-stabilizing confinement region \cite{cellettiStabilityChaosCelestial2010}.
2. Perturbation robustness and navigation tolerance: In the design of cislunar DRO navigation constellations, satellite trajectories oscillate around the nominal orbit under solar third-body gravity and lunar nonspherical gravity perturbations. Section width provides an explicit dimensionless geometric criterion for evaluating long-term orbit drift bounds, inter-satellite relative ranging error tolerance, and configuration divergence risk \cite{zhouDesignCircumlunarGlobal2024}.
3. Transfer orbit injection accuracy evaluation: When injecting from a near-Earth orbit or a libration-point manifold into a DRO, the section width determines the dynamical basin of attraction allowed for terminal insertion impulse deviations.

## Related Concepts

- [Out-of-plane Amplitude, Az](/en/glossary/orbits/az/)
- [Tangential](/en/glossary/orbits/tangential/)
- [Transfer Family](/en/glossary/orbits/transfer-family/)
- [Orbit Maintenance Cost](/en/glossary/orbits/orbit-maintenance-cost/)
- [Quasi-Periodic Distant Retrograde Orbit (QPDRO)](/en/glossary/orbits/quasi-periodic-dro/)
