---
title: Differential Evolution
description: A global optimization algorithm based on population difference evolution, used to search for optimal initial costates and transfer time of low-thrust transfers.
keywords: Differential Evolution, DE, cislunar space, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Differential Evolution
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Differential Evolution Explained | Term Definition
  description: A global optimization algorithm based on population difference evolution, used to search for optimal initial costates and transfer time of low-thrust transfers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Differential Evolution Explained | Term Definition
  description: A global optimization algorithm based on population difference evolution, used to search for optimal initial costates and transfer time of low-thrust transfers.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/de/
---

# Differential Evolution

## Definition

Differential evolution is a global optimization algorithm for real-coded populations. It creates new individuals from difference vectors between members of the population and drives the search through mutation, crossover, and selection. In the work cited here it searches for the optimal initial costates and transfer time of a low-thrust transfer \cite{pozziOptimalLowthrustOrbit2025}.

## Physical Mechanism and Engineering Value

Each candidate solution is encoded as one individual. In every generation the algorithm picks three distinct individuals for each target, scales the difference between two of them by a scale factor, adds it to the third to form a mutant, and mixes the mutant with the target component by component under a crossover probability. If the trial vector scores better, it replaces the target. Because difference vectors shrink as the population converges, the search adapts from coarse to fine, and the scale factor and crossover probability set the balance between exploration and exploitation.

Indirect low-thrust trajectory optimization struggles with the initial costates, which have no intuitive physical meaning and an unknown magnitude and sign, and with an objective landscape that is highly nonlinear and multimodal, so gradient methods started from arbitrary guesses rarely converge. Differential evolution needs no gradients and stays robust on such landscapes. In cislunar orbit design it has been used to find initial costates and transfer times that minimize the terminal position and velocity residuals, after which a gradient-based method refines the solution \cite{smallHaloOrbitDesign2017}. Every objective evaluation integrates a trajectory, so the cost grows linearly with population size and generations.

## Related Concepts

- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)
- [Initial Guess](/en/glossary/dynamics/foundations/initial-guess/)
- [Libration Point Orbit (LPO)](/en/glossary/orbits/libration-point-periodic-orbit/)
- [State Transition Matrix](/en/glossary/fundamentals/stm/)
- [Global Search](/en/glossary/fundamentals/global-search/)
- [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Two-Level Differential Correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/)
