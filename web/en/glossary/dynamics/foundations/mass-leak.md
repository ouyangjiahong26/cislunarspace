---
title: Mass Leak
description: A technique that artificially introduces a tiny mass flow rate into orbital dynamics equations with thrust inputs, used to avoid singularities when the mass variable reaches zero or the thrust direction computation becomes singular during optimization. In low-thrust trajectory optimization, the mass stays constant when the engine is off, but this discontinuity can cause loss of gradient information or numerical instability. Mass leak allows an extremely small mass loss during zero-thrust phases as well, making the dynamics smooth everywhere so the optimizer can stably search for the optimal solution.
keywords: Mass Leak, three-body problem, dynamical bifurcation, mass leak, orbital mechanics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Mass Leak
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Mass Leak Explained | Term Definition
  description: A technique that artificially introduces a tiny mass flow rate into orbital dynamics equations with thrust inputs, used to avoid singularities when the mass variable reaches zero or the thrust direction computation becomes singular during optimization. In low-thrust trajectory optimization, the mass stays constant when the engine is off, but this discontinuity can cause loss of gradient information or numerical instability. Mass leak allows an extremely small mass loss during zero-thrust phases as well, making the dynamics smooth everywhere so the optimizer can stably search for the optimal solution.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Mass Leak Explained | Term Definition
  description: A technique that artificially introduces a tiny mass flow rate into orbital dynamics equations with thrust inputs, used to avoid singularities when the mass variable reaches zero or the thrust direction computation becomes singular during optimization. In low-thrust trajectory optimization, the mass stays constant when the engine is off, but this discontinuity can cause loss of gradient information or numerical instability. Mass leak allows an extremely small mass loss during zero-thrust phases as well, making the dynamics smooth everywhere so the optimizer can stably search for the optimal solution.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/mass-leak/
---

# Mass Leak

## Definition

A technique that artificially introduces a tiny mass flow rate into orbital dynamics equations with thrust inputs, used to avoid singularities when the mass variable reaches zero or the thrust direction computation becomes singular during optimization. In low-thrust trajectory optimization, the mass stays constant when the engine is off, but this discontinuity can cause loss of gradient information or numerical instability. Mass leak allows an extremely small mass loss during zero-thrust phases as well, making the dynamics smooth everywhere so the optimizer can stably search for the optimal solution\cite{oueLowthrustManyrevolutionTransfer2025}.

## Application Value

In orbit design and control, this concept plays an important role in understanding the motion characteristics of spacecraft in cislunar space and in mission design.

## Related Concepts

- Minimum Norm Solution
- Rigid Body Dynamics
- [Variable-Size Design Space, VSDS](/en/glossary/fundamentals/variable-size-design-space/)
- Analytical Gradient
