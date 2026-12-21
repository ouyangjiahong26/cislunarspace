---
title: Smoothed Trajectory
description: In an ephemeris model, a continuous trajectory that satisfies high-precision dynamics, obtained by correcting a trajectory optimized in the circular restricted three-body problem using multiple shooting.
keywords: smoothed trajectory, Smoothed Trajectory, orbit design, periodic orbit, Halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Smoothed Trajectory
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Smoothed Trajectory Explained | Term Definition
  description: In an ephemeris model, a continuous trajectory that satisfies high-precision dynamics, obtained by correcting a trajectory optimized in the circular restricted three-body problem using multiple shooting.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Smoothed Trajectory Explained | Term Definition
  description: In an ephemeris model, a continuous trajectory that satisfies high-precision dynamics, obtained by correcting a trajectory optimized in the circular restricted three-body problem using multiple shooting.
  image: /logo.png
permalink: /en/glossary/orbits/smoothed-trajectory/
---

# Smoothed Trajectory

## Definition

A smoothed trajectory is a continuous trajectory obtained in an ephemeris model by correcting, with multiple shooting, an optimal trajectory first computed in the circular restricted three-body problem. It satisfies the high-fidelity dynamics while keeping the control profile of the original design \cite{yukikayamaLowthrustTrajectoryDesign2022}.

## Physical Mechanism and Engineering Value

Low-thrust trajectory optimization is usually carried out first in the circular restricted three-body problem, by a direct method or successive convex optimization, to obtain a solution that meets the end conditions and the thrust limits. Integrating that solution directly in an ephemeris model leaves residuals in the end conditions and the continuity constraints, because of the Sun's gravity, the eccentricity of the lunar orbit, and other perturbations. Multiple shooting cuts the trajectory into segments, takes the node states of the original solution as the initial guess, corrects only the node states while keeping the control of each segment unchanged or adjusting it slightly, and runs Newton iterations on the continuity at the nodes and the end constraints. Once the residuals converge, the trajectory is integrated with the high-fidelity model within each segment and is continuous at the nodes.

The step is called smoothing because it removes the discontinuities caused by switching models instead of re-optimizing. The cost increase is usually small since only node states move, but if the original solution sits near the thrust saturation boundary the corrected one may cross it, and a constrained re-optimization is needed. Only the smoothed trajectory is flyable and usable as the nominal trajectory for navigation and guidance.

## Related Concepts

- [Synodic Resonant Periodic Orbit](/en/glossary/orbits/resonant-orbit-family/)
- [Halo Orbit Amplitude](/en/glossary/orbits/halo-orbit/)
- [Near-Rectilinear Halo Orbit](/en/glossary/orbits/nrho/)
- [Orbital Stability Index](/en/glossary/orbits/orbital-stability-index/)
- [Multiple Shooting Method](/en/glossary/orbits/multiple-shooting/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
