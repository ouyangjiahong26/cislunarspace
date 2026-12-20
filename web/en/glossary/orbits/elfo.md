---
title: Elliptical Lunar Frozen Orbit (ELFO)
description: A high-eccentricity, high-inclination elliptical orbit around the Moon. Lunar J2, C22, and Earth third-body perturbations keep the mean eccentricity, inclination, and argument of perilune nearly constant over the long term, with the apolune remaining over the polar region. It is a candidate orbit for lunar navigation and communication constellations.
keywords: elliptical lunar frozen orbit, Elliptical Lunar Frozen Orbit, ELFO, frozen orbit, lunar constellation, Tiandu experimental satellite, parameter bias, orbit design
author: 天疆说
date: 2026-11-08
lastUpdated: 2026-11-12
wechatShare:
  title: Elliptical Lunar Frozen Orbit (ELFO)
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Elliptical Lunar Frozen Orbit (ELFO) Explained | Term Definition
  description: A high-eccentricity, high-inclination elliptical orbit around the Moon. Lunar J2, C22, and Earth third-body perturbations keep the mean eccentricity, inclination, and argument of perilune nearly constant over the long term, with the apolune remaining over the polar region. It is a candidate orbit for lunar navigation and communication constellations.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Elliptical Lunar Frozen Orbit (ELFO) Explained | Term Definition
  description: A high-eccentricity, high-inclination elliptical orbit around the Moon. Lunar J2, C22, and Earth third-body perturbations keep the mean eccentricity, inclination, and argument of perilune nearly constant over the long term, with the apolune remaining over the polar region. It is a candidate orbit for lunar navigation and communication constellations.
  image: /logo.png
permalink: /en/glossary/orbits/elfo/
aliases:
  - ELFO
  - 椭圆冻结轨道
  - 月球冻结大椭圆轨道
related:
  - ref: orbits/nrho
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: orbits/multi-body-constellation
    relation: related
  - ref: orbits/stationkeeping
    relation: related
  - ref: dynamics/foundations/orbital-element-drift
    relation: related
  - ref: navigation/lunar-global-positioning-satellite-constellation
    relation: related
  - ref: orbits/llo
    relation: related
---

# Elliptical Lunar Frozen Orbit (ELFO)

## Definition

ELFO is a class of high-eccentricity, high-inclination elliptical orbits around the Moon, with a relatively low perilune and a significantly raised apolune. Its mean eccentricity, mean inclination, and mean argument of perilune remain nearly constant over the long term under perturbations, so the orbit shape and line of apsides are preserved \cite{elyStableConstellationsFrozen2005,nieLunarFrozenOrbits2018}.

Here "frozen" refers to the long-term constancy of mean elements, not to the spacecraft being stationary in space. Instantaneous elements always undergo bounded quasi-periodic oscillations around the frozen solution, with amplitudes that vary with orbit altitude and perturbation model \cite{nieLunarFrozenOrbits2018}. ELFO is an elliptical orbit close to Keplerian motion in the lunar-centered inertial frame; it does not belong to three-body periodic orbit families such as NRHO or DRO. Freezing is a long-term constraint on mean elements, not a closure condition for a periodic orbit \cite{elyStableConstellationsFrozen2005}.

Compared with Earth frozen orbits, both are called frozen orbits, but their dominant perturbations differ. Earth frozen orbits are governed by J2 and the critical inclination, whereas ELFO freezing is mainly caused jointly by Earth's third-body gravity and the Moon's non-spherical gravity \cite{liTrajectoryDesignOptimization2026,nieLunarFrozenOrbits2018}.

## Freezing Mechanism

Perturbation magnitudes. The lunar J2 term and the C22 sectorial harmonic produce accelerations of the same order, while C31, C32, C33, and other terms are an order of magnitude smaller. For lunar orbits, Earth's third-body perturbation becomes the largest perturbation at altitudes above about 1500 km \cite{nieLunarFrozenOrbits2018}. Typical ELFO altitudes fall precisely in this third-body-dominated regime, and the frozen solution is determined jointly by lunar J2, C22, and Earth's third body \cite{elyStableConstellationsFrozen2005,nieLunarFrozenOrbits2018}.

Double averaging and freezing conditions. After double-averaging the disturbing potential over the spacecraft's orbital period and Earth's period around the Moon, the long-term variation of mean elements retains only slow variables. The frozen solution requires the rates of change of mean eccentricity, mean inclination, and mean argument of perilune to vanish simultaneously \cite{nieLunarFrozenOrbits2018}. The mean argument of perilune freezes at 90° or 270°, so the apolune remains over one pole over the long term; this is the geometric basis for ELFO's continuous service to the lunar polar region \cite{liTrajectoryDesignOptimization2026}. When J2, C22, and third-body perturbations are included together, mean orbits satisfying the freezing conditions concentrate in two inclination bands, roughly 39.23° to 63.43° and 116.56° to 144.77°; eccentricity is determined jointly by semimajor axis and inclination \cite{nieLunarFrozenOrbits2018}.

The frozen quantities do not include right ascension of ascending node. Nodal regression caused by lunar J2 makes the orbital plane rotate slowly and continuously; ELFO locks orbit shape and line of apsides, not the spatial orientation of the orbital plane \cite{nieLunarFrozenOrbits2018}.

Mean versus instantaneous. The frozen solution is an equilibrium point in the sense of mean elements; instantaneous elements oscillate quasi-periodically around it with non-negligible amplitude. When generating initial values from mean elements, C22 and the third body must be included; using only first-order J2 conversion introduces noticeable errors at high altitudes \cite{nieLunarFrozenOrbits2018}. ELFO orbit design uses mean elements as design variables, while orbit determination and control close the loop on instantaneous elements.

