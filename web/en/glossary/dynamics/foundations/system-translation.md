---
title: System Translation
description: A method that directly transfers periodic orbits and transfer trajectories computed in one three-body system to another three-body system through continuous continuation in the mass parameter, without solving the orbits from scratch in the new system, though stability and manifolds must be recomputed there.
keywords: system translation, System Translation, orbital mechanics, dynamical modeling, numerical integration
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: System Translation
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: System Translation Explained | Term Definition
  description: A method that directly transfers periodic orbits and transfer trajectories computed in one three-body system to another three-body system through continuous continuation in the mass parameter, without solving the orbits from scratch in the new system, though stability and manifolds must be recomputed there.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: System Translation Explained | Term Definition
  description: A method that directly transfers periodic orbits and transfer trajectories computed in one three-body system to another three-body system through continuous continuation in the mass parameter, without solving the orbits from scratch in the new system, though stability and manifolds must be recomputed there.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/system-translation/
---

# System Translation

## Definition

System translation transfers periodic orbits and transfer trajectories computed in one three-body system to another three-body system by continuous continuation in the mass parameter, without solving the orbits from scratch in the new system, though stability and manifolds must be recomputed there \cite{vaqueroLeveragingResonantorbitManifolds2014}.

## Physical Mechanism and Engineering Value

The equations of the circular restricted three-body problem depend on the primaries only through the mass parameter and the angular velocity of rotation. Taking the mass parameter as the continuation parameter and stepping it from the value of the source system to that of the target, each step uses differential correction to turn the previous orbit into one that satisfies the periodicity constraints at the new mass parameter, with the Jacobian extended by the partial derivatives of the state transition matrix with respect to the mass parameter. The form of the equations does not change, so the orbit keeps its family, symmetry, and stability type until a bifurcation or an impact intervenes. The closer the mass parameters of the two systems, the shorter the path and the smoother the change. Transfer trajectories are treated the same way, by continuing the constraints on all arcs and patch points in the mass parameter, so the result satisfies the same boundary constraints in the new system \cite{abadEvolutionCharacteristicCurves2023}.

In engineering, some periodic orbit families and transfers are easier to identify and compute in a system with a different mass parameter, and the results enter the Earth-Moon system by system translation without a fresh search for initial guesses. It also gives a common view for comparing orbit families across systems. The limits are that a bifurcation along the path changes the family structure and forces a branch change or extra constraints, that the translated orbit must be rescaled to the units of the target system, and that stability vectors must be recomputed and manifolds regenerated in the new system.

## Related Concepts

- [Heterospace System](/en/glossary/dynamics/foundations/heterospace-system/)
- [Null Vector](/en/glossary/dynamics/foundations/null-vector/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Lyapunov Stability](/en/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [Adams-Cowell Integrator](/en/glossary/dynamics/numerical-methods/adams-cowell-integrator/)
- [Control Curve (U_i)](/en/glossary/dynamics/foundations/control-curve-ui/)
