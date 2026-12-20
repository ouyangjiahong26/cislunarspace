---
title: Sequential Convex Programming
description: A method that successively linearizes a nonconvex optimal control problem at a reference solution and, combined with a trust region and lossless convexification, transforms it into a sequence of second-order cone programming (SOCP) subproblems solved iteratively. It features polynomial time complexity of interior-point methods, deterministic convergence criteria, and real-time on-board solvability. Widely used in powered descent guidance, low-thrust transfers, and reentry trajectory optimization.
keywords: sequential convex programming, Sequential Convex Programming, SCP, Successive Convexification, convex optimization, Convex Optimization, second-order cone programming, SOCP, trust region, Trust Region, lossless convexification, Lossless Convexification, virtual control, Virtual Control, interior-point method, powered descent guidance, Powered Descent
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-19
wechatShare:
  title: Sequential Convex Programming (SCP)
  desc: 'Combining linearization, trust regions, and lossless convexification to reduce the problem to a sequence of SOCP subproblems: the core tool of real-time trajectory optimization.'
  image: /logo.png
og:
  title: Sequential Convex Programming Explained | Trajectory Optimization
  description: Successively linearizing a nonconvex optimal control problem with a trust region and lossless convexification, transforming it into a sequence of SOCP subproblems solved iteratively. Polynomial time complexity + deterministic convergence criteria, suitable for real-time/on-board applications. Powered descent guidance, low-thrust transfers, reentry trajectory optimization.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Sequential Convex Programming Explained | Trajectory Optimization
  description: Successively linearizing a nonconvex optimal control problem with a trust region and lossless convexification, transforming it into a sequence of SOCP subproblems solved iteratively. Polynomial time complexity + deterministic convergence criteria, suitable for real-time/on-board applications. Powered descent guidance, low-thrust transfers, reentry trajectory optimization.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/scp/
related:
  - ref: navigation/passive-safety
    relation: related
  - ref: dynamics/relative-guidance-control/coupled-attitude-orbit-dynamics
    relation: related
  - ref: navigation/collision-avoidance-maneuver
    relation: related
  - ref: dynamics/optimal-control/isoperimetric-reformulation
    relation: related
---

# Sequential Convex Programming (SCP)

## Definition

Sequential convex programming (SCP, also known as successive convexification or SCvx) is a class of methods within [direct methods](/en/glossary/dynamics/optimal-control/direct-methods/) for nonconvex optimal control problems: it performs a first-order Taylor expansion of the nonlinear dynamics at a reference trajectory $\mathbf{x}^{*}(t)$, combines trust-region constraints with lossless convexification of nonconvex control constraints, and transforms the original problem into a sequence of second-order cone programming (SOCP) subproblems. Each iteration updates the reference trajectory with the SOCP solution until $\|\mathbf{x}^{(n)}-\mathbf{x}^{(n-1)}\|$ converges; related frameworks are given by Acikmese and Ploen 2007 and Szmuk et al. 2017\cite{wangMinimumfuelLowthrustTransfers2018}.

Unlike general [direct collocation](/en/glossary/dynamics/optimal-control/direct-collocation/) for solving NLPs, SCP subproblems are convex:

- Interior-point methods can solve to a given accuracy in polynomial time, with a deterministic stopping criterion.
- User-provided initial values do not affect the start of the interior-point method (self-dual embedding automatically constructs a feasible starting point).
- Global optimality is guaranteed at the subproblem level (although the original nonconvex problem remains locally optimal).

These properties make SCP suitable for real-time/on-board applications, which is the core difference from general NLP direct methods.

## Mathematical Form

Consider the nonconvex OCP

$$\min_{\mathbf{x},\mathbf{u}} J,\ \ \dot{\mathbf{x}}=\mathbf{f}(\mathbf{x},\mathbf{u}),\ \ \mathbf{x}(t_0)=\mathbf{x}_0,\ \ \text{boundary/path constraints}.$$

At iteration $n$, SCP linearizes the dynamics at the reference solution $\mathbf{x}^{(n-1)}(t)$:

$$\dot{\mathbf{x}} \approx A(t)\,\mathbf{x}+B(t)\,\mathbf{u}+\mathbf{q}(t),$$

$$A(t)=\frac{\partial\mathbf{f}}{\partial\mathbf{x}}\bigg|_{\mathbf{x}^{(n-1)}},\quad B(t)=\frac{\partial\mathbf{f}}{\partial\mathbf{u}}\bigg|_{\mathbf{x}^{(n-1)}},\quad \mathbf{q}(t)=\mathbf{f}(\mathbf{x}^{(n-1)},\mathbf{u}^{(n-1)})-A\,\mathbf{x}^{(n-1)}-B\,\mathbf{u}^{(n-1)}.$$

Adding the trust-region constraint $\|\mathbf{x}-\mathbf{x}^{(n-1)}\|\leq \delta_n$ to limit linearization error converts the original problem into a subproblem with linear time-varying (LTV) dynamics and convex constraints. Combined with pseudospectral/Radau discretization it becomes a finite-dimensional SOCP, solved with ECOS, Mosek, CVX, etc.

### Lossless Convexification

Much of the nonconvexity in aerospace problems comes from control constraints rather than dynamics. A typical example is the thrust magnitude constraint $\rho_2\leq\|\mathbf{T}_c\|\leq\rho_1$ in powered descent: a nonzero lower bound makes the feasible set an annulus, which is nonconvex. Introducing the slack variable $\Gamma\geq\|\mathbf{T}_c\|$, the control constraint is changed to the convex cone $\|\mathbf{T}_c\|\leq\Gamma,\ \rho_2\leq\Gamma\leq\rho_1$, forming a relaxed problem.

