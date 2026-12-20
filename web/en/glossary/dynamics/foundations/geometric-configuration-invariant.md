---
title: Geometric Configuration Invariant
description: 'Six-dimensional initial coordinates invariant under the Floquet coordinate transformation of linearized relative motion near a periodic libration-point orbit: constant when uncontrolled, evolving when controlled, writing a general relative configuration as a weighted combination of six basis vectors, and serving as a parameterization tool for formation reconfiguration dimension reduction and impulse-time optimization. Covers the definition, analogy with orbital elements, controlled evolution and functional-integral parameterization, impulse optimality and collision-avoidance replanning, applicability boundaries, and the differences from the Jacobi integral, integral invariant, invariant manifold, and Floquet multipliers.'
keywords: geometric configuration invariant, configuration invariant, Geometric Configuration Invariant, Configuration Invariant, Floquet coordinate transformation, relative motion, libration-point formation, formation reconfiguration, impulsive maneuver, collision-avoidance replanning
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Geometric Configuration Invariant
  desc: Six-dimensional invariants after the Floquet transformation, parameterizing relative configurations near libration points for formation-reconfiguration dimension reduction and impulse-time optimization.
  image: /logo.png
og:
  title: Geometric Configuration Invariant Explained | Libration-Point Formation Reconfiguration
  description: Six-dimensional initial coordinates invariant under the Floquet coordinate transformation of linearized relative motion near a periodic libration-point orbit, writing a general relative configuration as a weighted combination of six basis vectors for formation-reconfiguration dimension reduction, impulse-time optimization, and collision-avoidance replanning.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Geometric Configuration Invariant Explained | Libration-Point Formation Reconfiguration
  description: Six-dimensional invariants after the Floquet transformation, parameterizing relative configurations near libration points for formation-reconfiguration dimension reduction and impulse-time optimization.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/geometric-configuration-invariant/
aliases:
  - geometric configuration invariant
  - geometric configuration invariants
  - configuration invariant
  - configuration invariants
  - 构型不变量
related:
  - ref: dynamics/libration-point-orbits/floquet-multiplier
    relation: related
  - ref: dynamics/libration-point-orbits/monodromy-matrix
    relation: related
  - ref: dynamics/libration-point-orbits/floquet-modal-method
    relation: related
  - ref: dynamics/relative-guidance-control/spacecraft-formation-flying
    relation: related
  - ref: orbits/formation-flight
    relation: related
  - ref: dynamics/libration-point-orbits/invariant-manifold
    relation: related
  - ref: dynamics/numerical-methods/integral-invariant
    relation: related
  - ref: dynamics/libration-point-orbits/jacobi-integral
    relation: related
---

# Geometric Configuration Invariant

## Definition

The geometric configuration invariant is a set of six-dimensional coordinates of relative motion near a periodic libration-point orbit under the Floquet coordinate transformation. The chief spacecraft moves along the nominal periodic orbit, and the linearized relative motion of the deputy relative to the chief satisfies a periodic-coefficient equation

$$\dot{\delta\mathbf{x}}=A(t)\delta\mathbf{x},\qquad A(t+T_p)=A(t),$$

where $T_p$ is the reference orbit period. Let $\Phi(t,0)$ be the fundamental solution matrix of the variational equations and $M=\Phi(T_p,0)$ the monodromy matrix. Perform the Jordan decomposition of $M$, $M=SJ_MS^{-1}$, where the columns of $S$ are generalized eigenvectors and $J_M=e^{J_RT_p}$. Floquet's theorem gives the decomposition

$$\Phi(t,0)=P(t)S\,e^{J_R t}\,(P_0S)^{-1},\qquad P(t+T_p)=P(t),$$

where $P(t)$ is the periodic matrix, $P_0=P(t_0)$ is a constant matrix, and $J_R$ is a constant matrix. Set $P_0=I$, $t_0=0$, and perform the coordinate transformation

$$\delta\mathbf{x}=P(t)S\mathbf{z}.$$

After the transformation, the system becomes a constant-coefficient equation. When uncontrolled, its solution is

$$\mathbf{z}(t)=e^{J_R t}\mathbf{z}_0,$$

so the initial coordinate $\mathbf{z}_0$ remains constant in uncontrolled relative motion. $\mathbf{z}_0$ is called the geometric configuration invariant.

