---
title: N-Body Dynamics
description: A nonlinear mechanical model describing the time evolution of the positions and velocities of n gravitationally interacting point masses in three-dimensional space.
keywords: N-Body Dynamics, N-Body Dynamics, dynamics, perturbation, gravitational multi-body model
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: N-Body Dynamics
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/n-body-dynamics/
---

# N-Body Dynamics

## Definition

N-Body Dynamics is a classical model of celestial mechanics and astrodynamics, used to accurately describe the system of motion differential equations of $n$ massive point particles under their mutual universal gravitational attraction\cite{battinIntroductionMathematicsMethods1999}. For cislunar spacecraft, the restricted $n$-body model is usually adopted, neglecting the back-reaction of the spacecraft's tiny mass on the primary bodies such as the Earth, Moon, Sun, and Jupiter.

## Physical Mechanism and Engineering Value

In an inertial coordinate frame, the equation of motion acceleration of a spacecraft acted on by multiple gravitating bodies is:

$$\ddot{\mathbf{r}} = -\sum_{i=1}^{n-1} \frac{\mu_i (\mathbf{r} - \mathbf{r}_i)}{\|\mathbf{r} - \mathbf{r}_i\|^3} + \mathbf{a}_{\text{non-grav}}$$

where $\mu_i$ is the gravitational constant of each body, $\mathbf{r}_i$ is the position vector of the body relative to the coordinate origin (obtained from JPL DE-series high-precision planetary ephemerides), and $\mathbf{a}_{\text{non-grav}}$ is the non-conservative perturbation acceleration such as solar radiation pressure (SRP) and the lunar non-spherical gravitational field.

Compared with the circular restricted three-body problem (CR3BP), the high-precision ephemeris $n$-body model introduces actual perturbation factors such as lunar eccentricity, third-body solar gravitational perturbation, and the long-term precession of the ecliptic-lunar-plane inclination. The conservative integral in CR3BP (the Jacobi integral) is no longer strictly conserved in the $n$-body model, and periodic orbits degrade into quasi-periodic or perturbed quasi-orbits.

In actual engineering missions, cislunar transfer trajectory planning, long-term stationkeeping of libration point orbits, precise ephemeris simulation, and orbit determination filtering must be carried out with high-fidelity iteration and verification in the full $n$-body dynamics framework\cite{vaqueroLeveragingResonantorbitManifolds2014}.

## Related Concepts

- [Full Force Model](/en/glossary/dynamics/perturbation-models/full-force-model/)
- [Ephemeris-Based N-Body Model](/en/glossary/dynamics/libration-point-orbits/ephemeris-based-n-body-model/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Unperturbed Problem](/en/glossary/dynamics/perturbation-models/unperturbed-problem/)
