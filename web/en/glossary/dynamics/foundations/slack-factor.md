---
title: Slack Factor
description: An auxiliary variable introduced in multi-point shooting differential correction to convert inequality constraints into equality constraints. Used to improve the convergence robustness of the algorithm.
keywords: slack factor, Slack Factor, orbital dynamics, three-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Slack Factor
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Slack Factor Explained | Term Definition
  description: An auxiliary variable introduced in multi-point shooting differential correction to convert inequality constraints into equality constraints. Used to improve the convergence robustness of the algorithm.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Slack Factor Explained | Term Definition
  description: An auxiliary variable introduced in multi-point shooting differential correction to convert inequality constraints into equality constraints. Used to improve the convergence robustness of the algorithm.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/slack-factor/
---

# Slack Factor

## Definition

A slack factor is an auxiliary variable introduced in multiple shooting differential correction to turn inequality constraints into equality constraints. It improves the convergence robustness of the algorithm \cite{wangMechanismAnalysisDRO2025}.

## Physical Mechanism and Engineering Value

Multiple shooting splits a trajectory into segments, and the continuity of the state at the nodes gives equality constraints, which Newton-type solvers handle well. Mission constraints are mostly inequalities, such as a perilune altitude not below a given value, a trajectory avoiding a keep-out zone, or patch points lying within a given range. With a slack factor an inequality is rewritten as an equality that contains the slack, and the slack becomes an unknown alongside the original constraints. When the initial guess violates the constraints the slack absorbs the violation, so the iteration does not diverge at the first step. A penalty or a gradual shrinking of the slack then drives it back to zero and the solution becomes feasible.

In the mechanism analysis of the DRO low-energy transfer problem, the transfer is divided into an Earth-Moon leg, a Sun-Earth weak stability boundary leg, and a DRO low-energy capture, and the spacecraft enters the 2:1 DRO through the weak stability boundary and a lunar gravity assist. The patching must meet energy and geometric conditions, which enter the multiple shooting differential correction as constraints, and slack factors let the correction converge from a rough initial guess \cite{wangMechanismAnalysisDRO2025}. The idea is the same as the slack variable in optimization, and it is especially useful when constraints may conflict or the initial guess is poor.

## Related Concepts

- Multiple Segment Trajectory Design
- [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [Null Vector](/en/glossary/dynamics/foundations/null-vector/)
- [Circular Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Slack Variable](/en/glossary/fundamentals/slack-variable/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Multiple Shooting Method](/en/glossary/orbits/multiple-shooting/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
