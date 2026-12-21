---
title: Lunar High-Latitude Region
description: A region of the Moon at large absolute latitude (usually near the poles) and the area with the weakest coverage and poorest positioning accuracy under traditional low lunar circular orbits. Because of its large z-direction amplitude, NRHO has better coverage of this region than Halo orbits and low lunar circular orbits.
keywords: Lunar High-Latitude Region, autonomous navigation, orbit determination, inter-satellite ranging
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Lunar High-Latitude Region
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Lunar High-Latitude Region Explained | Term Definition
  description: A region of the Moon at large absolute latitude (usually near the poles) and the area with the weakest coverage and poorest positioning accuracy under traditional low lunar circular orbits. Because of its large z-direction amplitude, NRHO has better coverage of this region than Halo orbits and low lunar circular orbits.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lunar High-Latitude Region Explained | Term Definition
  description: A region of the Moon at large absolute latitude (usually near the poles) and the area with the weakest coverage and poorest positioning accuracy under traditional low lunar circular orbits. Because of its large z-direction amplitude, NRHO has better coverage of this region than Halo orbits and low lunar circular orbits.
  image: /logo.png
permalink: /en/glossary/navigation/lunar-high-latitude-region/
related:
  - ref: navigation/doppler-velocity-measurement
    relation: related
---

# Lunar High-Latitude Region

## Definition

The lunar high-latitude region is the part of the Moon at large absolute latitude, usually near the poles. It is where traditional low lunar circular orbits give the weakest coverage and the poorest positioning accuracy. Because of its large out-of-plane amplitude, the near-rectilinear halo orbit (NRHO) covers this region better than Halo orbits and low lunar circular orbits \cite{JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}.

## Physical Mechanism and Engineering Value

A lunar surface user can be served only when a navigation satellite is above its horizon with sufficient elevation, and positioning accuracy depends on how several visible satellites are distributed relative to the user. Satellites in low lunar circular orbits of modest inclination spend most of their time over the lunar equator, so polar users see them at very low elevation or not at all, with few visible satellites concentrated in one direction and a large geometric dilution of precision. Halo orbits have limited out-of-plane amplitude. They cover the polar regions better than low lunar orbits but still cannot hold high elevation for long. The NRHO plane is nearly perpendicular to the Earth-Moon line and its out-of-plane amplitude is large, so the spacecraft passes at high elevation over the lunar north or south pole near perilune, keeping high-elevation satellites visible to polar users most of the time and clearly improving coverage and positioning geometry. The study of an NRHO-based lunar global positioning system constellation exploits exactly this to achieve continuous polar coverage with a small number of NRHO satellites \cite{JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}. Comparisons of coverage show that Halo orbits cover the poles well but the equatorial region poorly, while DROs are the opposite \cite{gao2020coverage}, so navigation constellations for the high-latitude region usually use NRHO or Halo orbits as the backbone and add other orbits for the low and middle latitudes.

## Related Concepts

- [Liaison Navigation](/en/glossary/navigation/liaison-navigation/)
- [Deficient Rank](/en/glossary/navigation/deficient-rank/)
- [Doppler Velocity Measurement](/en/glossary/navigation/doppler-velocity-measurement/)
- Astronometric Angle Measurement
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Lunar Global Positioning System (LGPS)](/en/glossary/navigation/lgps/)
- [Lunar Surface Coverage Assessment](/en/glossary/observation/lunar-surface-coverage-assessment/)
