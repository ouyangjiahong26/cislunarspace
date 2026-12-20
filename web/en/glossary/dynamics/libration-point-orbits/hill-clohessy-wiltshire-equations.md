---
title: Hill-Clohessy-Wiltshire Equations
description: 'Linearized equations describing the relative motion of a chaser spacecraft when the target spacecraft is on a circular reference orbit. The reference frame takes the target as origin, with the x-axis along the radial direction, the z-axis along the orbital angular momentum, and the y-axis along the in-track direction. The equations are the basis for relative-motion analysis in rendezvous and docking and for continuous-thrust relative orbit design.'
keywords: Hill-Clohessy-Wiltshire equations, Clohessy-Wiltshire Equations, Clohessy–Wiltshire–Hill model, Clohessy-Wiltshire-Hill model, Clohessy-Wiltshire-Hill equations, CWH model, CWH equations, CW equations, HCW equations, Hill-Clohessy-Wiltshire, Hill's equations, relative motion, rendezvous and docking, linearized equations, formation flying
aliases:
  - Clohessy-Wiltshire Equations
  - Clohessy-Wiltshire equations
  - CW equations
  - HCW equations
  - Hill-Clohessy-Wiltshire equations
  - Hill–Clohessy–Wiltshire equations
  - Clohessy–Wiltshire–Hill model
  - Clohessy-Wiltshire-Hill model
  - Clohessy–Wiltshire–Hill equations
  - Clohessy-Wiltshire-Hill equations
  - CWH model
  - CWH equations
  - Hill's equations
author: 天疆说
date: 2026-12-10
lastUpdated: 2026-12-15
wechatShare:
  title: Hill-Clohessy-Wiltshire Equations
  desc: 'Linearized equations for relative motion on a circular reference orbit, the basis of rendezvous and docking analysis.'
  image: /logo.png
og:
  title: Hill-Clohessy-Wiltshire Equations Explained | Term Definition
  description: 'Linearized equations describing the relative motion of a chaser spacecraft when the target spacecraft is on a circular reference orbit, the basis for relative-motion analysis in rendezvous and docking and for continuous-thrust relative orbit design.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Hill-Clohessy-Wiltshire Equations Explained | Term Definition
  description: 'Linearized equations for relative motion on a circular reference orbit, the basis of rendezvous and docking analysis.'
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/hill-clohessy-wiltshire-equations/
related:
  - ref: dynamics/relative-guidance-control/spacecraft-formation-flying
    relation: related
  - ref: dynamics/libration-point-orbits/orbital-coordinate-frames
    relation: related
  - ref: dynamics/libration-point-orbits/artificial-libration-point
    relation: related
---

# Hill-Clohessy-Wiltshire Equations

## Definition

The Hill-Clohessy-Wiltshire equations (Clohessy-Wiltshire Equations) describe the motion of a chaser spacecraft relative to the target when the target spacecraft is on a circular reference orbit, and were proposed by Clohessy and Wiltshire in 1960 in a study of terminal guidance for satellite rendezvous\cite{clohessy1960terminal}. In the literature they are also called Hill's equations or Hill-Clohessy-Wiltshire (HCW) equations\cite{arnotOrbitPeriodModulation2018}.

The reference frame takes the target spacecraft as the origin: the x-axis points along the radial direction from the central body to the target, the z-axis along the orbital angular momentum, and the y-axis along the in-track direction of the target's motion around the central body\cite{arnotOrbitPeriodModulation2018}. These linearized equations are the basis for relative-motion analysis in rendezvous and docking, and also correspond directly to the axis definitions of the [spacecraft local orbital coordinate frame](/en/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/) family.

## Use in Continuous Low-Thrust Relative Orbit Design

Within the HCW framework, Arnot et al. use position feedback to directly manipulate system eigenvalues and change the natural frequencies of the linearized relative dynamics, generating a family of stable relative orbits: circular relative orbits, frequency-modulated out-of-plane motion, and doubly periodic cylindrical relative trajectories for on-orbit inspection\cite{arnotOrbitPeriodModulation2018}. The same minimalist position-feedback idea extends to the circular restricted three-body problem, generating frequency-modulated relative orbit families near Lagrange points. For a comparison of frameworks, see the [Artificial Libration Point](/en/glossary/dynamics/libration-point-orbits/artificial-libration-point/) entry\cite{arnotOrbitPeriodModulation2018}.

## Terminology Note

The name Hill's equations is the same as [Hill's problem](/en/glossary/dynamics/libration-point-orbits/hills-problem/), which is a variant of the restricted three-body problem and a different concept from these equations; distinguish them by context when reading the literature.

## Related Concepts

- [Spacecraft Formation Flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [Spacecraft Local Orbital Coordinate Frames (RSW / LVLH / VNC / Hill / Euler-Hill Frame)](/en/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)
- [Artificial Libration Point](/en/glossary/dynamics/libration-point-orbits/artificial-libration-point/)
- [Hill's Problem](/en/glossary/dynamics/libration-point-orbits/hills-problem/)
- [Mean Relative Orbital Elements](/en/glossary/dynamics/relative-guidance-control/mean-relative-orbital-elements/)
