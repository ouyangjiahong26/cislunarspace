---
title: Gooding's Method and Orbital BVP Numerical Solvers
description: "This entry provides a combined discussion of several numerical solvers for two-point boundary value problems (BVP) commonly used in cislunar missions: Gooding's (1990) Lambert algorithm and Gooding's (1996) three-line-of-sight initial orbit determination scheme, high-order iterations for solving the time-of-flight equation (Householder third order, Powell hybrid, secant/two-point method), the quasilinearization method for solving nonlinear TPBVPs (including a continuation framework), and a damped bisection correction method dedicated to libration-point orbit stationkeeping. It presents the positioning of Gooding's algorithm among modern Lambert solvers, algorithmic trade-offs in root iteration of the time-of-flight equation, the second-order convergence advantage of quasilinearization over differential correction, and the robustness of damped bisection in the strongly nonlinear phase space of halo orbits."
keywords: Gooding method, Gooding scheme, Lambert solver, Householder method, Powell hybrid algorithm, two-point iteration method, secant method, quasilinearization, damped bisection correction, two-point boundary value problem, initial orbit determination
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-19
wechatShare:
  title: Gooding's Method and Orbital BVP Numerical Solvers
  desc: Gooding's Lambert algorithm, Gooding's three-line-of-sight IOD, Householder/Powell/two-point root iteration, quasilinearization, and damped bisection correction.
  image: /logo.png
og:
  title: Gooding's Method and Numerical Solvers for Orbital Boundary Value Problems Explained | Term Definition
  description: "This entry provides a combined discussion of Gooding's Lambert algorithm, Gooding's three-line-of-sight initial orbit determination scheme, Householder/Powell/two-point iterative root solving, quasilinearization, and damped bisection correction for halo orbit stationkeeping. It presents the positioning, convergence, and applicable scenarios of each method."
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Gooding's Method and Numerical Solvers for Orbital Boundary Value Problems Explained | Term Definition
  description: "This entry provides a combined discussion of Gooding's Lambert algorithm, Gooding's three-line-of-sight initial orbit determination scheme, Householder/Powell/two-point iterative root solving, quasilinearization, and damped bisection correction for halo orbit stationkeeping."
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/goodings-method/
aliases:
  - Gooding's algorithm
---

# Gooding's Method and Numerical Solvers for Orbital Boundary Value Problems

## Definition

Cislunar missions frequently involve two-point boundary value problems (TPBVP) in which both endpoint states and intermediate dynamics are known and the control or orbit is sought: Lambert's problem, initial orbit determination, libration-point orbit stationkeeping maneuver targeting, etc. This entry provides a combined collection of the numerical solvers commonly used for such problems: the Gooding family (Lambert algorithm + three-line-of-sight initial orbit determination), single-variable root iteration methods (Householder, Powell hybrid, secant/two-point method), the quasilinearization method for nonlinear TPBVP, and a damped bisection correction method dedicated to halo orbit stationkeeping.

## Two Different Methods of Gooding

Gooding (1990) Lambert algorithm. One of the most widely used modern Lambert solvers, providing an efficient and stable algorithm that, given $\boldsymbol{r}_1, \boldsymbol{r}_2, t_f$, computes $\boldsymbol{v}_1$\cite{goodingProcedureSolutionLamberts1990}. The algorithm uses the Lagrangian form of the time-of-flight equation (a function of semimajor axis or equivalent variables), combining hypergeometric functions with a highly efficient initial guess (covering multi-revolution, short/long way, elliptic/parabolic/hyperbolic branches); its numerical performance and robustness are superior to Gauss's original method\cite{valladoFundamentalsAstrodynamicsApplications2022}, and Battin's 1999 textbook systematically discusses this\cite{battinIntroductionMathematicsMethods1999}. Most modern Lambert implementations use Gooding's algorithm as the benchmark.

Gooding (1996) three-line-of-sight initial orbit determination (IOD) scheme\cite{goodingNewProcedureSolution1997}. Unlike the Lambert algorithm, this is a method for determining an orbit from observations of three line-of-sight directions. In the minimal case, only three directional observations $\hat{\boldsymbol{\rho}}_1, \hat{\boldsymbol{\rho}}_2, \hat{\boldsymbol{\rho}}_3$ are needed; the scheme reduces IOD to repeatedly solving a Lambert problem (given two endpoint ranges + time, find velocities), iterating to a consistent orbit. The form is concise, computation is efficient, and it generalizes naturally to multiple observations.

When reading Gooding's papers, first confirm which method is meant: 1990 is the Lambert solver, 1996 is the IOD scheme.

## Root Iteration for the Time-of-Flight Equation

The Lambert problem ultimately reduces to finding the root of a scalar equation (the time-of-flight equation). Commonly used single-variable iterative methods are:

Householder method. A high-order iterative method; the $p$-th order Householder method uses derivatives of $f$ up to order $p$ and has convergence order $p+1$. Third-order Householder ($\mathcal{O}(4)$ convergence) is commonly used in Lambert problems and reaches machine precision in a few iterations. The cost is computing $f', f'', f'''$ each iteration, which is not cheap for complex time-of-flight functions.

Powell's hybrid method. Mixes Newton's method with secant ideas: uses more robust step limiting far from the root and switches to fast Newton convergence near the root. Powell's 1970 original was for nonlinear systems of equations\cite{powellHybridMethodNonlinear1970}. It is often cited when performing correction iterations after each successful integration step in a continuation method; this idea is used in lunar low-thrust transfers\cite{yoonMinimumfuelLowthrustTrajectories2023}.

