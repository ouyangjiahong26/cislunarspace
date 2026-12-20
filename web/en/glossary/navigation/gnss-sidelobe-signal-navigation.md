---
title: GNSS Sidelobe Signal Navigation
description: A navigation concept in which high-orbit and cislunar spacecraft receive weak sidelobe radiation from GNSS satellite transmit antennas across the Earth occultation edge for autonomous positioning and timing.
keywords: GNSS Sidelobe Signal Navigation, autonomous navigation, sidelobe signal, cislunar PNT
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: GNSS Sidelobe Signal Navigation
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
permalink: /en/glossary/navigation/gnss-sidelobe-signal-navigation/
related:
  - ref: other/geo
    relation: related
  - ref: other/meo
    relation: related
---

# GNSS Sidelobe Signal Navigation

## Definition

GNSS sidelobe signal navigation refers to a deep-space autonomous navigation technique in which high-orbit spacecraft operating above geostationary orbit (GEO), in lunar orbit, or in the Earth-Moon libration-point region use onboard ultra-high-sensitivity navigation receivers to capture and track weak radio-frequency radiation from sidelobes outside the main beam of the transmit antennas of medium and high Earth orbit navigation satellites (such as GPS, BeiDou, and Galileo) across the Earth occultation edge, thereby solving for their own absolute three-dimensional position, velocity, and onboard clock bias.

## Physical Mechanism and Engineering Value

The main lobe of conventional GNSS satellite antennas points mainly toward the Earth's surface and low Earth orbit (altitudes below 3000-6000 km), with a half main-lobe angle generally within 20 degrees. When a spacecraft moves to geostationary orbit or into cislunar space (tens of thousands to hundreds of thousands of kilometers from Earth), the Earth blocks most signals on the opposite side of the main lobe\cite{CuiZhiYingJiYuHEOXingZuoZengQiangDeDiYueKongJianBeiDouGNSSDingWeiXingNengFenXi2025}.

The physical characteristics and engineering value of GNSS sidelobe signal navigation include:

1. Signal characteristics and high-sensitivity acquisition: sidelobe transmit gain is typically 10-20 dB lower than the main lobe, and after 400,000 km of free-space attenuation, the carrier-to-noise ratio of signals arriving in cislunar space is extremely low ($C/N_0$ can be as low as 15-20 dB-Hz). It relies on onboard high-gain antennas, long coherent integration of weak signals, and open-loop vector tracking and demodulation techniques.
2. Multi-satellite asymmetric geometry: at lunar distance, all visible GNSS satellites are concentrated in a narrow field of view with a very small opening angle at the Earth's edge, and single-point positioning [geometric dilution of precision (GDOP)](/en/glossary/navigation/dilution-of-precision/) degrades severely, so high-precision orbital dynamics filtering (such as extended Kalman filtering or unscented Kalman filtering) must be combined for long-duration orbital state smoothing.
3. Low-cost fully autonomous support: this technique requires no expensive dedicated navigation constellation to be redeployed in lunar orbit, and has verified autonomous orbit determination capability at the tens-to-hundreds-of-meters level during Earth-Moon transfer in China's Chang'e-5 orbiter, the US MMS formation mission, and preliminary studies for the Deep Space Gateway.

This technique is a key enabler for cislunar spacecraft at the present stage to achieve lightweight, low-cost autonomous orbit determination and microsecond-level autonomous timing.

## Related Concepts

- [Cislunar Space Satellite Navigation System](/en/glossary/navigation/cislunar-space-satellite-navigation-system/)
- [Deep-Space Navigation Constellation](/en/glossary/navigation/deep-space-navigation-constellation/)
- [Unscented Kalman Filter (UKF)](/en/glossary/fundamentals/ukf/)
- [Bidirectional Inter-Satellite Ranging](/en/glossary/navigation/bidirectional-inter-satellite-ranging/)
- [Geostationary Orbit (GEO)](/en/glossary/other/geo/)
- [Medium Earth Orbit (MEO)](/en/glossary/other/meo/)

## References

- Cong Dianwei, Zheng Jinsheng, Gao Weiguang, et al. Autonomous Navigation Technology and Research Progress for Cislunar Spacecraft. Journal of Astronautics, 2025, 46(1): 16-30.
- Moreau, M. C., Davis, E. P., Carpenter, J. R., et al. Results from the GPS navigation experiment on the High Energy Transient Explorer (HETE-2) satellite. Proceedings of the ION GPS, 2002: 12-24.
