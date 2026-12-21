---
title: Intermediate Equations
description: A simplified model between the bicircular problem and the true equations of motion, retaining only the periodic terms with the same period as the solar synodic period and their time-independent terms, used to compute intermediate periodic orbits.
keywords: intermediate equations, Intermediate Equations, orbital dynamics, many-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Intermediate Equations
  desc: A one-stop resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Intermediate Equations Explained | Term Definition
  description: A simplified model between the bicircular problem and the true equations of motion, retaining only the periodic terms with the same period as the solar synodic period and their time-independent terms, used to compute intermediate periodic orbits.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Intermediate Equations Explained | Term Definition
  description: A simplified model between the bicircular problem and the true equations of motion, retaining only the periodic terms with the same period as the solar synodic period and their time-independent terms, used to compute intermediate periodic orbits.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/intermediate-equations/
---

# Intermediate Equations

## Definition

The intermediate equations are a simplified model between the bicircular problem and the true equations of motion. They retain only the periodic terms with the solar synodic period and their time-independent terms, and are used to compute intermediate periodic orbits \cite{gomezDynamicsMissionDesign2001f}.

## Physical Mechanism and Engineering Value

The bicircular problem assumes that the Earth circles the Sun and the Moon circles the Earth on circular paths. Written in the frame rotating with the Earth and Moon, the Sun moves with the synodic period, so the equations depend explicitly on time rather than being autonomous. In the real model the Earth's orbit is eccentric, the Moon's orbit is inclined and eccentric, and the Sun moves slowly in the rotating frame with the synodic period, so the equations depend explicitly on time. Expanding the solar perturbation terms in a Fourier series in the synodic angle, the intermediate equations keep only the constant term and the first harmonic and discard the higher harmonics, giving a system with periodic coefficients whose period is the synodic period.

Floquet theory applies to such systems, so periodic solutions can be computed in the intermediate model. These intermediate periodic orbits lie closer to the quasi-periodic orbits of the real model than the periodic orbits of the bicircular problem, and a small correction carries them into the quasi-bicircular model or an ephemeris model \cite{andreuQuasibicircularProblem1998}. In Earth-Moon libration point orbit design this step is often used to build initial guesses for differential correction in high-fidelity models, and the period and stability changes caused by the solar perturbation are captured at this level.

## Related Concepts

- Libration Point Orbit
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- Impulsive Maneuver
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Bicircular Restricted Four-Body Problem](/en/glossary/dynamics/libration-point-orbits/bcr4bp/)
- [Synodic Period and Synodic Frequency](/en/glossary/fundamentals/synodic-period/)
- [Two-Level Differential Correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/)
