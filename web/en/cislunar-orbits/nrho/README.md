---
title: Near-Rectilinear Halo Orbit (NRHO)
description: Dynamical mechanisms, stability characteristics, orbit family evolution, and engineering applications of near-rectilinear halo orbits.
keywords: NRHO, near-rectilinear halo orbit, Near-Rectilinear Halo Orbit, L1 NRHO, L2 NRHO, restricted three-body problem
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-08-27
permalink: /en/cislunar-orbits/nrho/
wechatShare:
  title: Overview of Near-Rectilinear Halo Orbits (NRHOs)
  desc: Characteristics and engineering applications of near-rectilinear halo orbits in three-body dynamics.
  image: /logo.png
og:
  title: Overview of Near-Rectilinear Halo Orbits (NRHOs)
  description: Characteristics and engineering applications of near-rectilinear halo orbits in three-body dynamics.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Overview of Near-Rectilinear Halo Orbits (NRHOs)
  description: Characteristics and engineering applications of near-rectilinear halo orbits in three-body dynamics.
  image: /logo.png
---

# Near-Rectilinear Halo Orbit (NRHO)

The Near-Rectilinear Halo Orbit (NRHO) is a special class of three-dimensional periodic orbits extended from the halo orbit family in the circular restricted three-body problem (CR3BP). Such orbits are distributed near the Earth-Moon Lagrange points L1 and L2; their spatial geometry is highly elongated perpendicular to the Earth-Moon rotating plane, and their projection in the rotating frame is approximately a straight line, hence the name near-rectilinear halo orbit.

In deep-space exploration engineering, NRHOs have unique locational advantages: they maintain good visibility of the lunar polar regions over long periods while requiring very low delta-V for orbit insertion and departure maneuvers, making them the core selected orbit for the Lunar Gateway space station and crewed lunar landing transit.

## Dynamical Mechanism and Stability

An NRHO is essentially a branch of the halo orbit family that evolves toward the Moon and has a very large amplitude ratio. Its core dynamical features are reflected in the following aspects:

1. Three-dimensional large amplitude and geometric configuration: the vertical amplitude of an NRHO is much larger than its in-plane amplitude; the perilune altitude is typically a few hundred to several thousand kilometers, and the apolune can reach 70,000 km. Southern family members pass over the lunar north pole at perilune and extend far toward the south pole during the apolune segment; the northern family is their mirror image. This orbit configuration avoids frequent Earth occultation and lunar eclipse, helping the spacecraft maintain continuous solar array illumination and Earth tracking and communication.
2. Weak hyperbolic instability: NRHOs lie near the stability boundary of the halo orbit family and exhibit weak hyperbolic instability. Taking the 9:2 resonant member commonly used in engineering as an example, its unstable Floquet multiplier magnitude is about 2 to 3 (about 2.2 at the endpoints), far smaller than the multiplier magnitudes of hundreds typical of large-scale halo orbits, so errors grow only slowly each revolution. The spacecraft only needs periodic correction maneuvers on the order of centimeters to meters (annual budget of a few m/s; modern targeting and predictive control methods can reduce this to ≤ 2 m/s) to maintain the orbit over the long term.
3. Resonance and perturbation response: under real ephemeris perturbation models (including solar gravity, lunar nonspherical gravity, etc.), orbits with Earth-Moon resonance characteristics are usually preferred (for example, the 9:2 synodic resonance, with a period of about 6.56 days), so that the orbital perturbation period aligns favorably with the Moon's revolution, further reducing the energy cost of stationkeeping.

## Orbit Classification and Selection

According to the libration point location and north-south orientation, NRHOs are divided into four types. The southern and northern families at the same L point are mirror images of each other: the southern family's apolune segment extends over the southern hemisphere and its perilune passes near the lunar north pole, and vice versa for the northern family:

| Orbit type | Perilune passes | Apolune extension | Typical period | Core advantage |
| :--- | :--- | :--- | :--- | :--- |
| L1 southern NRHO | Over the lunar north side | Lunar south side (Earth side) | About 6.5 to 10 days | Good sustained visibility of the lunar south polar region, low insertion energy for Earth-Moon transfer |
| L1 northern NRHO | Over the lunar south side | Lunar north side (Earth side) | About 6.5 to 10 days | Suitable for lunar north pole science exploration and relay |
| L2 southern NRHO | Over the lunar north side | Lunar south side (far-side far end) | About 6.5 to 9 days | Routine communication relay covering both the lunar south pole and the far side |
| L2 northern NRHO | Over the lunar south side | Lunar north side (far-side far end) | About 6.5 to 9 days | Long-term tracking and relay for high-latitude lunar far-side regions |

NASA's Artemis Lunar Gateway has selected the L2 southern 9:2 synodic-resonant NRHO. Its perilune is about 1500 to 3000 km (varying slightly among reference solutions), with one revolution every 6.56 days. After passing over the lunar north pole at perilune, apolune swings out to about 70,000 km from the lunar surface, beyond the lunar south pole; the spacecraft spends most of each period over the lunar south pole, providing long-duration uninterrupted communications support and transit resupply for lunar south pole exploration missions.

## Engineering Application Value

- Crewed lunar landing transit hub: A spacecraft departing Earth on a trans-lunar transfer orbit needs only about 200 to 400 m/s of insertion burn to enter the NRHO. The braking energy to descend from the NRHO to the lunar south pole surface is also significantly lower than descending directly from a low circular lunar orbit.
- Long-life stationkeeping: Thanks to its weakly unstable dynamical characteristics and carefully chosen resonance parameters, a spacecraft on the NRHO can operate stably for more than ten years using only low thrust or tiny impulses, without being severely disrupted by lunar nonspherical gravity mascons as in low lunar orbits.
- Full-time communication coverage: The NRHO's apolune hangs high above the polar region, effectively avoiding lunar line-of-sight blockage of Earth and the lunar surface, making it an excellent relay platform for polar bases and crewed landers.

## In-Depth Topics

- L1 point NRHO details: Read [L1 NRHO Characteristics](/en/cislunar-orbits/nrho/l1-nrho/) to learn the dynamical mechanism for low-energy approach from the Earth side.
- L2 point NRHO details: Read [L2 NRHO Characteristics](/en/cislunar-orbits/nrho/l2-nrho/) to learn about orbit design for lunar far-side relay and routine south pole coverage.
- Stationkeeping and control: Read [NRHO Stability and Stationkeeping](/en/cislunar-orbits/nrho/stability-maintenance/) to learn differential correction and targeted maneuver algorithms.
- High-precision computation with real ephemerides: Read [Real Ephemeris Computation](/en/cislunar-orbits/nrho/ephemeris-computation/) to learn numerical methods for continuation from three-body models to high-precision ephemerides.
- Engineering examples: Read [Gateway Mission Case Analysis](/en/cislunar-orbits/nrho/gateway-cases/) for an in-depth analysis of the engineering design of the international lunar orbital station.
