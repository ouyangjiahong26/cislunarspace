---
title: Lagrange Coefficients
description: 'The pairs of coefficients $(f,g,\dot f,\dot g)$ that linearly relate the positions and velocities at two epochs in the two-body problem: $\vec r=f\vec r_0+g\vec v_0$, $\vec v=\dot f\vec r_0+\dot g\vec v_0$. This article covers the identity $f\dot g-\dot f g\equiv 1$, closed forms in different independent variables such as true anomaly difference, eccentric anomaly difference, parabolic anomaly, hyperbolic anomaly, and universal variable, Taylor series expansions (used in initial orbit determination), and their roles in two-body propagation, Lambert''s problem, and initial orbit determination.'
keywords: Lagrange Coefficients, Lagrange coefficients, f and g functions, f and g functions, two-body propagation, universal variable, initial orbit determination, Lambert problem
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Lagrange Coefficients (Lagrange Coefficients)
  desc: 'The linear map $(f,g,\dot f,\dot g)$ between states at two epochs in the two-body problem: it satisfies the identity $f\dot g-\dot f g\equiv 1$.'
  image: /logo.png
og:
  title: 'Lagrange Coefficients Explained | f and g Functions in the Two-Body Problem'
  description: 'The pairs of coefficients $(f,g,\dot f,\dot g)$ that linearly relate the positions and velocities at two epochs in the two-body problem. Covers the identity $f\dot g-\dot f g\equiv 1$, closed forms in true/eccentric anomaly difference, parabolic, hyperbolic, and universal variable, Taylor expansions, and applications in two-body propagation, Lambert''s problem, and initial orbit determination.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 'Lagrange Coefficients Explained | f and g Functions in the Two-Body Problem'
  description: 'The pairs of coefficients $(f,g,\dot f,\dot g)$ that linearly relate the positions and velocities at two epochs in the two-body problem. Covers the identity $f\dot g-\dot f g\equiv 1$, closed forms in true/eccentric anomaly difference, parabolic, hyperbolic, and universal variables, Taylor expansions, and applications in two-body propagation, Lambert''s problem, and initial orbit determination.'
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/lagrange-coefficients/
---

# Lagrange Coefficients

## Definition

In the two-body problem, the position and velocity at any time $t$ can be written as a linear combination of the position $\vec r_0$ and velocity $\vec v_0$ at the initial time $t_0$\cite{valladoFundamentalsAstrodynamicsApplications2022}; see §2.5 of Vallado 2022, and also Battin 1999:

$$
\vec r(t) = f\,\vec r_0 + g\,\vec v_0,\qquad \vec v(t) = \dot f\,\vec r_0 + \dot g\,\vec v_0.
$$

