---
title: Cislunar Transfer Orbits
description: The classification system, energy budget, invariant manifolds, and weak stability boundary transfer mechanisms of cislunar transfer orbits, as well as rendezvous and docking with target orbits.
wechatShare:
  title: Cislunar Transfer Orbits Overview
  desc: The dynamical mechanisms, energy budget, and engineering selection of cislunar transfer orbits.
  image: /logo.png
keywords: cislunar transfer orbit, TLI, ballistic capture, weak stability boundary, invariant manifold, energy budget
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-08-27
permalink: /en/cislunar-orbits/transfer/
---

# Cislunar Transfer Orbits

A cislunar transfer orbit is the dynamical channel by which a spacecraft travels from near-Earth space (such as a low Earth orbit, LEO) into a target operational orbit in cislunar space (such as an NRHO, DRO, libration-point orbit, or lunar orbit). Cislunar transfer design determines not only mission payload capacity and propellant consumption, but also profoundly affects launch window frequency, tracking and control visibility, and cislunar flight timing.

Under the complex multi-body gravitational field of cislunar space, transfer orbit design breaks through the traditional two-body Keplerian orbit assumption and widely exploits invariant manifolds around Lagrange points, weak stability boundaries (WSB), and multi-body gravitational perturbations, forming multiple technical paths such as high-energy direct transfers, low-energy manifold transfers, and capture via external gravitational assists.

## Transfer Orbit Classification and Dynamical Mechanisms

According to orbital energy, propulsion method, and the dynamical structure exploited, cislunar transfers can be divided into three mainstream categories:

| Transfer Architecture | Typical Flight Time | Cislunar Transfer Injection Velocity Increment ($\Delta V$) | Dynamical Mechanism and Characteristics | Applicable Mission Scenarios |
| :--- | :--- | :--- | :--- | :--- |
| Direct ballistic transfer | 3 to 5 days | 3.1 to 3.3 km/s | Based on two-body patched conics; short flight time and fast radiation belt transit, but high propellant consumption for orbit insertion braking | Crewed lunar landing (Apollo, Artemis), emergency cargo |
| Low-energy weak stability boundary transfer (WSB) | about 2 to 4 months | Comparable to direct transfer (difference within tens of m/s); savings occur at capture braking | Fly toward the Sun-Earth L1/L2 point direction and use solar gravitational tidal effects to raise the perilune, achieving unpowered or low-thrust ballistic capture | Scientific probes (GRAIL, CAPSTONE), cargo resupply |
| Invariant manifold transfer | weeks to months | 3.0 to 3.1 km/s | The spacecraft glides along the stable manifold tube of a libration-point periodic orbit and asymptotically enters the target orbit, nearly eliminating insertion maneuvers | Libration-point probes, lunar space station (Gateway) configuration deployment |

### 1. Direct Impulsive Transfer

A spacecraft accelerates in a near-Earth parking orbit through a single high-thrust Trans-Lunar Injection (TLI) burn, entering a large elliptical transfer orbit directly toward the Moon. This method imposes high thrust requirements on the propulsion system, and its injection window is clearly constrained by lunar phase; however, in crewed missions it can greatly compress astronauts' exposure time in the Van Allen radiation belts and deep-space microgravity environment.

### 2. Low-Energy Manifold Transfer and Weak Stability Boundary (WSB Transfer)

Low-energy transfer exploits the energy corridor in the Earth-Moon co-rotating frame. The spacecraft is injected into a deep-space transfer orbit headed toward the Sun-Earth L1/L2 direction with an apogee beyond the lunar orbit; solar gravity stretches the orbital eccentricity and adjusts orbital angular momentum, so the spacecraft returns to the lunar sphere of influence at very low speed relative to the Moon and is naturally captured ballistically by the lunar gravitational field. The launch energy of this transfer is comparable to that of a direct transfer (difference within tens of m/s), with the main savings occurring in the capture braking at arrival.

### 3. Continuous Low-Thrust Electric Propulsion Transfer

Spacecraft equipped with high-specific-impulse Hall thrusters or ion thrusters accelerate continuously over a long period, spiraling outward from low Earth orbit and smoothly joining the target orbit manifold near the Earth-Moon Lagrange points. This scheme trades several months of transfer time for a very high payload mass ratio.

## Energy Characteristics and Characteristic Velocity Representation

Cislunar transfer energy is usually measured by the characteristic energy $C_3$ (the square of hyperbolic excess velocity):

$$C_3 = v^2 - \frac{2\mu_E}{r}$$

where $v$ is the geocentric inertial velocity, $r$ is the geocentric distance, and $\mu_E$ is Earth's gravitational constant.

Starting from a 200 km altitude circular low Earth orbit, the $C_3$ required for Trans-Lunar Injection (TLI) typically ranges from $-2.0 \text{ km}^2/\text{s}^2$ to $-0.5 \text{ km}^2/\text{s}^2$, corresponding to a velocity increment of 3.12 to 3.20 km/s applied at perigee.

## Handover Match with Core Target Orbits

The terminal design of a transfer orbit must strictly match the geometry and energy state of the target orbit:

- Connecting with a near-rectilinear halo orbit (NRHO): enter via a stable manifold or perilune rendezvous, applying an insertion impulse of 200 to 400 m/s at perilune, or achieve weak-capture orbit insertion through a weak stability manifold at an extremely low cost of less than 50 m/s.
- Connecting with a distant retrograde orbit (DRO): DROs are large in scale and have no inherent manifold structure; typically, a perilune gravity assist combined with an apolune insertion maneuver is used, with an insertion impulse of about 100 to 300 m/s.
- Connecting with a lunar soft-landing descent orbit: after transitioning directly from the transfer orbit to a lunar parking orbit (such as a 100 km circular orbit) or NRHO, apply powered braking at perilune, then enter the powered descent phase.

## In-Depth Topics

- Trans-Lunar Injection Overview: read [TLI Overview](/en/cislunar-orbits/transfer/tli-overview/) to master the velocity increment budget and launch window search methods.
- Ballistic Capture Mechanisms: read [Ballistic Capture](/en/cislunar-orbits/transfer/ballistic-capture/) to gain a deeper understanding of the weak stability boundary and lunar gravitational dynamics.
- Manifold Transfer Design: read [Manifold Transfer and Optimization](/en/cislunar-orbits/transfer/tli-overview/) to learn how to use three-body manifold tubes to design zero-thrust orbit insertion channels.
- Low-Thrust Electric Propulsion Transfer: read [Low-Thrust Cislunar Transfer](/en/cislunar-orbits/transfer/ballistic-capture/) to explore continuous-thrust optimal control and ballistic integration strategies.
