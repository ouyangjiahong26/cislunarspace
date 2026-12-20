---
title: Battin-Giorgi Method
description: 'A numerically stable algorithm for third-body gravitational perturbation acceleration: introducing an auxiliary variable q replaces catastrophic cancellation from "subtracting large, nearly equal numbers" with well-conditioned polynomial evaluation. Originating with Giorgi 1964, Battin 1999 gave its standard modern form in §8.4.1 of An Introduction to the Mathematics and Methods of Astrodynamics; it is a basic building block for perturbation numerical integration such as the Cowell and Encke methods and for high-precision ephemeris computation.'
keywords: Battin-Giorgi method, Battin-Giorgi Method, Giorgi 1964, third-body perturbation, perturbation acceleration, cancellation error, q variable, Cowell method, Encke method
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Battin-Giorgi Method
  desc: Using the auxiliary variable q to replace cancellation error in third-body perturbation acceleration with well-conditioned polynomial evaluation.
  image: /logo.png
og:
  title: Battin-Giorgi Method Explained | Numerically Stable Algorithm for Third-Body Perturbation Acceleration
  description: 'A numerically stable algorithm for third-body gravitational perturbation acceleration: introducing the auxiliary variable q to replace "subtracting large, nearly equal numbers". Originating with Giorgi 1964, Battin 1999 §8.4.1 gives the standard modern form; it is a basic building block for perturbation numerical integration such as the Cowell and Encke methods.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Battin-Giorgi Method Explained | Numerically Stable Algorithm for Third-Body Perturbation Acceleration
  description: 'A numerically stable algorithm for third-body gravitational perturbation acceleration: introducing the auxiliary variable q to replace cancellation among large numbers. Originating with Giorgi 1964, Battin 1999 §8.4.1 gives the standard modern form; it is a basic building block for perturbation numerical integration such as the Cowell and Encke methods.'
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/battin-giorgi-method/
---

# Battin-Giorgi Method

> Author of this article: 天疆说
>
> Site URL: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

The Battin-Giorgi method is a numerically stable computational formulation for third-body gravitational perturbation acceleration. Given the central body $m_1$ (Earth), the perturbing body $m_j$ (Moon or Sun), and the spacecraft $\vec r$, the most direct third-body perturbation acceleration is written as

$$
\vec a_{3B} = G m_j\!\left[\frac{\vec\rho_j-\vec r}{|\vec\rho_j-\vec r|^3}-\frac{\vec\rho_j}{|\vec\rho_j|^3}\right]
= -G m_j\!\left[\frac{\vec d_j}{d_j^3}+\frac{\vec\rho_j}{\rho_j^3}\right],
$$

where $\vec\rho_j$ is the position of the perturbing body relative to the central body, and $\vec d_j=\vec r-\vec\rho_j$ is the position of the spacecraft relative to the perturbing body. When $r\ll\rho_j$ (the spacecraft is close to the central body), $\vec d_j/d_j^3$ and $-\vec\rho_j/\rho_j^3$ are two large vectors of comparable magnitude and opposite direction; subtracting them directly produces catastrophic cancellation, and significant digits are rapidly lost. The algorithm given by Giorgi in 1964 and standardized by Battin in 1999, §8.4.1, introduces the auxiliary variable $q$ to write the difference of these two large vectors as a small correction on a single vector:

$$
\vec a_{3B} = -\frac{G m_j}{d_j^3}\big[\vec r + f(q_j)\,\vec\rho_j\big],
$$

$$
q_j = \frac{\vec r\cdot(\vec r-2\vec\rho_j)}{\vec\rho_j\cdot\vec\rho_j}
     = \frac{r}{\rho_j}\!\left(\frac{r}{\rho_j}-2\cos\alpha_j\right),\qquad
f(q) = (1+q)^{3/2}-1.
$$

Geometrically, $q\approx -2(r/\rho_j)\cos\alpha_j+(r/\rho_j)^2$; when $r\ll\rho_j$, $|q|\ll 1$, and the cancellation problem is transferred to well-conditioned polynomial evaluation in $q$.

## Stable evaluation of f(q)