The key lemma of Acikmese and Ploen in 2007 proves that under certain conditions the optimal solution of the relaxed problem necessarily lies in the original nonconvex feasible set, so the relaxation does not lose optimality (lossless). This result was later generalized to general control-affine problems\cite{Acikmes2007}.

### Virtual Control

Linearization may create artificial infeasibility, where the original problem is feasible but the subproblem is infeasible. An unconstrained virtual control $\boldsymbol{\nu}$ is introduced into the linearized dynamics constraints so that the subproblem is always feasible. Its weight on $\|\boldsymbol{\nu}\|$ is increased in the cost function, forcing $\boldsymbol{\nu}\to\mathbf{0}$ at convergence. If $\boldsymbol{\nu}=\mathbf{0}$ after convergence, the subproblem solution strictly satisfies the nonlinear dynamics.

### Trust Region and Convergence Criteria

The trust-region radius $\delta_n$ is adjusted adaptively: if the ratio $r_n$ of actual cost decrease $\Delta J_{\text{act}}$ to predicted decrease $\Delta J_{\text{pred}}$ is close to 1 (accurate linearization), enlarge $\delta_{n+1}$. If $r_n$ is close to 0 (inaccurate linearization), shrink $\delta_{n+1}$. Hofmann and Topputo use a three-stage adjustment strategy based on $\rho_i,\alpha_i,\beta_i$\cite{hofmannRapidLowthrustTrajectory2021}.

Convergence criteria usually include three items: dynamics violation $\epsilon_c\to 0$, cost change $\epsilon_\phi\to 0$, and virtual control $\|\boldsymbol{\nu}\|\to 0$.

## Variants

- SCvx (Szmuk et al.): classic trust-region + virtual control framework, with relatively complete theoretical convergence proofs\cite{szmukSuccessiveConvexificationRealTime2020}.
- GUSTO (Mao, Szmuk, Acikmese): two-phase strategy based on success steps/failure steps, engineering-friendly\cite{maoSuccessiveConvexificationNonconvex2016}.
- ECIPS / cvxgen: embedded code generation for onboard real-time solving.
- PC-SCoP (phase-constrained sequential cone programming): multiphase extension imposing linearized constraints at inter-phase events.
- Successive convex optimization and switching-time extraction: with FRPM discretization and mesh refinement for bang-off-bang control, it can accurately capture the switching structure of low-thrust fuel-optimal solutions.

## Comparison with Direct Collocation / Pseudospectral Methods

| Feature | SCP | [Direct Collocation/Pseudospectral Method](/en/glossary/dynamics/optimal-control/direct-collocation/) |
| :--- | :--- | :--- |
| Subproblem | SOCP (convex) | General NLP (nonconvex) |
| Convergence | Polynomial time + deterministic | Local, dependent on initial guess |
| Real-time capability | Strong (milliseconds to seconds) | Weak (seconds to minutes) |
| Global optimality | Guaranteed at subproblem level | No guarantee |
| Application scenarios | Guidance, on-board | Mission design, ground optimization |
| Control structure accuracy | Requires switching-time extraction | Captured directly |

## Application Points

- Powered descent guidance: Mars/lunar pinpoint landing is SCP's killer application: Acikmese & Ploen's lossless convexification was tailor-made for this problem and has been used in SpaceX Starship's on-board real-time planning\cite{Song2021}.
- Low-thrust transfers: for Sun-Earth/Earth-Moon low-thrust multi-revolution fuel-optimal transfers, Wang & Grant first applied SCP to this class of problems, while Tang and Conway combined indirect methods with sequential convex programming to solve similar problems\cite{tangFueloptimalLowthrustTrajectory2018}. Hofmann and Topputo extended it to interplanetary problems with hp-Radau + bang-off-bang refinement.
- Cislunar libration point transfers: in highly nonlinear regions such as transfers between halo and NRHO orbits, Kayama et al. 2022 showed that SCP can still converge in the CR3BP neighborhood, but thrust continuation (gradually reducing from large acceleration to mission thrust) is required to avoid divergence at low acceleration\cite{yukikayamaLowthrustTrajectoryDesign2022}.
- Collision avoidance and rendezvous: [near-field RPO](/en/glossary/navigation/proximity-operations/), passively safe rendezvous; SCP is used to solve transfers with convexification-maintained constraints\cite{elangoSuccessiveConvexificationPassivelysafe2025}.

## Related Concepts

- [Direct Methods](/en/glossary/dynamics/optimal-control/direct-methods/)
- [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Convex Cone](/en/glossary/dynamics/optimal-control/convex-cone/)
- [Fuel-Optimal Powered Descent](/en/glossary/dynamics/optimal-control/fuel-optimal/)
- [CR3BP](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/)
- [Passive Safety](/en/glossary/navigation/passive-safety/)
- [Coupled Attitude-Orbit Dynamics](/en/glossary/dynamics/relative-guidance-control/coupled-attitude-orbit-dynamics/)
- [Collision Avoidance Maneuver (CAM)](/en/glossary/navigation/collision-avoidance-maneuver/)
- [Isoperimetric Reformulation](/en/glossary/dynamics/optimal-control/isoperimetric-reformulation/)
