---
title: Canonical Coordinates and Canonical Transformations
description: 'The phase-space variable framework of Hamiltonian mechanics: canonical coordinates and conjugate momenta, canonical equations, canonical transformations (symplectic transformations), action-angle variables, and canonical elements in celestial mechanics (Delaunay elements, Poincaré elements, modified Delaunay variables, modified equinoctial elements MEEs, Jacobi coordinates) and their applications.'
keywords: canonical coordinates, canonical equations, canonical transformation, symplectic transformation, Poisson bracket, action-angle variables, Delaunay, MEEs, modified equinoctial, Jacobi coordinates, canonical coordinates, canonical transformation, action-angle
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Canonical Coordinates and Canonical Transformations
  desc: The phase-space variable framework of Hamiltonian mechanics and canonical elements of celestial mechanics.
  image: /logo.png
og:
  title: Canonical Coordinates and Canonical Transformations Explained | Term Definition
  description: Canonical coordinates, canonical equations, canonical transformations (symplectic transformations), action-angle variables, and celestial-mechanics canonical elements such as Delaunay elements and MEEs.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Canonical Coordinates and Canonical Transformations Explained | Term Definition
  description: The phase-space variable framework of Hamiltonian mechanics and canonical elements.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/canonical-variables/
---

# Canonical Coordinates and Canonical Transformations

> Author of this article: 天疆说
>
> Site address: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

Canonical coordinates are a pair of coordinate-momentum variables $(q, p)$ in Hamiltonian mechanics satisfying the Poisson bracket relation, such that the equations of motion take canonical (Hamiltonian) form:

$\dot{q} = \partial H / \partial p$, $\dot{p} = -\partial H / \partial q$