Computing $f(q)$ directly as $(1+q)^{3/2}-1$ likewise suffers cancellation when $q$ is close to zero. Battin 1999, Eq. 8-60, gives a closed stable form:

$$
f(q) = q\,\frac{3+3q+q^2}{1+(1+q)^{3/2}}.
$$

The numerator is a polynomial in $q$, the denominator is 2 at $q=0$, and the whole expression is insensitive for any $q$. One may also use the power series expansion

$$
f(q) = \tfrac{3}{2}q\!\left(1+\tfrac{1}{4}q-\tfrac{1}{24}q^2+\tfrac{1}{96}q^3-\cdots\right),
$$

which converges rapidly when $|q|\ll 1$, but the closed form gives the best accuracy for all $q$.

## Relationship with the Perturbation Function Expansion

The third-body perturbation function

$$
R_j = G m_j\!\left(\frac{1}{d_j}-\frac{\vec r\cdot\vec\rho_j}{\rho_j^3}\right)
$$

can be expanded as a power series in $x=r/\rho_j$, where $1/d_j=(1+q)^{-1/2}=\sum_k P_k(\cos\alpha)\,x^k$, and Legendre polynomials $P_k$ appear naturally. Thus $q$ is both a cancellation-remedying variable and the independent variable of the classical Legendre expansion. Battin connected this with a unified formulation of perturbation numerical integration methods such as the [Cowell perturbation method](/glossary/fundamentals/orbital-perturbations/), the Encke method, and Hansen's method.

## Application Scenarios

- High-precision ephemeris numerical integration: scenarios such as Earth-Moon transfers, libration-point orbits, and low lunar orbits all require long-duration integration under the Earth's ellipsoid and third-body perturbations. When the Cowell method integrates the total acceleration directly, the step size is forced to become small. After switching to Battin-Giorgi for the third-body term, the step size can be enlarged without loss of accuracy\cite{valladoFundamentalsAstrodynamicsApplications2022}.
- Evaluation of third-body perturbations in cislunar space: solar and lunar perturbations in the Earth's neighborhood, and Earth and solar perturbations in the Moon's neighborhood; both classes satisfy $r\ll\rho_j$, and Battin-Giorgi is the default choice.
- Onboard navigation filtering: under real-time computational requirements, avoiding cancellation means that shorter word lengths (such as 32-bit floating point) can achieve the same accuracy, which is friendly to onboard computers.
- Teaching reference: the 1999 revised edition of Battin's An Introduction to the Mathematics and Methods of Astrodynamics and its 2018 Chinese translation give the complete derivation in §8.4.1\cite{battinIntroductionMathematicsMethods1999}. Sanna et al.\cite{sannaOptimalImpulsiveOrbit2024}, in the optimal impulsive transfer from Gateway to low lunar orbit, cite this method and list the stable computation of third-body perturbation acceleration as one of the basic assumptions.

## Common Confusions

- Battin-Vaughan algorithm: a Lambert problem solver based on universal variables, completely different from Battin-Giorgi. Both originate from Battin's work, but the former is a root-finding solution of the [Lambert problem](/glossary/fundamentals/lamberts-problem/), while the latter is numerical stabilization of the perturbation acceleration.
- q in the Lambert problem: the universal-variable Lambert algorithm also defines an auxiliary variable of the type $q=\sin^2(\Delta E/2)$, which shares the name $q$ with Battin-Giorgi but has a different meaning.
- Relationship with the Encke method: the Encke method directly contains differences of the type $1/d^3-1/\rho^3$ in the osculating orbit deviation equations, which essentially faces the same cancellation. Battin-Giorgi provides a single stable evaluation of the perturbation acceleration that can be called directly within the Encke method.

## Related Concepts

- [Cowell's Perturbation Method](/glossary/fundamentals/orbital-perturbations/)
- [Lambert's Problem](/glossary/fundamentals/lamberts-problem/)
- [Inertial Reference Frames](/glossary/fundamentals/inertial-reference-frames/)
- [High-Fidelity Simulation](/glossary/fundamentals/high-fidelity-simulation/)

## References

- Giorgi, 1964, *Una Formulazione Caratteristica del Metodo di Encke in Vista dell'Applicazione Numerica*, Scuola di Ingegneria Aerospaziale, Roma
