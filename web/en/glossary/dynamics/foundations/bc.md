---
title: Ballistic Coefficient
description: A physical quantity describing how sensitive a spacecraft is to atmospheric drag, defined as the spacecraft mass divided by the product of the cross-sectional area and the drag coefficient, so a larger value means a smaller drag effect.
keywords: ballistic coefficient, Ballistic Coefficient, BC, orbital dynamics, attitude control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Ballistic Coefficient
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Ballistic Coefficient Explained | Term Definition
  description: A physical quantity describing how sensitive a spacecraft is to atmospheric drag, defined as the spacecraft mass divided by the product of the cross-sectional area and the drag coefficient, so a larger value means a smaller drag effect.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Ballistic Coefficient Explained | Term Definition
  description: A physical quantity describing how sensitive a spacecraft is to atmospheric drag, defined as the spacecraft mass divided by the product of the cross-sectional area and the drag coefficient, so a larger value means a smaller drag effect.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/bc/
---

# Ballistic Coefficient

## Definition

The ballistic coefficient describes how sensitive a spacecraft is to atmospheric drag. It is defined as the spacecraft mass divided by the product of the cross-sectional area and the drag coefficient, so a larger value means that a given atmospheric density produces a smaller velocity change \cite{pesceModernSpacecraftGuidance2023}.

## Physical Mechanism and Engineering Value

The drag acceleration equals one half of the product of atmospheric density, velocity squared, drag coefficient, and cross-sectional area divided by the mass. The ballistic coefficient regroups those quantities, so the drag acceleration can be written as half the product of density and velocity squared divided by the ballistic coefficient. For a given altitude and velocity the coefficient alone sets how fast the semi-major axis decays and how much density-model error is amplified in an orbit prediction. The drag coefficient varies with angle of attack, Mach number, and gas regime, and high-fidelity geometry and drag coefficient modeling reduce its uncertainty \cite{mclaughlinPrecisionOrbitderivedAtmospheric2021}.

In cislunar missions atmospheric drag acts only at the two ends of a trajectory that leaves or re-enters the Earth. A low-thrust spacecraft departing from a low Earth orbit spends many revolutions at the edge of the atmosphere where drag is comparable to thrust, so an inaccurate ballistic coefficient biases the predicted semi-major axis during the spiral ascent and the propellant budget. The re-entry of a lunar return and a skip re-entry also rely on the coefficient to set loads, heat flux, and the entry corridor. Breakup fragments span a wide range of ballistic coefficients, which decides which fragments re-enter quickly and which stay in orbit.

## Related Concepts

- [Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [KAM Theorem](/en/glossary/dynamics/libration-point-orbits/kam-theory/)
- Hill Clohessy Wiltshire Equations
- State Transition Function
- [Area-to-Mass Ratio](/en/glossary/dynamics/foundations/w/)
- [Atmospheric Drag Perturbation](/en/glossary/dynamics/perturbation-models/atmospheric-drag/)
- [Orbital Perturbations](/en/glossary/fundamentals/orbital-perturbations/)
