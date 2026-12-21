---
title: Interior Interval
description: A subinterval of an optimal trajectory where the state constraint is inactive (i.e., the strict inequality holds). On this interval, the Lagrange multiplier corresponding to the constraint is zero and the costate evolves continuously.
keywords: interior interval, Interior Interval, dynamics, optimal control, trajectory optimization
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Interior Interval
  desc: A one-stop resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Interior Interval Explained | Term Definition
  description: A subinterval of an optimal trajectory where the state constraint is inactive (i.e., the strict inequality holds). On this interval, the Lagrange multiplier corresponding to the constraint is zero and the costate evolves continuously.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Interior Interval Explained | Term Definition
  description: A subinterval of an optimal trajectory where the state constraint is inactive (i.e., the strict inequality holds). On this interval, the Lagrange multiplier corresponding to the constraint is zero and the costate evolves continuously.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/interior-interval/
---

# Interior Interval

## Definition

An interior interval is a subinterval of an optimal trajectory on which the state constraint is inactive, that is, the strict inequality holds. On this interval the Lagrange multiplier associated with the constraint is zero and the costate variables evolve continuously under the unconstrained costate equations \cite{You2022}.

## Physical Mechanism and Engineering Value

When a state-constrained optimal control problem is solved indirectly, a multiplier times the constraint function is added to the Hamiltonian on the constraint boundary. While the constraint is inactive, complementary slackness forces the multiplier to zero, the Hamiltonian reduces to its unconstrained form, and the costate equations and control conditions are those of the unconstrained problem. At a touch point where the trajectory reaches the constraint, the costates generally jump by an amount proportional to the gradient of the constraint function, the multiplier carries an impulse at the touch point, it is nonnegative and piecewise continuous on the boundary, and it jumps back on leaving the boundary \cite{hartlSurveyMaximumPrinciples1995}.

This piecewise structure is common in aerospace problems, such as glide-slope constraints in powered descent, altitude constraints in low Earth orbit, and minimum periapsis radius constraints in low-thrust transfers. Identifying which arcs are interior intervals narrows the search: on them the costates are continuous and only the jumps at touch points need handling. Indirect methods treat touch-point times as unknowns, direct collocation discretizes the constraint as inequalities. Lunar powered descent is an example: with a glide-slope constraint the fuel-optimal solution has more than three thrust-magnitude subarcs, and interior and boundary intervals alternate \cite{You2022}. The limit is sensitivity. The jumps make the numerical solution depend on the guessed activation structure, and different initial guesses may converge to different arc structures.

## Related Concepts

- [Subarc](/en/glossary/dynamics/foundations/subarc/)
- [Weierstrass-Erdmann Corner Conditions](/en/glossary/dynamics/foundations/weierstrass-erdmann-corner-conditions/)
- [Matching Conditions](/en/glossary/dynamics/foundations/matching-conditions/)
- [Pontryagin's Maximum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)
- Three-Body Problem
- Optimal Control
- Trajectory Optimization
