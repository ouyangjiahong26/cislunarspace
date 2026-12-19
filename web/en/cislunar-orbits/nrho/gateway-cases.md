---
title: Gateway Engineering Case
description: The NRHO orbit selection rationale, international cooperation model, and Earth-Moon round-trip design of NASA's Lunar Gateway mission.
wechatShare:
  title: Gateway Engineering Case
  desc: The NRHO orbit selection rationale, international cooperation model, and Earth-Moon round-trip design of NASA's Lunar Gateway mission.
  image: /logo.png
keywords: Gateway, Artemis, Lunar Gateway, NRHO applications, international cooperation
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-10-01
permalink: /en/cislunar-orbits/nrho/gateway-cases/
---

> Article author: 天疆说
>
> Article edit source: [CislunarSpace](https://cislunarspace.cn)
>
> Source: <https://cislunarspace.cn>

# Gateway Engineering Case

## Overview of the Lunar Gateway

NASA's Lunar Gateway is the core infrastructure of the Artemis program, a small space station planned to operate in cislunar space\cite{smithArtemisProgramOverview2020}. Unlike the International Space Station (ISS), Gateway does not reside in a permanent orbit; instead, it operates on the L2 southern 9:2 synodic-resonant NRHO, orbiting the Moon once every about 6.56 days, supporting deep-space missions and polar landings\cite{crusanDeepSpaceGateway2018}.

Gateway chose the NRHO as its operational orbit mainly based on the following considerations:

1. Orbital stability: the weak hyperbolic instability of the NRHO is weak, requiring little propellant for stationkeeping
2. Lunar surface accessibility: the transfer ΔV from the NRHO to the lunar poles is about 200-400 m/s, better than LEO
3. Communication coverage: it hovers over the lunar south pole for most of each period, giving good visibility of the polar landing sites
4. Deep-space transit: the NRHO can serve as an intermediate station for Earth-Moon round trips and deep-space missions

Gateway's target NRHO parameters are a perilune altitude of about 1500 to 3000 km, passing over the lunar north pole; an apolune about 70,000 km from the Moon's center extending beyond the lunar south pole; and a period of about 6.56 days. A reference trajectory covering 15 consecutive years has been published\cite{leeWhitePaperGateway2019}.

## International Cooperation Model

Gateway is one of the largest multilateral space cooperation projects to date, with each participant responsible for developing and operating different modules:

| Participant | Module | Function |
| -------- | ------ | ------ |
| United States NASA | Power and Propulsion Element (PPE), Habitation and Logistics Outpost (HALO) | Power, propulsion, life support |
| Europe ESA | European System Providing Refuelling, Infrastructure and Telecommunications (ESPRIT) | Propellant refueling, communications enhancement |
| Japan JAXA | International Habitation Module (I-HAB) | Crew habitation, scientific experiments |
| Canada CSA | Canadarm3 robotic arm | External robotic operations |

Each module is designed to operate independently or cooperatively on the Gateway NRHO, reflecting the design philosophy of modularity and multinational cooperation\cite{crusanDeepSpaceGateway2018,nasaGatewayCislunarSpringboard2023}.

## Earth-Moon Transfer Design

The transfer from Earth to the Gateway NRHO is usually divided into two stages:

1. Trans-lunar injection (TLI): launch from LEO or directly into a trans-lunar transfer orbit
2. NRHO insertion: after arriving near the Moon, join the target orbit along the stable manifold and perform an insertion maneuver\cite{williams2017targeting}

A typical TLI energy budget is about $\Delta V \approx 3.1-3.3$ km/s referenced to LEO, and the NRHO insertion maneuver after reaching the lunar sphere of influence is about 200-400 m/s.

## Comparison of Alternatives

During the Gateway planning phase, the DRO was also considered as an alternative operational orbit. By comparison:

| Feature | NRHO | DRO |
| ------ | ------ | ----- |
| Lunar surface accessibility | Good; 200-400 m/s to the poles | Poor |
| Stationkeeping ΔV | A few m/s per year; modern methods can go below 2 m/s/year | Almost control-free, linearly stable in CR3BP |
| Earth communications | Good | Good (better) |
| Lunar south pole coverage | Good; southern family members hover over the south pole for most of the period | Moderate |
| Engineering maturity | Lower; Gateway is the first large-scale application, and CAPSTONE has already flown a similar orbit\cite{agasid2025cislunar} | Artemis 1 actually used a distant retrograde orbit around the Moon |

In the end, NASA selected the NRHO as Gateway's operational orbit mainly because of its accessibility advantage to the lunar surface, especially the south pole landing zone.
