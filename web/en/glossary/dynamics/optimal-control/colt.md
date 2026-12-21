---
title: Collocation with Optimization for Low-Thrust (COLT)
description: A low-thrust orbit design and optimization tool based on direct collocation, integrating the IPOPT optimizer, mesh refinement strategies, and multiple constraints to solve continuous optimal control problems.
keywords: Collocation with Optimization for Low-Thrust, Collocation with Optimization for Low-Thrust, COLT, dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Collocation with Optimization for Low-Thrust (COLT)
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Collocation with Optimization for Low-Thrust (COLT) Explained | Term Definition
  description: A low-thrust orbit design and optimization tool based on direct collocation, integrating the IPOPT optimizer, mesh refinement strategies, and multiple constraints to solve continuous optimal control problems.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Collocation with Optimization for Low-Thrust (COLT) Explained | Term Definition
  description: A low-thrust orbit design and optimization tool based on direct collocation, integrating the IPOPT optimizer, mesh refinement strategies, and multiple constraints to solve continuous optimal control problems.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/colt/
---

# Collocation with Optimization for Low-Thrust (COLT)

## Definition

COLT is a low-thrust trajectory optimization tool built around direct collocation. It transcribes the continuous optimal control problem into a nonlinear program and hands it to an interior-point solver \cite{hermanImprovedCollocationMethods2016}, integrating the IPOPT optimizer, mesh refinement strategies, and multiple constraint types.

## Physical Mechanism and Engineering Value

Direct collocation divides the flight time into segments, interpolates the states and controls with polynomials, and enforces the equations of motion at collocation points. These conditions become defect constraints that, together with boundary conditions, path constraints, and the performance index, form a nonlinear program. Low-thrust trajectories have small thrust and long flight times, and the switching between thrust arcs and coast arcs produces rapid control changes that a single mesh cannot resolve efficiently, so such tools treat mesh refinement as a core feature: a coarse mesh is solved first, then the intervals with the largest defect residuals are subdivided.

The block-banded Jacobian produced by collocation matches the sparse linear algebra of interior-point solvers. In practice such tools are used for preliminary design of low-energy transfers and low-thrust guidance in cislunar space: given departure and arrival conditions, a thrust bound, and a specific impulse, they return a fuel- or energy-optimal thrust profile that serves as the reference for closed-loop guidance. Their limitation is that convergence depends on the initial guess, and multi-revolution or long-duration problems need staged solution or homotopy.

## Related Concepts

- [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Collocation](/en/glossary/dynamics/optimal-control/collocation/)
- [Hidden-Genes Genetic Algorithm (HGGA)](/en/glossary/fundamentals/hidden-genes-genetic-algorithm/)
- [Variable-Size Design Space (VSDS)](/en/glossary/fundamentals/variable-size-design-space/)
- [Station-Keeping / Orbit Maintenance](/en/glossary/dynamics/relative-guidance-control/station-keeping/)
- Target Point Method
