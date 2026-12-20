---
title: Hamiltonian
description: 'A scalar function on phase space governing Hamiltonian dynamics. Covers the Legendre transform from the Lagrangian, canonical equations, Hamiltonian matrices and symplectic structure, the relation between the CR3BP Hamiltonian and the Jacobi constant, natural/low-thrust Hamiltonians, nearly integrable systems, reduction, and Hamiltonians in optimal control.'
keywords: Hamiltonian, Hamiltonian function, Hamiltonian system, Hamiltonian matrix, symplectic structure, Legendre transform, Jacobi constant, natural Hamiltonian, low-thrust Hamiltonian, nearly integrable Hamiltonian system, reduction
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Hamiltonian
  desc: 'A scalar function governing phase-space dynamics: canonical equations, CR3BP, low thrust, nearly integrable approximation, and reduction.'
  image: /logo.png
og:
  title: Hamiltonian Explained | Analytical Mechanics and Cislunar Dynamics
  description: 'A scalar function on phase space governing Hamiltonian dynamics. Covers the Legendre transform, canonical equations, Hamiltonian matrices, the relation between the CR3BP Hamiltonian and the Jacobi constant, natural/low-thrust Hamiltonians, nearly integrable systems, reduction, and Hamiltonians in optimal control.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Hamiltonian Explained | Analytical Mechanics and Cislunar Dynamics
  description: 'A scalar function on phase space governing Hamiltonian dynamics. Covers the Legendre transform, canonical equations, Hamiltonian matrices, the relation between the CR3BP Hamiltonian and the Jacobi constant, natural/low-thrust Hamiltonians, nearly integrable systems, reduction, and Hamiltonians in optimal control.'
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/hamiltonian/
---

# Hamiltonian

## Definition

The Hamiltonian $H(\mathbf{q},\mathbf{p},t)$ is a scalar function on phase space that, together with the canonical equations $\dot{\mathbf{q}}=\partial H/\partial\mathbf{p}$ and $\dot{\mathbf{p}}=-\partial H/\partial\mathbf{q}$, determines the evolution of any Hamiltonian system. In conservative mechanics, $H$ equals the total energy of the system. In optimal control, $H=L+\boldsymbol{\lambda}^{\!\top}\mathbf{f}$ is the core of Pontryagin's principle. In the CR3BP, $H=-C/2$, where $C$ is the Jacobi constant. This single object unifies analytical mechanics, perturbation theory, and trajectory optimization\cite{meyerIntroductionHamiltonianDynamical2017,szebehelyTheoryOrbitRestricted1967}.

## From Lagrangian to Hamiltonian

Given a Lagrangian $L(\mathbf{q},\dot{\mathbf{q}},t)$, define the conjugate momentum $\mathbf{p}=\partial L/\partial\dot{\mathbf{q}}$ and perform the Legendre transform

$$H(\mathbf{q},\mathbf{p},t)=\mathbf{p}^{\!\top}\dot{\mathbf{q}}-L(\mathbf{q},\dot{\mathbf{q}},t).$$

This yields the canonical equations. When $H$ does not depend explicitly on $t$, $dH/dt=\partial H/\partial t=0$, and $H$ is a conserved quantity. The natural Hamiltonian has the form $H=T(\mathbf{p})+V(\mathbf{q})$ (kinetic energy plus potential energy), the prototype of mechanical systems.

## Hamiltonian Matrix and Symplectic Structure

The linearization of a Hamiltonian system on phase space $\mathbf{z}=(\mathbf{q},\mathbf{p})$ is $\dot{\mathbf{z}}=A\mathbf{z}$, where the coefficient matrix $A(t)$ satisfies $A^{\!\top}J+JA=0$ with $J=\begin{pmatrix}0&I\\-I&0\end{pmatrix}$ and is called a Hamiltonian matrix. Its spectrum is symmetric under $\lambda\mapsto -\lambda$, see Meyer & Offin 2017 Proposition 2.3.1. The exponential of a Hamiltonian matrix is a symplectic matrix $M$ satisfying $M^{\!\top}JM=J$, with eigenvalues appearing in reciprocal pairs $\lambda,1/\lambda$. The state transition matrix of any Hamiltonian flow is symplectic; this is the algebraic origin of the saddle×center×center structure at collinear libration points (see [Symplectic Structure and Hamiltonian Normal Form](/en/glossary/dynamics/foundations/hamiltonian-normal-form/)).

## CR3BP Hamiltonian and Jacobi Constant

