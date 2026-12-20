---
title: Sliding Rule
description: An analytic rule for quickly locating the optimal initial and terminal coasting times via geometric sliding on the contour map of impulsive rendezvous maneuvers.
keywords: sliding rule, Sliding Rule, dynamics, orbital rendezvous, Lambert problem
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Sliding Rule
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/sliding-rule/
---

# Sliding Rule

## Definition

The sliding rule is a global parameter optimization rule in orbital rendezvous and multi-impulse transfer design that uses the velocity increment $\Delta v$ contour map to quickly determine the optimal coasting times of the chaser spacecraft on the initial orbit and the target orbit via geometric projection and characteristic-line sliding.

## Physical Mechanism and Engineering Value

In spacecraft two-impulse or multi-impulse orbital rendezvous problems, the total mission time is usually divided into an initial parking orbit coasting segment $t_{\text{coast1}}$, a Lambert transfer orbit flight segment $T$, and a terminal target orbit coasting segment $t_{\text{coast2}}$. From Lawden's primer vector theory, the necessary condition for optimal coasting times corresponds to the zero crossing of the derivative of the primer vector magnitude\cite{lawdenOptimalTrajectoriesSpace1963}.

The sliding rule turns this abstract variational extremum condition into an intuitive geometric projection search:

1. Given the initial relative phase angle between the two spacecraft and a fixed transfer time, the initial coasting is allowed to slide continuously in the $(\Delta \theta, T)$ contour plane along the characteristic direction line with slope $k = 1/(\omega_1 - \omega_2)$ ($\omega_1, \omega_2$ are the orbital angular velocities of the chief and deputy spacecraft respectively).
2. The terminal target orbit coasting corresponds to sliding along the vertical equal-phase line.
3. When the sliding direction is tangent to the velocity increment contour, a local extremum is reached.

The rule effectively avoids the local suboptimal traps caused by poor initial guesses in traditional nonlinear programming, and greatly improves the global search efficiency for multi-revolution Lambert rendezvous, cislunar formation reconfiguration, and long-range rendezvous orbit design\cite{shenOptimalTwoimpulseRendezvous2003}.

## Related Concepts

- [Two-Impulse Rendezvous](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)
- [Orbital Rendezvous](/en/glossary/navigation/orbital-rendezvous/)
- [Effective Time of Flight](/en/glossary/orbits/effective-time-of-flight/)
- [Grid Search Method](/en/glossary/fundamentals/grid-search-method/)
