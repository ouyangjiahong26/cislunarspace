---
title: Isoperimetric Reformulation
description: A method in trajectory optimization that rewrites a continuous-time path inequality constraint as an equivalent integral constraint requiring a power of the violation to integrate to zero. By introducing a slack state to augment the dynamics, it guarantees constraint satisfaction over the full time interval on sparse discretization grids, and is combined with sequential convex programming for cislunar formation guidance and passively safe rendezvous.
keywords: isoperimetric reformulation, isoperimetric constraint, isoperimetric form, isoperimetric constraint reformulation, continuous-time path constraint, continuous-time constraint satisfaction, path constraint, sequential convex programming, SCP, trajectory optimization
author: 天疆说
date: 2026-12-19
lastUpdated: 2026-12-19
wechatShare:
  title: Isoperimetric Reformulation
  desc: Writes a continuous-time path inequality as an equivalent integral constraint requiring the violation integral to be zero, using a slack state to guarantee constraint satisfaction over the full time interval.
  image: /logo.png
og:
  title: Isoperimetric Reformulation Explained | Term Definition
  description: A reformulation method in trajectory optimization that rewrites continuous-time path constraints as integral equalities, including augmented-state construction, LICQ relaxation, and cislunar applications.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Isoperimetric Reformulation Explained | Term Definition
  description: Isoperimetric reformulation of continuous-time path constraints, including integral equivalence, slack states, sequential convex programming, and cislunar applications.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/isoperimetric-reformulation/
aliases:
  - isoperimetric reformulation
  - isoperimetric constraint reformulation
  - isoperimetric form
related:
  - ref: dynamics/optimal-control/trajectory-constraints
    relation: related
  - ref: dynamics/optimal-control/scp
    relation: related
  - ref: dynamics/optimal-control/direct-collocation
    relation: related
---

# Isoperimetric Reformulation

> Term source: Multi-Vehicle Guidance for Formation Flight on Libration Point Orbits (Shimane, Elango, and Weiss, 2025), Continuous-time successive convexification for constrained trajectory optimization (Elango, Luo, Kamath, Uzun, Kim, and Açıkmeşe, 2025)

## Definition

Isoperimetric reformulation (isoperimetric reformulation) is a rewriting technique for handling continuous-time path constraints in trajectory optimization. Suppose that on the time interval $[t_k,t_{k+1}]$ a path inequality constraint

$$g(\boldsymbol{X}(t),\boldsymbol{U}(t),t)\le 0,\qquad t\in[t_k,t_{k+1}]$$

is required to hold at every instant. For $\alpha>1$, this condition is equivalent to the integral equality

$$\int_{t_k}^{t_{k+1}}\left[g(\boldsymbol{X}(t),\boldsymbol{U}(t),t)\right]_+^{\alpha}\,\mathrm{d}t=0$$

where $[g]_+=\max(0,g)$ denotes the violation. Since the integrand is nonnegative, the integral over the interval is zero if and only if the violation is zero everywhere in the interval, so the pointwise continuous-time inequality becomes a finite-dimensional integral equality\cite{shimaneMultiVehicleGuidance2025,elangoContinuousTimeSuccessiveConvexification2025}. This idea of writing state or path constraints in integral form has already been discussed in state-constrained optimal control research\cite{hartlSurveyMaximumPrinciples1995}.

To place the integral equality into the discretized nonlinear program, isoperimetric reformulation introduces a slack state $y$ for each path constraint to augment the original state, with pseudo-dynamics

$$\dot y(t)=\left[g(\boldsymbol{X}(t),\boldsymbol{U}(t),t)\right]_+^{\alpha},$$

where $\alpha=2$ is commonly used so that the integrand is continuously differentiable, and boundary conditions are imposed at both ends of each discrete interval

$$y(t_{k+1})=y(t_k).$$

