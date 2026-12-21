---
title: Optimal Multi-Impulse (Opt-MI)
description: A strategy that uses the l¹ norm of total impulse as the fuel consumption metric and simultaneously optimizes the application times and magnitudes of N impulses through linear programming.
keywords: optimal multi-impulse, Optimal Multi-Impulse, Opt-MI, Opt-MI, orbital mechanics, dynamics, control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Optimal Multi-Impulse (Opt-MI)
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Optimal Multi-Impulse (Opt-MI) Explained | Term Definition
  description: A strategy that uses the l¹ norm of total impulse as the fuel consumption metric and simultaneously optimizes the application times and magnitudes of N impulses through linear programming.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Optimal Multi-Impulse (Opt-MI) Explained | Term Definition
  description: A strategy that uses the l¹ norm of total impulse as the fuel consumption metric and simultaneously optimizes the application times and magnitudes of N impulses through linear programming.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/opt-mi/
---

# Optimal Multi-Impulse (Opt-MI)

## Definition

Optimal Multi-Impulse (Opt-MI) is a strategy for scheduling several impulses under a given dynamics model. It takes the sum of the impulse magnitudes as the fuel metric, writes the problem with fixed impulse times as a linear program, and searches over the set of times to optimize the placement and magnitude of N impulses together \cite{cuevasdelvalleRelativeDynamicsModern2022}.

## Physical Mechanism and Engineering Value

An impulsive maneuver approximates the thrust as an instantaneous velocity jump: the position is unchanged while the velocity changes discontinuously. When the dynamics are linear in the initial condition, the state at any time is a superposition of the propagated initial state and the propagated impulse vectors, so terminal conditions become linear equality constraints on the impulse vectors. Splitting each component into two nonnegative variables turns the sum of impulse magnitudes into a linear function, and the problem becomes a standard linear program that yields a reliable global optimum, whereas a quadratic approximation only gives a fuel-suboptimal solution.

Near libration point orbits the linearized relative equations satisfy this superposition property, so Opt-MI is suited to planning insertion, departure, and multiple correction maneuvers there. In practice a first solution uses uniformly spaced impulse times, then the time set is adjusted by merging or inserting impulses until the objective no longer decreases, which fixes the number of impulses and their positions and magnitudes. The limitation is the impulsive approximation itself: for low-thrust spacecraft or long arcs, finite-thrust effects must be corrected by continuous-thrust optimization or a shape-based method.

## Related Concepts

- [Impulsive Maneuvers & Rendezvous](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)
- [Monte Carlo Trajectory Shooting (MCTS)](/en/glossary/dynamics/numerical-methods/mcts/)
- Powered Lunar Flyby (PLF)
- [Planar Circular Restricted Three-Body Problem (PCRTBP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- Insertion Delta-V
- [Multi-Impulsive Staging Guidance (MISG)](/en/glossary/dynamics/relative-guidance-control/misg/)
