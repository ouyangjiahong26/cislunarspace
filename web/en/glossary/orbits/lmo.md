---
title: Low Mars Orbit (LMO)
description: A low-altitude near-circular orbit around Mars, and a common destination for Mars transport and landing missions. Crewed Mars transport concepts use it as the terminal point for mass-ratio evaluation, playing a role comparable to that of low Earth orbit and low lunar orbit as parking orbits in their respective missions.
keywords: Low Mars Orbit, LMO, low Mars orbit, Earth-Mars transfer, mass ratio, Mars capture
author: 天疆说
date: 2026-11-21
lastUpdated: 2026-11-21
wechatShare:
  title: Low Mars Orbit (LMO)
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Low Mars Orbit (LMO) Explained | Term Definition
  description: A low-altitude near-circular orbit around Mars, and a common destination for Mars transport and landing missions. Crewed Mars transport concepts use it as the terminal point for mass-ratio evaluation, playing a role comparable to that of low Earth orbit and low lunar orbit as parking orbits in their respective missions.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Low Mars Orbit (LMO) Explained | Term Definition
  description: A low-altitude near-circular orbit around Mars, and a common destination for Mars transport and landing missions. Crewed Mars transport concepts use it as the terminal point for mass-ratio evaluation, playing a role comparable to that of low Earth orbit and low lunar orbit as parking orbits in their respective missions.
  image: /logo.png
permalink: /en/glossary/orbits/lmo/
aliases:
  - LMO
  - LMO (Low Mars Orbit)
  - Low Mars Orbit
  - 低火星轨道
  - 火星低轨
  - 环火低轨
related:
  - ref: orbits/llo
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: orbits/low-energy-transfer
    relation: related
  - ref: dynamics/perturbation-models/atmospheric-drag
    relation: related
  - ref: dynamics/perturbation-models/non-spherical-gravity-perturbation
    relation: related
---

# Low Mars Orbit (LMO)

## Definition

A low Mars orbit (LMO) is a near-circular orbit around Mars at altitudes on the order of hundreds of kilometers. Together with low Earth orbit (LEO) and low lunar orbit (LLO), it is a parking orbit defined by altitude above the central body's surface; all of them serve as arrival, departure, and rendezvous terminals for transport and landing missions, differing only in central body, gravitational parameter, and perturbation environment.

In Zhang and Zhang's crewed Mars transport concept, LMO is the terminal point for mass-ratio evaluation. The paper compares three options: direct Earth-to-Mars, refueling oxygen at a cislunar DRO station before Mars, and refueling hydrogen and oxygen at DRO before Mars, using the ratio of LEO departure mass to LMO arrival mass as the transport cost metric. Table 1 gives an LEO-to-LMO ΔV of 5.76 km/s with a flight time of 202 days, and DRO-to-LMO 3.29 km/s with 206 days \cite{zhangDeepSpaceExploration2021}.

## Orbital Quantities

The orbital velocity and period of an LMO are determined from the Martian gravitational parameter and orbital radius by two-body relations. Taking the Martian gravitational parameter as 42828 km³/s² and the equatorial radius as about 3,396 km, a circular orbit at 400 km altitude has a radius of 3,796 km, a velocity of about 3.36 km/s, and a period of about 118 min. Compared with low Earth orbit at 400 km altitude (about 7.67 km/s) and low lunar orbit at 100 km altitude (about 1.63 km/s), the LMO velocity lies between the two; the differences come from the different gravitational parameters and radii of the three bodies.

## Engineering Uses

- Mars capture and Mars orbit operations. After a 202-day Earth-Mars transfer, Tianwen-1 performed a Mars orbit insertion burn on February 10, 2021 and was captured into a Mars orbit \cite{DuanHuoXingTanCeQiXingXingJiZhuanYiDuanDingGuiJingDuPingGu2023}.
- High-precision orbit determination. Orbit determination for low Mars orbits must account for Martian nonspherical gravity, third-body perturbations from Phobos and Deimos, and Martian atmospheric drag; the Shanghai Astronomical Observatory's Mars orbit determination software was validated with MEX and MRO real data and then used for Tianwen-1's Mars orbit \cite{DanQuanHuoXingTanCeQiDongLiXueMoXingYouHuaJiTianWenYiHaoTanCeQiDingGuiYanJiu2023}.
- Terminal of deep-space transport. Both manifold transfers and direct transfers exist for reaching Mars from cislunar L1/L2 libration point orbits \cite{kakoiAccessMarsEarth2014}. The DRO station resupply concept splits Earth-Mars transport into two legs, Earth-to-DRO and DRO-to-LMO, refueling in cislunar space before departure \cite{zhangDeepSpaceExploration2021}.

## Terminology Variants

| Terminology | Meaning | Source |
|------|------|------|
| Low Mars orbit, LMO | Subject of this article: low-altitude near-circular Mars orbit | \cite{zhangDeepSpaceExploration2021} |
| Mars orbit | General term in Chinese engineering literature for orbits around Mars, not restricted in altitude | \cite{DuanHuoXingTanCeQiXingXingJiZhuanYiDuanDingGuiJingDuPingGu2023} |
| Low Earth orbit (LEO) | Departure end of the mass ratio, low-altitude orbit around Earth | \cite{zhangDeepSpaceExploration2021} |

## Related Concepts

- [Low Lunar Orbit (LLO)](/en/glossary/orbits/llo/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Atmospheric Drag Perturbation](/en/glossary/dynamics/perturbation-models/atmospheric-drag/)
- [Non-Spherical Gravity Perturbation](/en/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)
