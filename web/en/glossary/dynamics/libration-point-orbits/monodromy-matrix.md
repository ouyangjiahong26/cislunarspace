---
title: Monodromy Matrix and Floquet Stability Analysis
description: 'The core mathematical tool for periodic orbit stability analysis: the monodromy matrix is the state transition matrix over one full period, and its Floquet multipliers (eigenvalues) directly determine whether the orbit is linearly stable, unstable, or neutral. A real multiplier pair $\lambda_1\lambda_2=1$ produces a saddle structure, and unit-modulus complex conjugate multipliers indicate oscillatory modes. Covers the Floquet theorem, the Floquet modal decomposition of periodic orbits near CR3BP collinear libration points, the exponential divergence rate of Lyapunov exponents and orbit prediction errors, and bifurcation identification (m-bifurcation, stability factor $\nu$).'
keywords: monodromy matrix, Monodromy Matrix, Floquet multiplier, Floquet theory, Floquet multiplier, periodic orbit stability, saddle structure, Lyapunov exponent, state transition matrix, eigenvalue decomposition, libration point, CR3BP, center-saddle
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Monodromy Matrix and Floquet Stability
  desc: The core framework for periodic orbit stability analysis, from the monodromy matrix to Floquet multipliers.
  image: /logo.png
og:
  title: Monodromy Matrix and Floquet Stability Analysis | Term Definition
  description: 'The core mathematical tool for periodic orbit stability analysis: the monodromy matrix is the state transition matrix over one full period, and its Floquet multipliers directly determine whether the orbit is linearly stable, unstable, or neutral. Covers the Floquet theorem, the Floquet modal decomposition of periodic orbits near CR3BP collinear libration points, and the exponential divergence rate of Lyapunov exponents and orbit prediction errors.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Monodromy Matrix and Floquet Stability Analysis | Term Definition
  description: The core framework for periodic orbit stability analysis, from the monodromy matrix and Floquet multipliers to stable and unstable modes, covering invariant-manifold directions indicated by eigenvectors and Lyapunov-exponent-type divergence.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/monodromy-matrix/
related:
  - ref: dynamics/foundations/geometric-configuration-invariant
    relation: related
---

# Monodromy Matrix and Floquet Stability Analysis

## Definition

The monodromy matrix is the state transition matrix of a periodic-coefficient linear system over one full period, $M = \Phi(T, 0)$, where $T$ is the period of the periodic orbit and $\Phi(t, 0)$ is the fundamental solution matrix of the variational equation. The eigenvalues of the monodromy matrix are called Floquet multipliers, and they are the sole criterion for judging the linear stability of a periodic orbit; see Gómez et al. 2001, Chapter 1, and Meyer et al. 2017, Section 4.3\cite{gomezDynamicsMissionDesign2001Vol1,meyerIntroductionHamiltonianDynamical2017}.

The Floquet theorem (Floquet-Lyapunov theorem) states that the state transition matrix of a periodic Hamiltonian system can be uniquely factored into the product of a periodic symplectic matrix and an exponential matrix, $\Phi(t, 0) = P(t) e^{t K}$, where $P(t+T) = P(t)$ and $K$ is a constant matrix. The monodromy matrix equals $M = e^{T K}$, and its eigenvalues $\lambda_i$ fall into three mode classes according to $|\lambda_i|$:

- $|\lambda_i| > 1$: unstable mode; neighboring orbits diverge exponentially.

- $|\lambda_i| = 1$: neutral/center mode; periodic or quasi-periodic oscillation.

- $|\lambda_i| < 1$: stable mode; neighboring orbits converge exponentially.

## Floquet Modal Decomposition of CR3BP Periodic Orbits

The full state space of CR3BP is six-dimensional (3 positions + 3 velocities), but the Jacobi constant constrains a first-order conserved quantity, so the six Floquet multipliers of the monodromy matrix satisfy the symplectic conjugation property: if $\lambda$ is a multiplier, then $\bar{\lambda}, 1/\lambda, 1/\bar{\lambda}$ are also multipliers. For periodic orbits near collinear libration points, the typical case is:

