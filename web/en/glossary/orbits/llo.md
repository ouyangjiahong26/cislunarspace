---
title: Low Lunar Orbit (LLO)
description: A low-altitude near-circular orbit around the Moon, with a typical parking altitude of about 100 km. Lunar mass concentrations and high-degree gravity terms make low orbits difficult to maintain over the long term; long-term residence relies on frozen orbit design and regular orbit maintenance.
keywords: Low Lunar Orbit, LLO, lunar parking orbit, low lunar orbit, mass concentration, orbit maintenance, lunar exploration
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-21
wechatShare:
  title: Low Lunar Orbit (LLO)
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Low Lunar Orbit (LLO) Explained | Term Definition
  description: A low-altitude near-circular orbit around the Moon, with a typical parking altitude of about 100 km. Lunar mass concentrations and high-degree gravity terms make low orbits difficult to maintain over the long term; long-term residence relies on frozen orbit design and regular orbit maintenance.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Low Lunar Orbit (LLO) Explained | Term Definition
  description: A low-altitude near-circular orbit around the Moon, with a typical parking altitude of about 100 km. Lunar mass concentrations and high-degree gravity terms make low orbits difficult to maintain over the long term; long-term residence relies on frozen orbit design and regular orbit maintenance.
  image: /logo.png
permalink: /en/glossary/orbits/llo/
aliases:
  - LLO
  - Low Lunar Orbit
  - 低月轨道
  - 环月低轨
  - 月球低轨
related:
  - ref: orbits/moon-centered-orbit
    relation: broader
  - ref: orbits/nrho
    relation: transfer
  - ref: orbits/distant-retrograde-orbit-dro
    relation: transfer
  - ref: orbits/elfo
    relation: related
  - ref: orbits/orbit-maintenance-cost
    relation: related
  - ref: dynamics/perturbation-models/non-spherical-gravity-perturbation
    relation: related
  - ref: navigation/lunar-global-positioning-satellite-constellation
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
  - ref: orbits/lmo
    relation: related
---

# Low Lunar Orbit (LLO)

## Definition

A low lunar orbit (LLO) is a near-circular orbit around the Moon at altitudes on the order of tens to hundreds of kilometers; the typical parking altitude in mission design is about 100 km above the lunar surface \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}. It is described in the two-body framework, with orbital elements determined by the lunar gravitational parameter and the semimajor axis, and does not belong to the periodic orbit families Hénon f, g, g′ of the circular restricted three-body problem \cite{heReviewCislunarConstellation2026}. In engineering practice, LLO serves as a stopover for landing missions, a rendezvous location between the lunar surface and cislunar facilities, and a platform for lunar observation and relay \cite{parkerSurveyingBallisticTransfers2013,trofimovTransfersNearrectilinearHalo2020a}.

A circular orbit at an altitude of 100 km has a semimajor axis of about 1,837 km, a period of about 118 min, and an orbital velocity of about 1.63 km/s. Orbital period and velocity vary monotonically with altitude, so in design they are converted directly from the altitude given by the mission without needing a three-body model.

## Perturbations and Stability

The lunar gravity field differs significantly from Earth's. The GRAIL mission expanded the lunar gravity field to high degree, revealing mass concentrations (mascons) beneath large impact basins and the slow decay of high-degree coefficients \cite{zuberGravityFieldMoon2013}. Because LLO is at low altitude, the relative contribution of high-degree terms increases rapidly as altitude decreases; orbit determination and orbit prediction must use high-degree gravity field models, and the construction of stable periodic orbits at low altitude also relies on GRAIL-class models \cite{mcardleStableLowAltitude2020}.

A direct consequence of low altitude is rapid drift of orbital elements. At altitudes below about 100 km, lunar gravity irregularity makes it difficult to maintain a stable orbit with a single impulse \cite{trofimovTransfersNearrectilinearHalo2020a}. Without orbit maintenance, the orbital plane and perilune altitude continuously deviate from their nominal values, so long-term residence requires regular correction.

