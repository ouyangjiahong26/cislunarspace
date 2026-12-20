---
permalink: /en/glossary/fundamentals/rk/
title: Runge-Kutta Method
description: 'A family of single-step numerical integration methods for solving initial value problems of ordinary differential equations: self-starting, requiring no history states, and a basic tool for orbit propagation. Covers classical RK4 formulas, embedded Runge-Kutta (Fehlberg, Dormand-Prince) step-size control, higher-order RK7/8 variants, local truncation error and order analysis, and comparison with multistep methods.'
keywords: Runge-Kutta method, Runge-Kutta, RK4, RK7/8, Runge-Kutta-Fehlberg, Dormand-Prince, single-step method, numerical integration of ordinary differential equations, embedded Runge-Kutta, local truncation error, step-size control, orbit propagation, astrodynamics
---

# Runge-Kutta Method

## Definition

The Runge-Kutta method was proposed by Carl Runge (1856–1927) in 1895 and refined by Wilhelm Kutta (1867–1944) in 1901. It is a family of single-step integration methods for solving initial value problems of ordinary differential equations $\dot{y} = f(t, y)$, $y(t_0) = y_0$. The defining feature of a single-step method is that advancing from $y_n$ to $y_{n+1}$ uses only the state at time $t_n$ and never refers to historical values at $t_{n-1}, t_{n-2}, \dots$. This gives the Runge-Kutta method two decisive advantages: it is self-starting (no boot-strap startup is needed) and it naturally supports variable step sizes \cite{valladoFundamentalsAstrodynamicsApplications2022}.

The core idea is not to compute high-order derivatives of the Taylor series analytically, but to select several trial points in the interval $[t_n, t_n+h]$, evaluate function slopes, and take a weighted average, thus replacing the derivation of high-order derivatives with multiple evaluations of the ODE right-hand side $f(t,y)$.

## Classical RK4

For the first-order system $\dot{y} = f(t, y)$, the classical fourth-order formula (RK4) is \cite{valladoFundamentalsAstrodynamicsApplications2022}:

$$
\begin{aligned}
k_1 &= h f(t_n, y_n) \\
k_2 &= h f(t_n + \tfrac{h}{2}, y_n + \tfrac{1}{2} k_1) \\
k_3 &= h f(t_n + \tfrac{h}{2}, y_n + \tfrac{1}{2} k_2) \\
k_4 &= h f(t_n + h, y_n + k_3) \\
y_{n+1} &= y_n + \tfrac{1}{6}(k_1 + 2k_2 + 2k_3 + k_4) + O(h^5)
\end{aligned}
$$

The method is called fourth order because its Taylor series in the initial value $y_n$ matches up to the $h^4$ term: the local accuracy is fourth order, the local truncation error is $O(h^5)$, and the global error is $O(h^4)$ (Berry 2004). Each step requires four function evaluations, that is, four force model calls, which is the computational bottleneck in orbit propagation.

For satellite orbit problems, the state is $y = [\vec{r}; \vec{v}]$ and $f(t, y) = [\vec{v}; \vec{a}(\vec{r}, \vec{v}, t)]$, where $\vec{a}$ is the total acceleration from the force model \cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Embedded Runge-Kutta and Variable Step-Size Control

Fixed step sizes are wasteful: a spacecraft moves slowly at apogee, where the step size can be large. At perigee the speed is high, requiring a small step size. The solution is embedded Runge-Kutta: within each step, two approximations of different orders are computed from the same set of stage evaluations, and their difference directly gives an estimate of the local truncation error.

A classical embedded pair is Runge-Kutta-Fehlberg (Fehlberg 1968, 1969): a six-stage scheme that simultaneously gives fourth- and fifth-order approximations (abbreviated RK45, six stages in total). The difference $\|y_5 - y_4\|$ is compared with a user-specified tolerance $\varepsilon$. If the tolerance is exceeded, the step is rejected and $h$ is reduced; if it is far below the tolerance, $h$ is enlarged, keeping the error uniform throughout the integration.