## Typical Parameters

- Altitude and period. Earth's perturbation dominates in the altitude range of 500 to 20,000 km around the Moon, and ELFO constellation designs usually fall in this range \cite{elyStableConstellationsFrozen2005}. Reported configurations have periods from 12 h to 24 h.
- 12 h configuration. The configuration of Chen et al. 2024 adopts a period of 12 h and a perilune altitude of about 300 km, with northern and southern groups covering the two poles \cite{chenOrbitDesignMethod2024}. Converted using the two-body relation, its semimajor axis is about 6,140 km, eccentricity about 0.67, and apolune altitude about 8,500 km.
- Large-ellipse configuration. The Tiandu experimental satellites adopt a lunar large-ellipse frozen orbit, with the apolune remaining over the lunar south pole over the long term \cite{liTrajectoryDesignOptimization2026}. Engineering reports state a period of 24 h.
- Inclination and eccentricity. Frozen solutions cluster in two inclination bands, about 39° to 63° and 117° to 145°; eccentricity increases with semimajor axis, and the 12 h constellation configuration has an eccentricity of about 0.67 \cite{nieLunarFrozenOrbits2018,chenOrbitDesignMethod2024}.

## Engineering Applications

- Polar coverage. Ely 2005 formed a constellation of 3 ELFO satellites so that at least 2 satellites are always visible when observing the polar region from the lunar surface \cite{elyStableConstellationsFrozen2005}. The three-stage scheme of Chen et al. 2024 ultimately uses 12 12 h ELFO satellites divided into northern and southern groups to cover the two poles \cite{chenOrbitDesignMethod2024}. The 22-satellite cislunar constellation of Zhang 2025 includes 8 ELFO satellites \cite{zhangCislunarSpaceConstellation2025}.
- Relay and navigation. The apolune remains over the polar region over the long term, giving stable link geometry. Lunar relay programs such as LunaNet and Moonlight, as well as China's Queqiao integrated communication, navigation, and remote sensing constellation, target polar service; Li et al. 2026 therefore list ELFO as a preferred orbit type for lunar south pole relay and navigation \cite{liTrajectoryDesignOptimization2026}.
- Maintenance cost. Freezing eliminates long-term drift of mean elements, so routine stationkeeping requirements are lower than for NRHO, which requires periodic stationkeeping \cite{liTrajectoryDesignOptimization2026}. Park et al. 2025 designed and refined the ELFO constellation under models of successively increasing fidelity, showing that frozen solutions from low-order models need verification and correction in high-fidelity models \cite{parkEllipticalLunarFrozen2025}.
- Tiandu experimental satellites. On March 29, 2024, the Tiandu experimental satellites entered a parameter-biased ELFO; Li et al. 2026 call it the first spacecraft operating in this class of orbit \cite{liTrajectoryDesignOptimization2026}. Parameter biasing preserves frozen characteristics while expanding design space and reducing insertion delta-v; a three-impulse capture was used in the mission's transfer design \cite{liTrajectoryDesignOptimization2026}.

## Terminology Variants

| Term | Meaning | Source |
|------|---------|--------|
| ELFO | Elliptical Lunar Frozen Orbit, the subject of this article | \cite{elyStableConstellationsFrozen2005} |
| Elliptical frozen orbit | Chinese short name, often omitting the lunar qualifier | \cite{liTrajectoryDesignOptimization2026} |
| Large-ellipse frozen orbit / Lunar frozen large-ellipse orbit | Name used in engineering reports, emphasizing high eccentricity and high apolune | \cite{liTrajectoryDesignOptimization2026} |
| Parameter-biased ELFO | Deviates from nominal frozen parameters in exchange for insertion or engineering constraints while retaining frozen characteristics | \cite{liTrajectoryDesignOptimization2026} |
| Frozen orbit | General term for orbits whose mean elements remain constant over the long term; Earth frozen orbits are governed by J2 and the critical inclination | \cite{nieLunarFrozenOrbits2018} |

## Related Concepts

- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Multi-Body Constellation](/en/glossary/orbits/multi-body-constellation/)
- [Stationkeeping](/en/glossary/orbits/stationkeeping/)
- [Orbital Element Drift](/en/glossary/dynamics/foundations/orbital-element-drift/)
- [Lunar Global Positioning Satellite Constellation](/en/glossary/navigation/lunar-global-positioning-satellite-constellation/)
- [Low Lunar Orbit (LLO)](/en/glossary/orbits/llo/)

## References

- Todd A. Ely. Stable Constellations of Frozen Elliptical Inclined Lunar Orbits. The Journal of the Astronautical Sciences, 2005, 53(3): 301-316.
- Tao Nie, Pini Gurfil. Lunar Frozen Orbits Revisited. Celestial Mechanics and Dynamical Astronomy, 2018, 130(10): 61.
- Beom Park, Kathleen C. Howell, Shaun Stewart. Elliptical Lunar Frozen Orbit Constellation Design within a Model of Evolving Fidelity. 35th AAS/AIAA Space Flight Mechanics Meeting, Kaua'i, HI, 2025.
- Haiyang Li, Wei Zhang, Yingjie Zhao, Donghua Wei, Junpo Niu, Huixin Zheng. Trajectory Design and Optimization for Elliptical Lunar Frozen Orbit Mission. Acta Astronautica, 2026, 238: 1095-1110.
- Shiyu Chen, Yanshuo Ni, Jing Peng. Orbit Design Method for Near-Moon Space Constellations. Chinese Space Science and Technology, 2024, 44(3): 15-29.
- Xiao Zhang, Zhaowei Sun, Dong Ye. Cislunar Space Constellation Design for Future Lunar Resource Development and Utilization. IFAC-PapersOnLine, 2025, 59(20): 1043-1047.