1. A pair of real roots: $\lambda_1 > 1$, $\lambda_2 = 1/\lambda_1 < 1$, characterizing a saddle structure (center-saddle). $\lambda_1$ corresponds to the unstable direction, and its right eigenvector $w_u$ gives the local direction along which neighboring orbits diverge exponentially along the unstable manifold. $\lambda_2$ corresponds to the stable direction, and its right eigenvector $w_s$ gives the direction along which neighboring orbits converge exponentially along the stable manifold. Together they define the local tangents of the invariant manifolds at each point of the periodic orbit.

2. A pair of complex conjugate roots: $|\lambda_{3,4}| = 1$, describing the oscillatory mode of the in-plane Lyapunov center family; the corresponding center Floquet mode produces quasi-periodic orbits (such as quasi-halo and quasi-periodic DRO).

3. Two trivial roots: $\lambda_5 = \lambda_6 = 1$, corresponding to the orbit's own period direction (translation along the tangent) and the Jacobi conserved quantity direction (zero energy-variation direction). A perturbation along the orbit direction does not change the spatial shape of the orbit but only its phase.

For unstable periodic orbits (such as Halo orbits and Lyapunov orbits), stability is determined by the magnitude of the dominant real multiplier $\lambda_u$. The stability factor is defined as $\nu = (|\lambda_u| + |\lambda_s|)/2$, with a minimum value of 1 (linear stability); the larger the value, the more unstable the orbit\cite{mengyun-heOutlineDesignPerformance2014}.

The real Floquet multipliers of small-amplitude Halo orbits in the Earth-Moon system are usually far larger than 1 (depending on orbit amplitude, libration point, and model, on the order of hundreds to thousands), giving the per-revolution divergence factor of neighboring orbits. If there is an initial deviation $\delta x_0$ along the unstable direction, the deviation after one revolution is $\lambda_u \cdot \delta x_0$ and after $n$ revolutions is $\lambda_u^n \cdot \delta x_0$; this is the mathematical root of the exponential error divergence of libration point orbits\cite{breakwellHaloFamily3dimensional1979}.

## Orbit Prediction Error and Exponential Divergence Rate

Given an initial deviation $\Delta X_0$ near a collinear libration point, the error norm after $T$ days of prediction grows as $\|\Delta X(T)\| \approx \|\Delta X_0\| \cdot e^{\delta T}$, where the divergence rate $\delta$ is given by the relation between the dominant Floquet multiplier $|\lambda_u|$ and the period $P$:

$$
\delta \approx \frac{\ln|\lambda_u|}{P}
$$

Deng Hui et al. (2017) give $\delta \approx 0.5\ \text{day}^{-1}$ for Earth-Moon collinear libration point orbits, meaning that an initial position error of tens of meters diverges to the order of tens of kilometers in about 10 days\cite{DengHuiDiYueXiGongXianPingDongDianTanCeQiDeXingShangGuiDaoYuBaoWenTi2017}. Understanding the divergence rate is essential for designing onboard orbit prediction systems (when to redetermine the orbit and how long the prediction window should be).

It is worth noting that, regardless of the initial error direction, the final error direction after long-time evolution tends toward the dominant unstable eigenvector $w_u$. In engineering this property is called unstable-direction alignment, meaning that orbit maintenance control should preferentially eliminate the component along $w_u$.

## Bifurcation Identification: Floquet Multipliers Crossing the Unit Circle

As the parameter of a periodic orbit family varies (such as the Jacobi constant variation of the DRO family), Floquet multipliers crossing the unit circle in the complex plane correspond to bifurcation events. The bifurcation type is identified by the way the multipliers cross:

- Tangential crossing ($+1$ crossing): corresponds to a tangent bifurcation of new and old periodic orbit families.

- $-1$ crossing: corresponds to a period-doubling bifurcation, producing a new orbit family with twice the original period.

- Complex conjugate pair crossing: corresponds to a Neimark-Sacker (torus) bifurcation, producing an invariant torus (quasi-periodic orbits).

On the DRO family, an m-bifurcation is a special period-doubling-type bifurcation: a particular orbit in the planar DRO family becomes a bifurcation point after $m$ returns, generating $m$-bifurcation spatial periodic orbit families (for example, a 5-bifurcation planar DRO bifurcates into a three-dimensional spatial orbit family after 5 revolutions). Gao & Hou (2020) analyzed the moments when the eigenvalues of the $m$-th power $M^m$ of the monodromy matrix cross the unit circle and obtained the bifurcation diagram of the entire DRO family.

