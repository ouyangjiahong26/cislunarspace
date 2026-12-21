---
title: Numerical Integration (Orbit Propagation)
description: Advancing the equations of motion numerically to obtain the state at discrete times, with Runge-Kutta, Gauss-Jackson, and symplectic integrators as the common choices.
keywords: numerical integration (orbit propagation), Numerical integration (orbit propagation), orbital dynamics, orbit optimization, nonlinear dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Numerical Integration (Orbit Propagation)
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Numerical Integration (Orbit Propagation) Explained | Term Definition
  description: Advancing the equations of motion numerically to obtain the state at discrete times, with Runge-Kutta, Gauss-Jackson, and symplectic integrators as the common choices.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Numerical Integration (Orbit Propagation) Explained | Term Definition
  description: Advancing the equations of motion numerically to obtain the state at discrete times, with Runge-Kutta, Gauss-Jackson, and symplectic integrators as the common choices.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/numerical-integration-orbit-propagation/
---

## Definition

Numerical integration orbit propagation solves the equations of motion $\ddot{\mathbf{r}}=\mathbf{a}(t,\mathbf{r},\dot{\mathbf{r}})$ numerically from an initial state to obtain position and velocity at discrete times. Common methods are single-step Runge-Kutta schemes, multistep Adams-Bashforth-Moulton and Gauss-Jackson schemes, and symplectic integrators designed to preserve orbital geometry \cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Physical Mechanism and Engineering Value

The choice trades accuracy, speed, and stability. Single-step methods self-start and change step size easily, suiting segments with complex forces or frequent events; multistep methods need one force evaluation per step and suit long, smoothly forced propagation but require start-up and restarts at events; symplectic integrators keep the long-term drift of energy and orbital elements bounded and suit orbit-evolution studies. The right-hand side includes central-body gravity, non-spherical potentials, third-body gravity, solar radiation pressure, and drag, and its cost is dominated by the potential degree. Adaptive step size is driven by local truncation error estimates, with drift of energy and angular momentum monitored as a consistency check. Propagation underlies orbit determination, trajectory design, and conjunction assessment alike.

## Related Concepts

- Hill Sphere Radius
- [Pseudospectral Convex Optimization](/en/glossary/dynamics/optimal-control/pseudospectral-convex-optimization/)
- [Poincaré Map Representation](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Minimum Norm Targeting](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Multistep Integrator](/en/glossary/dynamics/numerical-methods/adams-cowell-integrator/)
- [Runge-Kutta Method](/en/glossary/fundamentals/rk/)
