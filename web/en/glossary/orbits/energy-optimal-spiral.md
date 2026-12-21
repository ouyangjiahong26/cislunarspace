---
title: Energy-Optimal Spiral
description: A spiral orbit departing from the apogee of a geostationary transfer orbit (GTO), with the thrust direction aligned with the velocity vector to maximize the time rate of increase of the natural Hamiltonian.
keywords: energy-optimal spiral, Energy-Optimal Spiral, transfer orbit, periodic orbit, halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Energy-Optimal Spiral
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Energy-Optimal Spiral Explained | Term Definition
  description: A spiral orbit departing from the apogee of a geostationary transfer orbit (GTO), with the thrust direction aligned with the velocity vector to maximize the time rate of increase of the natural Hamiltonian.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Energy-Optimal Spiral Explained | Term Definition
  description: A spiral orbit departing from the apogee of a geostationary transfer orbit (GTO), with the thrust direction aligned with the velocity vector to maximize the time rate of increase of the natural Hamiltonian.
  image: /logo.png
permalink: /en/glossary/orbits/energy-optimal-spiral/
---

# Energy-Optimal Spiral

## Definition

An energy-optimal spiral is a low-thrust spiral that departs from the apogee of a geostationary transfer orbit with the thrust direction aligned with the velocity vector, so that the time rate of increase of the natural Hamiltonian is maximized \cite{coxTransitCapturePlanar2021}.

## Physical Mechanism and Engineering Value

In the circular restricted three-body problem the Hamiltonian, which has no explicit time dependence, is conserved along unpowered arcs. Under thrust its time derivative equals the dot product of the thrust acceleration with the velocity. To raise the orbital energy as fast as possible the thrust must point along the velocity. Tangential thrust increases the semi-major axis monotonically while the eccentricity changes little, so in the inertial frame the trajectory is a spiral that widens revolution by revolution from apogee until the energy suffices to enter the target manifold or escape Earth's gravity \cite{coxTransitCapturePlanar2021}.

Compared with optimal-control low-thrust transfers, the tangential-thrust strategy avoids a two-point boundary value problem and only needs the orbit to be integrated with the thrust direction updated along the way, which makes it a good initial guess or engineering approximation. Edelbaum-type methods take the thrust direction from the primer vector, and the energy change is again governed by the dot product of thrust and velocity \cite{kechichianReformulationEdelbaumsLowthrust1997}. Cox et al. patch this kind of spiral onto invariant manifolds of libration point orbits: low thrust carries the spacecraft onto the manifold, which then provides the natural transfer and capture, confining the low-thrust arcs to the vicinity of Earth.

## Related Concepts

- [Low-Energy Lunar Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Inner and Outer Transfer](/en/glossary/orbits/low-energy-transfer/)
- Phasing Trajectory
- [Earth-Escape Spiral](/en/glossary/orbits/earth-escape-spiral/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Super-Geostationary Transfer Orbit (sGTO)](/en/glossary/orbits/sgto/)
