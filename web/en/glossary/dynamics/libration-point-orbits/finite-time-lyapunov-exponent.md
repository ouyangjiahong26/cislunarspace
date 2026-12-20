---
title: Finite-Time Lyapunov Exponent
description: A logarithmic measure of the maximum separation rate of neighboring trajectories within a fixed integration window, given by the largest singular value of the state transition matrix. Covers the definition and forward/backward conventions, the relation to asymptotic and local exponents, three computational paths, the relation between FTLE field ridges and Lagrangian coherent structures, and both the field-structure differences in the ER3BP and the engineering use for DRO low-energy transfers.
keywords: finite-time Lyapunov exponent, Finite-Time Lyapunov Exponent, FTLE, finite-time exponent, Lagrangian coherent structures, LCS, FTLE field, sensitivity to initial conditions, non-autonomous systems, state transition matrix, largest singular value
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Finite-Time Lyapunov Exponent
  desc: A one-stop resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Finite-Time Lyapunov Exponent Explained | Term Definition
  description: The maximum separation rate within a fixed integration window, given by the largest singular value of the state transition matrix. Covers the definition, computational paths, the FTLE field, Lagrangian coherent structures, and DRO low-energy transfer usage.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Finite-Time Lyapunov Exponent Explained | Term Definition
  description: The maximum separation rate within a fixed integration window, given by the largest singular value of the state transition matrix. Covers the definition, computational paths, the FTLE field, Lagrangian coherent structures, and DRO low-energy transfer usage.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/finite-time-lyapunov-exponent/
aliases:
  - finite-time Lyapunov exponent
  - FTLE
  - finite-time exponent
related:
  - ref: dynamics/libration-point-orbits/lyapunov-exponent
    relation: broader
  - ref: dynamics/foundations/cauchy-green-tensor-method
    relation: related
  - ref: fundamentals/stm
    relation: related
  - ref: dynamics/libration-point-orbits/invariant-manifold
    relation: related
  - ref: dynamics/libration-point-orbits/separatrix
    relation: related
---

# Finite-Time Lyapunov Exponent

## Definition

The finite-time Lyapunov exponent (FTLE) measures the maximum separation rate of neighboring trajectories within a fixed integration window. For the system $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x},t)$, let the flow map starting from state $\mathbf{x}$ at time $t_0$ be denoted $\varphi_{t_0}^{t_0+T}$, defined as

$$\sigma_{t_0}^{T}(\mathbf{x})=\frac{1}{|T|}\ln\left\|\frac{\partial\varphi_{t_0}^{t_0+T}(\mathbf{x})}{\partial\mathbf{x}}\right\|_2$$

The derivative on the right-hand side is the state transition matrix $\boldsymbol{\Phi}(t_0+T,t_0)$. The matrix norm is the L2 induced norm, equal to the largest singular value. In terms of the Cauchy-Green tensor $C=\boldsymbol{\Phi}^{\top}\boldsymbol{\Phi}$, this is written as

$$\sigma_{t_0}^{T}(\mathbf{x})=\frac{1}{2|T|}\ln\lambda_{\max}(C)$$

The two expressions are the same quantity. $T>0$ is forward time, $T<0$ is backward time, and the denominator is taken in absolute value. Taking the largest singular value along a single trajectory means that the exponent reflects only the strongest expansion direction within the window, which differs from a set of exponents obtained by direction-by-direction decomposition.

The exponent depends on the window length $|T|$. The same initial condition gives different values under different windows, so window lengths should be aligned before comparing across literature. In non-autonomous systems the flow map depends explicitly on time, and the exponent also depends on the starting time $t_0$; the same initial condition started at different times gives different values. These two points are the entire source of the difference between the finite-time exponent and the asymptotic exponent, and they are the two qualifications that must be stated when writing \cite{shaddenDefinitionPropertiesLagrangian2005,chenTransferDistantRetrograde2025}.

## Relation to Asymptotic and Local Exponents

As the window length tends to infinity, the above expression converges for almost all initial conditions to the largest exponent in the Lyapunov spectrum. The finite-time exponent is therefore the asymptotic exponent truncated to a finite window. The value within a window oscillates with window length and is not a dynamical invariant; only its order of magnitude and sign are meaningful in engineering judgment \cite{guzzoTheoryApplicationsFast2023}.

The local Lyapunov exponent uses the same expression; the difference lies in use. It refers to a scalar along a single trajectory, while the finite-time exponent refers to the distribution obtained by evaluating the same quantity point by point over initial-condition space. Chinese literature sometimes conflates the largest exponent, the local exponent, and the finite-time exponent; in writing, distinguish them by whether the initial-condition space is scanned.

