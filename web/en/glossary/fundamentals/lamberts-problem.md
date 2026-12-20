---
title: Lambert's Problem
description: 'One of the two classic problems of orbital mechanics: given two position vectors and a time of flight in a central gravitational field, solve for the orbit connecting the two points and the velocities at both ends. This entry covers Lambert''s theorem (time of flight depends only on the semimajor axis, the sum of the two endpoint distances, and the chord length), the two-body algorithm family (Gauss, minimum energy, Battin, Gooding, Thorne, universal variables), multi-revolution solutions (2N+1), perturbed versions, uncertain and linear variational versions, robust solvers, and the boundaries with two-point boundary value problems and Lambert guidance.'
keywords: Lambert problem, Lambert's Problem, Lambert's theorem, Lambert theorem, time-of-flight theorem, Lambert algorithm, multi-revolution Lambert problem, perturbed Lambert problem, uncertain Lambert problem, universal variables, Battin's method, Gooding's method
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-24
wechatShare:
  title: Lambert's Problem
  desc: 'Given two positions and a time of flight, solve for the orbit: the classic two-body boundary value problem and its multi-revolution, perturbed, and uncertain variants.'
  image: /logo.png
og:
  title: Lambert's Problem Explained | Term Definition
  description: Given two position vectors and a time of flight in a central gravitational field, solve for the orbit connecting the two points and the velocities at both ends. Covers Lambert's theorem, Gauss/Battin/Gooding/Thorne algorithms, multi-revolution solutions, perturbed versions, uncertain versions, and robust solvers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lambert's Problem Explained | Term Definition
  description: Given two position vectors and a time of flight in a central gravitational field, solve for the orbit connecting the two points and the velocities at both ends. Covers Lambert's theorem, Gauss/Battin/Gooding/Thorne algorithms, multi-revolution solutions, perturbed versions, uncertain versions, and robust solvers.
  image: /logo.png
permalink: /en/glossary/fundamentals/lamberts-problem/
aliases:
  - Multi-Revolution Lambert
  - Multi-Revolution Lambert Problem
  - multi-revolution Lambert
  - multiple-revolution Lambert
  - 多圈 Lambert
  - 多圈兰伯特
---

# Lambert's Problem

## Definition

Lambert's problem is one of the two classic problems of orbital mechanics (the other being the Kepler problem): in a central gravitational field, given an initial position vector $\vec r_1$, a final position vector $\vec r_2$, and a time of flight $\Delta t$, find the orbit connecting the two endpoints and the velocity vectors $\vec v_1$ and $\vec v_2$ at both ends. It is both a basic tool for initial orbit determination and a basic tool for transfer orbit (interception, rendezvous, reentry) design (Vallado 2022; Battin 1999)\cite{valladoFundamentalsAstrodynamicsApplications2022}.

Calling it the Gauss problem in the literature is often a misnomer. Euler first analyzed the problem in 1744; Lambert extended it to elliptical and hyperbolic orbits during 1761–1771; and Gauss proposed a solution method in 1801 to rediscover Ceres: what he solved was Lambert's problem, not an independent new problem (Vallado 2022, §7.6)\cite{valladoFundamentalsAstrodynamicsApplications2022}.

The two position vectors uniquely determine the orbit plane. Once the short-way or long-way choice ($t_m=\pm1$, corresponding to a transfer angle $\Delta\nu$ less than or greater than $180^\circ$) is specified, the two-body Lambert problem has a unique solution. When $\Delta\nu=180^\circ$, the plane is undetermined and the solution degenerates.

## Lambert's Theorem (Time-of-Flight Theorem)

The core conclusion Lambert obtained in his geometric study, stated as a theorem by Battin (Battin 1999, p. 276):

> The transfer time between two endpoints depends on only three quantities: the semimajor axis $a$, the sum of the distances from the two endpoints to the center of force $r_1+r_2$, and the chord length $c$ connecting the two endpoints. It is independent of the orbital shape (that is, the eccentricity).

Equivalently: once $r_1+r_2$, $c$, and $\Delta t$ are fixed, all feasible connecting orbits have the same semimajor axis. Different eccentricities correspond to different members of the same family of ellipses. This is the geometric reason why Lambert's problem can be solved by a single scalar equation (in $a$ or an equivalent variable). Lagrange gave the analytic form (Vallado 2022, Eq. 7-36)\cite{valladoFundamentalsAstrodynamicsApplications2022}:

