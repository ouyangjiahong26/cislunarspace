---
title: Hansen Coefficients
description: A family of coefficients obtained by expanding the product of a power of the radius and a complex exponential of the true anomaly in a Fourier series in the mean anomaly for elliptic motion, depending only on eccentricity. Covers the definition and integral form, symmetry relations and zero-eccentricity limit, numerical methods, their place in perturbing function expansion and averaging, their use in cislunar orbit analysis, and the distinction from averaging methods, Hansen's perturbation method, and Laplace coefficients.
keywords: Hansen coefficients, Hansen coefficients, Hansen coefficient, elliptic motion expansion, eccentricity functions, perturbing function, averaging, mean anomaly, Fourier series, third-body perturbation, gravity field perturbation
aliases:
  - Hansen coefficients
  - Hansen Coefficients
  - Hansen's coefficients
  - Hansen coefficient
  - 汉森系数
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-11-13
wechatShare:
  title: Hansen Coefficients
  desc: A family of Fourier coefficients of elliptic motion expansion, depending only on eccentricity and forming the basic building block of perturbing function expansion and averaging.
  image: /logo.png
og:
  title: Hansen Coefficients Explained | Term Definition
  description: A family of coefficients from expanding the product of a power of the radius and a complex exponential of the true anomaly in the mean anomaly for elliptic motion. Presents the definition and integral form, symmetry relations and limits, computation methods, and use in perturbation analysis and cislunar orbital evolution.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Hansen Coefficients Explained | Term Definition
  description: A family of Fourier coefficients of elliptic motion expansion, depending only on eccentricity and forming the basic building block of perturbing function expansion and averaging.
  image: /logo.png
permalink: /en/glossary/fundamentals/hansen-coefficients/
related:
  - ref: fundamentals/orbital-perturbations
    relation: related
  - ref: dynamics/foundations/averaging-method
    relation: related
  - ref: fundamentals/small-denominator
    relation: related
  - ref: fundamentals/osculating-orbital-elements
    relation: related
---

# Hansen Coefficients

## Definition

In elliptic motion, the product of a power of the radius and a complex exponential of the true anomaly can be expanded in a Fourier series in the mean anomaly, and the series coefficients are called Hansen coefficients\cite{correiaTidalEvolutionRheological2022}:

$$
\left(\frac{r}{a}\right)^{\ell} e^{\mathrm{i}m\nu} = \sum_{k=-\infty}^{+\infty} X_k^{\ell,m}(e)\, e^{\mathrm{i}kM}.
$$

where $a$ is the semimajor axis, $r$ is the instantaneous distance, $\nu$ is the true anomaly, $e$ is the eccentricity, and $M$ is the mean anomaly. $\ell$ is the power of the radius and may be a negative integer, $m$ is the true anomaly harmonic order, and $k$ is the mean anomaly harmonic order; all three are integers. Hansen coefficients depend only on eccentricity and these indices, not on the semimajor axis, inclination, longitude of ascending node, or other elements. The equivalent integral form is

$$
X_k^{\ell,m}(e) = \frac{1}{2\pi}\int_{-\pi}^{\pi}\left(\frac{r}{a}\right)^{\ell} e^{\mathrm{i}(m\nu-kM)}\,\mathrm{d}M.
$$

## Mechanism and Properties

Eccentricity enters the coefficients through Kepler's equation. On an elliptic orbit $r=a(1-e\cos E)$; the true anomaly and eccentric anomaly $E$ are related by half-angle formulas, and $M=E-e\sin E$ gives the mean anomaly. Writing both $r$ and $\nu$ as functions of $E$ and then changing variable to $M$ yields the coefficient family containing only $e$.

The coefficients are real. In the integrand, $(r/a)^{\ell}$ is an even function of $M$, $\nu$ is an odd function of $M$, and $\sin(m\nu-kM)$ is odd, so the imaginary part vanishes after integration. This yields the symmetry relation

$$
X_{-k}^{\ell,-m}(e) = X_k^{\ell,m}(e).
$$

The zero-eccentricity limit follows directly from the definition. When $e=0$, $r=a$ and $\nu=M$, so the left side of the expansion equals $e^{\mathrm{i}mM}$, hence $X_k^{\ell,m}(0)=\delta_{km}$.

