---
title: Floquet Multiplier
description: "The fundamental object in periodic-orbit stability analysis: the eigenvalues of the monodromy matrix, giving the amplification or decay factor of each perturbation direction over one period. The relation of the modulus to the unit circle distinguishes unstable, neutral, and stable modes. Covers the definition and the synonym characteristic multiplier, the conversion to Floquet characteristic exponents, the reciprocal pairing structure and trivial multipliers of Hamiltonian systems, the linear-stability criterion and its higher-order boundary on the unit circle, the three types of bifurcation corresponding to multipliers crossing the unit circle, and cislunar engineering uses including the stability factor, error divergence rate, and Floquet mode control."
keywords: Floquet multiplier, Floquet multipliers, characteristic multiplier, monodromy matrix, periodic orbit, linear stability, Poincaré map, bifurcation identification, libration point, halo orbit
author: 天疆说
date: 2026-10-28
lastUpdated: 2026-11-12
wechatShare:
  title: Floquet Multiplier
  desc: A one-stop resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Floquet Multiplier Explained | Term Definition
  description: Eigenvalues of the monodromy matrix for periodic orbits and the linear-stability criterion, including the multiplier structure of Hamiltonian systems, bifurcation identification, and cislunar orbit-maintenance applications.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Floquet Multiplier Explained | Term Definition
  description: Eigenvalues of the monodromy matrix for periodic orbits and the linear-stability criterion, including the multiplier structure of Hamiltonian systems, bifurcation identification, and cislunar orbit-maintenance applications.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/floquet-multiplier/
aliases:
  - Floquet multiplier
  - Floquet multipliers
  - Floquet multiplier term
related:
  - ref: dynamics/libration-point-orbits/monodromy-matrix
    relation: broader
  - ref: fundamentals/stm
    relation: related
  - ref: dynamics/libration-point-orbits/stability-index
    relation: related
  - ref: dynamics/libration-point-orbits/lyapunov-stability
    relation: related
  - ref: dynamics/libration-point-orbits/lyapunov-exponent
    relation: related
  - ref: dynamics/libration-point-orbits/floquet-modal-method
    relation: related
  - ref: dynamics/foundations/modal-decomposition
    relation: related
  - ref: orbits/halo-orbit
    relation: related
  - ref: orbits/bifurcation
    relation: related
  - ref: orbits/vertical-critical-orbit
    relation: related
  - ref: dynamics/foundations/geometric-configuration-invariant
    relation: related
---

# Floquet Multiplier

## Definition

The Floquet multiplier is the fundamental object of linear stability analysis for periodic orbits and refers to an eigenvalue of the monodromy matrix. Let the periodic orbit $\mathbf{x}^\ast(t)$ have period $T$. Linearizing along it gives the periodic-coefficient variational equation $\dot{\boldsymbol\xi}=A(t)\boldsymbol\xi$, with $A(t+T)=A(t)$. Integrating from $t=0$ for one period gives the monodromy matrix $M=\Phi(T,0)$, where $\Phi(t,0)$ is the fundamental solution matrix of the variational equation. Let $M\mathbf{v}_i=\lambda_i\mathbf{v}_i$. Then an initial perturbation along the eigenvector $\mathbf{v}_i$ becomes $\lambda_i$ times its original size after one period, and the modulus of the multiplier is the amplification or decay factor along that direction over one revolution\cite{gomezDynamicsMissionDesign2001Vol1,meyerIntroductionHamiltonianDynamical2017}.

The Floquet theorem (Floquet-Lyapunov theorem) states that the fundamental solution matrix of a periodic-coefficient linear system can be factored into the product of a periodic matrix and an exponential matrix, $\Phi(t,0)=P(t)e^{tK}$, with $P(t+T)=P(t)$ and $K$ a constant matrix, so that $M=e^{TK}$. Multipliers and Floquet characteristic exponents $\rho_i$ are related by $\lambda_i=e^{\rho_i T}$; an exponent is determined only up to integer multiples of $2\pi\mathrm{i}/T$. A multiplier with modulus greater than 1 corresponds to a characteristic exponent with positive real part, modulus less than 1 to a negative real part, and modulus equal to 1 to a zero real part\cite{meyerIntroductionHamiltonianDynamical2017}.

Multipliers have an equivalent formulation. The Poincaré map of a periodic orbit has that orbit as a fixed point, and the Jacobian at the fixed point is the monodromy matrix. Its eigenvalues are also called characteristic multipliers in the literature and refer to the same object as Floquet multipliers; see the site entry [Characteristic Multiplier](/en/glossary/dynamics/foundations/characteristic-multiplier/). For the origin of the monodromy matrix, the variational equations, and numerical computation details, see [Monodromy Matrix and Floquet Stability Analysis](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/); this entry focuses on the multipliers themselves.

