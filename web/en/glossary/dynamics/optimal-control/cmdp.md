---
title: Constrained Markov Decision Process
description: A Markov decision process with constraints, transformed into an unconstrained MDP via Lagrangian relaxation for solution, used to optimize scheduling policies under energy constraints to minimize the average device AoI.
keywords: Constrained Markov Decision Process, CMDP, orbital mechanics, dynamics, control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Constrained Markov Decision Process
  desc: A one-stop resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Constrained Markov Decision Process Explained | Term Definition
  description: A Markov decision process with constraints, transformed into an unconstrained MDP via Lagrangian relaxation for solution, used to optimize scheduling policies under energy constraints to minimize the average device AoI.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Constrained Markov Decision Process Explained | Term Definition
  description: A Markov decision process with constraints, transformed into an unconstrained MDP via Lagrangian relaxation for solution, used to optimize scheduling policies under energy constraints to minimize the average device AoI.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/cmdp/
---

# Constrained Markov Decision Process

## Definition

A Constrained Markov Decision Process (CMDP) is a sequential decision model that adds a set of expected-cost constraints to a standard Markov decision process. The agent selects actions by state, the goal is to minimize a long-run average cost, and one or more auxiliary costs, such as energy consumption, must keep their long-run averages below given bounds. In cislunar communication it is used to optimize scheduling policies under energy constraints so that the average device AoI is minimized \cite{yuanAgeCislunarCommunication2024}.

## Physical Mechanism and Engineering Value

A Markov decision process consists of a state set, an action set, transition probabilities, and a reward function. A policy maps states to actions. A CMDP adds several expected constraints tied to the policy, so the set of feasible policies loses its convenient convex structure and plain value iteration or policy iteration no longer applies. Lagrangian relaxation assigns a multiplier to each constraint and folds the constrained cost into the objective, yielding a family of unconstrained MDPs parameterized by the multipliers. Each is solved with standard algorithms, and an outer loop adjusts the multipliers until the constraints are met. The multiplier is the marginal price of the constraint: the tighter the energy budget, the more the policy avoids transmissions.

For cislunar relay communication the state can be the residual battery energy and queue length of each node, the action is whether to transmit in the current slot, and the auxiliary cost is the energy spent. Lunar occultation and long link distances make the information update interval a more relevant metric than throughput, and the CMDP trades the energy budget against the AoI target within one framework. Its limits are that transition probabilities must be known, the state space grows exponentially with the number of nodes, and practical systems rely on decomposition or function approximation.

## Related Concepts

- [Lagrange Relaxation](/en/glossary/dynamics/optimal-control/lagrange-relaxation/)
- [Augmented Lagrangian Method](/en/glossary/dynamics/optimal-control/augmented-lagrangian-method/)
- [Distributionally Robust Optimization](/en/glossary/dynamics/optimal-control/distributionally-robust-optimization/)
- [Monte Carlo Trajectory Shooting (MCTS)](/en/glossary/dynamics/numerical-methods/mcts/)
- Powered Lunar Flyby (PLF)
- [Planar Circular Restricted Three-Body Problem (PCRTBP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- Insertion Delta-V