A common countermeasure for long-term residence is frozen orbit design. Nie and Gurfil derived frozen solutions whose mean elements remain invariant over the long term under lunar nonspherical gravity and Earth third-body perturbation, and gave a method for converting mean elements to osculating elements \cite{nieLunarFrozenOrbits2018}. Ely's frozen elliptical orbit constellation raises the orbits to 500 to 20,000 km, trading an Earth-perturbation-dominated configuration for stable polar coverage \cite{elyStableConstellationsFrozen2005}. Near-circular LLO and elliptical frozen orbits belong to different design branches: the former selects a maintenance strategy according to altitude and inclination, while the latter uses frozen conditions to eliminate long-term drift of mean elements.

## Engineering Uses

- Landing stopover. LLO has long been the intermediate orbit for lunar landing missions; both ballistic transfers and direct transfers use it as the end of the arrival leg \cite{parkerSurveyingBallisticTransfers2013}. Schemes that transition from NRHO via a low-perilune orbit to lunar surface landing also take the low lunar orbit altitude range as the starting point of the landing leg \cite{trofimovTransfersNearrectilinearHalo2020a}.
- Transfers to and from libration point orbits. Between Gateway's NRHO and LLO there are direct transfers and two-impulse optimal transfers; existing examples cover both free and specified right ascension of the ascending node targets \cite{luDesignAnalysisDirect2021,sannaOptimalImpulsiveOrbit2024,harrisLocallyOptimalTrajectories2022}.
- Transfers to and from DRO. DRO-to-LLO transfers connect the stable lunar parking orbit with low-orbit rendezvous, and the transfer design must satisfy both inclination and arrival-position constraints \cite{zhangTransfersDistantRetrograde2020}.
- Navigation. Autonomous orbit determination schemes exist for LLO satellites: inter-satellite ranging between DRO and LLO combined with lunar surface laser ranging can achieve LLO satellite position accuracy on the order of 0.1 m without relying on ground stations \cite{chenAutonomousOrbitDetermination2025}.
- Maintenance cost. The orbit maintenance requirement of LLO grows as altitude decreases; for long-term residence missions the propellant budget is assessed by annual average velocity increment, in contrast to long-term stable DRO and high-altitude frozen orbits, see [Orbit Maintenance Cost](/en/glossary/orbits/orbit-maintenance-cost/).

## Terminology Variants

| Terminology | Meaning | Source |
|------|------|------|
| Low lunar orbit, LLO | Subject of this article: low-altitude near-circular lunar orbit | \cite{parkerSurveyingBallisticTransfers2013} |
| Lunar parking orbit | Lunar orbit serving parking and rendezvous functions; in engineering often a 100 km near-circular LLO | \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023} |
| Lunar frozen orbit | Orbit whose mean elements remain invariant over the long term under lunar nonspherical gravity and third-body perturbation | \cite{nieLunarFrozenOrbits2018} |
| Elliptical lunar frozen orbit (ELFO) | High-eccentricity, high-inclination frozen orbit whose apolune stays over the polar region for the long term | \cite{elyStableConstellationsFrozen2005} |

## Related Concepts

- [Moon-Centered Orbit](/en/glossary/orbits/moon-centered-orbit/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Elliptical Lunar Frozen Orbit (ELFO)](/en/glossary/orbits/elfo/)
- [Orbit Maintenance Cost](/en/glossary/orbits/orbit-maintenance-cost/)
- [Non-Spherical Gravity Perturbation](/en/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)
- [Lunar Global Positioning Satellite Constellation](/en/glossary/navigation/lunar-global-positioning-satellite-constellation/)
- [NRHO Rendezvous and Docking](/en/glossary/navigation/nrho-rendezvous-and-docking/)
- [Low Mars Orbit (LMO)](/en/glossary/orbits/lmo/)
