---
title: Kozai Method
description: Averaging the third-body-perturbed Hamiltonian over the fast variable to obtain the secular coupling between eccentricity and inclination analytically.
keywords: Kozai method, Kozai Method, orbital mechanics, dynamical modeling, numerical integration
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Kozai Method
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Kozai Method Explained | Term Definition
  description: Averaging the third-body-perturbed Hamiltonian over the fast variable to obtain the secular coupling between eccentricity and inclination analytically.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Kozai Method Explained | Term Definition
  description: Averaging the third-body-perturbed Hamiltonian over the fast variable to obtain the secular coupling between eccentricity and inclination analytically.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/kozai-method/
---

## Definition

The Kozai method is the Kozai-Lidov averaging procedure for the secular evolution of satellite orbits under third-body perturbations. It averages the perturbing Hamiltonian over the satellite's mean anomaly, removes short-period terms, and keeps a secular Hamiltonian that depends only on semi-major axis, eccentricity, inclination, argument of pericenter, and ascending node. From this secular Hamiltonian one derives the coupled evolution of eccentricity and inclination \cite{marchalThreebodyProblem1990}. The best-known result is the Kozai-Lidov mechanism: orbits with initial inclination above about 39.2 degrees exchange eccentricity and inclination periodically, and the eccentricity can grow until the pericenter radius shrinks substantially.

## Physical Mechanism and Engineering Value

Averaging retains resonant and secular terms, so the method yields analytical criteria for orbital behavior over long time scales. In cislunar space it is applied to the secular stability of lunar orbiters under Earth and solar perturbations, to the long-period terms of libration-point orbits under Sun and Moon perturbations, and to averaged models of co-orbital resonances. The circular restricted three-body problem is autonomous, but in four-body models the solar terms are time-periodic and can also be averaged over the fast variable, leaving a near-integrable system whose invariant tori are then assessed by KAM theory. Engineering uses include frozen-orbit selection, orbit-lifetime estimates, and station-keeping strategy design.

## Related Concepts

- [Lyapunov Stability](/en/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [Adams-Cowell Integrator](/en/glossary/dynamics/numerical-methods/adams-cowell-integrator/)
- [Control Curve (Control Curve, U_i)](/en/glossary/dynamics/foundations/control-curve-ui/)
- [Arnold Tori](/en/glossary/dynamics/libration-point-orbits/arnold-tori/)
- [Orbital Resonance](/en/glossary/dynamics/libration-point-orbits/orbital-resonance/)
- [Perturbation and Force Models](/en/glossary/dynamics/perturbation-models/)
