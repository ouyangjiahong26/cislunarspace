---
permalink: /en/glossary/dynamics/numerical-methods/adams-cowell-integrator/
title: Multistep Integrator
description: A family of high-accuracy numerical orbit integration methods that predict and correct using historical function values. Covers Adams-Bashforth (predictor) + Adams-Moulton (corrector) integration of first-order systems, Cowell / Störmer-Cowell / Gauss-Jackson direct integration of second-order equations of motion, and the Krogh-Shampine-Gordon (KSG) variable-step divided-difference approach.
keywords: multistep integrator, Adams-Bashforth, Adams-Moulton, Gauss-Jackson, Störmer-Cowell, KSG integrator, Krogh-Shampine-Gordon, predictor-corrector method, second-order integration, orbit propagation, numerical integration, astrodynamics
---

# Multistep Integrator

> Author of this article: 天疆说
>
> Site URL: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

Multistep integrators use the state at the current time plus the history of function values already computed at several previous steps (back values) to advance the solution from $t_n$ to $t_{n+1}$\cite{shampineComputerSolutionOrdinary1975,mauryCowellTypeNumerical1969}. This differs from single-step methods (such as Runge-Kutta) that use only the state at $t_n$. Multistep methods usually work as predictor-corrector pairs: the predictor formula gives an initial estimate $y_{n+1}^p$, and the corrector formula refines the solution using the function value at the predicted state; for the derivation see Sections 8.5–8.6\cite{valladoFundamentalsAstrodynamicsApplications2022,herrickAstrodynamicsVol21972}.

Because historical estimates are reused, a multistep method requires only 1–2 force-model evaluations per step, far fewer than the $s$ stages of Runge-Kutta. The cost is that it cannot start by itself, requires storing back-value history and accumulated differences, and has more complex variable-step control.

In astrodynamics, multistep methods fall into two main routes according to the equations being solved:

- Single integration method (first-order ODE): Adams-Bashforth (predictor) + Adams-Moulton (corrector).

- Double integration method (second-order ODE, such as $\ddot{\vec{r}} = \vec{a}(\vec{r}, \vec{v}, t)$): Störmer (predictor) + Cowell (corrector), and its summed form Gauss-Jackson.
The Cowell formula does not refer to a specific integrator but to the practice of directly integrating second-order equations of motion and eliminating intermediate velocity variables: in 1909 Philip Cowell used this method to predict the return of Halley's comet\cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Adams-Bashforth-Moulton (Single Integration)

For $\dot{y} = f(t, y)$, the Adams-Bashforth predictor fits an interpolation polynomial to previous historical estimates of $f$ and integrates it forward. The Adams-Moulton corrector fits a polynomial that includes the predicted point; see Section 8.5.2\cite{valladoFundamentalsAstrodynamicsApplications2022}.
4th-order predictor (Adams-Bashforth ordinate form):
$$
y_{n+1}^p = y_n + \frac{h}{24}\{55\dot{y}_n - 59\dot{y}_{n-1} + 37\dot{y}_{n-2} - 9\dot{y}_{n-3}\}
$$
4th-order corrector (Adams-Moulton ordinate form):
$$
y_{n+1} = y_n + \frac{h}{24}\{9\dot{y}_{n+1}^p + 19\dot{y}_n - 5\dot{y}_{n-1} + \dot{y}_{n-2}\}
$$
Higher-order variants (8th order and 12th order) are commonly used in operational software; see the coefficient tables given by Maury and Segal in 1969.

## Cowell / Störmer-Cowell / Gauss-Jackson (Double Integration)

The Cowell formula directly integrates $\ddot{\vec{r}} = \vec{a}$. The Störmer predictor estimates the position, and the Cowell corrector refines it. For near-circular orbit problems with no velocity dependence and no conservative forces, the intermediate velocity calculation is skipped entirely.

