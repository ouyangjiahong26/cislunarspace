---
permalink: /en/background/mechanics/
title: Mechanics Foundations
description: Cislunar space celestial mechanics, restricted three-body dynamical models and perturbation analysis of the real space environment.
keywords: celestial mechanics, restricted three-body problem, CR3BP, ER3BP, perturbation theory, Jacobi constant, zero-velocity surface, state transition matrix
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-08-20
wechatShare:
  title: Cislunar Space Mechanics Foundations
  desc: Celestial mechanics theory and perturbation analysis supporting cislunar space orbit research.
  image: /logo.png
---

# Mechanics Foundations

Cislunar space lies in the transition zone where Earth's gravitational field and the Moon's gravitational field strongly compete, and the forces on a spacecraft are no longer dominated by a single central body. The traditional two-body Keplerian orbit assumption completely fails in cislunar space, and one must turn to a unified modeling framework based on multi-body celestial mechanics and nonlinear dynamics theory.

This subsection compiles the physical models, fundamental equations and multi-source perturbation environment mechanisms of cislunar space orbital dynamics.

## Dynamical Theory and Model Hierarchy

```mermaid
flowchart LR
    M1[Two-body Kepler problem<br>Analytic conic sections] --> M2[Circular restricted three-body problem CR3BP<br>Conservative system / Jacobi integral]
    M2 --> M3[Elliptic restricted three-body problem ER3BP<br>Non-conservative system / periodic pulsing]
    M3 --> M4[Four-body and multi-body gravity model<br>Sun-Earth-Moon-probe]
    M4 --> M5[High-fidelity real ephemeris perturbation model<br>Non-spherical gravity + solar radiation pressure + relativity]
```

### 1. Restricted Three-Body Problem

The restricted three-body problem studies the motion of a massless spacecraft in the combined gravitational field and rotating centrifugal force field when two primary bodies (Earth and Moon) move around their common center of mass under mutual gravitation.

- Circular restricted three-body (CR3BP): assumes the two primary bodies move in uniform circular motion around the barycenter; in the rotating coordinate system there is a conservative energy integral: the Jacobi constant (Jacobi Constant). The five Lagrange libration points (L1 to L5) and the zero-velocity surfaces (Zero-Velocity Surfaces) define the geometrically forbidden regions for spacecraft motion.
- State transition matrix (STM) and monodromy matrix (Monodromy Matrix): characterize the linear propagation of small perturbations in phase space; their eigenvalue spectrum (Floquet Multipliers) precisely determines the asymptotic stability of the orbit and the directions in invariant manifold space.

### 2. Celestial Mechanics Perturbation Theory

In the actual operating environment of cislunar space, besides the basic Earth-Moon three-body gravity, spacecraft are also comprehensively modulated by multi-source complex perturbing forces:

- Solar gravitational tide-generating perturbation: plays a dominant role in the outer cislunar space (such as outside the L2 point or in the WSB region), and is the core dynamical source for realizing low-energy weak stability boundary transfers.
- Lunar non-spherical gravity perturbation ($J_2, C_{22}$ and mascons Mascon): the lunar gravitational field is highly non-uniform, causing strong eccentricity drift and inclination oscillation in low lunar orbits (LLO), while its influence on distant retrograde orbits (DRO) or high-inclination NRHO orbits is relatively mild.
- Solar radiation pressure (SRP): for spacecraft with large-area solar panels or lightweight reflective materials, light-pressure acceleration causes orbital resonance and slow drift of the period.
- Featured reading: [Celestial Mechanics Perturbation Theory and Magnitude Analysis of Perturbation Sources](/en/background/mechanics/perturbation/)
