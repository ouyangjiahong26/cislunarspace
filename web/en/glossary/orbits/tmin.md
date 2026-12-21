---
title: Minimum-Thrust Trajectory
description: A trajectory that minimizes the thrust value for given angular distances and boundary conditions. Used to verify the existence of a solution and to correct the allocation of angular distances between the geocentric and selenocentric segments.
keywords: minimum-thrust trajectory, Minimum-Thrust Trajectory, T_min, cislunar space, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Minimum-Thrust Trajectory
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Minimum-Thrust Trajectory Explained | Term Definition
  description: A trajectory that minimizes the thrust value for given angular distances and boundary conditions. Used to verify the existence of a solution and to correct the allocation of angular distances between the geocentric and selenocentric segments.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Minimum-Thrust Trajectory Explained | Term Definition
  description: A trajectory that minimizes the thrust value for given angular distances and boundary conditions. Used to verify the existence of a solution and to correct the allocation of angular distances between the geocentric and selenocentric segments.
  image: /logo.png
permalink: /en/glossary/orbits/tmin/
---

# Minimum-Thrust Trajectory

## Definition

A minimum-thrust trajectory is a low-thrust trajectory that minimizes the thrust magnitude for given boundary conditions and a given allocation of angular travel between the geocentric and the selenocentric segments. It is used to verify that a solution exists and to correct the allocation of angular distance between the two segments \cite{yoonMinimumfuelLowthrustTrajectories2023}.

## Physical Mechanism and Engineering Value

Low-thrust Earth-Moon transfers are often split at an agreed patching boundary, such as the lunar sphere of influence or the neck region near L1 into a geocentric and a selenocentric segment, each satisfying circular or prescribed end conditions. The angle flown within a segment is its angular distance. For a fixed thrust, a longer angular distance gives more time to change the energy but a longer flight, while a very short one leaves the thrust too little time to raise the orbit to the target, and the equations have no solution. Each allocation therefore has a critical thrust below which the problem is infeasible, and that critical value is the minimum thrust.

The solve treats the thrust magnitude as the unknown with the flight time fixed, a single-parameter problem that converges more readily than a direct fuel optimization. The curve of minimum thrust against allocation gives the feasible region on one side, and on the other its lowest point shows which segment should receive more angular travel, which becomes the starting point for fuel optimization.

## Related Concepts

- Libration Point Orbit
- State Transition Matrix
- Six-Degree-of-Freedom
- [Gauss Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Geocentric Segment](/en/glossary/orbits/geocentric-segment/)
- [Selenocentric Segment](/en/glossary/orbits/selenocentric-segment/)
- [Thrust-Magnitude Continuation](/en/glossary/orbits/thrust-magnitude-continuation/)
