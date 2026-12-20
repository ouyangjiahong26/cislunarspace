---
title: Mass Leak Technique
description: A technique that adds a tiny constant εT to the thrust magnitude formula to avoid numerical singularities during zero-thrust (coasting) arcs. The thrust norm is written T=√(Tx²+Ty²+Tz²+εT); when the actual thrust is zero, the derivative of the mass flow rate with respect to the Cartesian control variables no longer diverges. The technique sacrifices a very small amount of accuracy (εT is usually taken between 10⁻⁸ and 10⁻¹⁶) in exchange for numerical stability during coasting arcs in optimization. In low-thrust trajectory optimization
keywords: Mass Leak Technique, orbital design, optimal control, dynamical modeling, impulsive maneuver
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Mass Leak Technique
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Mass Leak Technique Explained | Term Definition
  description: A technique that adds a tiny constant εT to the thrust magnitude formula to avoid numerical singularities during zero-thrust (coasting) arcs. The thrust norm is written T=√(Tx²+Ty²+Tz²+εT); when the actual thrust is zero, the derivative of the mass flow rate with respect to the Cartesian control variables no longer diverges. The technique sacrifices a very small amount of accuracy (εT is usually taken between 10⁻⁸ and 10⁻¹⁶) in exchange for numerical stability during coasting arcs in optimization. In low-thrust trajectory optimization
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Mass Leak Technique Explained | Term Definition
  description: A technique that adds a tiny constant εT to the thrust magnitude formula to avoid numerical singularities during zero-thrust (coasting) arcs. The thrust norm is written T=√(Tx²+Ty²+Tz²+εT); when the actual thrust is zero, the derivative of the mass flow rate with respect to the Cartesian control variables no longer diverges. The technique sacrifices a very small amount of accuracy (εT is usually taken between 10⁻⁸ and 10⁻¹⁶) in exchange for numerical stability during coasting arcs in optimization. In low-thrust trajectory optimization
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/mass-leak-technique/
---

# Mass Leak Technique

## Definition

A technique that adds a tiny constant εT to the thrust magnitude formula to avoid numerical singularities during zero-thrust (coasting) arcs. The thrust norm is written T=√(Tx²+Ty²+Tz²+εT); when the actual thrust is zero, the derivative of the mass flow rate with respect to the Cartesian control variables no longer diverges. The technique sacrifices a very small amount of accuracy (εT is usually taken between 10⁻⁸ and 10⁻¹⁶) in exchange for numerical stability during coasting arcs in optimization. In low-thrust trajectory optimization, gradually reducing εT and using the previous solution as the initial guess can approach the exact bang-bang control\cite{mcconaghyParameterizationEffectsConvergence2004,azizHybridDifferentialDynamic2019}.

## Application Value

Provides a theoretical basis for precise spacecraft control and ensures the reliability of mission execution. Combined with numerical optimization algorithms, it enables high-performance trajectory planning and can be used to evaluate the accuracy upper bound of navigation systems and guide filter design.

## Related Concepts

- [Adjoint-Control Transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- State Transition Matrix
