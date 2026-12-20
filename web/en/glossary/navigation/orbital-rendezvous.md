---
title: Orbital Rendezvous
description: The astrodynamics process in which two or more spacecraft in a particular gravitational field eliminate relative position and velocity deviations through orbital maneuvers to achieve precise rendezvous or docking.
keywords: orbital rendezvous, Orbital Rendezvous, orbital maneuver, relative navigation, space rendezvous and docking
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-06
wechatShare:
  title: Orbital Rendezvous
  desc: A one-stop resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
permalink: /en/glossary/navigation/orbital-rendezvous/
related:
  - ref: navigation/passive-safety
    relation: related
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
  - ref: navigation/collision-avoidance-maneuver
    relation: related
  - ref: navigation/proximity-operations
    relation: related
  - ref: navigation/on-orbit-servicing
    relation: related
---

# Orbital Rendezvous

## Definition

Orbital rendezvous refers to the complete controlled dynamical flight process in which a chaser spacecraft, through a series of autonomous or ground-guided orbital maneuvers, changes its orbital geometric parameters and along-track phase, and finally meets the target spacecraft at the same spatial orbital position at a predetermined time while eliminating the relative velocity vector between them\cite{fehseAutomatedRendezvousDocking2003}.

## Physical Mechanisms and Engineering Value

In the multi-body, non-autonomous dynamical environment of cislunar space, orbital rendezvous faces complex mechanical constraints from coupled gravitational gradients of multiple bodies and strongly nonlinear perturbations:

1. Maneuver arc design and multi-impulse optimization: the two-body Keplerian Hohmann transfer model cannot simply be carried over; full-trajectory optimization must be performed through three-body Lambert multi-impulse algorithms, invariant manifold tube topology matching, or sequential quadratic programming.
2. Connection between far-range guidance and terminal approach: the rendezvous process is usually divided into a phase adjustment segment, a long-range guidance segment, a short-range approach segment, and a final translation and closing segment. The stages require coordinated switching among angle, range, and relative lidar measurement modes.
3. Safety corridor and collision avoidance margin: considering the rapid growth of uncertainty caused by cislunar gravitational perturbations, maneuver trajectory planning must introduce passive safety drift ellipses and keep-out cone constraints to prevent catastrophic collisions caused by ignition failures.

Orbital rendezvous technology is general key technical support for on-orbit transfer of lunar samples, assembly and construction of cislunar space stations, and astronaut round-trip rescue.

## Related Concepts

- [Halo Orbit Rendezvous](/en/glossary/navigation/halo-orbit-rendezvous/)
- [Reference Orbit](/en/glossary/navigation/reference-orbit/)
- [Approach Phase](/en/glossary/orbits/approach-phase/)
- [Two-Impulse Rendezvous](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)
- [Passive Safety](/en/glossary/navigation/passive-safety/)
- [Rendezvous Interoperability Standard (IRSIS)](/en/glossary/navigation/rendezvous-interoperability-standard/)
- [Collision Avoidance Maneuver (CAM)](/en/glossary/navigation/collision-avoidance-maneuver/)
- [Proximity Operations](/en/glossary/navigation/proximity-operations/)
- [On-Orbit Servicing (OOS)](/en/glossary/navigation/on-orbit-servicing/)

## References

- Luo, Y. Z., Zhang, J., & Li, H. Y. Survey on orbital rendezvous and proximity operations for space missions. Chinese Journal of Aeronautics, 2014, 27(1): 1-11.
