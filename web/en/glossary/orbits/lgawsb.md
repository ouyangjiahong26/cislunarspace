---
title: LGA+WSB Transfer
description: A low-energy transfer method that combines lunar gravity assist (LGA) with the weak stability boundary (WSB). The satellite first flies past the Moon on an Earth-Moon transfer orbit to gain gravity assist, raising its apoapsis into the WSB region, and then uses solar gravity to enter the target orbit at low energy. Compared with a direct WSB transfer, it can reduce the launch impulse by 60 to 70 m/s.
keywords: LGA+WSB transfer, LGA+WSB, orbit, Halo orbit, DRO, resonant orbit, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: LGA+WSB Transfer
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: LGA+WSB Transfer Explained | Term Definition
  description: A low-energy transfer method that combines lunar gravity assist (LGA) with the weak stability boundary (WSB). The satellite first flies past the Moon on an Earth-Moon transfer orbit to gain gravity assist, raising its apoapsis into the WSB region, and then uses solar gravity to enter the target orbit at low energy. Compared with a direct WSB transfer, it can reduce the launch impulse by 60 to 70 m/s.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: LGA+WSB Transfer Explained | Term Definition
  description: A low-energy transfer method that combines lunar gravity assist (LGA) with the weak stability boundary (WSB). The satellite first flies past the Moon on an Earth-Moon transfer orbit to gain gravity assist, raising its apoapsis into the WSB region, and then uses solar gravity to enter the target orbit at low energy. Compared with a direct WSB transfer, it can reduce the launch impulse by 60 to 70 m/s.
  image: /logo.png
permalink: /en/glossary/orbits/lgawsb/
---

# LGA+WSB Transfer

## Definition

An LGA+WSB transfer is a low-energy transfer that combines a lunar gravity assist with the weak stability boundary. The spacecraft first flies past the Moon on an Earth-Moon transfer orbit, using the flyby to raise its apoapsis into the weak stability region, and then lets solar gravity carry it into the target orbit at low energy. Compared with a transfer that injects directly onto the weak stability boundary, it lowers the launch impulse provided by the rocket by 60 to 70 m/s \cite{ZhangChenJiYuYueQiuJieLiDeDiNengDRORuGuiCeLue2022}.

## Physical Mechanism and Engineering Value

The two assists divide the work. The lunar flyby comes first: in the Moon-centered frame the direction of the hyperbolic excess velocity is rotated, and once the Moon's orbital velocity is added back, the geocentric energy and the direction of perigee change, pushing the apoapsis from near the lunar orbit into the weak stability region. This replaces part of the energy the launch vehicle would otherwise have to supply. Solar perturbation comes next: when the apoapsis lies where solar and terrestrial gravity nearly balance, the solar tide changes the geocentric energy over several orbital revolutions, so the spacecraft is captured by the Moon or enters the target orbit near apoapsis with a small insertion maneuver \cite{belbrunoWeakStabilityBoundary2010}.

In design, flyby conditions that satisfy the perilune altitude and exit direction are first searched in a two-body model and then corrected in a Sun-Earth-Moon four-body model. The flyby altitude strongly affects insertion accuracy, so several midcourse corrections are needed. Flight time is months long, and the flyby geometry depends on lunar and solar phase, so launch windows are sparse and several mid-course corrections are needed. The low-energy DRO insertion strategy based on a lunar flyby is a concrete scheme of this kind \cite{zhangLunargravityassistedLowenergyTransfer2023}.

## Related Concepts

- [Initial Periodic Orbit](/en/glossary/orbits/ipo/)
- Low-Thrust Transfer
- [Radial Amplitude](/en/glossary/orbits/ax/)
- [z-direction Motion Amplitude](/en/glossary/orbits/zm/)
- [Lunar Flyby and Lunar Gravity Assist](/en/glossary/dynamics/perturbation-models/lunar-flyby/)
- [Weak Stability and Weak Stability Boundary (WSB)](/en/glossary/dynamics/libration-point-orbits/wsb/)
- [Weak Stability Region Transfer (WSRT)](/en/glossary/orbits/wsrt/)
- [Unpowered Lunar Gravity Assist (Unpowered LGA)](/en/glossary/orbits/unpowered-lunar-gravity-assist-unpowered-lga/)
