---
title: Control Curve (U_i)
description: The curve of the low-thrust Hamiltonian against thrust angle at a point on a low-thrust arc, used to decide whether the libration-point neck can be crossed at a given acceleration.
keywords: Control Curve, Control Curve, U_i, orbital mechanics, dynamics modeling, numerical integration
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Control Curve (U_i)
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Control Curve Explained | Term Definition
  description: The curve of the low-thrust Hamiltonian against thrust angle at a point on a low-thrust arc, used to decide whether the libration-point neck can be crossed at a given acceleration.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Control Curve Explained | Term Definition
  description: The curve of the low-thrust Hamiltonian against thrust angle at a point on a low-thrust arc, used to decide whether the libration-point neck can be crossed at a given acceleration.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/control-curve-ui/
---

## Definition

The control curve is obtained at a point of a low-thrust arc by writing the low-thrust Hamiltonian as a function of the thrust angle $\alpha$: $H_{lt}=H_{nat,i}-a_{lt}(x_i\cos\alpha+y_i\sin\alpha)$, where $H_{nat,i}$ is the natural Hamiltonian at the point, $a_{lt}$ is the low-thrust acceleration, and $x_i$, $y_i$ are the coordinates of the point. As the thrust angle sweeps a full circle, $H_{lt}$ varies along a sinusoidal curve whose extrema decide whether thrust can move the point across an energy surface \cite{coxTransitCapturePlanar2021}.

## Physical Mechanism and Engineering Value

Cox et al. use the control curve to define transitability of low-thrust transfers: for a given $a_{lt}$ and thrust-angle range, if the curve near the neck can push the Hamiltonian past the threshold required for transit, a feasible orbit through L1 or L2 exists; otherwise that parameter combination is infeasible. Drawing curves at a few points screens the whole parameter space and avoids integrating in infeasible regions. The curve also exposes the trade-off between acceleration and direction: larger acceleration widens the curve and the feasible thrust-angle range.

## Related Concepts

- [Lyapunov Stability](/en/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [Adams-Cowell Integrator](/en/glossary/dynamics/numerical-methods/adams-cowell-integrator/)
- Patched Conics Method
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Energy Level](/en/glossary/dynamics/libration-point-orbits/energy-level/)
