---
title: Perturbation Theory
description: Perturbation theory is the theoretical framework for studying the motion of celestial bodies under perturbations from other factors (third-body gravity, atmospheric drag, solar radiation pressure, etc.) in addition to the primary body's gravity.
keywords: perturbation theory, Perturbation Theory, celestial mechanics, third-body gravity, atmospheric drag, solar radiation pressure
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-04-26
permalink: /en/background/mechanics/perturbation/
wechatShare:
  title: Perturbation Theory
  desc: Perturbation theory is the theoretical framework for studying the motion of celestial bodies under perturbations from other factors (third-body gravity, atmospheric drag, solar radiation pressure, etc.) in addition to the primary body's gravity.
  image: /logo.png
---

# Perturbation Theory

> Author of this article: 天疆说
>
> Site address: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

Perturbation theory (Perturbation Theory) is the theoretical framework for studying the motion of celestial bodies under perturbations from other factors in addition to the primary body's gravity. In spacecraft orbital dynamics, perturbation theory is used to analyze the influence of various perturbing factors other than the central body's gravity on orbits.

## Principles

The basic idea of perturbation theory is to decompose the force acting on a celestial body as:

$$\mathbf{F} = \mathbf{F}_0 + \mathbf{F}_p$$

where $\mathbf{F}_0$ is the primary body's gravity (which can be solved exactly), and $\mathbf{F}_p$ is the perturbing force (usually much smaller than the primary body's gravity).

### Small-Parameter Expansion

Introducing the small parameter $\varepsilon$, write the equation of motion of the celestial body as:

$$\ddot{\mathbf{r}} = \mathbf{F}_0(\mathbf{r}) + \varepsilon \mathbf{F}_p(\mathbf{r}, \dot{\mathbf{r}}, t)$$

By Taylor-expanding the solution at $\varepsilon = 0$, approximate solutions of each order can be solved successively.

### Common Perturbing Forces

| Perturbation Type | Source | Magnitude |
| :--- | :--- | :--- |
| J2 term | Earth's non-spherical gravity | $10^{-3}$ (low orbit) |
| Third-body gravity | Moon, Sun | $10^{-4}$~$10^{-8}$ |
| Atmospheric drag | Earth's atmosphere | $10^{-7}$~$10^{-10}$ (low orbit) |
| Solar radiation pressure | Solar light pressure | $10^{-7}$~$10^{-9}$ |
| Tidal force | Deformation of celestial bodies | $10^{-10}$~$10^{-12}$ |

## Applications in Cislunar Space

- J2 perturbation: Earth's non-spherical gravity (J2 term) significantly affects low Earth orbit lifetime and the drift of the right ascension of the ascending node, and is a factor that must be considered in LEO orbit design
- Third-body gravity: has an important influence on the long-term stability of Earth-Moon transfer orbits and orbits near L1/L2. Third-body perturbation is one of the key factors in the long-term stability of NRHOs
- Lunar non-spherical gravity: the non-uniformity of the lunar gravitational field (lunar J2 term) affects the orbital lifetime and orbital plane evolution of lunar satellites
- Resonance effects: gravitational perturbations between asteroid belt bodies and probes can be used in low-energy transfer orbit design

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/glossary/dynamics/libration-point-orbits/cr3bp/)
- Ephemeris Model

## References

- Vallado D A. Fundamentals of astrodynamics and applications[M]. Springer, 2007.
- Marchand B G, Howell K C. Asymptotic representation of the motion of chaotic quasi-periodic orbits about libration points[J]. Advances in Space Research, 2022.