When the window length is one orbital period, the exponent has a conversion relation with the monodromy matrix multipliers. A multiplier gives the growth factor along each eigendirection; taking its logarithm and dividing by the period gives the growth rate along that direction, which is generally not equal to the exponent computed from the largest singular value; they are equal only when the matrix is normal. The two sets of values cannot substitute for each other.

## Computation

Three paths, chosen according to the quantity needed.

- Variational equations plus state transition matrix: integrate $\dot{\boldsymbol{\Phi}}=\mathbf{Df}\,\boldsymbol{\Phi}$ along the reference trajectory, and take the largest singular value of $\boldsymbol{\Phi}$ at the end of the window. Integrating point by point on an initial-condition grid gives the FTLE field; the computational cost grows linearly with the number of grid points, and this is the standard engineering practice \cite{chenTransferDistantRetrograde2025}.
- Cauchy-Green tensor: construct $C=\boldsymbol{\Phi}^{\top}\boldsymbol{\Phi}$ and take its largest eigenvalue, then convert using the second expression above. Equivalent to the singular-value path. Numerical implementations mostly perform singular value decomposition directly on $\boldsymbol{\Phi}$; explicitly constructing $C$ squares the condition number. For detailed steps see the Cauchy-Green tensor method entry.
- Finite-amplitude finite difference: integrate two initial conditions separated by a finite distance for one interval each, take the logarithm of the ratio of the final separation to the initial separation, and divide by the interval. It is simple to implement and gives the separation rate at finite amplitude; the value depends on the perturbation amplitude and differs from the infinitesimal limit.

There are three trade-offs in implementation.

Window length: if too short, ridges do not form; if too long, trajectories from many different initial conditions enter other regions and the high-value regions of the field become similar. Chen et al. 2025 used a window of $2\pi$ when comparing the stability of a 2:1 DRO under two models, and a backward window of $20\pi$ when constructing the field of insertion-maneuver phase space \cite{chenTransferDistantRetrograde2025}.

Resolution: a typical field requires $10^5$ to $10^6$ trajectories. Pérez-Palau et al. 2015 used Jet Transport to detect structures and boundaries \cite{perez-palauToolsDetectStructures2015}. When the grid is sparse, a neural network surrogate can generate a denser field. Chen et al. 2025 fitted the FTLE with a back-propagation network with two hidden layers of 500 nodes each; ridge and boundary identification agreed with numerical integration, and errors at individual high-value points come from impacting Earth or the Moon and do not affect boundary interpretation \cite{chenTransferDistantRetrograde2025}.

Forward/backward: the forward window gives how strongly nearby trajectories separate forward within the window, used to determine where trajectories go. The backward window gives which initial conditions converge into that location within the window, used to determine where trajectories come from. According to Haller 2001 and the explanation of Shadden et al. 2005, ridges of the forward window are called repelling LCS and approximate stable manifolds, while ridges of the backward window are called attracting LCS and approximate unstable manifolds \cite{hallerDistinguishedMaterialSurfaces2001,shaddenDefinitionPropertiesLagrangian2005}.

## FTLE Field and Lagrangian Coherent Structures

Evaluating the exponent point by point on a set of points in initial-condition space gives the FTLE field. Ridges in the field that have high values and extend continuously along some direction are Lagrangian coherent structures (LCS); they divide phase space into regions with different transport behavior, and trajectories crossing a ridge go to different destinations from trajectories remaining on either side \cite{shaddenDefinitionPropertiesLagrangian2005,hallerDistinguishedMaterialSurfaces2001}.

In autonomous systems, after sufficiently long integration along a periodic orbit or a hyperbolic trajectory, ridges fall onto the stable and unstable manifolds, and the difference between the two types of structures is distinguished by integration direction. In non-autonomous systems, invariant manifolds vary with the starting time and are no longer fixed geometric objects in the autonomous sense; ridges provide a computable finite-time approximation, which is why they are adopted in the elliptic restricted three-body problem and the ephemeris model \cite{gawlikLagrangianCoherentStructures2009,canalesUnderstandingFlowPlanetary2024}. A ridge is a geometric feature of the field, not a trajectory, and is not guaranteed to exist stably for any perturbation and any window length. When interpreting, state the integration window, grid resolution, and model level together.

## Field Structure in Non-Autonomous Systems

The elliptic restricted three-body problem uses a pulsating synodic coordinate system; the distance between the primaries and the angular velocity of the coordinate system vary with true anomaly, the system depends explicitly on time, and the exponent therefore depends explicitly on the starting time. Chen et al. 2025 computed the 2:1 DRO and gave three differences: the exponent of the same orbit is larger in the ER3BP than in the CR3BP, the corresponding layer of the field is longer in the $y$-axis direction, and the ER3BP field has hook-shaped regions absent from the CR3BP field, implying more opportunities to enter or leave the DRO \cite{chenTransferDistantRetrograde2025}. The main source of the differences is the eccentricity of the lunar orbit; the exponent increases with eccentricity. The same window gives different values under the two models, so when using a CR3BP field to guide ER3BP or ephemeris-model design, it must be recomputed.

