---
title: Targeting Threshold
description: The tolerance used internally by the controller for convergence judgment. In PC-SCoP it is explicitly given as a constraint, replacing the non-intuitive weight parameters in differential correction, and can be derived directly from mission requirements.
keywords: targeting threshold, Targeting Threshold, dynamics, control, optimization, stability analysis
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Targeting Threshold
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Targeting Threshold Explained | Term Definition
  description: The tolerance used internally by the controller for convergence judgment. In PC-SCoP it is explicitly given as a constraint, replacing the non-intuitive weight parameters in differential correction, and can be derived directly from mission requirements.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Targeting Threshold Explained | Term Definition
  description: The tolerance used internally by the controller for convergence judgment. In PC-SCoP it is explicitly given as a constraint, replacing the non-intuitive weight parameters in differential correction, and can be derived directly from mission requirements.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/targeting-threshold/
---

# Targeting Threshold

## Definition

The tolerance used internally by the controller for convergence judgment. In PC-SCoP it is explicitly given as a constraint, replacing the non-intuitive weight parameters in differential correction, and can be derived directly from mission requirements\cite{shimaneOptimizationbasedPhaseconstrainedXaxis2025}.

## Application Value

This control method is widely used in orbit keeping, attitude control, and rendezvous and docking. By solving for the feedback gain matrix, real-time adjustment of spacecraft states can be achieved, ensuring the accuracy and stability of orbital maneuvers.

## Related Concepts

- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Coriolis Theorem](/en/glossary/dynamics/foundations/coriolis-theorem/)
- Velocity Function
