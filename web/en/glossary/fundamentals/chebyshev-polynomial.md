---
permalink: /en/glossary/fundamentals/chebyshev-polynomial/
title: Chebyshev Polynomial
description: An orthogonal polynomial family defined on $[-1,1]$ by the recurrence $T_{n+1}(x) = 2xT_n(x) - T_{n-1}(x)$. Highly favored in astrodynamics because it nearly attains the minimax optimal approximation. JPL stores planetary ephemerides in blocks of Chebyshev coefficients (for example, the Moon in 4-day coefficient blocks), and trajectory design uses them to represent position and velocity components of periodic orbits as smooth differentiable boundary constraints.
keywords: Chebyshev polynomial, Chebyshev polynomial, orthogonal polynomials, JPL ephemeris, DE405, orbit approximation, planetary ephemeris, minimax approximation, Clenshaw recurrence, astrodynamics
---

# Chebyshev Polynomial

## Definition

The Chebyshev polynomials of the first kind $T_n(x)$ are defined on $x \in [-1, 1]$ by the recurrence (Abramowitz and Stegun 1964, Ch. 22):

$$
T_0(x) = 1, \qquad T_1(x) = x, \qquad T_{n+1}(x) = 2x\,T_n(x) - T_{n-1}(x), \quad n \ge 1
$$

An equivalent definition is $T_n(x) = \cos(n \arccos x)$. They are orthogonal with respect to the weight function $w(x) = 1/\sqrt{1-x^2}$:

$$
\int_{-1}^{1} \frac{T_m(x) T_n(x)}{\sqrt{1-x^2}} \, dx = \begin{cases} 0, & m \neq n \\ \pi, & m = n = 0 \\ \pi/2, & m = n \neq 0 \end{cases}
$$

The second kind $U_n(x)$ satisfies $U_n(\cos\theta) = \sin((n+1)\theta)/\sin\theta$, but astrodynamics applications almost exclusively use the first kind.

Core property: among all monic polynomials of degree $n$ on $[-1, 1]$, the scaled $2^{1-n}T_n(x)$ has the smallest maximum absolute value, namely the minimax property. This makes Chebyshev approximation nearly attain the theoretical optimum while remaining far easier to compute.

## Evaluation

The derivative recurrence uses the second kind: $T_n'(x) = n U_{n-1}(x)$. Numerical evaluation uses Clenshaw's recurrence: it computes $\sum a_n T_n(x)$ in $O(N)$ operations with excellent numerical stability and without explicitly evaluating each $T_n$ (Press et al. 1992, Sec. 5.8).

## JPL Ephemeris Storage

The practical importance of Chebyshev polynomials in astrodynamics comes from JPL's planetary and lunar ephemerides (DE/LE series). After numerically integrating the solar system equations of motion (variable-step Adams-type integrators), JPL fits planetary position and velocity data over time segments with Chebyshev polynomials and stores only the coefficients\cite{valladoFundamentalsAstrodynamicsApplications2022}.

For DE-245 and DE-405, the segment spans are arranged as:

- Moon: 4 days

- Mercury and Earth-Moon libration: 8 days

- Venus, Earth, Sun: 16 days

- Other planets: 32 days

To obtain a planet's position at time $t$, the user only needs to locate the correct coefficient set, map $t$ to $\tau \in [-1,1]$, and evaluate the Chebyshev sum. This representation is compact (a few hundred coefficients per body per segment, far fewer than the original discrete position table), differentiable (velocity and acceleration via the $T_n'$ and $T_n''$ recurrences), and high precision (sub-meter for the Moon, sub-$200$ m for the Sun).

## Orbit Approximation and Boundary Constraints

In trajectory design, Chebyshev polynomials are used to represent the position and velocity components of a reference orbit (such as an orbit parked in LEO or DRO) as smooth differentiable functions of time. In this way, the boundary conditions of the transfer arc become algebraic constraints on a finite number of Chebyshev coefficients; compared with point-by-point enforcement of constraints, the size of the optimization problem is greatly reduced\cite{gomezDynamicsMissionDesign2001Vol1}.

The same method is used to fit quasi-periodic invariant tori: a torus is a smooth surface parameterized by angles, and the Chebyshev expansion of the embedding function converges exponentially with the number of terms, allowing high-dimensional dynamical structures to be stored and evaluated efficiently.

## Comparison of the First and Second Kinds

| Property | $T_n$ (first kind) | $U_n$ (second kind) |
|---|---|---|
| Definition | $T_n(\cos\theta) = \cos(n\theta)$ | $U_n(\cos\theta) = \frac{\sin((n+1)\theta)}{\sin\theta}$ |
| Weight function | $1/\sqrt{1-x^2}$ | $\sqrt{1-x^2}$ |
| Derivative relation | $T_n' = n U_{n-1}$ | None |
| Main use | Approximation theory, ephemeris storage | Numerical analysis (Gauss-Chebyshev quadrature) |

## Related Concepts

- [State Transition Matrix (STM)](/en/glossary/fundamentals/stm/)

- [Direct Collocation and Numerical Optimal Control Methods](/en/glossary/dynamics/optimal-control/hermite-simpson-method/)

- [Shape-Based Method](/en/glossary/dynamics/optimal-control/shape-based-method/)

## References

- Abramowitz and Stegun, 1964, *Handbook of Mathematical Functions*, Ch. 22 (Chebyshev polynomials: recurrence, orthogonality, minimax property)

- Standish, 1990, *The Observational Basis for JPL's DE 200, the Planetary Ephemerides of the Astronomical Almanac*, Astron. Astrophys. 233:252–271 (Chebyshev coefficient fitting procedure for JPL ephemerides)

- Press et al., 1992, *Numerical Recipes in C*, Sec. 5.8 (Clenshaw recurrence for Chebyshev evaluation)
