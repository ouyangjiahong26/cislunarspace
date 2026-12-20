---
title: DRO (Distant Retrograde Orbit)
description: Dynamical mechanisms, stability analysis, orbit family evolution, and engineering application scenarios of distant retrograde orbits (DROs).
keywords: DRO, distant retrograde orbit, Distant Retrograde Orbit, three-body dynamics, orbital stability
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-08-27
permalink: /en/cislunar-orbits/dro/
wechatShare:
  title: Overview of Distant Retrograde Orbits (DROs)
  desc: Mechanisms and applications of long-term stable orbits in three-body dynamics.
  image: /logo.png
og:
  title: Overview of Distant Retrograde Orbits (DROs)
  description: Mechanisms and applications of long-term stable orbits in three-body dynamics.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Overview of Distant Retrograde Orbits (DROs)
  description: Mechanisms and applications of long-term stable orbits in three-body dynamics.
  image: /logo.png
---

# Distant Retrograde Orbit (DRO)

The Distant Retrograde Orbit (DRO) is a very important class of large-scale planar periodic orbits in the circular restricted three-body problem (CR3BP). A spacecraft moves in a retrograde direction around the Moon in the Earth-Moon rotating frame, opposite to the revolution direction of the Earth-Moon line.

Such orbits possess excellent dynamical stability and can operate stably for decades without frequent stationkeeping maneuvers, making them ideal deployment locations for cislunar space stations, fuel depots, and space infrastructure.

## Dynamical Mechanism and Origin of Stability

Ordinary lunar prograde orbits are easily and strongly perturbed by Earth's gravity; at higher altitudes they are highly prone to orbital drift or even escape. The reason DROs can maintain long-term natural stability is essentially that their retrograde motion and the Coriolis force form a unique dynamic balance:

1. Stabilizing effect of the Coriolis force: In the rotating reference frame, retrograde motion keeps the Coriolis force acting on the spacecraft always directed toward the center of the Moon; together with the Moon's central gravity, this enhances the orbit's restoring force against external perturbations.
2. Jacobi constant and phase-space structure: A DRO lies in a region of closed Kolmogorov-Arnold-Moser (KAM) invariant tori in phase space; the zero-velocity surface forms a natural gravitational potential barrier outside the orbit, blocking channels for the orbit to diffuse outward.
3. Low maintenance cost: Under high-precision ephemeris perturbation models that include solar gravity and lunar nonspherical gravity, the annual stationkeeping delta-V of a DRO satellite is typically less than 5 m/s.

## Comparison with Near-Rectilinear Halo Orbits (NRHOs)

| Feature dimension | Distant Retrograde Orbit (DRO) | Near-Rectilinear Halo Orbit (NRHO) |
| :--- | :--- | :--- |
| Spatial geometry | Lies in the Earth-Moon rotating plane, retrograde around the Moon, with amplitudes on the order of 40,000 to 100,000 km | Perpendicular to the Earth-Moon rotating plane, highly elongated, with perilune above the polar region |
| Natural stability | Extremely high; linearly stable in the three-body model, strong resistance to external perturbations | Weakly unstable, with local hyperbolic structure; requires periodic orbit correction |
| Annual stationkeeping delta-V | Less than 5 m/s | About 2 to 10 m/s |
| Lunar surface accessibility | Departing DRO into low lunar orbit requires a large deceleration burn; high cost for lunar surface stay | Low perilune altitude; low braking cost to enter the lunar landing sequence (NRHO insertion burn about 200 to 400 m/s) |
| Core engineering role | Cislunar deep-space transportation hub, long-term storage of bulky supplies, deep-space astronomical observation | Manned lunar landing transit station, routine communication relay for lunar polar regions |

## Typical Application Scenarios

Relying on its excellent dynamical properties, the DRO mainly serves the following mission roles:

- Space outpost and supply distribution depot: As a large space platform capable of long-term autonomous parking, it stores fuel, building materials, and scientific instruments, reducing the resupply burden of lunar surface exploration.
- Space debris removal and test range: Because of its long-term orbital stability, it can serve as a final safe parking zone for retired spacecraft.
- Low-energy transfer hub: Using manifold connections and bifurcated orbits in phase space, spacecraft can transfer from DRO to L1/L2 halo orbits, building an efficient cislunar transportation network.

## In-Depth Topics

- Design parameters and orbit families: Read [DRO Design Parameters](/en/cislunar-orbits/dro/design-method/) to learn initial value selection and continuation procedures for planar periodic orbits.
- Transfer and phasing control: Read [DRO Phasing via Lyapunov Orbit Transition](/en/glossary/dynamics/libration-point-orbits/dld/) to learn multi-spacecraft formation and low-cost phase reconfiguration methods.
