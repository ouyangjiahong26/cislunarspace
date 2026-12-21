---
title: "Lawden's Necessary Conditions"
description: "Four necessary conditions proposed by Lawden in 1963 for judging the fuel optimality of impulsive transfer orbits: (1) the primer vector and its time derivative are continuous during the transfer. (2) The magnitude of the primer vector does not exceed 1 and equals 1 only at impulse times. (3) The impulse direction is aligned with the primer vector. (4) The above conditions hold for all interior impulses."
keywords: "Lawden's necessary conditions, Lawden's Necessary Conditions, orbital dynamics, control theory, optimal control"
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: "Lawden's Necessary Conditions"
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: "Lawden's Necessary Conditions Explained | Term Definition"
  description: "Four necessary conditions proposed by Lawden in 1963 for judging the fuel optimality of impulsive transfer orbits: (1) the primer vector and its time derivative are continuous during the transfer. (2) The magnitude of the primer vector does not exceed 1 and equals 1 only at impulse times. (3) The impulse direction is aligned with the primer vector. (4) The above conditions hold for all interior impulses."
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: "Lawden's Necessary Conditions Explained | Term Definition"
  description: "Four necessary conditions proposed by Lawden in 1963 for judging the fuel optimality of impulsive transfer orbits: (1) the primer vector and its time derivative are continuous during the transfer. (2) The magnitude of the primer vector does not exceed 1 and equals 1 only at impulse times. (3) The impulse direction is aligned with the primer vector. (4) The above conditions hold for all interior impulses."
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/lawdens-necessary-conditions/
---

# Lawden's Necessary Conditions

## Definition

Four necessary conditions proposed by Lawden in 1963 for judging the fuel optimality of impulsive transfer orbits: (1) the primer vector and its time derivative are continuous during the transfer. (2) The magnitude of the primer vector does not exceed 1 and equals 1 only at impulse times. (3) The impulse direction is aligned with the primer vector. (4) The above conditions hold for all interior impulses\cite{grossiOptimalThreeimpulseEarth2024}. The primer vector is also called the precursor vector (先驱向量) in some Chinese literature.

## Application Value

In orbit design and trajectory optimization, Lawden's necessary conditions are used to discretize continuous control problems and solve for optimal control sequences through nonlinear programming. In cislunar missions, the method can be applied to key stages such as transfer orbit design, orbit maintenance, and reentry trajectory planning. Using this method can reduce computational complexity and improve convergence speed, making it suitable for onboard autonomous guidance applications.

## Related Concepts

- [Control Parametrization](/en/glossary/dynamics/foundations/control-parametrization/)
- Thruster Modulator
- Particle Swarm Optimizer
- [Impulse Interval](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)
- [Monte Carlo Trajectory Shooting (MCTS)](/en/glossary/dynamics/numerical-methods/mcts/)
- [Planar Circular Restricted Three-Body Problem (PCRTBP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

## References

- Fast computation method for libration-point two-impulse transfer orbits, Pan Xun et al., 2017, bibliographic details to be completed
