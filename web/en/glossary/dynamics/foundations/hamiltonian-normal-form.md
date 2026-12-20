---
title: Symplectic Structure and Hamiltonian Normal Form
description: The symplectic structure framework of Hamiltonian mechanics and its application to simplifying dynamics in the neighborhood of equilibria and periodic orbits. Covers symplectic matrices and symplectic transformations, Poisson brackets, generating functions, Birkhoff and Birkhoff-Gustavson normal forms, homological equations and small divisors, Lie series methods (Hori/Deprit/Meyer), Moser's theorem, and the partial normal form commonly used at collinear libration points.
keywords: symplectic matrix, symplectic transformation, symplectic geometry, Poisson bracket, generating function, Birkhoff normal form, Birkhoff-Gustavson normal form, Hamiltonian normal form, homological equation, small divisor, Hori method, Moser theorem, partial normal form
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Symplectic Structure and Hamiltonian Normal Form
  desc: The symplectic structure framework of Hamiltonian mechanics and normal-form simplification in the neighborhood of libration points.
  image: /logo.png
og:
  title: Symplectic Structure and Hamiltonian Normal Form Explained | Hamiltonian Mechanics
  description: The symplectic structure framework of Hamiltonian mechanics. Covers symplectic matrices and symplectic transformations, Poisson brackets, generating functions, Birkhoff and Birkhoff-Gustavson normal forms, homological equations and small divisors, Lie series methods (Hori/Deprit/Meyer), Moser's theorem, and partial normal form.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Symplectic Structure and Hamiltonian Normal Form Explained | Hamiltonian Mechanics
  description: The symplectic structure framework of Hamiltonian mechanics. Covers symplectic matrices and symplectic transformations, Poisson brackets, generating functions, Birkhoff and Birkhoff-Gustavson normal forms, homological equations and small divisors, Lie series methods (Hori/Deprit/Meyer), Moser's theorem, and partial normal form.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/hamiltonian-normal-form/
---

# Symplectic Structure and Hamiltonian Normal Form

## Symplectic Matrices and Symplectic Transformations

In the standard phase space $\mathbb{R}^{2n}$, with coordinates $\mathbf{z}=(\mathbf{q},\mathbf{p})$, define the block matrix $J=\begin{pmatrix}0&I\\-I&0\end{pmatrix}$. A real square matrix $M$ satisfying $M^{\!\top}JM=J$ is a symplectic matrix, and all such matrices form the symplectic group $Sp(2n,\mathbb{R})$. Symplectic matrices have determinant 1 and eigenvalues symmetric under $\lambda\mapsto\bar\lambda$ and $\lambda\mapsto 1/\lambda$\cite{meyerIntroductionHamiltonianDynamical2017}, see Section 2.4 of that book. A smooth change of variables $\mathbf{z}=\mathbf{Z}(\boldsymbol{\zeta})$ is a symplectic transformation (canonical transformation) if its Jacobian is symplectic everywhere. It preserves the form of Hamilton's equations.

The state transition matrix of any Hamiltonian flow is a symplectic matrix; this is the root of the saddle×center×center eigenvalue structure of the monodromy matrix of libration-point orbits, and also why the [Poincaré section](/en/glossary/dynamics/libration-point-orbits/poincare-section/) preserves phase volume. Symplectic geometry is its differential-geometric abstraction: a symplectic manifold carries a closed, nondegenerate 2-form $\omega$. Darboux's theorem guarantees that every symplectic manifold is locally of the form $(\mathbb{R}^{2n},\omega_0)$.

## Poisson Brackets

The Poisson bracket of smooth functions $F,G$ on phase space is defined as

$$\{F,G\}=\nabla F^{\!\top}J\,\nabla G=\frac{\partial F}{\partial\mathbf{q}^{\!\top}}\frac{\partial G}{\partial\mathbf{p}}-\frac{\partial F}{\partial\mathbf{p}^{\!\top}}\frac{\partial G}{\partial\mathbf{q}}.$$

It is bilinear, antisymmetric, and satisfies the Jacobi identity, making smooth functions a Lie algebra. Hamilton's equations are written $\dot F=\{F,H\}$. $F$ is conserved if and only if $\{F,H\}=0$. $n$ independent integrals in involution make the system integrable. The Poisson bracket is invariant under symplectic changes of variables, which is the algebraic content of Theorem 2.6.3 of Meyer & Offin (2017), and also why canonical transformations are natural variables of Hamiltonian mechanics.

## Generating Functions and Lie Transformations

