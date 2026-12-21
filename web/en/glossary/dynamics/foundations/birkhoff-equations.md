---
title: Birkhoff Equations
description: An equivalent set of equations of motion for the circular restricted three-body problem, reducing the state variables from (x, y, vx, vy) to (x, y, γ), where γ is the angle between the velocity vector and the x-axis. By using the Jacobi integral to express the speed magnitude as a function of position, the equations contain no explicit velocity components, reducing the four-dimensional phase space on an energy surface to three dimensions and facilitating geometric visualization.
keywords: Birkhoff equations, Birkhoff Equations, dynamics, optimal control, trajectory optimization
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Birkhoff Equations
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Birkhoff Equations Explained | Term Definition
  description: An equivalent set of equations of motion for the circular restricted three-body problem, reducing the state variables from (x, y, vx, vy) to (x, y, γ), where γ is the angle between the velocity vector and the x-axis. By using the Jacobi integral to express the speed magnitude as a function of position, the equations contain no explicit velocity components, reducing the four-dimensional phase space on an energy surface to three dimensions and facilitating geometric visualization.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Birkhoff Equations Explained | Term Definition
  description: An equivalent set of equations of motion for the circular restricted three-body problem, reducing the state variables from (x, y, vx, vy) to (x, y, γ), where γ is the angle between the velocity vector and the x-axis. By using the Jacobi integral to express the speed magnitude as a function of position, the equations contain no explicit velocity components, reducing the four-dimensional phase space on an energy surface to three dimensions and facilitating geometric visualization.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/birkhoff-equations/
---

# Birkhoff Equations

## Definition

The Birkhoff equations are an equivalent set of equations of motion for the circular restricted three-body problem. They reduce the state from the four components of position and velocity to the three quantities x, y, and the flight-path angle γ, where γ is the angle between the velocity vector and the x axis. Using the Jacobi integral to express the speed as a function of position removes the explicit velocity components, lowers the four-dimensional phase space on an energy surface to three dimensions, and makes geometric visualization easy \cite{pontaniPolyhedralRepresentationInvariant2016,giancottiLunarCaptureTrajectories2012}.

## Physical Mechanism and Engineering Value

The planar circular restricted three-body problem has four state components. The Jacobi constant equals twice the effective potential minus the speed squared, so at a fixed energy the speed depends only on position. Writing the velocity components as the speed multiplied by the cosine and sine of γ and substituting into the equations of motion gives three first-order equations for x, y, and γ. The rate of γ is set by the gradient of the effective potential and the velocity direction, and it is exactly the slope angle of the trajectory on the physical plane, so the Birkhoff equations portray the motion as a plane endowed with a slope field.

Positions where twice the effective potential minus the Jacobi constant is negative are forbidden, and no trajectory enters them. Near the collinear libration points the singular structure of the equations corresponds to the tubes of the invariant manifolds, and the three classes of transit, asymptotic, and bouncing trajectories occupy different regions of the x, y, γ space that can be told apart by the manifold tubes \cite{giancottiLunarCaptureTrajectories2012}. In studies of low-energy Earth-Moon transfers this representation works with the cylindrical isomorphic mapping and the polyhedral representation to identify lunar capture trajectories, homoclinic connections, and the geometry of manifold tubes.

## Related Concepts

- Three-Body Problem
- Optimal Control
- Trajectory Optimization
- [Jacobi Integral / Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Flight-Path Angle γ](/en/glossary/dynamics/foundations/flight-path-angle/)
- [Polyhedral Representation](/en/glossary/dynamics/foundations/polyhedral-representation/)
- [Cylindrical Isomorphic Mapping](/en/glossary/dynamics/foundations/cylindrical-isomorphic-mapping/)
