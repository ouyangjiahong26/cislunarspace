---
title: Equation of Motion / State Equation
description: A system of differential equations describing spacecraft motion. In the CR3BP it is three second-order ODEs with Coriolis and centrifugal terms in the synodic frame. Rewriting it as a first-order system gives the state equation dx/dt = f(x,t) (linear form dx/dt = A(t)x + Bu), the workhorse of modern control theory. Covers the distinctions between autonomous/non-autonomous and time-varying/time-invariant systems.
keywords: equation of motion, state equation, EOM, state space, autonomous system, non-autonomous system, time-varying system, Coriolis force, CR3BP, cislunar dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Equation of Motion / State Equation
  desc: Second-order equations of motion in the CR3BP synodic frame, first-order state-space form, and autonomous/time-varying concepts.
  image: /logo.png
og:
  title: Equation of Motion / State Equation Explained | Term Definition
  description: A system of differential equations describing spacecraft motion. In the CR3BP it is three second-order ODEs with Coriolis and centrifugal terms in the synodic frame. Rewriting it as a first-order system gives the state equation, the workhorse of modern control theory. Covers the distinctions between autonomous/non-autonomous and time-varying/time-invariant systems.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Equation of Motion / State Equation Explained | Term Definition
  description: Second-order equations of motion in the CR3BP synodic frame, first-order state-space form, and autonomous/time-varying concepts.
  image: /logo.png
permalink: /en/glossary/fundamentals/eom/
---

# Equation of Motion / State Equation

## Definition

The equation of motion (EOM) is the system of differential equations describing how the position of a spacecraft evolves with time under a specified dynamical model. In the circular restricted three-body problem, the equations of motion are written in the synodic (rotating) coordinate frame as three second-order ordinary differential equations, whose right-hand sides are jointly formed by the gravitational forces of the two primaries and the Coriolis and centrifugal terms brought by the rotating frame. Rewriting any second-order system as a first-order system yields the state equation, which is the standard form in which modern control theory handles dynamical problems.

## CR3BP Equations of Motion

The origin of the synodic frame is at the barycenter of the two primaries, and the x axis lies along the line joining the primaries (the two primaries become fixed points in this frame), with the Earth-Moon system angular velocity $\boldsymbol{\omega}_S$. In this frame, the dimensional equations of motion are\cite{szebehelyTheoryOrbitRestricted1967,valladoFundamentalsAstrodynamicsApplications2022}:

$$
\ddot{\mathbf r}_S + 2\,\boldsymbol{\omega}_S \times \dot{\mathbf r}_S + \boldsymbol{\omega}_S \times (\boldsymbol{\omega}_S \times \mathbf r_S) = -\sum_{i=1,2} G m_i \frac{\mathbf r_S - \mathbf r_i}{\|\mathbf r_S - \mathbf r_i\|^3}.
$$

The second term is the Coriolis acceleration, and the third term is the centrifugal acceleration. After nondimensionalization (see [Nondimensionalization](/en/glossary/fundamentals/nondimensionalization/)) and introducing the effective potential

$$
\Omega(x,y,z) = \tfrac{1}{2}(x^2 + y^2) + \frac{1-\mu}{r_1} + \frac{\mu}{r_2},
$$

the equations of motion take the compact standard form

$$
\ddot{x} - 2\dot{y} = \Omega_x, \qquad \ddot{y} + 2\dot{x} = \Omega_y, \qquad \ddot{z} = \Omega_z.
$$

Because time $t$ does not appear explicitly, the system is autonomous and possesses the Jacobi integral $C = 2\Omega - (\dot x^2 + \dot y^2 + \dot z^2)$ as a conserved quantity, which is the foundation of zero-velocity surfaces, libration points, and all CR3BP mission design\cite{szebehelyTheoryOrbitRestricted1967}.

## State Equation

Taking the state vector $\mathbf x = (x, y, z, \dot x, \dot y, \dot z)^\top$, the second-order equations of motion become the first-order system

$$
\dot{\mathbf x} = \mathbf f(\mathbf x),
$$

after adding control and linearizing, they become

$$
\dot{\mathbf x} = \mathbf A(t)\,\mathbf x + \mathbf B(t)\,\mathbf u, \qquad \mathbf y = \mathbf C(t)\,\mathbf x.
$$

This is the state equation (state-space form). Writing the dynamics in this form is a prerequisite for applying optimal control, state feedback, state observation, and other methods. In the CR3BP, when the reference is a periodic orbit, $\mathbf A(t)$ varies periodically with the reference orbit, which is the linear time-periodic system structure on which the Floquet analysis of relative motion near libration-point orbits relies\cite{XuMingHaloGuiDaoWeiChiDeXianXingZhouQiKongZhiCeLue2008}.

## Autonomous vs. Non-autonomous. Time-Varying vs. Time-Invariant

When the state equation does not contain $t$ explicitly, the system is autonomous (time-invariant). When $t$ appears explicitly, it is non-autonomous (time-varying). The CR3BP is autonomous because the two primaries are fixed in the synodic frame. The bicircular model, the elliptic restricted three-body problem, and the full ephemeris (n-body) model introduce explicit time dependence due to the real motion of the third body or the real positions of the planets; they are non-autonomous, lose the Jacobi integral, and require quasi-periodic or purely numerical methods\cite{baresiTransitionTwodimensionalQuasiperiodic2023}.

An autonomous system has time-translation invariance: a trajectory launched at $t_0$ has the same shape as one launched at $t_0 + \Delta t$. A non-autonomous system loses this symmetry: the launch epoch itself becomes a variable, and numerical integration must propagate absolute time together with the state. This added complexity is not merely formal: tools such as Poincaré sections, invariant manifolds, and transit orbit theory under the Jacobi constraint all rely on autonomy and are no longer directly available in ephemeris models.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)

- [Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Nondimensionalization](/en/glossary/fundamentals/nondimensionalization/)

## References

- Fossà et al., 2022, Two and three impulses phasing strategy with a spacecraft orbiting on an Earth–Moon NRHO.