Canonical transformations can be encoded by generating functions. In the Lie series methods of Hori 1966, Deprit 1969, and Meyer\cite{depritCanonicalTransformationsDepending1969a,horiTheoryGeneralPerturbations1966}, an autonomous Hamiltonian $G$ generates a one-parameter family of canonical transformations $\boldsymbol{\zeta}\mapsto\mathbf{Z}_t(\boldsymbol{\zeta})$, acting on any function $F$ as $F\mapsto F+\{G,F\}+\tfrac12\{G,\{G,F\}\}+\cdots$, namely the *Lie transformation*. Choosing $G$ order by order to eliminate unwanted terms in $H$ yields the normal form\cite{gomezDynamicsMissionDesign2001Vol2}. The Hori/Deprit method provides a recursive form convenient for computer-algebra implementation and is widely used in celestial mechanics.

## Normal Form Procedure and Homological Equations

Consider a Hamiltonian near an equilibrium point (such as a collinear libration point) $H=H_2+\sum_{k\geq 3}H_k$, where $H_k$ is a homogeneous polynomial of degree $k$. The normal form seeks, through the time-one map of the generating Hamiltonian $G=\sum_{k\geq 3}G_k$, a canonical transformation $\boldsymbol{\zeta}\mapsto\mathbf{Z}(\boldsymbol{\zeta})$, such that unwanted terms vanish order by order in the new variables\cite{gomezDynamicsMissionDesign2001Vol3}. The determining equation at order $k$ is the homological equation

$$\widetilde H_k = H_k + \{G_k,H_2\} + (\text{lower-order known terms}),$$

where the unknowns are $G_k$ and the new coefficient polynomial $\widetilde H_k$. For each monomial of $H_k$, solving for $G_k$ produces denominators of the form $\mathbf{k}\cdot\boldsymbol{\omega}$ (frequency dot product). If $\mathbf{k}\cdot\boldsymbol{\omega}$ is small but nonzero, the coefficients of $G_k$ are extremely large (the small-divisor problem), and the formal series may diverge. The hyperbolic frequency $\lambda$ at collinear libration points provides a lower bound for the denominators of nonresonant terms, so the finite-order simplification is well defined\cite{cellettiDynamicsCollinearPoints2024}.

## Birkhoff and Birkhoff-Gustavson Normal Forms

The Birkhoff normal form (BNF) eliminates all nonresonant monomials, retaining only terms in involution with $H_2$. In the nonresonant case, the simplified Hamiltonian depends only on actions, making the truncated system integrable\cite{Birkhoff1927}; related discussion is in Chapter 10 of Meyer & Offin 2017. The Birkhoff-Gustavson normal form handles the resonant case, retaining resonant monomials, and applies to the spatial CR3BP (the two center frequencies are near 1:1 resonance, producing halo orbits; in the Hill case higher-order resonance appears near order 57).

## Partial Normal Form, Reduction, and Moser's Theorem

The partial normal form (PNF) eliminates only unstable (hyperbolic) terms and retains center-manifold dynamics. Combined with center-manifold $W^c$ reduction, it yields a 4-dimensional (or planar 2-dimensional) conservative Hamiltonian system that captures the Lissajous, halo, and quasi-halo orbit families near $L_{1,2}$ without dealing with hyperbolic directions\cite{jorbaDynamicsCenterManifold1999}. Normal-form reduction does the same for the Poincaré map: simplifying the symplectic map to read off stability and bifurcation structure.

Moser's 1958 theorem gives sufficient conditions for the convergence of the Birkhoff normal form near elliptic equilibria; the formal series then describes genuine invariant curves, providing a basis for stability statements and invariant-manifold parameterizations near libration points\cite{moserNewAspectsTheory1958}.

## Application Notes

- Normal-form computations at $L_1/L_2$ to order 15–35 give accurate semi-analytical approximations of halo and Lissajous orbits, used as initial guesses for differential correction.
- Small divisors determine the practically achievable order. Near low-order resonances, resonant normal forms must be used instead.
- Computer-algebra implementations (symbolic processors) of the Hori/Deprit scheme are the main tools. Use the partial normal form when only center dynamics is needed.

## Related Concepts

- [Hamiltonian](/en/glossary/dynamics/foundations/hamiltonian/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Monodromy Matrix](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Center Manifold](/en/glossary/dynamics/libration-point-orbits/center-manifold/)
- [KAM Theorem](/en/glossary/dynamics/libration-point-orbits/kam-theory/)
- [Canonical Variables](/en/glossary/dynamics/foundations/canonical-variables/)
