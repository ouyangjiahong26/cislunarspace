---
title: Forward Pass and Backward Sweep
description: The two core computational steps of the DDP algorithm. The forward pass starts from the initial state and integrates the equations of motion stage by stage along the current control sequence, obtaining the nominal state trajectory and evaluating the objective function value. The backward sweep recurses backward from the final stage, using gradient and Hessian information of the objective function and constraints to solve for the optimal control update δu and parameter update δw stage by stage. One forward pass plus one backward sweep constitutes one complete iteration, until the optimality conditions are satisfied.
keywords: Forward Pass and Backward Sweep, orbital mechanics, attitude control, relative motion
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Forward Pass and Backward Sweep
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Forward Pass and Backward Sweep Explained | Term Definition
  description: The two core computational steps of the DDP algorithm. The forward pass starts from the initial state and integrates the equations of motion stage by stage along the current control sequence, obtaining the nominal state trajectory and evaluating the objective function value. The backward sweep recurses backward from the final stage, using gradient and Hessian information of the objective function and constraints to solve for the optimal control update δu and parameter update δw stage by stage. One forward pass plus one backward sweep constitutes one complete iteration, until the optimality conditions are satisfied.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Forward Pass and Backward Sweep Explained | Term Definition
  description: The two core computational steps of the DDP algorithm. The forward pass starts from the initial state and integrates the equations of motion stage by stage along the current control sequence, obtaining the nominal state trajectory and evaluating the objective function value. The backward sweep recurses backward from the final stage, using gradient and Hessian information of the objective function and constraints to solve for the optimal control update δu and parameter update δw stage by stage. One forward pass plus one backward sweep constitutes one complete iteration, until the optimality conditions are satisfied.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/forward-pass-and-backward-sweep/
---

# Forward Pass and Backward Sweep

## Definition

The two core computational steps of the DDP algorithm. The forward pass starts from the initial state, integrates the equations of motion stage by stage along the current control sequence, obtains the nominal state trajectory, and evaluates the objective function value. Starting from the final stage, the backward sweep recurses in reverse, using gradient and Hessian information of the objective function and constraints to solve for the optimal control update δu and parameter update δw stage by stage\cite{mayneSecondorderGradientMethod1966}. One forward pass plus one backward sweep constitutes one complete iteration until the optimality conditions are satisfied\cite{lantoineHybridDifferentialDynamic2012a}.

## Application Value

This dynamical concept plays an important role in cislunar mission design, analysis, and control. Understanding its characteristics helps optimize orbit schemes, reduce mission fuel consumption, and improve mission success rates\cite{azizHybridDifferentialDynamic2019}.

## Related Concepts

- Retrograde Motion
- [Absolute Phase Bias](/en/glossary/dynamics/libration-point-orbits/phase-deviation/)
- Relative Attitude Quaternion
- Radial-Tangential-Normal Coordinate System (RTN)
