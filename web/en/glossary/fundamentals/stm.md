---
title: State Transition Matrix
description: A 6x6 matrix describing how perturbations propagate from an initial state to a terminal state in a dynamical system. Its four sub-blocks correspond to partial derivative mappings for position-to-position (A), velocity-to-position (B), position-to-velocity (C), and velocity-to-velocity (D). In differential correction, the B and D sub-blocks directly give the sensitivity of terminal position and velocity to initial velocity, serving as the core mathematical tool for computing corrections. The STM is also used to compute the monodromy matrix of periodic orbits, which in turn yields invariant manifolds.
keywords: state transition matrix, STM, fundamentals
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: State Transition Matrix
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: State Transition Matrix Explained | Term Definition
  description: A 6x6 matrix describing how perturbations propagate from an initial state to a terminal state in a dynamical system. Its four sub-blocks correspond to partial derivative mappings for position-to-position (A), velocity-to-position (B), position-to-velocity (C), and velocity-to-velocity (D). In differential correction, the B and D sub-blocks directly give the sensitivity of terminal position and velocity to initial velocity, serving as the core mathematical tool for computing corrections. The STM is also used to compute the monodromy matrix of periodic orbits, which in turn yields invariant manifolds.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: State Transition Matrix Explained | Term Definition
  description: A 6x6 matrix describing how perturbations propagate from an initial state to a terminal state in a dynamical system. Its four sub-blocks correspond to partial derivative mappings for position-to-position (A), velocity-to-position (B), position-to-velocity (C), and velocity-to-velocity (D). In differential correction, the B and D sub-blocks directly give the sensitivity of terminal position and velocity to initial velocity, serving as the core mathematical tool for computing corrections. The STM is also used to compute the monodromy matrix of periodic orbits, which in turn yields invariant manifolds.
  image: /logo.png
permalink: /en/glossary/fundamentals/stm/
related:
  - ref: dynamics/libration-point-orbits/finite-time-lyapunov-exponent
    relation: related
---

# State Transition Matrix

## Definition

A 6x6 matrix describing how perturbations propagate from an initial state to a terminal state in a dynamical system. Its four sub-blocks correspond to partial derivative mappings for position-to-position (A), velocity-to-position (B), position-to-velocity (C), and velocity-to-velocity (D). In differential correction, the B and D sub-blocks directly give the sensitivity of terminal position and velocity to initial velocity, serving as the core mathematical tool for computing corrections. The STM is also used to compute the monodromy matrix of periodic orbits, which in turn yields invariant manifolds \cite{PengKunJiYuBuBianLiuXingDeDiYueL2DianHaloGuiDaoZhuanYiGuiDaoSheJi2016}.

## Application Value

Space traffic management coordinates space asset operations and is the basis for maintaining space environment safety and sustainability.

## Related Concepts

- Variable Structure Sliding Mode Control
- [Pontryagin Minimum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- Error Function
- [Direct Shooting](/en/glossary/dynamics/optimal-control/direct-shooting/)
- [Finite-Time Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/finite-time-lyapunov-exponent/)
