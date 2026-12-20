---
title: Cycler Orbit
description: A periodic orbit that shuttles periodically between Earth and the Moon, flying around each without stopping. In engineering, resonant types are usually adopted (the orbital period is a fixed ratio of the Earth-Moon system period); a typical 1:2 resonant cycler orbit has a period of about 14 days and can support a monthly lunar landing window.
keywords: cycler orbit, Cycler Orbit, p:q resonant cycler orbit, resonant cycler orbit, resonant cycler, resonant cycler orbit, periodic revisit orbit, Earth-Moon transfer
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-15
wechatShare:
  title: Cycler Orbit
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Cycler Orbit Explained | Term Definition
  description: A periodic orbit that shuttles periodically between Earth and the Moon, flying around each without stopping. In engineering, resonant types are usually adopted (the orbital period is a fixed ratio of the Earth-Moon system period); a typical 1:2 resonant cycler orbit has a period of about 14 days and can support a monthly lunar landing window.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Cycler Orbit Explained | Term Definition
  description: A periodic orbit that shuttles periodically between Earth and the Moon, flying around each without stopping. In engineering, resonant types are usually adopted (the orbital period is a fixed ratio of the Earth-Moon system period); a typical 1:2 resonant cycler orbit has a period of about 14 days and can support a monthly lunar landing window.
  image: /logo.png
permalink: /en/glossary/orbits/cycler/
aliases:
  - p:q resonant cycler orbit
  - resonant cycler orbit
  - resonant cycler
  - resonance cycler
---

# Cycler Orbit

## Definition

A cycler orbit is an orbit that shuttles periodically between Earth and the Moon, flying around each without stopping. In essence, it is a class of periodic orbits traveling between Earth and the Moon in the Earth-Moon restricted three-body problem \cite{PengKunLiYongDiYueJianKongJianZhanDeZaiRenDengYueFeiXingMoShiFenXi2018}. To meet mission requirements, resonant cycler orbits can be used in engineering, meaning the orbital period is a fixed ratio of the Earth-Moon system period and the perigee and perilune altitudes are relatively low (note that resonance is an engineering choice, not an essential property). Another Chinese term for the same concept in the literature is Earth-Moon periodic revisit orbit \cite{YangLeiJiYuDiYueZhouQiChongFangGuiDaoKongJianZhanDeZaiRenYueQiuTanCeFangAnSheXiang2013}.

## Typical Parameters and Stability

The CYCLER orbit of Peng Kun and Yang Lei 2018: the period is about 14 days, and the lunar synodic period is about 28 days (one 14-day period meets the Moon once every 28 days). The apogee distance is about 484,000 km and the perigee distance is about 10,700 km. The inclination is 28°, and the orbit is approximately symmetric about the Earth-Moon line and lies in the lunar orbital plane. GMAT propagation over 10 periods (140 days) shows stable operation \cite{PengKunLiYongDiYueJianKongJianZhanDeZaiRenDengYueFeiXingMoShiFenXi2018}.

## Resonant Cycler Orbit

A resonant cycler orbit is defined by p:q = number of lunar revolutions : number of spacecraft revolutions \cite{liangClassificationCislunarTrajectories2016} (Liang 2016, citing Casoliva 2010): 1:2 means the Moon makes one revolution while the spacecraft makes two; the two-body initial value gives about 13.66 days, and after differential correction about 14 days. The generation method is a two-body initial guess followed by differential correction and continuation; one initial value generates only one orbit. It can be generalized to 1:2n. By symmetry, the perilune of the 1:2 resonant cycler orbit lies on the y-axis behind the Moon in the rotating frame.

## Geocycler (SSA Observation Orbit)

The cislunar space situational awareness architecture of DeCoster 2026 selects seven CR3BP periodic orbits, two of which are named Eagle Geocycler (period 27.5 days) and Vulture Geocycler (70.5 days), serving as observation platforms to provide spatial and geometric diversity. Their names resemble those of transport cycler orbits but their purpose differs; the original text does not establish a link between the two \cite{decosterBuildingFutureCislunar2026}.

## Applications

The CYCLER space station crewed lunar landing mode: one lunar landing window per month, supporting landings across the entire lunar surface. The cost is repeated crossings of the outer radiation belt and the high difficulty of rendezvous and docking in a large elliptical orbit; among six modes compared, its overall reliability is relatively low \cite{PengKunLiYongDiYueJianKongJianZhanDeZaiRenDengYueFeiXingMoShiFenXi2018}. Resonant cycler orbits are also used for GEO deorbit and lunar relay satellite systems \cite{liangClassificationCislunarTrajectories2016}.

## Term Variants

| Term | Meaning | Source |
|------|---------|--------|
| Earth-Moon periodic revisit orbit | Another Chinese term for cycler orbit | \cite{YangLeiJiYuDiYueZhouQiChongFangGuiDaoKongJianZhanDeZaiRenYueQiuTanCeFangAnSheXiang2013} |
| Resonant cycler orbit (resonance cycler) | A cycler orbit whose period is an integer ratio of the Earth-Moon system period | \cite{liangClassificationCislunarTrajectories2016} |
| 1:2 resonant cycler orbit | One lunar revolution and two spacecraft revolutions, period about 14 days | \cite{liangClassificationCislunarTrajectories2016} |
| Eagle / Vulture Geocycler | Two named periodic orbits in the SSA observation architecture | \cite{decosterBuildingFutureCislunar2026} |

## Related Concepts

- [Resonant Orbit Family](/en/glossary/orbits/resonant-orbit-family/)
- [Formation Flight](/en/glossary/orbits/formation-flight/)
- [Multi-Body Constellation](/en/glossary/orbits/multi-body-constellation/)