Another widely used embedded pair is the Dormand-Prince pair (DOPRI5/4, seven stages), the default integrator of MATLAB `ode45`. Its coefficients are carefully chosen so that the fifth-order formula is used as the physical solution (local extrapolation), giving better accuracy for the same number of stages (Dormand and Prince 1980).

## Higher-Order Runge-Kutta and RK7/8

Higher-order RK methods trade more stages for smaller truncation error. The RK7/8 integrator (seventh-order integration, eighth-order error control) is commonly used in high-precision astrodynamics software: generating HPOP reference ephemerides uses RK7/8 with a 10-second step size and a relative tolerance of $10^{-15}$ \cite{valladoFundamentalsAstrodynamicsApplications2022}. The cost is more force model evaluations per step, so the efficiency crossover with lower-order methods depends on the step size the problem can tolerate.

Fehlberg (1968, 1969) and Der (1995) give coefficient tables up to order 12.

## Local Truncation Error and Order

The local truncation error (LTE) is the error produced in a single step when a given numerical scheme advances $h$ from the exact solution $y(t_n)$. For a method of order $p$, the LTE is $= O(h^{p+1})$. The global error, after accumulating over $N \propto 1/h$ steps, is $O(h^p)$.

By convention (Berry 2004): when a method is called order $p$, its local accuracy is order $p$, its global accuracy is order $p-1$, its local error is order $p+1$, and its global error is order $p$. Accordingly, RK4 has local accuracy of order 4, global accuracy of order 3, local error $O(h^5)$, and global error $O(h^4)$.

## Application in Orbital Dynamics

In orbit propagation, the integration step size is tied to the highest frequency in the force model (usually the orbital frequency). A rule of thumb is about 100 steps per revolution for moderate-accuracy propagation \cite{valladoFundamentalsAstrodynamicsApplications2022}. LEO uses step sizes of about 10–60 seconds, GEO about several minutes, and cislunar CR3BP trajectories about 60–120 seconds.

The Runge-Kutta method is preferred for eccentric orbits with thrust or drag: variable step sizes are natural, and it does not rely on equally spaced historical values. For near-circular orbits without thrust, multistep methods (Gauss-Jackson, Adams-Bashforth-Moulton) are usually more efficient, and can be an order of magnitude faster for LEO orbits (Herrick 1972).

## Comparison of Single-Step and Multistep Methods

| Property | Single-step method (RK) | Multistep method (Adams, Cowell) |
|---|---|---|
| Self-starting | Yes | No (a startup procedure must generate back values) |
| Function evaluations per step | $s$ stages (e.g., 4 for RK4) | 1–2 (predictor plus corrector) |
| Variable step size | Natural | Difficult (back values and difference tables must be recomputed) |
| Storage | Low (only the current state) | Must store back values and accumulated differences |
| Applicable scenarios | High eccentricity, thrust, drag | Near-circular orbits, long arcs |

## Related Concepts

- [Multistep Integrators (Adams-Cowell, Gauss-Jackson)](/en/glossary/dynamics/numerical-methods/adams-cowell-integrator/)

- [Direct Collocation and Numerical Optimal Control](/en/glossary/dynamics/optimal-control/hermite-simpson-method/)

- [State Transition Matrix (STM)](/en/glossary/fundamentals/stm/)

- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

## References

- Fehlberg, 1968, *Classical Fifth-, Sixth-, Seventh-, and Eighth-Order Runge-Kutta Formulas with Stepsize Control*, NASA TR-R-287

- Fehlberg, 1969, *Low-Order Classical Runge-Kutta Formulas with Stepsize Control*, NASA TR-R-315

- Dormand and Prince, 1980, *A family of embedded Runge-Kutta formulae*, J. Comput. Appl. Math. 6:19–26

- Der, 1995, *Runge-Kutta Integration Methods for Trajectory Propagation Revisited*, AAS 95-420

- Berry, 2004, cited in Vallado 2022 (naming convention for the order of numerical integration)

- Herrick, 1972, *Astrodynamics*, Vol. 2 (efficiency comparison of Gauss-Jackson and RK4 on near-circular LEO orbits: Gauss-Jackson is about an order of magnitude faster)
