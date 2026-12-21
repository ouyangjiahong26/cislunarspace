---
title: Compound Particle Swarm Optimization
description: An improved particle swarm optimization algorithm that emphasizes the role of the local best particle in the early stage to improve global search capability, and emphasizes the role of the global best particle in the late stage to improve convergence and accuracy. The algorithm is used to solve optimization problems for three-impulse and four-impulse low-energy transfer orbits.
keywords: Compound Particle Swarm Optimization, CPSO, orbit optimization, particle swarm, genetic algorithm, control theory
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Compound Particle Swarm Optimization
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Compound Particle Swarm Optimization Explained | Term Definition
  description: An improved particle swarm optimization algorithm that emphasizes the role of the local best particle in the early stage to improve global search capability, and emphasizes the role of the global best particle in the late stage to improve convergence and accuracy. The algorithm is used to solve optimization problems for three-impulse and four-impulse low-energy transfer orbits.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Compound Particle Swarm Optimization Explained | Term Definition
  description: An improved particle swarm optimization algorithm that emphasizes the role of the local best particle in the early stage to improve global search capability, and emphasizes the role of the global best particle in the late stage to improve convergence and accuracy. The algorithm is used to solve optimization problems for three-impulse and four-impulse low-energy transfer orbits.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/cpso/
---

# Compound Particle Swarm Optimization

## Definition

Compound Particle Swarm Optimization (CPSO) is a global search algorithm improved from standard particle swarm optimization. Each candidate solution is a particle whose velocity and position are updated from three pieces of information: its own historical best, the local best among its neighbors, and the global best of the swarm. In the early stage the local best carries more weight to keep diversity and improve global search, and in the late stage the global best dominates to improve convergence and accuracy. The algorithm is used to solve optimization problems for three-impulse and four-impulse low-energy transfer orbits \cite{QiaoChenYuanDiYueL1DianDiNengZhuanYiGuiDaoSheJiYuYouHua2024}.

## Physical Mechanism and Engineering Value

Standard particle swarm optimization attracts every particle toward the global best at once. It converges fast but tends to cluster prematurely on a local minimum of a multimodal function. CPSO redefines the local best on a topological neighborhood instead of the whole swarm: each particle compares only with a few neighbors to obtain its local best, and is then guided by a weighted combination of that local best and the global best. Early on, the local best receives a larger weight, information travels slowly between neighbors, particles stay near several peaks, and the search range is preserved. Later the weight shifts to the global best, particles gather around the current best solution, and convergence speed and accuracy improve.

For cislunar low-energy transfers the design variables are the times, positions, and directions of the impulses, the objective is the total velocity increment, and evaluating it requires numerical integration of multi-body dynamics. Three- and four-impulse problems have several local minima, gradient methods get trapped in the nearest one, and CPSO needs no gradient, which suits the stage where no initial guess is known. Its result is then refined by a local optimizer. The limits are that convergence still needs many function evaluations, the swarm size and iteration count must be set for the problem dimension, and the result is stochastic, so several seeds have to be compared.

## Related Concepts

- [Hidden-Genes Genetic Algorithm (HGGA)](/en/glossary/fundamentals/hidden-genes-genetic-algorithm/)
- [Variable-Size Design Space (VSDS)](/en/glossary/fundamentals/variable-size-design-space/)
- [Optimal Multi-Impulse (Opt-MI)](/en/glossary/dynamics/optimal-control/opt-mi/)
- [Sparse Optimal Control Trajectory Optimization Software (TOSOCS)](/en/glossary/dynamics/optimal-control/tosocs/)
- Markov Decision Process (MDP)
- RKF7(8) Integrator
- Mean Motion Resonance (MMR)
