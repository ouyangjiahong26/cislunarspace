---
title: Lunar Synodic Resonance (LSR)
description: An orbital resonance state in which the spacecraft orbital period and the lunar synodic period (about 29.5 days) form a simple integer ratio. It is a core mechanism for eclipse avoidance and long-term mission design for near-rectilinear halo orbits (NRHOs) such as Gateway's. Covers the M:N definition, BCR4BP periodicity conditions, typical NRHOs such as 9:2 and 4:1, and their use in long-term eclipse avoidance.
keywords: lunar synodic resonance, Lunar Synodic Resonance, LSR, synodic resonance, synodic-resonant orbit, synodic resonant orbit, NRHO, near-rectilinear halo orbit, eclipse avoidance, Gateway, BCR4BP, cislunar space, 9:2 resonance
aliases:
  - synodic-resonant orbit
  - synodic resonant orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-05
wechatShare:
  title: Lunar Synodic Resonance (LSR)
  desc: Orbital period in a simple integer ratio with the lunar synodic period, the core mechanism of eclipse avoidance for Gateway's NRHO.
  image: /logo.png
og:
  title: Lunar Synodic Resonance (LSR) Explained | Term Definition
  description: An orbital resonance state in which the spacecraft orbital period and the lunar synodic period (about 29.5 days) form a simple integer ratio. It is a core mechanism for eclipse avoidance and long-term mission design for near-rectilinear halo orbits (NRHOs) such as Gateway's.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lunar Synodic Resonance (LSR) Explained | Term Definition
  description: An orbital resonance state in which the spacecraft orbital period and the lunar synodic period (about 29.5 days) form a simple integer ratio. It is a core mechanism for eclipse avoidance and long-term mission design for near-rectilinear halo orbits (NRHOs) such as Gateway's.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/lsr/
---

# Lunar Synodic Resonance (LSR)

## Definition

Lunar Synodic Resonance (LSR) refers to a resonance state in which the spacecraft orbital period $T_{\text{orb}}$ and the lunar synodic period $T_{\text{syn}}$ (about 29.5 days, the time for the Sun-Earth-Moon geometric configuration to repeat once) satisfy a simple integer ratio:

$$\frac{T_{\text{orb}}}{T_{\text{syn}}} = \frac{P}{Q}$$

where $P$ and $Q$ are positive integers. It is often denoted as an $M:N$ synodic resonance: the spacecraft completes $M$ orbital revolutions while the Sun-Earth-Moon geometric configuration repeats $N$ times. Because the synodic period is determined by the relative motion of the Sun and the Moon, resonance gives the orbit predictable periodic repeatability under Sun-Earth-Moon geometry\cite{zimovan-spreenRectilinearHaloOrbits2020,boudadDynamicsSynodicResonant2020}.

Orbits satisfying this resonance are called synodic resonant orbits (synodic resonant orbit or synodic-resonant orbit) in the literature. The title of Boudad et al.'s paper uses Synodic Resonant to refer to near-rectilinear halo orbits\cite{boudadDynamicsSynodicResonant2020}, and NRHO rendezvous literature also uses the hyphenated form, for example the 9:2 synodic-resonant L2 NRHO serving as the Gateway baseline\cite{bucchioniRendezvousCislunarHalo2023}. The resonance ratio, period, and perilune radius of typical synodic-resonant NRHOs are listed in the example table in the next section.

## Mathematics and Dynamics

In the bicircular restricted four-body problem (BCR4BP), the Sun moves around the Earth-Moon barycenter at a constant angular rate $\omega_S$ (about $-0.925$ nondimensional units in the Earth-Moon rotating frame, corresponding to a synodic period of 29.5 days). The total period of an $M:N$ synodic resonant periodic orbit must satisfy

$$T_{4BP} = N \left| \frac{2\pi}{\omega_S} \right|$$

where $\left| 2\pi / \omega_S \right| \approx 29.5$ days. The orbit exhibits $M$ revolutions of geometry in the rotating frame, and the corresponding CR3BP single-revolution period is

$$T_{3BP} = \frac{N}{M} \left| \frac{2\pi}{\omega_S} \right|$$

\cite{oshimaMultipleFamiliesSynodic2022}

Because solar gravitational perturbation in the BCR4BP breaks the self-consistency of the CR3BP, synodic resonant periodic orbits must be obtained by continuation from CR3BP solutions: as the solar mass increases gradually from zero, the solution at each intermediate state is a near-periodic orbit of higher period in the CR3BP. When $M$ is even, two different BCR4BP periodic orbit families ($T_0$ family and $T_{1/2}$ family) may arise from the same CR3BP orbit, corresponding to two different symmetric initial conditions when the solar phase angles differ by $\pi$ at the initial epoch.

## Typical Examples and Eclipse Avoidance

The key value of lunar synodic resonance lies in eclipse avoidance: in the Sun-Moon and Sun-Earth rotating frames, the lobe geometry of the resonant orbit forms a predictable relative motion with the Earth/Moon shadow cones, and choosing an appropriate epoch allows the shadow to pass through the gaps between lobes, achieving long-term eclipse-free flight without propulsive maneuvers.

The table below lists parameters of several typical synodic-resonant NRHOs in the CR3BP Earth-Moon $L_2$ Halo family:

| Resonance ratio | Orbital period | Perilune radius | Apolune radius | Remarks |
|--------|----------|------------|------------|------|
| 9:2 | ≈6.56 days | ≈3150 km | ≈71000 km | Current Gateway baseline, 9 revolutions = 2 synodic periods (about 59 days) |
| 4:1 | ≈7.34 days | ≈5600 km | ≈75335 km | 4 revolutions = 1 synodic period. Larger eclipse margin |
| 3:1 | ≈9.79 days | ≈15000 km | ≈84500 km | Simpler resonance ratio, but higher perilune |
| 5:1 | ≈5.90 days | none | none | Perilune closer to the lunar surface |

In addition, higher-period orbit families near the NRHO also contain synodic resonant members, such as 2:1 P2HO1 (period about 14.76 days), 1:1 P2HO1 (period about 29.5 days), 3:2 P2HO1, etc., whose lobe/peak structure preserves eclipse avoidance geometry similar to that of 4:1 or 9:2\cite{williams2017targeting}.

## Application Points

1. Eclipse avoidance: in the BCR4BP, the trajectory of the 9:2 NRHO completely avoids the Earth's penumbra cone in the Sun-$B_1$ rotating frame, enabling purely ballistic long-term eclipse-free flight.
2. Long-term predictability: resonance repeatability allows accurate estimation of stationkeeping budgets for long-term presence and facilitates multi-spacecraft on-orbit phase planning (for example, two spacecraft operating independently on a 9:2 orbit with a solar phase-angle difference of $\pi$ without colliding).
3. Navigation and mission planning: the repetition of synodic-resonant Earth-Moon-Sun geometry reduces navigation solution complexity and makes launch window selection more flexible.

## Related Concepts

- [Halo Orbit Computation](/en/glossary/dynamics/libration-point-orbits/halo-orbit-computation/)

- [Eclipse Avoidance Path Constraint](/en/glossary/dynamics/optimal-control/trajectory-constraints/)

- [Station-Keeping](/en/glossary/dynamics/relative-guidance-control/station-keeping/)

- [Weak Stability Boundary](/en/glossary/dynamics/libration-point-orbits/wsb/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Orbital Resonance](/en/glossary/dynamics/libration-point-orbits/orbital-resonance/)

## References

- Lee, K., 2019, internal NASA report on Gateway NRHO 9:2 synodic resonant orbit analysis, bibliographic details to be completed
