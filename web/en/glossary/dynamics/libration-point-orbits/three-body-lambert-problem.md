---
title: Three-Body Lambert Problem
description: In the restricted three-body model (CR3BP) framework, the boundary value problem of finding a connecting orbit given a start point, end point, and time of flight. It has no analytical solution and must be solved numerically. Initial guess estimation is the core difficulty. Multiple essentially different solutions may exist for the same set of boundary conditions. Covers the synonymy between the L3BP / CR3BP Lambert problems, fundamental differences from the two-body Lambert problem, initial guess methods (two-body solution + homotopy Newton iteration / genetic algorithm / Sukhanov-Pravo two-level iteration), multiplicity of solutions, and their connection with invariant manifolds/Halo orbits.
keywords: Three-Body Lambert Problem, L3BP, CR3BP Lambert problem, three-body two-point boundary value problem, Halo orbit rendezvous, homotopy Newton method, invariant manifold
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Three-Body Lambert Problem
  desc: 'Two-point boundary value problem in the CR3BP framework: no analytical solution, hard initial guesses, and multiple solutions coexisting.'
  image: /logo.png
og:
  title: Three-Body Lambert Problem Explained | Term Definition
  description: In the restricted three-body model (CR3BP) framework, the boundary value problem of finding a connecting orbit given a start point, end point, and time of flight. It has no analytical solution and must be solved numerically. Initial guess estimation is the core difficulty. Multiple essentially different solutions may exist for the same set of boundary conditions.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Three-Body Lambert Problem Explained | Term Definition
  description: In the restricted three-body model (CR3BP) framework, the boundary value problem of finding a connecting orbit given a start point, end point, and time of flight. It has no analytical solution and must be solved numerically. Initial guess estimation is the core difficulty. Multiple essentially different solutions may exist for the same set of boundary conditions.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/three-body-lambert-problem/
---

# Three-Body Lambert Problem

## Definition

The three-body Lambert problem (Three-Body Lambert Problem, 3BLP; also denoted L3BP, namely Lambert Three-Body Problem; called the CR3BP Lambert problem under the CR3BP model) is the generalization of the [Lambert problem](/en/glossary/fundamentals/lamberts-problem/) in the three-body dynamics framework: under the [circular restricted three-body problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/) model, given the starting point $\vec r_1$ (at time $t_1$), the end point $\vec r_2$ (at time $t_2$), and the time of flight $\Delta t=t_2-t_1$, find the orbit connecting the two endpoints and the velocities at both ends\cite{SunYuJiYuSanTiLambertSuanFaDePingDongDianJiaoHuiGuiDaoSheJi2017,szebehelyTheoryOrbitRestricted1967}.

Because the CR3BP equations of motion are non-integrable and highly sensitive to initial values, the three-body Lambert problem has no analytical solution and can only be solved numerically. Initial guess estimation is the core difficulty; simple Newton-Raphson shooting almost never converges for long-duration transfers.

## Fundamental Differences from the Two-Body Lambert Problem

| Aspect | Two-Body Lambert | Three-Body Lambert |
|---|---|---|
| Existence of solutions | Guaranteed by Lambert's theorem, at most $2N+1$ solutions | No analytical structure; existence must be determined numerically |
| Time-orbit mapping | $\Delta t$ depends only on $a,\,r_1+r_2,\,c$ | $\Delta t$ couples with orbit shape; Lambert's theorem fails |
| Multiplicity | At most $2N+1$ (by revolution number and short/long-way branch) | Multiple essentially different solutions may exist (short arc/long arc/lunar flyby/multiple revolutions/manifold class) |
| Conserved quantities | Energy, angular momentum | [Jacobi constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/) $C_J$ (can serve as an extra constraint or free parameter) |
| Plane | Automatically determined by the two vectors | The two vectors do not uniquely determine a plane (three-dimensional transfers are common) |
| Solution method | One transcendental equation + standard algorithm | Numerical shooting + differential correction, relying on a good initial guess |

## Initial Guess Methods

Solving the three-body Lambert problem is essentially a shooting problem with both ends fixed. Common initial guess strategies:

- Two-body solution + homotopy iteration: first compute the two-body Lambert solution $\vec v_1^{(2B)}$ as the initial guess, then introduce the homotopy parameter $\lambda\in[0,1]$ to continuously deform the dynamics from two-body to CR3BP ([homotopy method](/en/glossary/dynamics/numerical-methods/homotopy-method/)), converging with Newton-Raphson at each step. This method is significantly better than direct shooting for long-duration transfers.

- Genetic algorithm as a reference orbit: use a GA to globally search for a rough position-time sequence satisfying the boundary conditions as a reference, then refine with homotopy Newton iteration; this can overcome poor convergence for long-duration transfers between Halo orbits.

- Sukhanov-Prado two-level iteration: simultaneously correct the initial and terminal position vectors under the Hill model; convergence is good, but it cannot guarantee convergence to the desired solution (because the three-body Lambert problem has multiple solutions).

- Invariant manifold stitching: for transfers between libration-point orbits, reduce the problem to stitching the unstable and stable manifolds of two Halo/Lissajous orbits at a [Poincaré section](/en/glossary/fundamentals/synodic-frame/), then refine with the three-body Lambert solution.

## Multiplicity of Solutions

The same set $(\vec r_1,\vec r_2,\Delta t)$ may correspond to multiple essentially different transfer orbits: direct short arcs, lunar long arcs, arcs that make multiple revolutions about Earth before arriving, and low-energy transfers assisted by Sun-Earth perturbations. This is a direct consequence of CR3BP nonlinear dynamics, in contrast to the at most $2N+1$ solutions of the two-body Lambert problem\cite{valladoFundamentalsAstrodynamicsApplications2022}. In actual engineering practice one usually:

- Restricts the range of the [Jacobi constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/) $C_J$ to trim the search space to an energy-feasible subset.

- Restricts the direction of revolution (about the Moon / Earth / Sun-Earth $L_1$).

- Uses [differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/) with parallel shooting from multiple initial guesses, and selects the solution with the smallest $\Delta v$.

For [Halo orbit computation](/en/glossary/dynamics/libration-point-orbits/halo-orbit-computation/) and libration-point rendezvous, this multiplicity is both an annoyance (screening is needed) and an opportunity (one more candidate may mean lower fuel consumption).

## Application Points

- Libration-point rendezvous and docking: transfers between two spacecraft at different phases on the same Halo orbit, and transfers between Halo orbits of different amplitudes, are basic tools for building cislunar $L_2$ space stations.

- Low-energy Earth-Moon transfers: use Sun-Earth perturbations to design WSB and manifold-stitching transfers.

- Multi-arc stitching: split a cislunar transfer into several three-body Lambert arcs, solve each independently, and stitch them together.

- Cannot be handled analytically: all applications require a stable numerical workflow and good initial guesses, which is the biggest difference from the engineering use of the two-body Lambert problem.

## Related Concepts

- [Lambert's Problem](/en/glossary/fundamentals/lamberts-problem/)

- [Perturbed Lambert Problem](/en/glossary/dynamics/perturbation-models/perturbed-lambert-problem/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [Halo Orbit Computation](/en/glossary/dynamics/libration-point-orbits/halo-orbit-computation/)

- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)

- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/)

- [Two-Point Boundary Value Problem](/en/glossary/dynamics/numerical-methods/tpbvp/)
