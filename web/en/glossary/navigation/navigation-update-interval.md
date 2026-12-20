---
title: Navigation Update Interval
description: 'The time interval between two navigation measurements. In continuous-thrust station-keeping in cislunar space, the navigation system cannot provide real-time state information, and the typical interval is two days. The navigation update interval directly affects the error accumulation of the linearized dynamics model: the longer the interval, the greater the model error. For near-rectilinear halo orbits, shortening the navigation interval (e.g., from two days to six hours) can significantly improve the station-keeping success rate, indicating that linearized model error is a key factor in the failure of 9:2 NRHO station-keeping.'
keywords: Navigation Update Interval, navigation, orbit determination, ranging
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Navigation Update Interval
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Navigation Update Interval Explained | Term Definition
  description: 'The time interval between two navigation measurements. In continuous-thrust station-keeping in cislunar space, the navigation system cannot provide real-time state information, and the typical interval is two days. The navigation update interval directly affects the error accumulation of the linearized dynamics model: the longer the interval, the greater the model error. For near-rectilinear halo orbits, shortening the navigation interval (e.g., from two days to six hours) can significantly improve the station-keeping success rate, indicating that linearized model error is a key factor in the failure of 9:2 NRHO station-keeping.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Navigation Update Interval Explained | Term Definition
  description: 'The time interval between two navigation measurements. In continuous-thrust station-keeping in cislunar space, the navigation system cannot provide real-time state information, and the typical interval is two days. The navigation update interval directly affects the error accumulation of the linearized dynamics model: the longer the interval, the greater the model error. For near-rectilinear halo orbits, shortening the navigation interval (e.g., from two days to six hours) can significantly improve the station-keeping success rate, indicating that linearized model error is a key factor in the failure of 9:2 NRHO station-keeping.'
  image: /logo.png
permalink: /en/glossary/navigation/navigation-update-interval/
---

# Navigation Update Interval

>Source of this article: Zhang and Wang 2022 Continuous-thrust station-keeping of cis-lunar orbits using optimal sliding mode control with practical constraints

## Definition

The time interval between two navigation measurements. In continuous-thrust station-keeping in cislunar space, the navigation system cannot provide real-time state information, and the typical interval is two days. The navigation update interval directly affects the error accumulation of the linearized dynamics model: the longer the interval, the greater the model error. For near-rectilinear halo orbits, shortening the navigation interval (e.g., from two days to six hours) can significantly improve the station-keeping success rate, indicating that linearized model error is a key factor in the failure of 9:2 NRHO station-keeping\cite{zhangContinuousthrustStationkeepingCislunar2022}.

## Application Value

This term has important application value in cislunar space missions. In the orbit design phase, engineers use related theories for trajectory optimization. In navigation and orbit determination, it is used to improve measurement accuracy. In attitude control and station-keeping missions, it ensures stable spacecraft operation. In specific applications, parameter optimization and algorithm adaptation can be carried out according to mission requirements to improve mission success rates and resource utilization efficiency.

## Related Concepts

- [Characteristic Exponents](/en/glossary/dynamics/libration-point-orbits/lyapunov-exponent/)
- Capture Docking Phase
- Lunar Flyby Transfer
