---
title: Lunar Global Positioning System (LGPS)
description: A navigation satellite constellation deployed in cislunar libration-point orbits or orbits around the Moon, providing ranging and positioning information to lunar surface users, with the goal of continuous coverage over the entire Moon, especially the polar regions and the far side. Analogous to Earth's GPS, it serves future lunar exploration and development missions.
keywords: Lunar Global Positioning System, LGPS, LGPS, navigation, orbit determination, GNSS, Kalman filter
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Lunar Global Positioning System (LGPS)
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Lunar Global Positioning System Explained | Term Definition
  description: A navigation satellite constellation deployed in cislunar libration-point orbits or orbits around the Moon, providing ranging and positioning information to lunar surface users, with the goal of continuous coverage over the entire Moon, especially the polar regions and the far side. Analogous to Earth's GPS, it serves future lunar exploration and development missions.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lunar Global Positioning System Explained | Term Definition
  description: A navigation satellite constellation deployed in cislunar libration-point orbits or orbits around the Moon, providing ranging and positioning information to lunar surface users, with the goal of continuous coverage over the entire Moon, especially the polar regions and the far side. Analogous to Earth's GPS, it serves future lunar exploration and development missions.
  image: /logo.png
permalink: /en/glossary/navigation/lgps/
related:
  - ref: navigation/dilution-of-precision
    relation: related
---

# Lunar Global Positioning System (LGPS)

## Definition

A Lunar Global Positioning System is a navigation satellite constellation deployed in cislunar libration-point orbits or in orbits around the Moon that provides ranging and positioning information to lunar surface users, with the goal of continuous coverage over the entire Moon, including the polar regions and the far side. Analogous to Earth's GPS, it serves future lunar exploration and development missions \cite{JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}.

## Physical Mechanism and Engineering Value

As with Earth's GPS, a user receiver measures pseudo-ranges to several navigation satellites and solves for its three-dimensional position and clock offset, which requires at least four visible satellites with a reasonable geometric distribution. The satellite positions come from onboard autonomous orbit determination or uploaded ephemerides. What sets a lunar global positioning system apart is orbit selection: the lunar far side cannot see Earth, so neither ground tracking nor Earth navigation constellations can serve it directly, and the constellation must cover the far side by itself. Low lunar circular orbits need many satellites and frequent station-keeping, while cislunar libration-point orbits and special lunar orbits each have strengths and weaknesses. An NRHO-based constellation exploits the large out-of-plane amplitude of NRHO to achieve continuous polar coverage with a small number of satellites \cite{JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}. A circumlunar positioning constellation on DROs relies on the long-term stability of DROs to provide global coverage without station-keeping \cite{zhangDeploymentMethodLunar2024}. And a constellation built from L1, L2, and L3 Halo orbits combines lunar positioning and timing with Earth-Moon communication \cite{contiDesignHaloOrbit2025}. Engineering trades involve the number of satellites, coverage multiplicity, dilution of precision, signal power, and deployment cost: libration-point orbits are far from the lunar surface, with weak signals and a large dilution of precision, so they suit augmentation or backup roles, while lunar orbits give strong signals but limited coverage. The time synchronization and autonomous orbit determination capability of the constellation decide whether dependence on ground stations can be reduced.

## Related Concepts

- [Autonomous Orbit Determination (AOD)](/en/glossary/navigation/aod/)
- [Dilution of Precision (DOP)](/en/glossary/navigation/dilution-of-precision/)
- Direction Cosine Matrix
- Precision Orbit Determination
- [Lunar Global Positioning Satellite Constellation](/en/glossary/navigation/lunar-global-positioning-satellite-constellation/)
- [Lunar Global Navigation Satellite System](/en/glossary/navigation/lgnss/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
