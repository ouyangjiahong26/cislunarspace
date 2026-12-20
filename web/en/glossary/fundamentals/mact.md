---
title: Mapped Adjoint Control Transformation
description: An indirect-method initial-guess topology regularization technique that nonlinearly maps costate variables in low-thrust trajectory optimization into a geometric physical control parameter space.
keywords: mapped adjoint control transformation, MACT, optimal control, indirect method, low-thrust transfer
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-19
wechatShare:
  title: Mapped Adjoint Control Transformation
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/fundamentals/mact/
related:
  - ref: dynamics/optimal-control/costate-mapping
    relation: related
---

# Mapped Adjoint Control Transformation

> Terminology source: Mapped adjoint control transformation method for low-thrust trajectory design (Ayyanathan and Taheri, 2022)

## Definition

The Mapped Adjoint Control Transformation (MACT) is a variable-mapping regularization technique for solving the two-point boundary value problem (TPBVP) of the indirect method for low-thrust optimal spacecraft trajectories. The method nonlinearly transforms abstract costate variables whose physical meaning is vague into a parameter space with clear geometric and physical bounds (such as thrust direction angles, dimensionless switching function, and modulus of the instantaneous primer vector), thereby significantly widening the initial-guess convergence domain of the [indirect shooting method](/en/glossary/dynamics/optimal-control/indirect-shooting/)\cite{jawaharlalayyanathanMappedAdjointControl2022}.

## Physical Mechanism and Engineering Value

In trajectory optimization of long-lived low-thrust Earth-Moon transfers (such as spiraling from low Earth orbit to an Earth-Moon libration point or the lunar Gateway station), the engine thrust is extremely low and the number of orbital revolutions reaches hundreds, causing the costate equations to exhibit extremely sensitive exponential divergence with respect to tiny deviations in the initial adjoint variables. Direct Newton shooting in the original costate space is extremely fragile and makes it very difficult to find convergent initial guesses.

The physical mechanism and engineering value of the MACT technique are reflected in:

1. Desingularization and physical normalization: through analytical algebraic relations, the adjoint variable vector is mapped to the instantaneous thrust pitch angle, yaw angle, and optimal switching threshold, eliminating the multi-solution redundancy caused by arbitrary scaling of the absolute modulus of the adjoint variables.
2. Greatly expanded convergence radius: the originally highly distorted, ill-conditioned narrow shooting initial-guess convergence funnel is transformed into a geometrically regular convex set, allowing optimization algorithms to converge stably even from rough initial guesses.
3. Support for high-fidelity multi-body perturbations: it can seamlessly combine ephemeris-based multi-body perturbations and low-thrust duty-cycle constraints, combining the high accuracy and theoretical rigor of the indirect method (satisfying first-order optimality necessary conditions) with the global search capability of direct methods.

This technique is a key mathematical tool for fast optimization of lunar Gateway station cruise-orbit injection and electric-propulsion cargo spacecraft low-energy Earth-Moon transfer trajectories.

## Related Concepts

- [Adjoint Control Transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- [Adjoint Method](/en/glossary/dynamics/optimal-control/adjoint-method/)
- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Costate Mapping](/en/glossary/dynamics/optimal-control/costate-mapping/)