## Modal Classification and Linear-Stability Criterion

According to the relation of the modulus to the unit circle, multipliers fall into three classes\cite{gomezDynamicsMissionDesign2001Vol1,meyerIntroductionHamiltonianDynamical2017}.

- $|\lambda_i|>1$: unstable mode; perturbations in the corresponding direction grow by a factor of $|\lambda_i|$ per revolution and diverge exponentially.
- $|\lambda_i|=1$: neutral mode; perturbations oscillate with bounded amplitude or remain unchanged, and linearization cannot determine convergence or divergence.
- $|\lambda_i|<1$: stable mode; perturbations in the corresponding direction decay each revolution.

For a general periodic-coefficient linear system, the criterion for linear stability of a periodic orbit is that all multipliers have modulus no greater than 1, and that multipliers on the unit circle correspond to simple eigenvalues, with no nontrivial Jordan blocks\cite{brouckeStabilityPeriodicOrbits1969}. The symplectic structure of Hamiltonian systems excludes isolated multipliers inside the unit circle (see the next section), so a periodic orbit either has all nontrivial multipliers on the unit circle or has at least one outside it; there is no intermediate asymptotically stable case. This has the same origin as the impossibility of asymptotic stability for equilibria of Hamiltonian systems; see [Lyapunov Stability](/en/glossary/dynamics/libration-point-orbits/lyapunov-stability/).

A multiplier on the unit circle is at the boundary of the criterion. Linearization gives no conclusion for neutral directions; nonlinear terms determine the long-term behavior of orbits in these directions, requiring higher-order analysis such as center manifold reduction, normal form, or KAM theory\cite{meyerIntroductionHamiltonianDynamical2017,cellettiStabilityChaosCelestial2010}. In an engineering context, when a multiplier is found on the unit circle, the correct conclusion is that the direction is linearly neutral, not stable.

## Multiplier Structure of Hamiltonian Systems

The circular restricted three-body problem is a Hamiltonian system, and the monodromy matrix is symplectic. Multipliers appear in groups under reciprocal and conjugate relations: if $\lambda$ is a multiplier, then $\bar\lambda$, $1/\lambda$, and $1/\bar\lambda$ are also multipliers, and real roots occur in pairs $\lambda$ and $1/\lambda$\cite{meyerIntroductionHamiltonianDynamical2017}. This structure implies that multipliers with modulus not equal to 1 occur in pairs, one outside and one inside the unit circle. An isolated decaying direction does not exist, so periodic orbits in Hamiltonian systems have no asymptotically stable mode combination, and the degree of instability is completely characterized by the multipliers outside the unit circle.

A periodic orbit in six-dimensional phase space has 6 multipliers. Halo orbits near collinear libration points are typical\cite{gomezDynamicsMissionDesign2001Vol1,breakwellHaloFamily3dimensional1979}:

- A pair of real roots $\lambda_1>1$ and $\lambda_2=1/\lambda_1<1$, characterizing the saddle structure. The eigenvector of $\lambda_1$ gives the unstable direction along which neighboring orbits diverge exponentially, and $\lambda_2$ gives the convergent stable direction; the two are the local tangents of the invariant manifolds at each point on the orbit.
- A pair of complex conjugate roots $|\lambda_{3,4}|=1$, characterizing the in-plane or out-of-plane center oscillation mode and producing quasi-periodic orbits.
- Two trivial roots $\lambda_5=\lambda_6=1$, one from the invariance of the autonomous system under translation along the orbit (changing the phase does not change the orbit shape), and one from the energy direction of the Hamiltonian flow, namely the Jacobi integral constraint.

The literature does not number multipliers consistently; some denote the dominant real root by $\lambda_1$ and others by $\lambda_5$. Multipliers should be identified by nature, that is, the real root pair, the unit-circle complex root pair, and the trivial roots, rather than by index, especially when comparing across literature.

## Bifurcation Identification: Multipliers Crossing the Unit Circle

When a continuation parameter (amplitude, Jacobi constant) is varied along an orbit family, multipliers move continuously in the complex plane as the parameter varies. A nontrivial multiplier crossing the unit circle corresponds to a bifurcation event, and the manner of crossing gives the bifurcation type\cite{seydelPracticalBifurcationStability2010}.

