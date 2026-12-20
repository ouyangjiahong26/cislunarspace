---
title: Collinear Singularity
description: An ill-conditioned phenomenon in Lambert's problem where, when the initial and final position vectors are collinear, the velocity vector is undetermined and the plane of motion cannot be determined.
keywords: collinear singularity, Collinear Singularity, Lambert's problem, singularity, orbital maneuver
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Collinear Singularity
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Collinear Singularity Explained | Term Definition
  description: An ill-conditioned phenomenon in Lambert's problem where, when the initial and final position vectors are collinear, the velocity vector is undetermined and the plane of motion cannot be determined.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Collinear Singularity Explained | Term Definition
  description: An ill-conditioned phenomenon in Lambert's problem where, when the initial and final position vectors are collinear, the velocity vector is undetermined and the plane of motion cannot be determined.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/collinear-singularity/
---

# Collinear Singularity

> Author: 天疆说
>
> Site: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

An ill-conditioned phenomenon in Lambert's problem: when the initial and final position vectors are collinear, the velocity vector is indeterminate and the plane of motion cannot be determined\cite{schumacherUncertainLambertProblem2015}.

## Application Value

In orbit transfer design, Lambert's problem is the core mathematical tool for solving the optimal transfer orbit between two points. However, when the departure and target positions happen to be collinear, standard Lambert solvers fail and the velocity vector becomes indeterminate. In actual missions, this means such singular configurations must be avoided, which can be done by slightly adjusting the transfer time or choosing a different intermediate point. This phenomenon also reminds orbit designers that, when using Lambert tools for transfer orbit calculations, they should check whether the input configuration is close to a collinear singularity and adopt regularization methods or numerical avoidance strategies when necessary.

## Related Concepts

- [Lambert Orbit Maneuver](/glossary/fundamentals/lamberts-problem/)
- Orbital Transfer
- Two-Impulse Rendezvous Maneuver
- Co-Orbital Rendezvous