Two-point iteration method (secant method). Using estimates of departure flight-path angle and flight time from the previous two iterations, construct the secant

$$
\gamma_{n+1} = \gamma_n - (\gamma_n - \gamma_{n-1})\frac{t_n - t_f}{t_n - t_{n-1}},
$$

Each step requires only one function evaluation (no derivative), and the implementation is simple. Nelson & Zarchan (1992) applied this idea to the Lambert problem, changing the iteration variable from semimajor axis to departure angle (flight-path angle), because the second derivative of flight time with respect to the departure angle is small, so the secant method performs well\cite{nelsonAlternativeApproachSolution1992}. Typical examples reach 8 significant digits of accuracy in a few iterations.

Trade-offs. Householder converges fast but needs high-order derivatives. Newton (second order) is a compromise. Secant/two-point requires only function values but has convergence order $\approx 1.618$. In the Lambert problem the time-of-flight function behaves well, and in engineering Gooding's algorithm + built-in switching multi-revolution handling usually beats using any of the above methods raw.

## Quasilinearization Method

Quasilinearization transforms a nonlinear TPBVP into a sequence of linear TPBVPs solved iteratively. Given the nonlinear equation $\dot{\boldsymbol{x}}=\boldsymbol{f}(\boldsymbol{x},\boldsymbol{u},t)$ and boundary conditions, expand linearly at the current guess $(\bar{\boldsymbol{x}}, \bar{\boldsymbol{u}})$

$$
\delta\dot{\boldsymbol{x}} = \boldsymbol{A}(t)\delta\boldsymbol{x} + \boldsymbol{B}(t)\delta\boldsymbol{u},\qquad \boldsymbol{A}=\partial\boldsymbol{f}/\partial\boldsymbol{x}\big|_{\bar{\boldsymbol{x}},\bar{\boldsymbol{u}}},\ \ \boldsymbol{B}=\partial\boldsymbol{f}/\partial\boldsymbol{u}\big|_{\bar{\boldsymbol{x}},\bar{\boldsymbol{u}}}。
$$

Solve the linear TPBVP for $\delta\boldsymbol{x},\delta\boldsymbol{u}$, update $\bar{\boldsymbol{x}}\leftarrow\bar{\boldsymbol{x}}+\delta\boldsymbol{x}$, and repeat. Compared with first-order differential correction, quasilinearization accounts for second-order terms in the update, has second-order convergence and higher accuracy after convergence, and is suitable for onboard autonomous guidance scenarios; autonomous guidance of cislunar low-energy transfers is an example\cite{wangLowenergyEarthMoon2024}. The cost is constructing and solving a linear TPBVP at each step (usually with [multiple shooting](/en/glossary/dynamics/numerical-methods/differential-correction/) or the [state transition matrix](/en/glossary/dynamics/numerical-methods/variational-equations/)).

## Damped Bisection Correction

In maneuver targeting for libration-point orbit stationkeeping, standard differential correction (based on the first-order STM) easily diverges in the strongly nonlinear phase space near halo orbits, or converges to solutions requiring excessively large $\Delta V$. The damped bisection correction method is a robust fallback strategy proposed by Folta et al. in 2010: when the iteration enters a wrong region (integration reaches the time limit without satisfying the constraint), it automatically halves the velocity correction and steps back, gradually reducing the correction step size until the iteration escapes the wrong region and finds a solution satisfying the terminal condition.

Algorithm flow:

1. Integrate once with the current correction $\delta\boldsymbol{v}$.
2. If the terminal condition is reached (target hit), accept.
3. If the time limit is exceeded without a hit, set $\delta\boldsymbol{v}\leftarrow\delta\boldsymbol{v}/2$ and backtrack and retry.
4. If the step size shrinks to the lower bound without success, report failure.

The cost is slower convergence (degenerating to bisection search in the worst case), but it is extremely robust to initial guesses and strong nonlinearity, and is a commonly used engineering fallback for long-term halo/NRHO stationkeeping missions.

## Application Notes

- Choose Gooding for Lambert solvers. In modern implementations, Gooding's algorithm is the de facto standard. Writing one's own Newton/Householder root solver is justified only when special handling (such as multi-revolution, uncertain Lambert) is needed.
- Quasilinearization vs differential correction. Switch to quasilinearization when convergence is slow or accuracy requirements are high. First-order differential correction is sufficient for routine orbit correction.
- Damped bisection as fallback. In the strongly nonlinear halo region, using damped bisection as a backup first can significantly improve the success rate of onboard algorithms.
- Data conditions for initial orbit determination. The Gooding 1996 scheme requires appropriately spaced observation times of line-of-sight directions and a sufficiently long arc. Too short an arc leads to ill-conditioning.
- Three-body Lambert. The two-body Lambert solvers above only provide initial guesses in CR3BP and need refinement with [multiple shooting](/en/glossary/dynamics/numerical-methods/differential-correction/) or [HDDP](/en/glossary/dynamics/optimal-control/hddp/).

## Related Concepts

- [Lambert's Problem](/en/glossary/fundamentals/lamberts-problem/)
- [Variational Equations and State Transition Matrix](/en/glossary/dynamics/numerical-methods/variational-equations/)
- [Direct Collocation / Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Differential Dynamic Programming (DDP/iLQR/HDDP)](/en/glossary/dynamics/optimal-control/hddp/)
- [Co-state Variables](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Time-Optimal Transfer](/en/glossary/dynamics/optimal-control/fuel-optimal/)

## References

- Folta, D., et al., 2010, Damped bisection correction applied to libration-point orbit stationkeeping, bibliographic details to be completed.