The four coefficients $f, g, \dot f, \dot g$ are called the Lagrange coefficients or the f and g functions\cite{battinIntroductionMathematicsMethods1999}. Lagrange introduced this form in the 18th century for the study of lunar motion. It expresses the propagation from one state to another in a central gravitational field (the Kepler problem) in a linearized way, and is a fundamental building block for two-body propagation, initial orbit determination, and solving [Lambert's problem](/en/glossary/fundamentals/lamberts-problem/)\cite{bateFundamentalsAstrodynamics1971}.

## Fundamental Identity

Because the angular momentum $\vec h=\vec r\times\vec v$ of two-body motion is conserved, substituting $\vec r=f\vec r_0+g\vec v_0$ and $\vec v=\dot f\vec r_0+\dot g\vec v_0$ into $\vec r\times\vec v=\vec r_0\times\vec v_0$ and expanding gives

$$
f\dot g - \dot f\,g \equiv 1.\quad(\text{Vallado 2022, Eq. 2-63})
$$

This identity is a free accuracy check in numerical implementations: any closed-form or approximate expression for $f,g,\dot f,\dot g$ must satisfy it, otherwise angular momentum conservation is violated.

## Closed Forms in Different Independent Variables

The specific expressions for the Lagrange coefficients depend on what is known; typically the difference of some orbital anomaly is used as the independent variable, see §2.5.

### In Terms of the True Anomaly Difference $\Delta\nu$

When $\Delta\nu=\nu-\nu_0$ is known,

$$
f = 1-\frac{r}{p}(1-\cos\Delta\nu),\quad
g = \frac{r r_0}{\sqrt{\mu p}}\sin\Delta\nu,
$$

$$
\dot f = \sqrt{\frac{\mu}{p}}\tan\!\frac{\Delta\nu}{2}\!\left(\frac{1-\cos\Delta\nu}{p}-\frac{1}{r}-\frac{1}{r_0}\right),\quad
\dot g = 1-\frac{r_0}{p}(1-\cos\Delta\nu),
$$

where $p=h^2/\mu=a(1-e^2)$ is the semi-latus rectum.

### In Terms of the Eccentric Anomaly Difference $\Delta E$ (Elliptic)

$$
f = 1-\frac{a}{r_0}(1-\cos\Delta E),\quad
g = (t-t_0)-\sqrt{\frac{a^3}{\mu}}(\Delta E-\sin\Delta E),
$$

$$
\dot f = -\frac{\sqrt{\mu a}}{r_0 r}\sin\Delta E,\quad
\dot g = 1-\frac{a}{r}(1-\cos\Delta E).
$$

$\Delta E$ is implicitly determined by Kepler's equation $M-M_0=\Delta E-e(\sin E-\sin E_0)$. This is the most commonly used form for numerical propagation of elliptic orbits.

### In Terms of the Parabolic Anomaly $B$ (Parabolic)

$$
f = \frac{1-B^2+2BB_0}{1+B_0^2},\quad
g = \frac{p^2\Delta B(1+BB_0)}{2h},\quad
\dot f = \frac{4h\,\Delta B}{p^2(1+B^2)(1+B_0^2)},\quad
\dot g = \frac{1-B_0^2+2BB_0}{1+B^2}.
$$

### In Terms of the Hyperbolic Anomaly $\Delta H$ (Hyperbolic)

$$
f = 1-\frac{a}{r_0}(1-\cosh\Delta H),\quad
g = (t-t_0)-\sqrt{\frac{(-a)^3}{\mu}}(\sinh\Delta H-\Delta H),
$$

$$
\dot f = -\frac{\sqrt{-\mu a}}{r_0 r}\sinh\Delta H,\quad
\dot g = 1-\frac{a}{r}(1-\cosh\Delta H).
$$

### In Terms of the Universal Variable $\chi$ (Unified Form)

The universal variable method unifies elliptic, parabolic, and hyperbolic cases, avoiding orbit-type branching:

$$
f = 1-\frac{\chi^2}{r_0}c_2,\quad
g = (t-t_0)-\frac{\chi^3}{\sqrt{\mu}}c_3,
$$

$$
\dot f = \frac{\sqrt{\mu}}{r_0 r}\chi(\psi c_3-1),\quad
\dot g = 1-\frac{\chi^2}{r}c_2,
$$

where $\psi=\chi^2/a$ (signed) and $c_2, c_3$ are Stumpff functions. This form is the core of the [universal variable method](/en/glossary/dynamics/foundations/universal-variable-method/); for the derivation of its unified form see Eq. 2-68 of Vallado 2022 and Battin 1987.

## Series Form (for Initial Orbit Determination)

When only the magnitude $r_0$ of the position vector at $t_0$ is known and orbital elements cannot be obtained directly (typical of Gauss's method for initial orbit determination), expand $\vec r(t)$ in a Taylor series about $t_0$ using $u\triangleq\mu/r_0^3$ to obtain the series forms of $f$ and $g$; see Escobal 1965 and Eq. 2-69 of Vallado 2022:

$$
f = 1-\frac{u}{2}\tau^2-\frac{\dot u}{6}\tau^3-\frac{\ddot u-u^2}{24}\tau^4-\cdots,
$$

$$
g = \tau-\frac{u}{6}\tau^3-\frac{\dot u}{12}\tau^4-\frac{3\ddot u-u^2}{120}\tau^5-\cdots,
$$

where $\tau=t-t_0$ and the derivatives of $u$ of each order are evaluated at $t_0$\cite{escobalMethodsOrbitDetermination1965}. The series converges quickly when $\tau$ is short (typically a short segment of the observation arc), and is a propagation tool that can be implemented using position observations alone\cite{herrickAstrodynamicsVol21972}.

## Key Application Points

- Two-body propagation: given $\vec r_0, \vec v_0$ and the time of flight, solve Kepler's equation for $\Delta E$ (or $\Delta H$), then substitute into the corresponding closed form to obtain $\vec r(t),\vec v(t)$.
- Lambert's problem: [Lambert's problem](/en/glossary/fundamentals/lamberts-problem/) uses $f$ to reduce the position relation $\vec r_0\to\vec r$ to a transcendental equation in the semi-major axis $a$. Multi-revolution solutions and universal-variable algorithms (Battin-Vaughan, Gooding) are all built on the $f,g$ expressions.
- Initial orbit determination: Gauss's method uses the series forms of $f,g$ to couple positions and velocities at three observation times into an iteration for $\vec r_2$, and is a classic method for determining orbits from angle observations alone (or angles plus a small amount of range).
- Accuracy check: in numerical implementations, evaluate the integration error after each propagation step using the deviation of $f\dot g-\dot f g-1$.

## Commonly Confused Points

- Lagrange coefficients vs. Lagrange's planetary equations: the former is a linear state transition relation for two-body motion, while the latter are variational equations for orbital elements as functions of time (expressed using the R/S/W components of the perturbing acceleration). Both share the name Lagrange but are entirely different objects.
- f, g functions vs. universal variable: the universal variable $\chi$ is the independent variable. f and g are the coefficient pairs expressed in terms of it. Propagation with the universal variable method actually means propagation with the f, g functions expressed in $\chi$.
- f, g in Lambert's problem: in Lambert's problem $\vec r_0, \vec r$ are known and $\vec v_0, \vec v$ are to be found. Solving $\vec r=f\vec r_0+g\vec v_0$ for $\vec v_0=(\vec r-f\vec r_0)/g$, and then $\vec v=\dot f\vec r_0+\dot g\vec v_0$ gives $\vec v$. This is the role of $f,g$ in the boundary-value problem.

## Related Concepts

- [Lambert's Problem](/en/glossary/fundamentals/lamberts-problem/)
- [Universal Variable Method](/en/glossary/dynamics/foundations/universal-variable-method/)
- [Two-Point Boundary Value Problem](/en/glossary/dynamics/numerical-methods/tpbvp/)
- [Two-Body Problem / Kepler Problem]