The $k=0$ term is the mean of that term along the mean anomaly, while $k\ne0$ terms correspond to short-period oscillations within one orbital period. When the perturbation equations are averaged over the mean anomaly, only the $k=0$ term remains in the sum, and the separation of secular and short-period terms occurs at this level\cite{correiaTidalEvolutionRheological2022}.

Three routes are commonly used for computation. For low eccentricity, the coefficients are expanded as power series in $e$, with rapid convergence of the first few orders. For medium and high eccentricity, recursion relations are used; Murray and Dermott give recursive formulas\cite{murraySolarSystemDynamics1999}. The integral form can also be evaluated directly by numerical integration or fast Fourier transform; Correia and Valente computed explicit coefficient tables up to $e^6$ using the integral form\cite{correiaTidalEvolutionRheological2022}.

## Place in Perturbation Analysis

When the perturbing function is expanded in orbital elements, the product of a power of the radius and a trigonometric function of the true anomaly is precisely the defining form of Hansen coefficients, so the dependence on eccentricity and mean anomaly can be absorbed entirely into Hansen coefficients, leaving the dependence on inclination and longitude of ascending node in inclination functions. The potential expansions for third-body perturbations and central-body non-spherical gravity perturbations both use this separation\cite{murraySolarSystemDynamics1999}.

Averaging eliminates fast variables, and in the resulting secular evolution equations the eccentricity dependence still takes the form of Hansen coefficients at $k=0$. For orbits in mean-motion resonance, the resonance condition fixes combinations of mean anomalies, so only a few $k$ terms participate in the resonance, and their amplitudes are given by the corresponding Hansen coefficients. When frequencies approach commensurability, the denominators of resonant terms approach zero, forming a [small denominator](/en/glossary/fundamentals/small-denominator/), and the magnitude of the terms is determined jointly by the Hansen coefficients and the small denominator. Converting [osculating orbital elements](/en/glossary/fundamentals/osculating-orbital-elements/) to mean elements likewise expands in the mean anomaly first and then averages, still using this coefficient family.

## Applications in Cislunar Space

Lunar orbiters are perturbed by lunar non-spherical gravity, Earth and Sun third-body gravity, and solar radiation pressure; Earth-Moon libration-point orbits are perturbed by Earth, Moon, and Sun gravity and solar radiation pressure. When analyzing long-term evolution and designing orbit maintenance, averaging over the mean anomaly first and then expressing the eccentricity-dependent part in Hansen coefficients allows perturbation sources of different magnitudes and periods to be placed in the same set of averaged equations.

The eccentricity of low lunar orbits is usually very small, so power series in $e$ truncated at low order suffice; elliptic transfer orbits and high-eccentricity orbit segments require recursion or numerical integration for accuracy. For orbits with mean-motion resonance, the participating terms correspond to a few values of $k$, and Hansen coefficients determine how the amplitudes of these terms vary with eccentricity, providing the entry point for judging resonance strength and long-term stability.

## Distinction from Adjacent Concepts

The averaging method is a processing technique, whereas Hansen coefficients are the resulting family of expansion coefficients. Averaging retains the $k=0$ term; short-period corrections come from $k\ne0$ terms. The two are not at the same level.

Hansen's perturbation method is a numerical perturbation integration method listed alongside Cowell's method and Encke's method in Battin's book. It is named after the same author but is not the same concept as Hansen coefficients\cite{battinIntroductionMathematicsMethods1999}.

Laplace coefficients handle the semimajor axis ratio and synodic angle, used to expand the inverse distance between mutually perturbing bodies. Hansen coefficients handle eccentricity and mean anomaly; the two are used together in potential expansions and cannot replace each other.

Hansen coefficients are also not Fourier coefficients in the general sense. They specifically refer to this family of coefficients in elliptic motion expansion, with the mean anomaly as the independent variable and only eccentricity entering the coefficients.

## Related Concepts

- [Orbital Perturbations](/en/glossary/fundamentals/orbital-perturbations/)
- [Averaging Method](/en/glossary/dynamics/foundations/averaging-method/)
- [Small Denominator](/en/glossary/fundamentals/small-denominator/)
- [Osculating Orbital Elements](/en/glossary/fundamentals/osculating-orbital-elements/)