## Equilibria and Saddle Structure: The Zeroth-Order Basis of Floquet Analysis

The Floquet modal decomposition of periodic orbits is built on the linearized analysis of the neighborhood of an equilibrium point (libration point). Among the 5 libration points of CR3BP:

- Collinear libration points ($L_1, L_2, L_3$) have linearized systems with saddle-type eigenvalues (one pair of real eigenvalues $\pm d_1$ plus two pairs of pure imaginary eigenvalues $\pm i \lambda_2$, $\pm i \lambda_3$), exhibiting a center-saddle structure in planar projection. Center directions correspond to bounded motion and saddle directions produce hyperbolic effects, which is the geometric root of the existence of stable and unstable manifolds of periodic orbits\cite{szebehelyTheoryOrbitRestricted1967}.

- Triangular libration points ($L_4, L_5$), when $\mu < \mu_0 \approx 0.0385$ (satisfied in the Earth-Moon system where $\mu \approx 0.01215$), have linearized systems with three pairs of pure imaginary eigenvalues, i.e., center-center-center linear stability, but nonlinear effects and solar gravitational perturbations introduce weak instability on practical time scales.

Conley's (1968) equilibrium region theory reveals an important geometric fact near collinear libration points: when the Jacobi constant is slightly above the critical value $C_i$, a narrow connected channel (neck) opens in the Hill region, allowing orbit transit between the two primary bodies\cite{conleyLowEnergyTransit1968}. The dynamics inside the equilibrium region are exactly characterized by the linearized equations, and through Moser's generalization of Lyapunov's theorem, the qualitative conclusions of the linear results apply to the full nonlinear equations. This observation is the geometric starting point of all subsequent invariant manifold patching theory and low-energy transfer design (such as lobe dynamics in interplanetary transfers).

## Practical Guidelines

- Orbit stability assessment: computing the Floquet multipliers of the monodromy matrix is a standard step for evaluating the linear stability of any numerically computed reference orbit. A multiplier with modulus greater than 1 means neighboring orbits diverge exponentially, so orbit maintenance control is required\cite{foltaSurveyEarthMoon2004}.

- Invariant manifold directions: the unstable and stable eigenvectors $w_u$, $w_s$ give the local tangents of the manifolds at every point of the periodic orbit, and are inputs to globalized manifold computation and Poincaré section patching.

- Onboard prediction window: the divergence rate $\delta$ determines the maximum effective prediction window without orbit maintenance or redetermination.

- Bifurcation diagram: the continuous trajectory of Floquet multipliers as the parameter varies describes the global branching structure of periodic orbit families; the order of an $m$-bifurcation directly corresponds to the cumulative number of times the $m$-th power of a multiplier crosses the unit circle.

- Accuracy limit: the numerical accuracy of the monodromy matrix depends on the accuracy of orbit integration. For highly unstable orbits (large-amplitude Halo), the numerical equilibrium accuracy of the orbit after differential correction should reach at least the $10^{-12}$ level for reliable multiplier computation.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [State Transition Matrix (STM)](/en/glossary/fundamentals/stm/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [Stable Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Unstable Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Poincaré Map](/en/glossary/dynamics/libration-point-orbits/poincare-map/)

- [Modal Decomposition](/en/glossary/dynamics/foundations/modal-decomposition/)

- [Floquet Multiplier](/en/glossary/dynamics/libration-point-orbits/floquet-multiplier/)

- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Hill Region](/en/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)

- [KAM Theory and Long-Term Stability](/en/glossary/dynamics/libration-point-orbits/kam-theory/)

- [Geometric Configuration Invariant](/en/glossary/dynamics/foundations/geometric-configuration-invariant/)

## References

- Gao & Hou, 2020, "Formation of three-dimensional periodic orbits from planar periodic orbits in the Earth-Moon system", m-bifurcation analysis of the DRO family based on eigenvalues of powers of the monodromy matrix crossing the complex plane, citation entry to be added
