---
title: High-Fidelity Dynamics
description: 'A high-precision orbital dynamics model including perturbation factors such as the non-spherical gravity of the Earth and Moon, third-body gravity of the Sun, Moon, and major planets, solar radiation pressure, and lunar solid tides, used in Monte Carlo simulations to verify navigation performance.'
keywords: high-fidelity dynamics, High-Fidelity Dynamics, orbital dynamics, trajectory optimization, nonlinear dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: High-Fidelity Dynamics
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: High-Fidelity Dynamics Explained | Term Definition
  description: 'A high-precision orbital dynamics model including perturbation factors such as the non-spherical gravity of the Earth and Moon, third-body gravity of the Sun, Moon, and major planets, solar radiation pressure, and lunar solid tides, used in Monte Carlo simulations to verify navigation performance.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: High-Fidelity Dynamics Explained | Term Definition
  description: 'A high-precision orbital dynamics model including perturbation factors such as the non-spherical gravity of the Earth and Moon, third-body gravity of the Sun, Moon, and major planets, solar radiation pressure, and lunar solid tides, used in Monte Carlo simulations to verify navigation performance.'
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/high-fidelity-dynamics/
---

# High-Fidelity Dynamics

## Definition

High-fidelity dynamics is an orbital dynamics model that adds the nonspherical gravity fields of the Earth and the Moon, the third-body gravity of the Sun and major planets, solar radiation pressure, and lunar solid tides to the restricted three-body problem, with body positions taken from planetary ephemerides and the lunar gravity from a gravity field model. It usually serves as the truth model in Monte Carlo simulations that verify navigation performance \cite{chenAutonomousNavigationMethods2026}.

## Physical Mechanism and Engineering Value

The perturbations differ in spatial scale. The nonspherical lunar gravity dominates the error in low lunar orbit and decays quickly with altitude, while the nonspherical Earth terms mainly affect the near-Earth phase. Outside the lunar sphere of influence Earth is the central body with the Moon and Sun as third bodies, inside it the Moon is the central body with Earth and Sun as third bodies. Solar gravity is small at cislunar scale but accumulates and changes the orbit energy, which is why low-energy transfers are sensitive to Sun-Earth-Moon phasing. Solar radiation pressure depends on the area-to-mass ratio and matters for small satellites. Solid tides make the lunar gravity field time dependent.

The engineering practice is a hierarchy of models. Design uses the circular restricted three-body problem or patched two-body systems for fast search, the solution is transitioned by differential correction, and Monte Carlo shooting in the high-fidelity model then evaluates navigation errors, maneuver execution errors, and stationkeeping frequency. The onboard navigation filter usually runs a simpler model than the truth model, so the Monte Carlo results reflect performance under model mismatch \cite{witteModelFrameworkHighAccuracy2024}. The limit is cost, since Monte Carlo runs integrate many trajectories and the choice of perturbations and integrator settings must match the accuracy required.

## Related Concepts

- [High-Fidelity Model](/en/glossary/dynamics/foundations/high-fidelity-model/)
- [Ephemeris-Based N-Body Model](/en/glossary/dynamics/libration-point-orbits/ephemeris-based-n-body-model/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- Hill Sphere Radius
- [Pseudospectral Convex Optimization](/en/glossary/dynamics/optimal-control/pseudospectral-convex-optimization/)
- [Poincaré Section / Surface of Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
