---
permalink: /en/background/
title: Background Knowledge
description: Overview of the mathematical tools, celestial mechanics foundations, and control and optimization theory systems required for cislunar space research.
keywords: background knowledge, mathematical tools, celestial mechanics, perturbation theory, shooting method, arc-length continuation, symplectic integration, optimal control, restricted three-body
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-08-20
wechatShare:
  title: Background Knowledge Overview
  desc: Foundational theory, mathematical tools and control/optimization systems for cislunar space research.
  image: /logo.png
---

# Background Knowledge

Cislunar space orbital dynamics and control is a deeply interdisciplinary field. Unlike near-Earth Keplerian two-body orbit analysis, cislunar space mission design faces strong nonlinear gravitational fields, high sensitivity at the edge of chaos, and a complex multi-body perturbation environment. In-depth work on cislunar space orbit design, constellation networking, low-energy transfer and high-precision orbit maintenance must be built on a solid foundation of mathematical tools, celestial mechanics and optimal control theory.

This section systematically organizes the three core theoretical pillars supporting cislunar space orbital mechanics, providing rigorous derivations and algorithm references for each topic's research and engineering practice.

## Theoretical Pillars and Knowledge System

```mermaid
flowchart TD
    BG[Cislunar Space Theory and Tool System] --> MATH[Mathematical Foundations]
    BG --> MECH[Mechanics Foundations]
    BG --> CTRL[Control and Optimization]

    MATH --> M1[Two-Point Boundary Value Problems and Shooting Methods]
    MATH --> M2[Numerical Continuation and Bifurcation Analysis]
    MATH --> M3[Structure-Preserving Symplectic Geometric Integration]

    MECH --> E1[Restricted Three-Body Problem]
    MECH --> E2[Hamiltonian Mechanics and Phase Space Structure]
    MECH --> E3[Non-spherical and Multi-body Gravitational Perturbations]

    CTRL --> C1[Pontryagin Maximum Principle]
    CTRL --> C2[Direct Collocation and Pseudospectral Optimization]
    CTRL --> C3[Model Predictive and Differential Correction Control]
```

### 1. Mathematical Methods

The core means of numerical analysis and solution for nonlinear dynamical systems. There is no closed-form analytic solution to the three-body problem; searching for periodic orbits, generating orbit families, and tracing invariant manifolds rely on high-precision numerical differential correction, continuous continuation algorithms, and structure-preserving algorithms with energy-preserving properties under long-time integration.

- Core content: [Shooting Methods and Two-Point Boundary Value Solution](/en/background/math/shooting-method/), [Arc-length Numerical Continuation](/en/background/math/continuation/), [Symplectic Geometric Integrators](/en/background/math/symplectic-integrator/).

### 2. Celestial Mechanics

Starting from Newton's law of universal gravitation and Hamiltonian dynamics, characterizes the laws of motion in multi-body systems. Focuses on analyzing the phase space geometry, libration point stability, and magnitude distribution of various environmental perturbing forces in the region where the gravitational fields of Earth and Moon compete.

- Core content: [Celestial Mechanics and Perturbation Theory](/en/background/mechanics/perturbation/), derivation of restricted three-body dynamical equations, resonance and tidal perturbations.

### 3. Control & Optimization

Provides optimal solutions for cislunar transfer orbit design, orbit insertion maneuvers, formation flying and long-term orbit maintenance. Covers continuous low-thrust optimal trajectory generation (indirect and direct methods), global optimization of impulsive thrust sequences, and high-precision closed-loop trajectory tracking control.

- Core content: [Optimal Control Theory and Calculus of Variations](/en/background/control/optimal-control/), direct collocation and pseudospectral methods, robust trajectory tracking.

## Mapping from Theory to Engineering

| Foundational Theory/Algorithm | Cislunar Space Engineering Problem | Typical Application Scenarios |
| :--- | :--- | :--- |
| Single/multiple shooting | Periodic orbit search and stitching of continuous impulsive transfers | Generating Halo/NRHO/DRO nominal orbits, optimizing TLI orbit insertion points |
| Pseudo-arc-length continuation | Tracing continuous orbit families along energy or period parameters | Constructing complete NRHO families, finding orbit stability bifurcation points |
| Symplectic geometric integration | Very-long-period (years/decades) dynamical evolution simulation | DRO long-term dynamical lifetime verification, deep-space formation relative configuration evolution |
| Perturbation dynamics | High-fidelity modeling with real ephemerides | Compensation of solar radiation pressure and lunar gravitational non-uniformity (Mascon) perturbations |
| Optimal control theory | Synthesis of fuel-optimal or time-optimal transfer trajectories | Electric-propulsion low-thrust Earth-Moon spiral transfer, lunar ascent and landing ballistic guidance |

## Next Step

With these foundational tools in place, proceed to [Cislunar Orbits](/en/cislunar-orbits/) to understand shooting, continuation, integration and optimal control methods in the context of NRHO, DRO and Earth-Moon transfer design.
