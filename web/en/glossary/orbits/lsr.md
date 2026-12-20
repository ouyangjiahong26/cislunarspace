---
title: Lunar Synodic Resonance (LSR)
description: A resonant orbital dynamical configuration in which the spacecraft orbital period has a specific rational ratio to the Earth-Moon synodic period.
keywords: lunar synodic resonance, LSR, orbits
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Lunar Synodic Resonance (LSR)
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/orbits/lsr/
---

# Lunar Synodic Resonance (LSR)

## Definition

Lunar Synodic Resonance (LSR) refers to a dynamical resonant state in which the orbital period of a periodic orbit around the Earth-Moon collinear Lagrange point (L1/L2), such as a near-rectilinear halo orbit (NRHO), has a rational ratio $p:q$ to the Earth-Moon synodic period relative to the Sun (the Earth-Moon synodic month, about 29.53 days), with $p$ orbital periods equaling $q$ synodic months.

## Physical Mechanism and Engineering Value

Lunar synodic resonance is decisive for power supply and orbital stability control in long-duration cislunar station missions:

1. Earth eclipse avoidance mechanism: For cislunar space stations relying on solar array power (such as NASA's Lunar Gateway), shading of sunlight by the Earth (Earth eclipse) causes onboard power interruption and severe thermal cycling. Choosing the 9:2 resonance (that is, every 9 NRHO orbital periods are about 2 synodic months, with a single-period time of about 6.56 days) locks the relative geometric phase of the Sun, Earth, and Moon, keeping the spacecraft in direct sunlight at apolune and achieving complete avoidance of long Earth eclipses for years to decades \cite{spreenTrajectoryDesignTargeting2021}.
2. Intrinsic stability of orbital resonance: In the four-body gravitational field (Sun, Earth, Moon, spacecraft), resonant orbits can form a dynamical balance with solar gravitational perturbations, avoiding unstable drift divergence caused by accumulation of perturbation phase.
3. Periodicity of TT&C and communication windows: The resonant configuration ensures highly deterministic periodic repetition of Earth-/Moon-facing communication links and polar relay windows, greatly simplifying TT&C scheduling between ground stations and lunar landing sites.

## Related Concepts

- [Out-of-plane Amplitude (Az)](/en/glossary/orbits/az/)
- [Orbit Maintenance Cost](/en/glossary/orbits/orbit-maintenance-cost/)
- [Reference Orbit](/en/glossary/navigation/reference-orbit/)
- [Transfer Family](/en/glossary/orbits/transfer-family/)

## References

- McGuire M L. Orbit selection and maintenance for the Lunar Orbital Platform-Gateway. *NASA Glenn Research Center Technical Report*, NASA/TM-2018-220085, 2018.
- Sanna A, Celletti A, Pucacco G. Dynamical features of Earth-Moon Near Rectilinear Halo Orbits under Solar perturbations. *Aerospace*, 2024, 11(6): 460.