A general relative configuration is written as

$$\delta\mathbf{x}(t)=V(t)\mathbf{z}_0,\qquad V(t)=P(t)Se^{J_R t}=\left[\mathbf{v}_1(t),\ldots,\mathbf{v}_6(t)\right],$$

that is, a linear combination of the six basis vectors $\mathbf{v}_i(t)$ weighted by the six components of $\mathbf{z}_0$. $\mathbf{z}_0$ is a six-dimensional vector, not a single scalar. Bai, Yuan, and Xu first established this concept on circular and elliptic reference orbits, and a 2025 paper generalized it to halo orbits. Its role in uncontrolled relative motion is analogous to that of orbital elements in single-spacecraft motion: a set of constants parameterizes the whole motion, and given the chief's nominal orbit, $\mathbf{z}_0$ determines the deputy's relative motion\cite{baiOptimalImpulsiveFormation2025}.

The analogy holds only at the functional level. Orbital elements arise from conserved quantities of the two-body problem, whereas the geometric configuration invariant arises from the Floquet transformation reducing a periodic time-varying system to a constant-coefficient system, and is strictly invariant only in uncontrolled linearized relative motion.

## From Floquet Modes to Invariants

In the Floquet modal basis $E(t)=P(t)S$, the relative motion is written as $\delta\mathbf{x}(t)=E(t)\mathbf{C}(t)$. Even when uncontrolled, the coefficient vector $\mathbf{C}(t)=e^{J_R t}\mathbf{C}_0$ still varies with time, because the nonzero diagonal entries of $J_R$ exponentially scale the amplitudes of unstable and stable modes with time, while the diagonal entries of center modes are zero. Using $\mathbf{C}(t)$ directly as planning variables amounts to repeatedly accounting for the dynamical time evolution at every instant, and the reconfiguration problem still carries time-varying coefficients.

The geometric configuration invariant approach incorporates this time factor into the basis by defining $V(t)=E(t)e^{J_R t}$, so that $\delta\mathbf{x}(t)=V(t)\mathbf{z}_0$. $V(t)$ is no longer periodic, but it explicitly carries the exponential growth, decay, and rotation of each mode, while $\mathbf{z}_0$ remains constant. The columns of stable and unstable modes in $V(t)$ converge and diverge respectively, while the columns of center modes remain bounded. The relative configuration therefore has a geometric reading: a weighted sum of six basis vectors, with the invariant as the weights.

The word geometric in the name refers to this parameterization. $\mathbf{z}_0$ is not a physical conserved quantity such as energy or momentum, but the coordinates of the relative configuration in the Floquet basis. Its six components share the same origin as the Floquet modes; when the mode ordering and normalization change, the component values change accordingly, while the motion described by the invariant remains unchanged.

## Controlled Evolution and Reconfiguration Parameterization

After applying external orbital control, the linearized equation becomes

$$\dot{\delta\mathbf{x}}=A(t)\delta\mathbf{x}+B\mathbf{u},$$

and the transformation gives

$$\dot{\mathbf{z}}=J_R\mathbf{z}+\left[P(t)S\right]^{-1}B\mathbf{u}.$$

Writing the solution as $\mathbf{z}(t)=e^{J_R t}\mathbf{z}_0(t)$ and substituting it into the above equation yields the controlled evolution equation of the invariant

$$\dot{\mathbf{z}}_0(t)=e^{-J_R t}\left[P(t)S\right]^{-1}B\mathbf{u}(t).$$

The effect of control is fully reflected as the time variation of $\mathbf{z}_0$. For $N$ impulses, let the $k$-th impulse be applied at $t_k$ with velocity increment $\Delta\mathbf{v}_k$; then

$$\mathbf{z}_0(t_d)-\mathbf{z}_0(t_0)=\int_{t_0}^{t_d}e^{-J_R t}\left[P(t)S\right]^{-1}B\mathbf{u}(t)\,\mathrm{d}t=\sum_{k=1}^{N}e^{-J_R t_k}\left[P(t_k)S\right]^{-1}B\Delta\mathbf{v}_k.$$

The reconfiguration trajectory is parameterized by the functional integral of $\mathbf{z}_0(t)$ over the reconfiguration interval, and trajectory planning reduces from choosing six state components at every instant to choosing the values of the invariant at both ends of the interval and the evolution path in between. Impulse times appear simultaneously in the exponential factor and the periodic matrix, so the dependence of the trajectory on time is nonlinear.

