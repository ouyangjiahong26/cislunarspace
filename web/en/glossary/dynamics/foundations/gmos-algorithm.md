---
title: GMOS Algorithm
description: 'A numerical method developed by Gómez, Mondelo, Olikara, and Scheeres for computing families of quasi-periodic invariant tori: parameterizing invariant curves with finitely many nodes on a Poincaré section, solving shooting-type correction equations, and continuing the whole family along a single parameter; extendable to higher-dimensional tori and produces torus manifolds.'
keywords: GMOS algorithm, GMOS Algorithm, GMOS method, invariant torus, quasi-periodic orbit, invariant curve, predictor-corrector, single-parameter continuation, torus manifold
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: GMOS Algorithm
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: GMOS Algorithm Explained | Term Definition
  description: 'A numerical method developed by Gómez, Mondelo, Olikara, and Scheeres for computing families of quasi-periodic invariant tori: parameterizing invariant curves with finitely many nodes on a Poincaré section, solving shooting-type correction equations, and continuing the whole family along a single parameter; extendable to higher-dimensional tori and produces torus manifolds.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: GMOS Algorithm Explained | Term Definition
  description: 'A numerical method developed by Gómez, Mondelo, Olikara, and Scheeres for computing families of quasi-periodic invariant tori: parameterizing invariant curves with finitely many nodes on a Poincaré section, solving shooting-type correction equations, and continuing the whole family along a single parameter; extendable to higher-dimensional tori and produces torus manifolds.'
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/gmos-algorithm/
aliases:
  - GMOS Algorithm
  - GMOS method
  - GMOS 算法
  - Gómez-Mondelo-Olikara-Scheeres 方法
related:
  - ref: fundamentals/invariant-torus
    relation: related
  - ref: orbits/multiple-shooting
    relation: related
  - ref: fundamentals/lindstedt-poincare-method
    relation: related
  - ref: dynamics/numerical-methods/continuation
    relation: related
  - ref: dynamics/libration-point-orbits/invariant-manifold
    relation: related
---

# GMOS Algorithm

## Definition

The GMOS algorithm is a class of numerical methods for computing families of quasi-periodic invariant tori, applicable to both autonomous systems and non-autonomous systems forced periodically in time. Its name comes from the initials of the surnames of the four developers, Gómez, Mondelo, Olikara, and Scheeres. The method was proposed by Gómez and Mondelo in 2001\cite{gomezDynamicsCollinearEquilibrium2001}, and later systematically enhanced by Olikara and Scheeres and extended to formulations such as collocation\cite{olikaraComputationQuasiperiodicTori2017}. The algorithm reduces the torus solution to solving for invariant curves on a Poincaré section: it represents invariant curves with a finite set of nodes, constructs shooting-type correction equations with node states and the rotation number as unknowns, reconstructs the whole torus by iterating the section map once the invariant curve is solved, and then continues the whole family of tori along a single parameter using predictor-corrector methods\cite{mccarthyConstructionHeteroclinicConnections2023}.

## Method Structure

The algorithm consists of three nested layers of steps.

Section dimension reduction. Quasi-periodic orbits never close, so they cannot be directly targeted by state-return conditions as periodic orbits are. Take a Poincaré section transverse to the flow (or a stroboscopic map for non-autonomous systems); the intersection of the torus with the section gives a closed invariant curve, reducing the torus problem to a finite-dimensional problem on the curve.

Parameterization and correction. The invariant curve is discretized into $N$ nodes connected by spline interpolation. The unknowns are the node states plus the rotation number (the average angular displacement of the curve per turn under the section map). The constraints require the section map to send each node to the position of the next node on the interpolated curve, i.e., the invariance condition, together with phase-fixing conditions and family-parameter constraints to eliminate degenerate degrees of freedom. The resulting nonlinear system is solved by Newton iteration; it is essentially differential correction for the invariance condition and can be organized in single-shooting, multiple-shooting, or collocation form\cite{olikaraComputationQuasiperiodicTori2017}.

Predictor-corrector continuation. Once a torus is obtained, extrapolate to predict the initial guess for the next member along the family parameter (Jacobi constant, amplitude component, etc.), then correct to convergence, continuing out the whole family point by point\cite{gomezDynamicsCollinearEquilibrium2001}. See [Continuation](/en/glossary/dynamics/numerical-methods/continuation/) for the general mechanism of continuation.

Two capability extensions go beyond two-dimensional tori. First, including more independent frequencies extends the method to three- and higher-dimensional tori. Second, propagating the state transition matrix along the orbit on the invariant curve and performing its eigendecomposition yields the local stable and unstable directions of the torus; integrating node by node generates the stable and unstable manifolds of the torus, providing a basis for transfer design between quasi-periodic orbits\cite{mccarthyConstructionHeteroclinicConnections2023}.

## Applications in Cislunar Space

McCarthy and Howell used GMOS to compute families of quasi-periodic orbits and their invariant manifolds near collinear libration points in the Earth-Moon circular restricted three-body problem, matched intersections of stable and unstable manifolds of different families on the section to construct families of heteroclinic connections between quasi-periodic orbits, and transitioned the solutions to an ephemeris model to verify preservation of geometric configurations\cite{mccarthyConstructionHeteroclinicConnections2023}. Such connections characterize the global structure of the flow in three-body systems and form the design basis for low-energy transfers between quasi-periodic mission orbits. Olikara's doctoral dissertation unified the computation of tori and heteroclinic connections using collocation techniques within the same framework\cite{olikaraComputationQuasiperiodicTori2017}.

## Relationship with Adjacent Concepts

- Versus invariant tori: An invariant torus is the dynamical object being computed, while GMOS is the algorithm for computing it; the [Invariant Tori and Quasi-Periodic Orbits](/en/glossary/fundamentals/invariant-torus/) entry discusses the geometry and mission significance of the object itself.
- Versus multiple shooting: The correction equations of GMOS can be organized in multiple-shooting form, but the [Multiple Shooting Method](/en/glossary/orbits/multiple-shooting/) is a general framework for boundary value problems, whereas GMOS specifically refers to this construction for the invariance condition of invariant curves and continuation of torus families.
- Versus the Lindstedt-Poincaré method: The [Lindstedt-Poincaré Method](/en/glossary/fundamentals/lindstedt-poincare-method/) constructs periodic and quasi-periodic solutions near libration points as semi-analytical series and provides initial guesses for numerical refinement, while GMOS does not rely on analytical expansion and solves invariant curves directly numerically, still working for members whose invariant curves have cusps that low-order Fourier expansions struggle to approximate.
- Versus invariant manifolds: Torus manifolds are a direct extension of GMOS outputs; see the [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/) entry for the computational idea.

## Related Concepts

- [Invariant Tori and Quasi-Periodic Orbits](/en/glossary/fundamentals/invariant-torus/)
- [Multiple Shooting Method](/en/glossary/orbits/multiple-shooting/)
- [Lindstedt-Poincaré Method](/en/glossary/fundamentals/lindstedt-poincare-method/)
- [Continuation](/en/glossary/dynamics/numerical-methods/continuation/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Quasi-Periodic Distant Retrograde Orbit (QPDRO)](/en/glossary/orbits/quasi-periodic-dro/)
