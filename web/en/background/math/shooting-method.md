---
title: Shooting Method
description: The shooting method is a numerical method that transforms a two-point boundary value problem into an initial value problem solved iteratively; it is widely used in orbit design and periodic orbit generation.
keywords: shooting method, Shooting Method, boundary value problem, initial value problem, orbit design, differential correction
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-06-05
permalink: /en/background/math/shooting-method/
wechatShare:
  title: Shooting Method
  desc: The shooting method is a numerical method that transforms a two-point boundary value problem into an initial value problem solved iteratively; it is widely used in orbit design and periodic orbit generation.
  image: /logo.png
---

# Shooting Method

> Author of this article: 天疆说
>
> Site address: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

The shooting method (Shooting Method) is a numerical method that transforms a two-point boundary value problem (Two-Point Boundary Value Problem, TPBVP) into an initial value problem solved iteratively. Its core idea is: guess an initial state, integrate to the terminal constraint conditions, compute the deviation, then correct the initial guess, repeating until convergence.

## Principles

In orbit design, the shooting method is commonly used to solve for periodic orbits. Taking a halo orbit (Halo Orbit) as an example, the solution steps are as follows:

1. Select an initial guess state $\mathbf{x}_0 = (x_0, 0, z_0, 0, \dot{y}_0, 0)$ on some reference manifold (such as the $xOz$ plane)
2. Integrate the orbit to the periodicity constraint section (such as the next crossing of the $xOz$ plane)
3. Compute the state deviation $\Delta \mathbf{x}_f = \mathbf{x}_f - \mathbf{x}_0$
4. Linearize using the state transition matrix (State Transition Matrix, STM) $\mathbf{\Phi}$: $\Delta \mathbf{x}_f = \mathbf{\Phi} \cdot \Delta \mathbf{x}_0$
5. Correct the initial guess and iterate until the periodicity condition is satisfied

### Deviation Correction

The key in the shooting method is choosing the shooting variables and the targeting equations. For Halo orbits, $z_0$ and $\dot{y}_0$ are usually chosen as the shooting variables, and the targeting equations are the $y=0$ and $z=0$ deviations at the section.

## Applications in Cislunar Space

The shooting method is widely used in cislunar space orbit design:

- NRHO initial condition generation: Zimovan (2017) systematically summarized single-shooting and multiple-shooting solution strategies for Earth-Moon L1/L2 NRHOs
- DRO orbit generation: using symmetry about the $x$ axis, select the initial point only on the $x$ axis, with $\dot{y}_0$ and period $T$ as free variables for iteration
- Halo orbit family continuation: starting from a known planar Lyapunov orbit, gradually increase the $A_z$ amplitude through arc-length continuation, solving with the shooting method at each step

The shooting method usually needs to be combined with arc-length continuation (Arc-length Continuation) and differential correction (Differential Correction) to improve convergence and globality.

## Related Concepts

- [Arc-length Continuation](/en/background/math/continuation/)
- [Symplectic Integrator](/en/background/math/symplectic-integrator/)
- [Distant Retrograde Orbit (DRO)](/glossary/orbits/distant-retrograde-orbit-dro/)
- [Near-Rectilinear Halo Orbit (NRHO)](/glossary/orbits/nrho/)
- [Circular Restricted Three-Body Problem (CR3BP)](/glossary/dynamics/libration-point-orbits/cr3bp/)

## References

- Zimovan E M. Characteristics and design strategies for near rectilinear halo orbits within the Earth-Moon system[D]. Purdue University, 2017.
- Liu X, Baoyin H, Ma X. Design of optimal lunar landing trajectories with plane change[J]. Advances in Space Research, 2022.
