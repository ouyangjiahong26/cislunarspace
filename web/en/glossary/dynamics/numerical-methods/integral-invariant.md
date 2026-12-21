---
title: Integral Invariant
description: The property that phase-space volume in a Hamiltonian system is preserved under time evolution; a manifestation of Liouville's theorem.
keywords: integral invariant, Integral Invariant, orbital dynamics, three-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Integral Invariant
  desc: A one-stop resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Integral Invariant Explained | Term Definition
  description: The property that phase-space volume in a Hamiltonian system is preserved under time evolution; a manifestation of Liouville's theorem.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Integral Invariant Explained | Term Definition
  description: The property that phase-space volume in a Hamiltonian system is preserved under time evolution; a manifestation of Liouville's theorem.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/integral-invariant/
related:
  - ref: dynamics/foundations/geometric-configuration-invariant
    relation: related
---

# Integral Invariant

## Definition

An integral invariant is an integral quantity preserved along the phase flow. For a Hamiltonian system the phase-space volume is preserved under time evolution, which is the content of Liouville's theorem and of Poincaré's absolute integral invariant \cite{marchalThreebodyProblem1990}.

## Physical Mechanism and Engineering Value

The Hamiltonian flow is divergence-free, so a blob of initial states is stretched and folded as it evolves but keeps its volume. Contraction in one direction therefore forces expansion in others. Near a libration point this constraint ties the contraction along stable directions to the expansion along unstable ones, so orbit errors are redistributed rather than shrunk as a whole. On a Poincaré section of fixed energy the property appears as area preservation of the return map: the total area of island chains and chaotic regions is conserved under iteration, which is the geometric basis for long-term statistical analysis of KAM tori, resonance islands, and chaotic regions.

In engineering it constrains uncertainty propagation: when errors are propagated with Monte Carlo or particle-cloud methods, the probability density is conserved along trajectories, so the dynamics cannot compress a cloud of errors and only maneuvers can correct it. Numerically, long-term integration should use symplectic integrators, otherwise the island and chaotic structures on a section deform with integration time \cite{frauenfelderSymplecticMethodsNumerical2023}. Lifetime estimates for cislunar parking orbits and the classification of phase space structures near libration points all rest on this conservation property.

## Related Concepts

- Multiple Segment Trajectory Design
- [Zero-Velocity Surface (ZVS)](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [Null Vector](/en/glossary/dynamics/foundations/null-vector/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Geometric Configuration Invariant](/en/glossary/dynamics/foundations/geometric-configuration-invariant/)
- [Hamiltonian](/en/glossary/dynamics/foundations/hamiltonian/)
- [Poincaré Section / Surface of Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [KAM Theory and Long-Term Stability](/en/glossary/dynamics/libration-point-orbits/kam-theory/)
- [Numerical Integration (Orbit Propagation)](/en/glossary/dynamics/numerical-methods/numerical-integration-orbit-propagation/)
