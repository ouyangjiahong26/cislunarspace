---
title: Earth-Halo-Moon Relay Path (EHM Path)
description: The total length and delay model of the communication geometric path in which signals are forwarded from Earth via an L3 or L2 halo-orbit satellite to the Moon.
keywords: Earth-Halo-Moon Relay Path, EHM Path, EHM, communication link
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Earth-Halo-Moon Relay Path
  desc: Geometric and link budget analysis of the cislunar libration-point relay communication path.
  image: /logo.png
permalink: /en/glossary/communication/ehm/
---

# Earth-Halo-Moon Relay Path (EHM Path)

## Definition

The complete spatial geometric transmission path along which a communication signal departs from a ground station, is forwarded by an Earth-Moon libration-point halo-orbit relay satellite, and finally reaches a lunar surface or near-Moon probe.

## Physical Mechanism and Engineering Value

Free-space attenuation of a space signal is proportional to the square of the transmission distance. In deep-space link budgets, the variation in Earth-Halo-Moon relay path length directly determines the received signal-to-noise ratio and communication bit error rate \cite{contiDesignHaloOrbit2025}. When the halo-orbit satellite moves to the near-Moon side, the satellite-Moon link attenuation decreases, but the satellite-Earth link distance increases accordingly. In overall communication system design, the orbit amplitude and phase must be comprehensively optimized according to the relay satellite antenna gain distribution and ground deep-space station aperture, to balance the two-way link margin over the full orbital period.

## Related Concepts

- [L2 Point Relay Communication](/en/glossary/communication/l2-point-relay-communication/)
- [Inter-Satellite Visibility](/en/glossary/communication/inter-satellite-visibility/)
- [Hybrid Communication-Navigation Constellation](/en/glossary/communication/hybrid-communication-navigation-constellation/)
