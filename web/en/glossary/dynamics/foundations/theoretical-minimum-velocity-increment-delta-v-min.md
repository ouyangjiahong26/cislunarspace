---
title: Theoretical Minimum Velocity Increment
description: A lower bound on the velocity increment calculated from the difference in Jacobi constants between two orbits. Expressed in terms of the velocities of the two orbits at perilune and the Jacobi constant difference, it gives the energy lower bound required for any transfer. In one study, the total velocity increment of PRM (365 m/s) is closer to the theoretical minimum (279.2 m/s) than that of LFM (459.6 m/s).
keywords: Theoretical Minimum Velocity Increment, delta-V min
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Theoretical Minimum Velocity Increment
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Theoretical Minimum Velocity Increment Explained | Term Definition
  description: A lower bound on the velocity increment calculated from the difference in Jacobi constants between two orbits. Expressed in terms of the velocities of the two orbits at perilune and the Jacobi constant difference, it gives the energy lower bound required for any transfer. In one study, the total velocity increment of PRM (365 m/s) is closer to the theoretical minimum (279.2 m/s) than that of LFM (459.6 m/s).
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Theoretical Minimum Velocity Increment Explained | Term Definition
  description: A lower bound on the velocity increment calculated from the difference in Jacobi constants between two orbits. Expressed in terms of the velocities of the two orbits at perilune and the Jacobi constant difference, it gives the energy lower bound required for any transfer. In one study, the total velocity increment of PRM (365 m/s) is closer to the theoretical minimum (279.2 m/s) than that of LFM (459.6 m/s).
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/theoretical-minimum-velocity-increment-delta-v-min/
---

# Theoretical Minimum Velocity Increment

## Definition

The theoretical minimum velocity increment is a lower bound on the velocity increment computed from the difference in Jacobi constant between two orbits. It is expressed with the velocities of the two orbits at perilune and the Jacobi constant difference, and gives the energy lower bound for any transfer. In that study the total velocity increment of the Perilune Rendezvous Method (PRM), 365 m/s, is closer to the theoretical minimum of 279.2 m/s than that of the Lunar Fly-by Method (LFM), 459.6 m/s \cite{kikuchiPeriluneRendezvousMethod2022}.

## Physical Mechanism and Engineering Value

In the circular restricted three-body problem the Jacobi constant equals twice the effective potential minus the speed squared. An impulse applied at a fixed position leaves the position unchanged, so the change in speed maps directly onto a change in Jacobi constant. To move a spacecraft from one orbit to another with a different Jacobi constant, the speed must at least be changed from the value of the old orbit to the value of the new orbit at some location, and that difference is the lower bound on the velocity increment. The bound is evaluated with the perilune velocities of the two orbits because the speed is highest at perilune and a given constant difference therefore requires the smallest speed change there. A real transfer must also change the orbital plane, adjust phasing, and meet flight-time constraints, so its velocity increment always exceeds the bound.

The theoretical minimum serves as an absolute yardstick for transfer options. In cargo transfers from Earth to a near-rectilinear halo orbit, the Perilune Rendezvous Method (PRM) first decelerates into an elliptical lunar orbit, waits until the orbital plane coincides with that of the target orbit, and then enters the near-rectilinear halo orbit with a small impulse, so its total velocity increment is closer to the theoretical minimum than that of the Lunar Fly-by Method (LFM) and it is more efficient in energy. Computing the bound first and then comparing the gap of candidate schemes quickly discards options that are far from optimal and indicates how much room further optimization still has.

## Related Concepts

- [Flight-Path Angle γ](/en/glossary/dynamics/foundations/flight-path-angle/)
- [Spherical Harmonic Model](/en/glossary/dynamics/perturbation-models/spherical-harmonic-model/)
- Ephemeris Model
- [Artificial Libration Point](/en/glossary/dynamics/libration-point-orbits/artificial-libration-point/)
- [Jacobi Integral / Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Perilune Database](/en/glossary/dynamics/foundations/perilune-database/)
