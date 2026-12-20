---
title: Perturbed Lambert Problem
description: A two-point boundary value problem that finds the connecting trajectory given the positions at two endpoints and the flight time, under a force model combining central gravity with third-body gravity and non-spherical perturbations. It has no analytical solution and is solved by numerical shooting and differential correction.
keywords: Perturbed Lambert Problem, Perturbed Lambert Problem, Perturbed Lambert Problem, perturbed Lambert, Perturbed Lambert, Perturbed Lambert, Modified Lambert transfer, modified Lambert, shooting method, differential correction, two-point boundary value problem, DRO multi-impulse transfer
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Perturbed Lambert Problem
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Perturbed Lambert Problem Explained | Term Definition
  description: A two-point boundary value problem that finds the connecting trajectory given the positions at two endpoints and the flight time, under a force model combining central gravity with third-body gravity and non-spherical perturbations. It has no analytical solution and is solved by numerical shooting and differential correction.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Perturbed Lambert Problem Explained | Term Definition
  description: A two-point boundary value problem that finds the connecting trajectory given the positions at two endpoints and the flight time, under a force model combining central gravity with third-body gravity and non-spherical perturbations. It has no analytical solution and is solved by numerical shooting and differential correction.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/perturbed-lambert-problem/
aliases:
  - Perturbed Lambert problem
  - perturbed Lambert
  - Perturbational Lambert Problem
  - Modified Lambert transfer
  - modified Lambert transfer
  - 摄动 Lambert 问题
  - 受摄 Lambert 问题
  - 受摄 Lambert
  - 受摄Lambert问题
related:
  - ref: fundamentals/lamberts-problem
    relation: broader
  - ref: dynamics/libration-point-orbits/three-body-lambert-problem
    relation: related
  - ref: orbits/lambert-patching-method
    relation: related
---

# Perturbed Lambert Problem

## Definition

The perturbed Lambert problem is the form of the [Lambert problem](/en/glossary/fundamentals/lamberts-problem/) under an engineering force model. The force model is dominated by central gravity and adds perturbation terms such as third-body gravity and non-spherical gravity. Given the positions of two endpoints $\vec r_1$, $\vec r_2$ and the flight time $\Delta t$, it seeks the orbit connecting the endpoints and the velocities at both ends; it is a two-point boundary value problem \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}.

Unlike the two-body Lambert problem, trajectories under a perturbed model are no longer conics, Lambert's theorem fails, and the problem has no analytical solution. Solving it relies on numerical integration and iteration, and each iteration requires propagating the trajectory under the full force model. The example in the cited paper includes the central gravity of the Earth, Moon, and Sun, and accounts for $J_2$ perturbation in the LEO service station orbit \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}.

## Model Hierarchy of Two-Body, Three-Body, and Perturbed Lambert Problems

The differences among the three problems lie in the force model and the structure of the solution, not in the solver implementation.

| Problem | Force model | Solution structure and solution method |
| --- | --- | --- |
| Two-body Lambert | Single central gravity | Lambert's theorem relates flight time to geometric quantities; solving one transcendental equation yields at most two solutions per revolution, or at most $2N+1$ solutions in total for $N$ revolutions |
| Three-body Lambert | Circular restricted three-body problem (CR3BP) | No analytical structure; numerical shooting is used. The same set of boundary conditions may admit multiple fundamentally distinct solutions, and initial-value estimation is the core difficulty |
| Perturbed Lambert | Central gravity plus third-body gravity, non-spherical and other perturbations | No analytical solution; numerical shooting combined with differential correction. Convergence depends on the force model and initial guess |

Three-body Lambert is restricted to the CR3BP, with a closed model and no extra perturbation terms; its focus is libration-point dynamics and multiple-solution structure. Perturbed Lambert does not require a specific three-body model: its force model uses ephemeris-based multibody gravity and non-spherical terms for the mission, serving the generation of transfer arcs. The CR3BP force model is a special case of the perturbed Lambert force-model family, but the two problems have different emphases. Three-body Lambert studies the multiple-solution structure and initial-value methods under that model, while perturbed Lambert serves transfer-arc generation under a full force model; the multiple-solution theory of the former does not apply directly to the latter.

## Solution Methods

