---
title: Weierstrass-Erdmann Corner Conditions
description: Conditions in the calculus of variations that describe the continuity of the costate variables and the Hamiltonian at control switching points (corners) of an optimal trajectory.
keywords: Weierstrass-Erdmann corner conditions, Weierstrass-Erdmann Corner Conditions, orbital mechanics, dynamics, control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Weierstrass-Erdmann Corner Conditions
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Weierstrass-Erdmann Corner Conditions Explained | Term Definition
  description: Conditions in the calculus of variations that describe the continuity of the costate variables and the Hamiltonian at control switching points (corners) of an optimal trajectory.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Weierstrass-Erdmann Corner Conditions Explained | Term Definition
  description: Conditions in the calculus of variations that describe the continuity of the costate variables and the Hamiltonian at control switching points (corners) of an optimal trajectory.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/weierstrass-erdmann-corner-conditions/
---

# Weierstrass-Erdmann Corner Conditions

## Definition

The Weierstrass-Erdmann corner conditions are the conditions that the calculus of variations imposes on an optimal trajectory at a corner, the instant where the control is discontinuous and the state derivative jumps. They require that the costate variables be continuous across the corner and that the Hamiltonian take the same value on both sides \cite{brysonAppliedOptimalControl1975}.

## Physical Mechanism and Engineering Value

Once the variational problem is written in Hamiltonian form, the integral is split at the corner and the corner time and the state derivatives on either side are varied independently. The boundary terms that appear are products of the costates with the state variations and of the Hamiltonian with the time variation. The state variation is continuous at the corner and otherwise arbitrary, and the corner time can move freely, so making the boundary terms vanish for every variation forces the costates and the Hamiltonian to be equal on both sides. An optimal control may switch, but its costates and Hamiltonian cannot jump. The continuity of the primer vector at switching times in bang-bang control is this condition at work.

In indirect methods the corner conditions fix how costates are passed between segments once the switching structure is known. The costates at the end of one segment are the initial costates of the next. Low-thrust cislunar transfers and multi-impulse transfers both have switching structures, and ignoring the corner conditions lets a solution with discontinuous costates pass as optimal. Impulsive cislunar transfers rely on the same kind of interface conditions at the impulse times \cite{grossiOptimalThreeimpulseEarth2024}. Arcs separated by a change of model rather than a control jump enter multiple shooting or collocation as matching constraints.

## Related Concepts

- [Primer Vector](/en/glossary/dynamics/foundations/primer-vector/)
- [Matching Conditions](/en/glossary/dynamics/foundations/matching-conditions/)
- [Subarc](/en/glossary/dynamics/foundations/subarc/)
- [Lawden's Necessary Conditions](/en/glossary/dynamics/foundations/lawdens-necessary-conditions/)
- [Monte Carlo Trajectory Shooting (MCTS)](/en/glossary/dynamics/numerical-methods/mcts/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
