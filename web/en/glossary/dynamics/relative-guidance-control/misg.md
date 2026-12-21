---
title: Multi-Impulsive Staging Guidance (MISG)
description: A numerical impulsive-planning algorithm inspired by staged mass optimization of launch vehicles, taking the exponential product of the per-impulse velocity increments as the objective function and recursively solving for the optimal thrust direction.
keywords: Multi-Impulsive Staging Guidance, MISG, MISG, orbital mechanics, dynamics, control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Multi-Impulsive Staging Guidance (MISG)
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Multi-Impulsive Staging Guidance Explained | Term Definition
  description: A numerical impulsive-planning algorithm inspired by staged mass optimization of launch vehicles, taking the exponential product of the per-impulse velocity increments as the objective function and recursively solving for the optimal thrust direction.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Multi-Impulsive Staging Guidance Explained | Term Definition
  description: A numerical impulsive-planning algorithm inspired by staged mass optimization of launch vehicles, taking the exponential product of the per-impulse velocity increments as the objective function and recursively solving for the optimal thrust direction.
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/misg/
---

# Multi-Impulsive Staging Guidance (MISG)

## Definition

Multi-Impulsive Staging Guidance (MISG) is a numerical impulsive-planning algorithm. Borrowing the staging idea from launch vehicle mass optimization, it builds the objective as a product of exponential functions of the velocity increments of the individual impulses and solves recursively for the optimal direction and magnitude of each impulse \cite{cuevasdelvalleRelativeDynamicsModern2022}.

## Physical Mechanism and Engineering Value

The rocket mass ratio formula shows that when a sequence of velocity increments is applied in series, the final mass is the initial mass times the product of the mass factors of each stage, and each factor acts on all the mass before it, so earlier stages weigh more on the total propellant. MISG carries this structure over to multi-impulse maneuvers: each velocity increment is written in exponential form and the product is the objective, so the magnitude of an earlier impulse scales the mass cost of the later ones, and the objective couples fuel consumption with impulse order instead of treating all impulses equally as a plain sum would. In the solution the parameters of the last impulse are expressed through the terminal condition, the recursion moves backward one impulse at a time, and each step performs a low-dimensional optimization over the direction of the current impulse, so the cost grows linearly with the number of impulses.

For rendezvous near libration point orbits MISG plans the sequence of correction impulses after insertion and the departure maneuvers: given the current and terminal relative states, the algorithm returns the times, directions, and magnitudes of the impulses, and it can evaluate directly how changing the number of impulses affects fuel. Compared with placing all impulses in one nonlinear program, the recursive structure needs a less accurate initial guess and suits onboard computation. Its limits are that the recursion assumes fixed impulse times or a prescribed distribution, so the times themselves must be searched in an outer loop, and the objective rests on the impulsive approximation, so finite-thrust phases require expanding each impulse into a thrust arc and correcting afterward.

## Related Concepts

- [Optimal Multi-Impulse (Opt-MI)](/en/glossary/dynamics/optimal-control/opt-mi/)
- [Impulsive Maneuvers & Rendezvous](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)
- [Relative Motion](/en/glossary/dynamics/relative-guidance-control/relative-motion/)
- [Circular Non-linear Equations of Relative Motion (CNERM)](/en/glossary/dynamics/relative-guidance-control/cnerm/)
- [Monte Carlo Trajectory Shooting (MCTS)](/en/glossary/dynamics/numerical-methods/mcts/)
- Powered Lunar Flyby (PLF)
- [Planar Circular Restricted Three-Body Problem (PCRTBP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- Insertion Delta-V
