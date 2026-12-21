---
title: High-Fidelity Simulation
description: An orbit simulation method using full force models (including Earth non-spherical perturbation, solar radiation pressure, gravitational attraction of all solar system bodies, etc.) and precise ephemerides. This article uses GMAT's high-fidelity force model to compute the DRO family and compares it with CR3BP results, quantifying the effect of various perturbations on orbit size, shape, and period.
keywords: high-fidelity simulation, High-Fidelity Simulation, orbital mechanics, gravity field, coordinate systems, optimization theory
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: High-Fidelity Simulation
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: High-Fidelity Simulation Explained | Term Definition
  description: An orbit simulation method using full force models (including Earth non-spherical perturbation, solar radiation pressure, gravitational attraction of all solar system bodies, etc.) and precise ephemerides. This article uses GMAT's high-fidelity force model to compute the DRO family and compares it with CR3BP results, quantifying the effect of various perturbations on orbit size, shape, and period.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: High-Fidelity Simulation Explained | Term Definition
  description: An orbit simulation method using full force models (including Earth non-spherical perturbation, solar radiation pressure, gravitational attraction of all solar system bodies, etc.) and precise ephemerides. This article uses GMAT's high-fidelity force model to compute the DRO family and compares it with CR3BP results, quantifying the effect of various perturbations on orbit size, shape, and period.
  image: /logo.png
permalink: /en/glossary/fundamentals/high-fidelity-simulation/
---

# High-Fidelity Simulation

## Definition

High-fidelity simulation propagates orbits with a complete force model and precise ephemerides: point-mass gravity of the major bodies, the non-spherical gravity fields of Earth and Moon, solar radiation pressure, and relativistic corrections, with body positions taken from planetary and lunar ephemerides rather than a simplified model such as the circular restricted three-body problem. In a study of rideshare transfers through the Sun-Earth L1 point into distant retrograde orbits, the high-fidelity force model of the General Mission Analysis Tool (GMAT) was used to compute the DRO family and compare it with circular restricted three-body problem results, quantifying how the perturbations affect orbit size, shape, and period \cite{parsayTransferDistantRetrograde2022}.

## Physical Mechanism and Engineering Value

The circular restricted three-body problem simplifies the Earth and Moon orbits to circles and ignores the Sun, planets, non-spherical gravity, and radiation pressure. The real Earth-Moon system is an elliptic restricted four-body or many-body problem in which periodic orbits become quasi-periodic and their amplitudes and periods drift. High-fidelity simulation quantifies that gap: the periodic solution of the simplified model serves as the initial guess, differential correction or multiple shooting in the full force model yields the dynamical substitute, and the two are compared in size, shape, period, and stability. Assessments of dynamical model levels add factors such as solar gravity and lunar orbital eccentricity one at a time to identify which causes the dominant deformation \cite{parkAssessmentDynamicalModels2024}. On long-term stable orbits such as DROs, quasi-periodic DROs can be computed in the ephemeris model with an adaptive two-level differential correction \cite{chenCalculatingQuasiperiodicDistant2024}. In engineering practice high-fidelity simulation is the last step of orbit design in the ephemeris model: the endpoint conditions of a transfer, the insertion timing, and correction maneuvers are re-checked in the full force model. The price is heavy computation and the loss of analytic integrals, so it is normally applied only to the few candidates screened by simplified models.

## Related Concepts

- [Orbital Axis Slewing](/en/glossary/fundamentals/orbital-axis-slewing/)
- Propellant Mass Fraction
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- State Transition Matrix
- [High-Fidelity Model](/en/glossary/dynamics/foundations/high-fidelity-model/)
- [Full Force Model](/en/glossary/dynamics/perturbation-models/full-force-model/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [General Mission Analysis Tool (GMAT)](/en/glossary/other/gmat/)
