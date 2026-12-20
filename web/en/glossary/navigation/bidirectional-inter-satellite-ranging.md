---
title: Bidirectional Inter-Satellite Ranging
description: A high-precision relative measurement scheme in which two spacecraft simultaneously transmit and receive ranging signals to each other and solve the flight delay, completely eliminating onboard clock offset.
keywords: bidirectional inter-satellite ranging, Bidirectional Inter-Satellite Ranging, dual one-way ranging, Dual One-Way Ranging, DOWR, summation combination, difference combination, autonomous navigation, inter-satellite link, clock offset elimination
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Bidirectional Inter-Satellite Ranging
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
permalink: /en/glossary/navigation/bidirectional-inter-satellite-ranging/
aliases:
  - 双向单程测距
  - Dual One-Way Ranging
  - DOWR
  - 求和组合
  - 双程测距求和组合
  - Summation Combination of Dual One-Way Ranging
related:
  - ref: navigation/doppler-velocity-measurement
    relation: related
---

# Bidirectional Inter-Satellite Ranging

## Definition

Bidirectional Inter-Satellite Ranging refers to a relative measurement technique in which two spacecraft in space orbit mutually transmit radio microwave (such as Ka-band) or laser ranging and velocity measurement signals to each other at approximately the same epoch, each measures and records the one-way propagation delay of the signal received from the other, and the physical clock offsets of the two satellites are eliminated through joint differential algebraic processing.

## Physical Mechanism and Engineering Value

In deep-space autonomous navigation in cislunar space, one-way ranging contains large onboard atomic clock or crystal oscillator clock offset parameters, which easily causes state estimation dimension inflation and geometric rank deficiency. Traditional transponding two-way ranging also has limitations from transponder forwarding delay jitter and channel occupancy.

The physical mechanism and engineering advantages of the bidirectional simultaneous transmission scheme are:

1. Complete decoupling of physical clock offsets: let the transmission epoch deviation between the two satellites be $\Delta \tau$, the speed of light be $c$, and the pseudoranges measured by the two satellites be $\rho_{12} = d + c\Delta \tau$ and $\rho_{21} = d - c\Delta \tau$. Symmetric summation $\rho = (\rho_{12} + \rho_{21})/2$ analytically eliminates nanosecond-level onboard clock offsets and yields the true geometric distance $d$.
2. High-precision relativistic correction: combined with relativistic corrections for gravitational redshift caused by the Earth-Moon gravitational potential and the second-order Doppler effect, millimeter-level ranging errors (such as Ka/laser ranging) allow direct solution of orbital dynamics curvature.
3. Removal of ground tracking and control dependence: building a bidirectional link network among cislunar $L_1/L_2$ libration point satellite groups, lunar relay satellites, and lunar-orbiting constellations enables centimeter-level geometric distance measurement and sub-meter onboard fully autonomous cooperative orbit determination.

This technology is a key support for establishing an autonomous cislunar space-time benchmark and multi-satellite distributed cooperative navigation\cite{CongDianWeiDiYueKongJianHangTianQiZiZhuDaoHangJiShuJiYanJiuJinZhan2025}.

## Summation and Difference Combinations

Each link of dual one-way ranging gives only a one-way range containing clock offset; observations in the two opposite directions must be combined for use. In engineering, the summation combination eliminates clock offset and the difference combination solves for clock offset\cite{CaoJianFengDiYueKongJianDanChengCeLiangGuanCeJianMoYuSuanFaShiXian2025a}.

Let the two satellites each receive the other's signal at coordinate time $T$, and denote the two one-way observations as $\rho_{BA}(T)$ and $\rho_{AB}(T)$, where the subscripts indicate which satellite transmits to which. The summation combination is defined as

$$\rho_{+}(T)=\rho_{BA}(T)+\rho_{AB}(T).$$

The receiving and transmitting clock offsets of the same satellite cancel in pairs when added, leaving only the clock drift over one signal flight time, which is approximately zero over short intervals. The two satellites' respective clock offsets therefore do not enter the summation combination; the remaining quantity is the sum of the two geometric distances, plus equipment hardware delay, ionospheric delay, the difference between proper time and coordinate time, and random noise. Equipment hardware delay is introduced separately by the transmitter and receiver, follows different paths, does not cancel in the sum, and is deducted in processing as a pre-calibrated bias. When modeling in the Barycentric Celestial Reference System, the difference between proper time and coordinate time is given by the path integral of the gravitational potential and velocity terms, varying by tens of microseconds per day. Relativistic effects produce differences on the order of 10 m in cislunar position conversion.

The summation combination requires both satellites to receive signals at the same coordinate time. Identical clock-face epochs do not imply identical coordinate times; the residual relative clock offset $\delta T$ enters the observable as $\delta \rho_{+}=\delta T\,\dot{\rho}_{BA}$, where $\dot{\rho}_{BA}$ is the range rate between the two satellites. Data processing first compensates clock offset and then aligns time scales so that reception epochs agree in coordinate time.

The difference combination subtracts the two observations of the same epoch:

$$\rho_{-}(T)=\rho_{BA}(T)-\rho_{AB}(T).$$

The difference combination retains the relative clock offset between the two satellites and the difference between the two geometric distances, and is used to estimate the inter-satellite relative clock offset and time synchronization. The summation combination gives range, the difference combination gives clock offset, and only together can the geometric and clock quantities be separated.

## Related Concepts

- [Inter-Satellite Ranging](/en/glossary/navigation/inter-satellite-ranging/)
- [Combined Autonomous Orbit Determination (CAOD)](/en/glossary/navigation/caod/)
- [High-Precision Cislunar Space-Time Benchmark](/en/glossary/navigation/high-precision-cislunar-space-time-benchmark/)
- [Dual-Layer ISL](/en/glossary/navigation/dual-layer-isl/)

## References

- Cong D, Zheng J, Gao W, et al. Autonomous navigation technology for cislunar spacecraft and its research progress. Journal of Astronautics, 2025, 46(1): 16-30.
- Liu, L., Xu, T. H., & Yang, Y. X. Autonomous orbit determination of navigation constellation based on inter-satellite links. Advances in Space Research, 2018, 62(1): 180-192.