Gauss-Jackson is the fixed-step summed-ordinate form of Störmer-Cowell and is the main workhorse for long-arc orbit ephemeris generation. It uses first- and second-order summed back-value differences $\vec{S}_n^{\text{I}}$ and $\vec{S}_n^{\text{II}}$ to suppress round-off error. Herrick pointed out in 1972 that for near-circular LEO orbits Gauss-Jackson is about an order of magnitude faster than RK4. Predictor formula (Gauss summed ordinate, order $j$):
$$
\dot{\vec{r}}_{n+1}^p = h\left\{\alpha_{So}\vec{S}_n^{\text{II}} + \alpha_{S1}\vec{S}_n^{\text{I}} + \sum_{i=0}^{j}\beta_{Si}\ddot{\vec{r}}_{n-i}\right\}
$$
Corrector formula (Jackson summed ordinate, order $j$):
$$
\vec{r}_{n+1} = h\left\{\alpha_{So}\vec{S}_{n+1}^{\text{II}} + (\alpha_{So}+\alpha_{S1})\vec{S}_{n+1}^{\text{I}} + \sum_{i=0}^{j}\beta_{Ci}\ddot{\vec{r}}_{n+1-i}\right\}
$$
Coefficient tables are given in Table 8-1\cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Krogh-Shampine-Gordon (KSG) and Variable-Step Multistep Methods

KSG integrators were proposed by Krogh in 1974 and by Shampine and Gordon in 1975; they replace fixed-step back-value differences with divided differences to achieve natural variable-step control within a multistep framework\cite{kroghChangingStepsizeIntegration1974}. It is a non-summed, variable-step, self-starting integrator, especially suitable for orbits with large eccentricity, and avoids the step-size waste of Gauss-Jackson near apogee. It has been applied in cislunar cataloging orbit determination, using a 60-second step to integrate the three-body dynamics model\cite{ChenYanLingDiYueKongJianBianMuXiTongGuanCeTiZhiYanJiu2025}.

Vallado\cite{valladoFundamentalsAstrodynamicsApplications2022} points out that Shampine-Gordon, as well as the more recent implementation by Berry and Healy in 2004, deserves further attention as an alternative to Adams-Bashforth-Moulton.

## Starting Multistep Methods

Multistep methods require $j$ back values before they can start. Common startup strategies are given in Section 8.5.1\cite{valladoFundamentalsAstrodynamicsApplications2022}:

- Use a Runge-Kutta method of matching order to generate the first $j$ values (for example, 8th-order RK paired with 8th-order Gauss-Jackson).

- Use an iterative startup procedure to shift the multistep formula and correct the back-value points.

- Use a lower-order method with a smaller step size.
Key requirement: the error of the startup method must not exceed the error of the multistep method itself; see the discussion by Maury and Segal in 1969.

## Time-Regularized Cowell (s Integration)

For highly eccentric orbits, regularization removes the $1/r$ singularity and automatically reduces the step size near periapsis. The time-regularized Cowell method (also called s integration) replaces $t$ with an auxiliary variable $s$ through the generalized Sundman transformation $dt = c r^n ds$; see Eq. 8-9\cite{valladoFundamentalsAstrodynamicsApplications2022}. When $n=1$, $s$ is the eccentric anomaly; when $n=2$, $s$ is the true anomaly. The cost is solving a seventh-order differential equation and interpolating the result back to equal time intervals.

## Integrator Selection Guide

| Orbit Type | Recommended Integrator | Step-Size Strategy |
|---|---|---|
| Near-circular LEO | Gauss-Jackson (8th order) | Fixed step, ~60 s |
| Near-circular GEO/HEO | Gauss-Jackson or Adams-Bashforth-Moulton | Fixed step, ~5–10 min |
| High eccentricity ($e > 0.5$) | Runge-Kutta-Fehlberg or KSG | Variable step |
| Thrust arcs | Runge-Kutta (moderate order) | Variable step |
| Cislunar CR3BP | RK7/8 or KSG | ~60–120 s |

## Related Concepts

- [Runge-Kutta](/glossary/fundamentals/rk/)

- [Direct Collocation and Numerical Methods for Optimal Control](/glossary/dynamics/optimal-control/hermite-simpson-method/)

- [Differential Correction](/glossary/dynamics/numerical-methods/differential-correction/)

- [Circular Restricted Three-Body Problem (CR3BP)](/glossary/dynamics/libration-point-orbits/cr3bp/)

## References

- Berry and Healy, 2003, *Comparison of Accuracy Assessment Techniques for Numerical Integration*, Advances in the Astronautical Sciences, 114: 1003–1016, detailed Gauss-Jackson implementation and error analysis

- Berry, 2004, personal communication, cited in Vallado 2022, covering Störmer-Cowell and Krogh variable-step implementations, bibliographic details to be completed
