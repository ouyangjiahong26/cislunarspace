---
title: Staggered Optimization
description: A staged strategy for solving optimal control problems. First solve for an initial optimal solution with a differentiable cost function (such as the sum of squared velocity increments), then switch to a physically meaningful but non-differentiable cost function (such as the sum of absolute velocity increments) for refinement, and finally remove maneuvers close to zero and reduce the maneuver count to re-optimize. Each stage uses the result of the previous stage as its initial guess, progressively approaching an engineering-usable optimal solution.
keywords: staggered optimization, Staggered Optimization, three-body problem, coordinate frame, integration
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Staggered Optimization
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Staggered Optimization Explained | Term Definition
  description: A staged strategy for solving optimal control problems. First solve for an initial optimal solution with a differentiable cost function (such as the sum of squared velocity increments), then switch to a physically meaningful but non-differentiable cost function (such as the sum of absolute velocity increments) for refinement, and finally remove maneuvers close to zero and reduce the maneuver count to re-optimize. Each stage uses the result of the previous stage as its initial guess, progressively approaching an engineering-usable optimal solution.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Staggered Optimization Explained | Term Definition
  description: A staged strategy for solving optimal control problems. First solve for an initial optimal solution with a differentiable cost function (such as the sum of squared velocity increments), then switch to a physically meaningful but non-differentiable cost function (such as the sum of absolute velocity increments) for refinement, and finally remove maneuvers close to zero and reduce the maneuver count to re-optimize. Each stage uses the result of the previous stage as its initial guess, progressively approaching an engineering-usable optimal solution.
  image: /logo.png
permalink: /en/glossary/fundamentals/staggered-optimization/
---

# Staggered Optimization

## Definition

A staged strategy for solving optimal control problems. First solve for an initial optimal solution with a differentiable cost function (such as the sum of squared velocity increments), then switch to a physically meaningful but non-differentiable cost function (such as the sum of absolute velocity increments) for refinement, and finally remove maneuvers close to zero and reduce the maneuver count to re-optimize. Each stage uses the result of the previous stage as its initial guess, progressively approaching an engineering-usable optimal solution \cite{serbanHaloOrbitMission2002}.

## Application Value

Based on the definition of this term, a staged strategy for solving optimal control problems. First use a differentiable cost function (such as the sum of squared velocity increments) to solve for an initial optimal solution, then switch to a physically meaningful cost function.

## Related Concepts

- Orbital Mechanics
- Coordinate Frame
- Integration