In the synodic frame of the circular restricted three-body problem, the autonomous Hamiltonian is

$$H=\tfrac12(p_x^2+p_y^2+p_z^2)+yp_x-xp_y-\frac{1-\mu}{r_1}-\frac{\mu}{r_2},$$

where $r_1,r_2$ are the distances to the two primary bodies\cite{szebehelyTheoryOrbitRestricted1967}. The Coriolis and centrifugal terms appear as $yp_x-xp_y$. The Jacobi constant $C=-2H$ is the only conserved quantity of the CR3BP and, through the zero-velocity surface, bounds the Hill region (see [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)).

Cox et al. (2021) split $H$ into the natural Hamiltonian

$$H_{nat}=\tfrac12 v^2-\tfrac12(x^2+y^2)-\frac{1-\mu}{r_1}-\frac{\mu}{r_2}$$

(conserved in the unperturbed CR3BP) and the low-thrust Hamiltonian $H_{lt}=H_{nat}-\mathbf{r}^{\!\top}\mathbf{a}_{lt}$. When the low-thrust acceleration $\mathbf{a}_{lt}$ is fixed in the rotating frame, $H_{lt}$ becomes a new conserved quantity. The relative Hamiltonian describes the motion of a chaser spacecraft relative to a target under the gravity of the two primaries\cite{coxTransitCapturePlanar2021}.

## Nearly Integrable Hamiltonian Systems

A system is integrable if it has $n$ independent integrals in involution (zero Poisson brackets). A nearly integrable Hamiltonian has the form $H=H_0(I)+\varepsilon H_1(I,\varphi)$, where $(I,\varphi)$ are the action-angle variables of the integrable part and $\varepsilon\ll 1$\cite{dingCislunarSpaceSituational2025}. The KAM theorem and the Nekhoroshev theorem describe its long-term dynamics\cite{cellettiStabilityChaosCelestial2010}, see [KAM Theory](/en/glossary/dynamics/libration-point-orbits/kam-theory/). The Hamiltonian integrable approximation averages $H_1$ over the fast variables to obtain an integrable $\bar H$ that captures mean-motion resonances, used to provide initial guesses for the numerical continuation of cislunar resonant orbit families\cite{dingCislunarSpaceSituational2025}.

## Hamiltonian Reduction

When $H$ has symmetry, Noether's theorem gives conserved quantities (linear momentum, angular momentum, Jacobi integral). Hamiltonian reduction takes the quotient of phase space by the symmetry group to reduce the effective degrees of freedom; the Meyer–Marsden–Weinstein reduction is the standard framework, see Meyer & Offin 2017 Chapter 7. The planar CR3BP at fixed Jacobi constant reduces to a two-dimensional Hamiltonian flow on the Hill region.

## Hamiltonian in Optimal Control

The Hamiltonian of an optimal control problem is constructed from the dynamics and the instantaneous cost:

$$H(\mathbf{x},\boldsymbol{\lambda},\mathbf{u},t)=L(\mathbf{x},\mathbf{u},t)+\boldsymbol{\lambda}^{\!\top}\mathbf{f}(\mathbf{x},\mathbf{u},t),$$

and optimal control minimizes $H$ at every instant. It shares the canonical equation structure with the mechanical Hamiltonian, with the costate $\boldsymbol{\lambda}$ playing the role of momentum (see [Pontryagin's Maximum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/), [Costate Variables and Adjoint Equations](/en/glossary/dynamics/optimal-control/co-state-variables/)).

## Key Application Points

- In autonomous problems, conservation of $H$ is a cheap and strict check on numerical integration accuracy.
- CR3BP-LT inherits a conserved $H_{lt}$ under fixed thrust in the rotating frame, which can be used for energy-gated trajectory design just like the Jacobi constant.
- The symplectic spectrum of the monodromy matrix (read from the second variation of $H$) determines the stable, unstable, and center manifolds of libration-point orbits.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Monodromy Matrix](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)
- [Symplectic Structure and Hamiltonian Normal Form](/en/glossary/dynamics/foundations/hamiltonian-normal-form/)
- [KAM Theory](/en/glossary/dynamics/libration-point-orbits/kam-theory/)
- [Pontryagin's Maximum Principle (PMP)](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [Costate Variables and Adjoint Equations](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Canonical Variables](/en/glossary/dynamics/foundations/canonical-variables/)

## References

- Cox, A. B., et al. (2021). CR3BP with low-thrust, bibliographic details to be added