$$
\Delta t=\sqrt{\frac{a^3}{\mu}}\big[\,2N\pi+\alpha_e-\sin\alpha_e \mp (\beta_e-\sin\beta_e)\,\big]
$$

where $N$ is the number of revolutions, $\sin(\alpha_e/2)=\sqrt{s/(2a)}$, $\sin(\beta_e/2)=\sqrt{(s-c)/(2a)}$, and the semiperimeter is $s=(r_1+r_2+c)/2$. The $\mp$ corresponds to short-way/long-way transfer.

## Minimum-Energy Solution and Unsolvable Condition

When the semimajor axis is smaller than a critical value, connecting the two endpoints is impossible. The critical value is given by the geometric condition that the two fictitious focus circles are just tangent (Vallado 2022, Eq. 7-37):

$$
a_{\min}=\frac{s}{2}=\frac{r_1+r_2+c}{4}
$$

This is the minimum-energy orbit (with the lowest specific mechanical energy $\varepsilon=-\mu/(2a)$), also called the fundamental ellipse. In engineering it gives a lower-bound reference for the $\Delta v$ of a two-impulse transfer, but it is usually not the solution of a fixed-time transfer.

## Algorithm Families

Solving Lambert's problem is equivalent to solving a transcendental equation in $a$ (or the universal variable $z$, $x=\cos(\Delta E/2)$, etc.). The main algorithm families are:

- Gauss's original method (1809): based on swept geometry and the triangle area ratio $y$, giving two independent equations in $y$ and $\Delta E$. Continued fractions are used to avoid trigonometric iteration. The original version applies only to ellipses; Bate-Mueller-White extended it to hyperbolas (Vallado 2022, §7.6.2).

- Minimum-energy method: first solve for the orbit corresponding to $a_{\min}$, then use Eq. (7-36) to back-calculate and calibrate $\Delta t$.

- Universal variable method (Battin-Vaughan 1984; Vallado Algorithm 58): uses the universal variable $z=\Delta E^2$ (positive for ellipses, negative for hyperbolas, zero for parabolas) to handle all three orbit types uniformly, avoiding branch decisions; it is the most commonly used modern implementation.

- Battin's method: solves elegantly with hypergeometric continued fractions and is robust for both short-way and long-way transfers and singular cases (Vallado 2022, §7.6.5).

- Gooding's method (1988, 1990): improved on Wagner's algorithm, has the best robustness, can handle multiple revolutions and near-$180^\circ$ cases, and is the default implementation in commercial tools such as AGI ODTK.

- Thorne series solution (2004): directly gives $\Delta t(a)$ in series form, avoiding the initial-value problem for iteration, and can be used for solution-space visualization (the source of Vallado 2022, Fig. 7-9).

## Multiple-Revolution Solutions

When the given $\Delta t$ is long enough for the transfer orbit to complete $N\ge1$ full revolutions before arriving at the endpoint, there exist $2N+1$ candidate solutions for each $N$ ($N$-revolution short-way + $N$-revolution long-way + 1 minimum-energy degenerate arc). Prussing (1992) and Shen-Tsiotras (2003) gave the structure of multiple-revolution solutions and the method for selecting the minimum $\Delta v$: at a fixed time, allowing more revolutions may reduce $\Delta v$, but one must screen the optimum among $2N_{\max}+1$ candidates. Shen-Tsiotras also proved that the fixed-endpoint transfer can be reduced to an auxiliary problem, from which the global optimum is read off a contour plot of $\Delta v$ versus separation angle and time of flight (Shen & Tsiotras 2003)\cite{shenOptimalTwoimpulseRendezvous2003}.

## Perturbed Lambert Problem

When the two-body assumption fails ($J_2$ Earth oblateness, third-body gravity, solar radiation pressure, etc.), Lambert's theorem fails and numerical methods must be used. The standard procedure is:

1. Use the two-body Lambert solution as an initial guess.
2. Numerically integrate to the final end under the full force model to obtain the position deviation $\delta\vec r_2$.
3. Use [differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/) or a [homotopy method](/en/glossary/dynamics/numerical-methods/homotopy-method/) to iteratively correct $\vec v_1$ until the final position meets the accuracy requirement.