Bai, Yuan, and Xu (2025) used the functional-integral parameterization of the reconfiguration trajectory, derived analytical optimality conditions for impulse magnitudes and times by variational methods, and ultimately compressed the optimization variables to the impulse times, obtaining a family of local optimal solutions. Their numerical examples reported a 74% reduction in computation time while the energy cost was lower than that of traditional methods. The local optimal solution set can also be used for collision-avoidance replanning: when a collision is detected, another impulse sequence is selected from the solution set without re-solving the complete optimization problem\cite{baiOptimalImpulsiveFormation2025}.

In cislunar close-proximity [spacecraft formation flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/) missions on DROs and halo orbits, this low-dimensional parameterization can be used for reconfiguration and collision-avoidance planning; the geometric configuration invariant thus becomes a link connecting maneuver design after the Floquet decomposition.

## Applicability Boundaries

The invariant comes from linearized relative motion and the Floquet transformation, with three applicability conditions.

The reference orbit must be periodic. The periodicity of $A(t)$ is a prerequisite for the Floquet decomposition; periodic orbits such as halo orbits and DROs satisfy this condition, while quasi-periodic and Lissajous orbits do not.

The relative displacement must be sufficiently small. Linearization neglects nonlinear terms of relative motion; when the relative distance grows or the reconfiguration time lengthens, trajectories designed with the invariant need to be corrected by nonlinear propagation or differential correction, and the invariant is valid only near the nominal solution.

The invariant remains constant only when uncontrolled. External control, unmodeled perturbations, and linearization errors all cause $\mathbf{z}_0(t)$ to drift; controlled reconfiguration exploits this drift rather than treating it as an error.

Numerical implementation depends on the specific system and the normalization of the Floquet decomposition. The paper's example uses a Sun-Earth L2 halo orbit with maximum out-of-plane amplitude $A_z=125\,000$ km. When applied to halo orbits or DROs in the Earth-Moon system, the monodromy matrix, Floquet decomposition, and basis vectors need to be recomputed for the corresponding periodic orbit; the definition of the invariant itself is unchanged, but the numerical values and mode ordering will change. When comparing component values across examples, normalization and ordering conventions should be unified first.

## Conceptual Distinctions

Versus the Jacobi integral. The Jacobi integral is an energy-like integral of a single spacecraft in the synodic frame, conserved along any trajectory; see [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/). The geometric configuration invariant is six-dimensional coordinates of relative motion in the Floquet basis, conserved only in uncontrolled linearized relative motion. The two differ in object, dimension, and conservation conditions.

Versus the integral invariant. An integral invariant refers to the property that phase-space volumes or differential forms are preserved under the flow, an overall property of the flow; see [Integral Invariant](/en/glossary/dynamics/numerical-methods/integral-invariant/). The geometric configuration invariant is a six-dimensional parameter vector, not a phase-space measure.

Versus the invariant manifold. An invariant manifold is a set invariant under the flow, such as stable, unstable, and center manifolds; see [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/). The basis vectors of the geometric configuration invariant correspond to these modal directions, but the invariant itself is coordinates, not a set.

Versus the Floquet multiplier. Floquet multipliers are eigenvalues of the monodromy matrix giving the amplification or decay factor of each mode per revolution, and are stability criteria; see [Floquet Multiplier](/en/glossary/dynamics/libration-point-orbits/floquet-multiplier/). The geometric configuration invariant uses the same Floquet decomposition, but its goal is the parameterization and reconfiguration planning of relative configurations.

Versus orbital elements. Orbital elements determine an orbit in the two-body problem. Given the chief's nominal orbit, the geometric configuration invariant determines a relative motion; when the chief changes orbit, it needs to be recomputed. The two are not the same kind of quantity.

## Related Concepts

- [Floquet Multiplier](/en/glossary/dynamics/libration-point-orbits/floquet-multiplier/)
- [Monodromy Matrix and Floquet Stability Analysis](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)
- [Floquet Modal Method and Libration-Point Orbit Stationkeeping](/en/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [Spacecraft Formation Flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [Formation Flight](/en/glossary/orbits/formation-flight/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Integral Invariant](/en/glossary/dynamics/numerical-methods/integral-invariant/)
- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
