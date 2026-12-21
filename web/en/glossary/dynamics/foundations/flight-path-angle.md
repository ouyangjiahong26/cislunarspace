---
title: Flight-Path Angle γ
description: The angle between the local velocity direction and the local horizontal plane. The flight-path angle determines how thrust is divided between radial and transverse components and is a key geometric parameter in low-thrust trajectory design. Under the tangential-thrust assumption, the flight-path angle equals the thrust angle.
keywords: Flight-Path Angle γ, Flight-Path Angle
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Flight-Path Angle γ
  desc: A one-stop resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Flight-Path Angle γ Explained | Term Definition
  description: The angle between the local velocity direction and the local horizontal plane. The flight-path angle determines how thrust is divided between radial and transverse components and is a key geometric parameter in low-thrust trajectory design. Under the tangential-thrust assumption, the flight-path angle equals the thrust angle.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Flight-Path Angle γ Explained | Term Definition
  description: The angle between the local velocity direction and the local horizontal plane. The flight-path angle determines how thrust is divided between radial and transverse components and is a key geometric parameter in low-thrust trajectory design. Under the tangential-thrust assumption, the flight-path angle equals the thrust angle.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/flight-path-angle/
---

# Flight-Path Angle γ

## Definition

The flight-path angle γ is the angle between the velocity direction of a spacecraft and the local horizontal plane, positive upward. It determines how thrust is split between radial and transverse components and is a key geometric parameter in low-thrust trajectory design. Under the tangential-thrust assumption the thrust is aligned with the velocity, so the flight-path angle equals the thrust angle \cite{vellutiniShapebasedDesignLowthrust2014}.

## Physical Mechanism and Engineering Value

Resolving the velocity into local radial and transverse parts gives a radial velocity of v sin γ and a transverse velocity of v cos γ, so γ divides the speed between changing the radius and changing the angular rate. On a two-body ellipse γ follows from the orbital elements: its tangent equals e sin f over 1 plus e cos f, with f the true anomaly. It vanishes at perigee and apogee. With tangential thrust the acceleration lies along the velocity and its radial and transverse parts split by γ, and at small γ most of the thrust changes the transverse speed, which raises the semi-major axis fastest.

In shape-based methods γ is prescribed as an analytical function of time or arc length, which fixes the rates of change of radius and speed, and the required thrust magnitude and direction follow from it, giving an analytical trajectory that satisfies the dynamics. Cislunar transfer design uses such trajectories as initial guesses, and Edelbaum's equation for spiral transfers between circular orbits also assumes tangential thrust with γ near zero. Tangential thrust is only an approximation. The fuel-optimal thrust direction is set by the primer vector and generally makes an angle with the velocity, so the flight-path angle no longer equals the thrust angle and the thrust angle must be treated as its own variable.

## Related Concepts

- [Shape-Based Method and Velocity Hodograph](/en/glossary/dynamics/optimal-control/shape-based-method/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Primer Vector](/en/glossary/dynamics/foundations/primer-vector/)
- [Parabolic Region](/en/glossary/dynamics/foundations/parabolic-region/)
- [Edelbaum's Equation](/en/glossary/dynamics/foundations/edelbaums-equation/)
- [Spherical Harmonic Model](/en/glossary/dynamics/perturbation-models/spherical-harmonic-model/)
- Ephemeris Model
- [Artificial Libration Point](/en/glossary/dynamics/libration-point-orbits/artificial-libration-point/)