This process is also called a perturbed Lambert arc. It is a basic tool in midcourse correction of cislunar transfers, multi-arc stitching, and intermediate arc computation in two-impulse cislunar transfers. The theoretically equivalent problems are the more general [two-point boundary value problem](/en/glossary/dynamics/numerical-methods/tpbvp/) and Cowell numerical integration (see [Cowell's Perturbation Method](/en/glossary/fundamentals/orbital-perturbations/)). Criscola et al. (2024) gave a direct solution of the perturbed Lambert problem using the theory of functional connections, bypassing iteration \cite{criscolaApplicationTheoryFunctional2024}. For a complete discussion of model hierarchy, convergence, and engineering usage, see the [Perturbed Lambert Problem](/en/glossary/dynamics/perturbation-models/perturbed-lambert-problem/).

## Uncertain Lambert Problem and Linear Variational Form

In practical missions, $\vec r_1$ and $\vec r_2$ (coming from radar/optical observations) both carry errors, so $\vec v_1$ and $\vec v_2$ are also random variables. Schumacher et al. (2015) formalized this as the Uncertain Lambert Problem (ULP)\cite{schumacherUncertainLambertProblem2015}:

- General nonlinear form: the mapping $\vec v_1=L(\vec r_1,\vec r_2)$ transforms the probability density of position into the probability density of velocity; the structure is described by Liouville's equation and is usually solved by Monte Carlo.

- Linear variational Lambert problem: first-order linearization near the nominal solution; the initial and final velocity variations and the initial and final position variations are explicitly related through the blocks $\Phi_{rr},\Phi_{rv},\Phi_{vr},\Phi_{vv}$ of the state transition matrix of the nominal orbit. Given the position covariance, the velocity covariance can be solved without iteration, equivalent to differential correction of weighted batch least squares (Schumacher et al. 2015)\cite{schumacherUncertainLambertProblem2015}.

- Higher-order methods: Armellin et al. used differential algebra (COSY-Infinity) to expand the solution into a Taylor series. Hall-Singla (2020) used a conjugate unscented transform to construct a higher-order sensitivity matrix, approximating the output distribution without differentiation \cite{hallHigherorderSensitivityMatrix2020}.

- Multi-revolution version (UMRLP): in the multiple-revolution case, the distribution of solutions is also affected by orbital dynamical boundary constraints, and the fraction $p_N$ of solutions in the $N$th revolution decays with $N$. Duan et al. (2025) used an adaptive polynomial chaos expansion to handle this constrained distribution \cite{duanAdaptivePolynomialChaos2025}.

Robust Lambert Solver (RLS): an engineering-grade implementation that needs no initial guess and converges stably for both single- and multiple-revolution cases, usually combining the advantages of Izzo's vectorized algorithm and Blanchard's algorithm \cite{izzoLambertsProblemExponential2006}. Within this term family, RLS, UMRLP, the full uncertain solution, and the revolution fraction $p_N$ are all treated as substructures and derived quantities of the ULP.

## Application Points

- Interception and rendezvous: the standard computation module for two-impulse transfer and fixed-time interception.

- Initial orbit determination: infer the orbit from positions at two epochs (such as radar three-station localization or two position vectors).

- Midcourse correction: use the perturbed Lambert solution as a reference to determine midcourse impulse vectors (see [Multi-Impulse Maneuvers](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/), [Two-Impulse Orbit Transfer](/en/glossary/dynamics/foundations/cislunar-transfer-design-elements/)).

- Lambert guidance: embed the Lambert solution into real-time closed-loop guidance; see [Lambert Guidance Routine](/en/glossary/dynamics/relative-guidance-control/lambert-guidance-routine/).

## Related Concepts

- [Lambert Guidance Routine](/en/glossary/dynamics/relative-guidance-control/lambert-guidance-routine/)

- [Three-Body Lambert Problem](/en/glossary/dynamics/libration-point-orbits/three-body-lambert-problem/)

- [Perturbed Lambert Problem](/en/glossary/dynamics/perturbation-models/perturbed-lambert-problem/)

- [Two-Point Boundary Value Problem](/en/glossary/dynamics/numerical-methods/tpbvp/)

- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)

- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/)

- [Universal Variable Method](/en/glossary/dynamics/foundations/universal-variable-method/)

- [Cowell's Perturbation Method](/en/glossary/fundamentals/orbital-perturbations/)

## References

- Battin, 1999, An Introduction to the Mathematics and Methods of Astrodynamics (modern statement of Lambert's theorem, hypergeometric continued-fraction algorithm)