## Use in Cislunar Space

DRO low-energy transfers. A DRO is linearly stable and has no usable stable or unstable manifold of its own; transfers patched along the DRO's own manifolds have no available object, so existing approaches borrow the manifolds of other unstable orbits such as the L1/L2 Lyapunov orbits. Chen et al. 2025 instead started from the insertion-maneuver side and treated the maneuver itself as a phase-space initial condition: the phase space consists of the insertion point on the DRO, the maneuver magnitude, and two direction angles; planar DRO maneuvers are restricted to the synodic $xy$ plane, and after processing by insertion point separately the dimension reduces to the maneuver magnitude and direction, and backward integration on a grid gives the FTLE field \cite{chenTransferDistantRetrograde2025}. Different regions of the field correspond to different transfer behaviors, allowing direct transfer, near-Moon flyby type, libration-point transition type, and cislunar low-energy transfer type to be distinguished. Maneuvers along or opposite the local velocity direction more easily yield low-energy transfers, while maneuvers perpendicular to the local velocity direction correspond to higher cost. When the maneuver is small, the relative direction has a large influence; when the maneuver is large, the absolute direction has a large influence.

Numerical conclusions follow the source paper. For transfers within 100 days, the insertion maneuver drops from more than 300 m/s to 72 m/s; Table 1 of the original paper records 72.5 m/s, corresponding to a deep-space maneuver of 244.1 m/s, for a total of 316.6 m/s. For transfers longer than 100 days, the insertion maneuver drops from about 100 m/s to about 10 m/s. After patching the cislunar low-energy segment with the unstable manifold of a Sun-Earth L2 libration-point Lyapunov orbit on a Poincaré section at a distance of 960 000 km from Earth, the insertion maneuver is 14.8 m/s, the deep-space maneuver is 22.6 m/s, and the transfer duration is 502 days. The original paper writes EL2 as Sun-Earth L2; the section is defined by distance from Earth, and the patching is completed in the ER3BP design section. These values are ER3BP design results and still require optimization and correction under an ephemeris model \cite{chenTransferDistantRetrograde2025}.

Flow-field partitioning. Using the FTLE field to identify low-energy channels and regions of design space has applications in both the Jovian and Earth-Moon system analyses; trajectories on opposite sides of a ridge differ in capture, escape, and transit behavior \cite{canalesUnderstandingFlowPlanetary2024,shortLagrangianCoherentStructures2014}.

## Distinction from Related Concepts

- Lyapunov exponent. The finite-time exponent is the value of the same expression over a finite window; as the window length tends to infinity it returns to the asymptotic spectrum. When writing, the value over a finite window must not be treated as a system invariant.
- Local Lyapunov exponent. Both use the same norm expression; the difference is whether it is a scalar along a single trajectory or a field over initial-condition space. The largest Lyapunov exponent in the literature usually refers to the largest one in the asymptotic spectrum, not a finite-window value.
- Fast Lyapunov indicator. The fast indicator takes the supremum of the logarithm of growth within the window; it is a criterion-type indicator whose value depends on a reference value. The finite-time exponent is a separation rate averaged over the window time, and the two are not the same quantity.
- Floquet multiplier and [Stability Index](/en/glossary/dynamics/libration-point-orbits/stability-index/). A multiplier is an eigenvalue of the monodromy matrix, and the stability index is a dimensionless combination of multipliers. The finite-time exponent is given by the largest singular value and is generally not equal to the growth rate converted direction by direction from multipliers.
- Invariant manifold and separatrix. An invariant manifold is a strict geometric object in an autonomous system, and a separatrix is the boundary formed by manifold tubes in two-dimensional phase space. Ridges of the finite-time exponent are approximations over a finite duration and perform the partitioning function in place of the former two in non-autonomous systems.
- Distinction from similarly named concepts. The finite-time Lyapunov exponent has nothing to do with Lyapunov stability or Lyapunov functions; the latter two judge whether an equilibrium or closed orbit is stable under perturbations, and their criteria contain no exponential growth rate.

## Related Concepts

- [Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/lyapunov-exponent/)
- [Cauchy-Green Tensor Method](/en/glossary/dynamics/foundations/cauchy-green-tensor-method/)
- [State Transition Matrix](/en/glossary/fundamentals/stm/)
- [Variational Equation](/en/glossary/fundamentals/variational-equation/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Separatrix](/en/glossary/dynamics/libration-point-orbits/separatrix/)
- [Monodromy Matrix](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)
- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Elliptic Restricted Three-Body Problem (ER3BP)](/en/glossary/dynamics/libration-point-orbits/er3bp/)
- [Distant Retrograde Orbit](/en/glossary/orbits/distant-retrograde-orbit-dro/)
