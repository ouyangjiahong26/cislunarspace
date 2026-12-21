---
title: Gravitational Delay
description: The excess propagation time of an electromagnetic signal passing near a massive body, which must be removed in precision Earth-Moon ranging.
keywords: Gravitational Delay, gravitational delay, measurement, tracking, radar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Gravitational Delay
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Gravitational Delay Explained | Term Definition
  description: The excess propagation time of an electromagnetic signal passing near a massive body, which must be removed in precision Earth-Moon ranging.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Gravitational Delay Explained | Term Definition
  description: The excess propagation time of an electromagnetic signal passing near a massive body, which must be removed in precision Earth-Moon ranging.
  image: /logo.png
permalink: /en/glossary/observation/gravitational-delay/
---

## Definition

Gravitational delay is a general-relativistic effect: a signal propagating through a gravitational field takes longer than in flat spacetime because of path bending and time dilation. When a massive body lies near the signal path, the excess delay is $\Delta t=\dfrac{2GM}{c^3}\ln\dfrac{r_1+r_2+R}{r_1+r_2-R}$, where $r_1$ and $r_2$ are the distances from the body to the two endpoints and $R$ is the endpoint separation. The result was given by Shapiro in 1964 and is also called the Shapiro delay; it is one of the four classical solar-system tests of general relativity \cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Physical Mechanism and Engineering Value

The magnitude scales with body mass and geometry. In an Earth-Moon link the Earth's gravity contributes tens of picoseconds and the Moon's less than one picosecond, while the Sun can contribute hundreds of microseconds near solar conjunction. Earth-Moon distance measurement, very-long-baseline interferometry, and two-way ranging now reach millimeter and picosecond precision, so gravitational delay must be removed term by term or it enters directly into clock-offset and station-coordinate estimates. In spacecraft orbit determination, the delays from the Sun, Earth, and Moon are computed along the signal path and applied as measurement corrections together with tropospheric and ionospheric delays.

## Related Concepts

- Monopulse Radar
- Pixel Skewing
- Ground Tracking
- State Monitoring
- [Inter-Satellite Ranging](/en/glossary/navigation/inter-satellite-ranging/)
- [Perturbation and Force Models](/en/glossary/dynamics/perturbation-models/)
- [Navigation Technology and Systems](/en/glossary/navigation/)