The integral equality is then equivalent to the slack state returning to its initial value on each interval. Imposing this equality directly makes the gradients of the slack-state constraint and the dynamics constraint linearly dependent, violating the linear independence constraint qualification (LICQ). Therefore numerical implementations usually introduce a tolerance $\varepsilon_{\mathrm{LICQ}}$ to relax it to $y(t_{k+1})-y(t_k)\le\varepsilon_{\mathrm{LICQ}}$, combined with a constraint tightening $\delta_g(\varepsilon_{\mathrm{LICQ}})$, so that the integral upper bound under a small tolerance still guarantees continuous satisfaction of the path constraint over the interval\cite{elangoContinuousTimeSuccessiveConvexification2025,shimaneMultiVehicleGuidance2025}.

## Continuous-Time Constraint Satisfaction and Inter-Sample Violations

When direct transcription converts the optimal control problem into a finite-dimensional nonlinear program, path constraints are usually imposed only at discrete nodes or collocation points, i.e., $g\le 0$ is checked only at $t_k$. The trajectory between two nodes can still enter the infeasible region; such inter-sample violations are more pronounced when nodes are sparse, and further grid refinement increases the problem size\cite{shimaneMultiVehicleGuidance2025,elangoContinuousTimeSuccessiveConvexification2025}. Isoperimetric reformulation compresses the infinitely many pointwise inequalities on each interval into one integral equality, adding only one slack state per path constraint. Therefore it can give a guarantee of constraint satisfaction over the full time interval even on sparse grids, and removes heuristic procedures that rely on grid refinement\cite{elangoContinuousTimeSuccessiveConvexification2025}. This property does not depend on a specific dynamics structure, and can be combined with sequential convex programming to write path constraints into the subproblem of each iteration as finite-dimensional equality constraints\cite{shimaneMultiVehicleGuidance2025}.

## Applications in Cislunar Space

In 2025, Shimane, Elango, and Weiss studied multi-spacecraft formation guidance near libration-point orbits, formulating a nonlinear optimal control problem with a continuous-time minimum-separation path constraint, applying the minimum-separation constraints between spacecraft via isoperimetric reformulation, solving with sequential convex programming, and demonstrating in high-fidelity ephemeris-model dynamics within a model predictive control framework. The method requires no specific dynamical system structure and can give a continuous-time guarantee that the minimum separation holds over the full time interval in the fuel-optimal solution\cite{shimaneMultiVehicleGuidance2025}. The same type of reformulation is also used for passively safe rendezvous near near-rectilinear halo orbits, rewriting continuous-time path constraints and passive safety conditions as integral equalities to eliminate constraint violations between discrete nodes\cite{elangoSuccessiveConvexificationPassivelysafe2025}.

## Distinction from Adjacent Concepts

- [Trajectory Constraints](/en/glossary/dynamics/optimal-control/trajectory-constraints/) explains that path constraints are restrictions that must hold throughout trajectory optimization. Isoperimetric reformulation is a rewriting technique for handling path constraints, not a new class of constraints.
- [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/) is a discrete transcription method that imposes path constraints at collocation points by default. Isoperimetric reformulation does not replace the collocation scheme; it adds slack states and interval integral conditions in the transcribed nonlinear program to fill the constraint gap between nodes.
- [Sequential Convex Programming (SCP)](/en/glossary/dynamics/optimal-control/scp/) is an iterative solution framework for nonconvex optimal control problems. Isoperimetric reformulation writes path constraints as finite-dimensional equality constraints that can enter subproblems; it does not itself linearize or solve convex subproblems.
- In classical calculus of variations and optimal control, an isoperimetric constraint earlier referred to a class of constraints with integral-form conditions. The isoperimetric reformulation discussed in this entry specifically refers to the trajectory optimization technique that rewrites a continuous-time path inequality as an integral equality.

## Related Concepts

- [Trajectory Constraints](/en/glossary/dynamics/optimal-control/trajectory-constraints/)
- [Sequential Convex Programming (SCP)](/en/glossary/dynamics/optimal-control/scp/)
- [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/)