The standard approach is shooting. First use a two-body Lambert solution or a zero-impulse guess as the initial value, then integrate from the starting point to the terminal point under the full force model, compare the terminal position with the target position, and correct the initial velocity with [differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/) until the deviation falls within tolerance \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}. Each iteration includes one numerical integration, and the Jacobian matrix can be obtained by finite differences or variational equations. When the initial guess is far from the true solution, a [homotopy method](/en/glossary/dynamics/numerical-methods/homotopy-method/) can first continuously deform the dynamics from two-body to the full model, then converge gradually.

A transfer arc obtained by shooting and differential correction under the full force model, starting from a two-body Lambert solution as the initial guess, is also called a Modified Lambert transfer in the literature. In a cislunar in-orbit infrastructure concept based on p:q resonant cycler orbits, Liang et al. used this approach to construct fixed-flight-time transfer arcs between Earth-Moon parking orbits and resonant cycler orbits: they took the classical two-body solution as the initial guess and refined it with multiple shooting in the [bicircular model](/en/glossary/dynamics/libration-point-orbits/bcr4bp/), with position deviations removed by differential correction \cite{liangCislunarInorbitInfrastructure2020}.

Criscola et al. used the theory of functional connections to construct a constrained functional that analytically satisfies the boundary conditions, reducing the problem to solving for free functions without shooting iterations \cite{criscolaApplicationTheoryFunctional2024}. Such direct methods are complementary to shooting: the former relies on basis functions and collocation points, while the latter relies on initial guesses and integration accuracy.

## Convergence

The convergence of perturbed Lambert depends on the gravitational environment traversed by the arc. In cislunar space, when the gravity of the Earth and Moon is relatively balanced at the two ends of an arc, the terminal position is highly sensitive to the initial velocity, and shooting iterations converge poorly. In engineering practice, Lambert arcs are not placed in such regions; instead, they are placed in intervals far from both the Earth and the Moon, and the near-Moon segment is connected by numerical integration from the endpoint state \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}. This treatment splits the problem into a numerically integrated segment and a Lambert arc, trading pathological arcs for solution stability.

## Engineering Use

Multi-impulse optimization of regular DRO round-trip transfers is a typical use case. The optimizer integrates forward from the LEO service station state to $\tau_2$ and backward from the DRO service station state to $\tau_3$, then uses a perturbed Lambert solver to generate the intermediate arc from $\tau_2$ to $\tau_3$ and back-calculates the remaining two impulses \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}. The paper uses Minpack's shooting routine with a zero-impulse initial guess. Because Earth and Moon gravity is relatively balanced when the final segment approaches the Moon, the solution converges poorly; the authors therefore shift the Lambert arc to the $\tau_2$ to $\tau_3$ interval far from the two large bodies, leaving the near-Moon segment to backward integration \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}.

In such multi-impulse optimization, the perturbed Lambert solver sits in the inner loop and is called for every objective-function evaluation, so the solver's convergence speed and robustness directly affect the optimization's computational cost. Placing arcs in regions with mild gravitational variation is both a numerical necessity and an engineering constraint when the solver is used as a fixed module.

## Related Concepts

- [Lambert's Problem](/en/glossary/fundamentals/lamberts-problem/)
- [Three-Body Lambert Problem](/en/glossary/dynamics/libration-point-orbits/three-body-lambert-problem/)
- [Lambert Patching Method](/en/glossary/orbits/lambert-patching-method/)
- [Two-Point Boundary Value Problem](/en/glossary/dynamics/numerical-methods/tpbvp/)
- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)

## References

- Baoyin Hexi, Zhang Nan, Wu Di. Multi-Impulse Trajectory Optimization for Cislunar DRO Regular Round-Trip Transfers. Flight Control and Detection, 2025, online first.
- Liang, Y., Xu, M., Peng, K., Xu, S. A Cislunar In-Orbit Infrastructure Based on p:q Resonant Cycler Orbits. Acta Astronautica, 2020, 170: 539-551.
- Criscola, F., Canales, D., Mortari, D. Application of the Theory of Functional Connections to the Perturbed Lambert's Problem. Celestial Mechanics and Dynamical Astronomy, 2024, 136(5): 36-59.