- Leaving through $+1$: tangent bifurcation, in which new and old periodic-orbit families join tangentially.
- Leaving through $-1$: period-doubling bifurcation, producing a new orbit family with doubled period.
- A complex conjugate pair leaving: Neimark-Sacker bifurcation, producing a family of quasi-periodic orbits on an invariant torus.

Howell and Campbell 1999 continued halo orbit families in the circular restricted three-body problem, identifying three-dimensional periodic solution families bifurcating from the family precisely from multiplier behavior, and used the multipliers to assess the stability of each new family\cite{howellThreeDimensionalPeriodic1999}. The multiplier criterion is therefore both a stability criterion and a branch-identification tool for continuation and classification of periodic solution families; for the bifurcation concept see [Bifurcation](/en/glossary/orbits/bifurcation/).

## Engineering Applications

Multipliers have three direct uses in mission design.

Orbit selection uses the stability factor. The reciprocal real root pair is compressed into a scalar $\nu=(|\lambda_u|+|\lambda_s|)/2$, where $\lambda_u>1$ is the root outside the circle and $\lambda_s=1/\lambda_u$ is the root inside it. $\nu=1$ is the lower bound for linear stability, and larger values mean greater instability. When a complex conjugate pair of multipliers also leaves the unit circle, that part of the instability is not covered by $\nu$. The $\nu$ curve drawn when continuing a halo orbit family is a basic plot for comparing the station-keeping cost of family members\cite{mengyun-heOutlineDesignPerformance2014}; see [Stability Index](/en/glossary/dynamics/libration-point-orbits/stability-index/).

Prediction windows use the divergence rate. Real multipliers of low-amplitude halo orbits often reach hundreds to thousands; an initial error grows by $|\lambda_u|$ per revolution and by $|\lambda_u|^n$ after $n$ revolutions, with an equivalent exponential divergence rate $\delta\approx\ln|\lambda_u|/P$, where $P$ is the orbital period. The divergence rate determines the maximum effective on-board prediction window and the orbit redetermination cadence when no control is applied\cite{breakwellHaloFamily3dimensional1979}.

Orbit maintenance uses modal decomposition. The eigenvector of the dominant unstable multiplier gives the direction of fastest error growth; the Floquet modal method designs feedback or selects control times mode by mode, eliminating only the unstable modal component. Coupled orbit-attitude periodic solutions of halo orbits are evaluated and stabilized in this way\cite{colombiFloquetModesStability2021}; see [Floquet Modal Method and Libration Point Orbit Stationkeeping](/en/glossary/dynamics/libration-point-orbits/floquet-modal-method/).

## Distinction from Related Concepts

- Characteristic multiplier. The two names refer to the same object: the monodromy matrix is the Jacobian of the Poincaré map at the fixed point, and its eigenvalues are both Floquet multipliers and characteristic multipliers. Celestial mechanics and orbital dynamics literature mostly uses Floquet multiplier, while control and vibration literature mostly uses characteristic multiplier; align by object rather than by name when reading.
- Floquet characteristic exponent. $\lambda=e^{\rho T}$ relates the multiplier to the characteristic exponent. Characteristic exponents differing by integer multiples of $2\pi\mathrm{i}/T$ correspond to the same multiplier; the multiplier has no such ambiguity, so multipliers are preferred in numerical work.
- Lyapunov exponent. The characteristic exponent of a periodic orbit, $\rho=\ln|\lambda|/T$, is exactly the Lyapunov exponent evaluated along that orbit. Non-periodic or chaotic orbits have no monodromy matrix and can only be characterized by time-averaged Lyapunov exponents; see [Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/lyapunov-exponent/).
- Stability index. The stability index is a scalarization of multipliers that compresses each nontrivial multiplier pair into one real number for easy comparison and plotting. It loses information but is intuitive; see [Stability Index](/en/glossary/dynamics/libration-point-orbits/stability-index/).

## Related Concepts

- [Monodromy Matrix and Floquet Stability Analysis](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)
- [State Transition Matrix](/en/glossary/fundamentals/stm/)
- [Stability Index](/en/glossary/dynamics/libration-point-orbits/stability-index/)
- [Lyapunov Stability](/en/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/lyapunov-exponent/)
- [Floquet Modal Method and Libration Point Orbit Stationkeeping](/en/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [Modal Decomposition](/en/glossary/dynamics/foundations/modal-decomposition/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Bifurcation](/en/glossary/orbits/bifurcation/)
- [Vertical Critical Orbit](/en/glossary/orbits/vertical-critical-orbit/)
- [Geometric Configuration Invariant](/en/glossary/dynamics/foundations/geometric-configuration-invariant/)