This set of first-order equations is called the canonical equations (canonical equations / Hamilton's equations). The duality of canonical coordinates (conjugate coordinates and generalized momenta) originates from Lagrangian analytical mechanics; position-velocity and Delaunay elements are both examples of canonical variables\cite{valladoFundamentalsAstrodynamicsApplications2022,meyerIntroductionHamiltonianDynamical2017}.

## Canonical Transformations

A canonical transformation is a phase-space variable substitution $(q,p) \to (Q,P)$ that preserves the form of the canonical equations, i.e., a symplectic transformation: it preserves the Poisson bracket $\{Q,P\}_{q,p} = 1$ and has unit Jacobian determinant, thereby preserving phase-space volume (Liouville's theorem)\cite{singhLowthrustTransfersSouthern2021}. Canonical transformations are the core tool for simplifying perturbation problems in celestial mechanics: suitable transformations can separate fast and slow variables and turn time-dependent coordinates into cyclic coordinates, making the corresponding generalized momenta conserved\cite{valladoFundamentalsAstrodynamicsApplications2022,dingCislunarSpaceSituational2025}. Finding a canonical transformation is essentially finding more cyclic coordinates. Typical applications: Brouwer used two-stage canonical transformations to eliminate short-period terms and obtain an analytical theory for artificial satellites, and Deprit improved it using Lie transformations. The von Zeipel method and the Hori method belong to the same class.

## Action-Angle Variables

For a completely integrable Hamiltonian system, there exist action-angle variables $(J, \theta)$: the actions $J$ are conserved quantities (loop integrals $J_i = \oint p_i dq_i$), and the angle variables $\theta_i$ vary linearly with time, $\theta_i = \omega_i t + \theta_{i0}$, with frequencies $\omega_i = \partial H / \partial J_i$. The orbit moves quasi-periodically on invariant tori. KAM theory for nearly integrable systems characterizes the preservation and breakup of tori precisely in the action-angle framework\cite{meyerIntroductionHamiltonianDynamical2017}.

## Canonical Elements in Celestial Mechanics

Canonical elements rewrite classical Keplerian elements as conjugate variable pairs so that the perturbation equations take Hamiltonian form.

### Delaunay Elements

Delaunay elements are the canonical counterparts of classical orbital elements\cite{valladoFundamentalsAstrodynamicsApplications2022}:

- Actions: $L_d = \sqrt{\mu a}$, $G_d = \sqrt{\mu a(1-e^2)}$, $H_d = \sqrt{\mu a(1-e^2)}\cos i$

- Conjugate angles: $M$ (mean anomaly), $\omega$ (argument of periapsis), $\Omega$ (right ascension of the ascending node)

$H_d$ is the projection of angular momentum onto the polar axis. Delaunay elements are singular at zero eccentricity and zero inclination (as are classical elements); Brouwer's theory, Lyddane's modification (removing the zero-eccentricity/zero-inclination singularities), and Deprit's theory are all built on them\cite{valladoFundamentalsAstrodynamicsApplications2022}. Delaunay variables are this set of conjugate variable pairs, often used directly in the regularization of the two-body problem and the restricted three-body problem\cite{cellettiStabilityChaosCelestial2010}.

### Modified Delaunay Variables

Modified Delaunay variables recombine standard Delaunay elements to avoid singularities as eccentricity tends to zero\cite{dingCislunarSpaceSituational2025}:

$\Lambda = L$, $P = L - G$, $Q = G - H$

The corresponding angle variables are $\lambda = M + \omega + \Omega$, $p = \omega + \Omega$, $q = \Omega$. They are particularly useful for analyzing mean motion resonances (MMR) of low-eccentricity orbits and form the basis for deriving resonant canonical Hamiltonians.

### Poincaré Elements and Modified Equinoctial Elements

- Poincaré elements are the canonical counterparts of equinoctial elements, constructed in $\sqrt{\cdot}$ form to avoid singularities as eccentricity and inclination tend to zero, suitable for Hamiltonian perturbation analysis of near-circular/near-equatorial orbits; see the 1961 work of Brouwer and Clemence\cite{valladoFundamentalsAstrodynamicsApplications2022}.

- Modified equinoctial elements (MEEs): a set of nonsingular orbital elements consisting of the semilatus rectum $p$, eccentricity vector components $(f,g)$, inclination vector components $(h,k)$, and true longitude $L$. Compared with classical Keplerian elements, MEEs have no singularities at circular and equatorial orbits, and their transformation matrix to Cartesian coordinates is continuous and smooth, making them suitable for direct derivation of costate equations in low-thrust trajectory optimization; see the 2021 work of Singh et al. and the 1972 work of Broucke and Cefola\cite{brouckeEquinoctialOrbitElements1972}.

### Jacobi Coordinates

Jacobi coordinates are a coordinate transformation that reduces the N-body problem to a series of relative coordinates: successively taking the relative position of the barycenter of two adjacent bodies and a third body, so that the kinetic energy separates and the center-of-mass motion decouples, facilitating analysis of relative motion\cite{meyerIntroductionHamiltonianDynamical2017}. They are themselves a coordinate transformation rather than conjugate variable pairs, but belong with the canonical framework as coordinate tools of celestial mechanics.

## Key Application Points

The value of the canonical framework: first, it systematizes the construction and analysis of perturbation Hamiltonians (separation of fast and slow variables, identification of resonant terms). Second, it lets perturbation solutions preserve the Hamiltonian structure (symplectic structure) independent of specific coordinates, which is suitable for long-term numerical integration (symplectic integrators). Third, nonsingular element sets (MEEs, Poincaré elements) directly support continuous smooth derivative computation in optimal control and orbit design.

## Related Concepts

- [Hamiltonian](/glossary/dynamics/foundations/hamiltonian/)

- [Symplectic Transformation](/glossary/dynamics/foundations/hamiltonian-normal-form/)

- [Invariant Torus](/glossary/fundamentals/invariant-torus/)

- [KAM Theory](/glossary/dynamics/libration-point-orbits/kam-theory/)

## References

- Brouwer and Clemence, 1961, *Methods of Celestial Mechanics*, Academic Press, Poincaré elements
