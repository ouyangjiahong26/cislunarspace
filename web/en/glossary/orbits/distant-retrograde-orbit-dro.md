---
title: Distant Retrograde Orbit (DRO)
description: A family of planar periodic orbits in the circular restricted three-body problem that move retrograde around the Moon, with a scale larger than the Moon–L1/L2 distance. They are linearly stable and are candidate orbits for cislunar space station parking, circumlunar constellations, and relay satellites.
keywords: distant retrograde orbit, Distant Retrograde Orbit, DRO, SPDRO, QPDRO, resonant DRO, orbit design, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-21
wechatShare:
  title: Distant Retrograde Orbit (DRO)
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Distant Retrograde Orbit (DRO) Explained | Term Definition
  description: A family of planar periodic orbits in the circular restricted three-body problem that move retrograde around the Moon, with a scale larger than the Moon–L1/L2 distance. They are linearly stable and are candidate orbits for cislunar space station parking, circumlunar constellations, and relay satellites.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Distant Retrograde Orbit (DRO) Explained | Term Definition
  description: A family of planar periodic orbits in the circular restricted three-body problem that move retrograde around the Moon, with a scale larger than the Moon–L1/L2 distance. They are linearly stable and are candidate orbits for cislunar space station parking, circumlunar constellations, and relay satellites.
  image: /logo.png
permalink: /en/glossary/orbits/distant-retrograde-orbit-dro/
related:
  - ref: observation/space-threat-assessment
    relation: related
  - ref: orbits/llo
    relation: transfer
  - ref: fundamentals/launch-window
    relation: related
  - ref: other/meo
    relation: related
  - ref: orbits/lmo
    relation: related
---

# Distant Retrograde Orbit (DRO)

## Definition

DRO is a family of planar periodic orbits in the circular restricted three-body problem (CR3BP) that move retrograde around the secondary body. In the Earth-Moon system this means moving retrograde around the Moon, appearing clockwise when viewed from above in the Earth-Moon rotating frame \cite{welchMissionConsiderationsTransfers2015a,renFamiliesTransfersMoon2020}. The orbit is symmetric about the x-axis of the rotating frame and crosses the x-axis perpendicularly \cite{renFamiliesTransfersMoon2020}. It first appeared in Hénon's systematic classification of periodic orbits in the Hill-type three-body problem, belonging to the f family \cite{demeyerTransferDistantRetrograde2007,minghuTransferLongTerm2014}.

"Distant" means that the characteristic orbital scale is larger than the distance from the primary body to the L1/L2 libration points \cite{demeyerTransferDistantRetrograde2007,scottCalculatingTransferFamilies2010}, not that the orbit lies on the far side of the Moon or on one particular side. A DRO encircles the Moon completely.

The most prominent property of DROs is linear stability: after a perturbation, the spacecraft moves quasi-periodically on KAM invariant tori near the DRO, and with proper design it can remain there for decades or even centuries \cite{demeyerTransferDistantRetrograde2007,welchMissionConsiderationsTransfers2015a}. In four-body models that include solar perturbations, DROs are no longer strictly periodic and exist as long-term bounded quasi-periodic motions \cite{zhouDesignCircumlunarGlobal2024}.

The linear stability criterion in the CR3BP is built on periodic orbits; once the model level changes, the stability index of the same orbit can differ by orders of magnitude. Roberts and Bettinger 2024 report that the southern Earth-Moon L2 Halo orbit family has a stability index of 1.03 in the CR3BP, which rises to 2,172 in the bicircular restricted four-body problem (BCR4BP) that accounts for solar gravity \cite{robertsPreliminaryAnalysisDesirable2024}. Here the index is the average of the in-plane stable and unstable multipliers, includes a 1/2 factor, and does not take the absolute value of the multipliers; for the convention see [Stability Index](/en/glossary/dynamics/libration-point-orbits/stability-index/). In the ephemeris model, DROs degenerate into quasi-periodic orbits, the monodromy matrix and stability index no longer directly apply, and long-term behavior can only be judged by boundedness.

## Stability and Neighborhood Structure

A DRO in the CR3BP is not an isolated periodic orbit but the core of a stable region \cite{scottCalculatingTransferFamilies2010}; structural conclusions from the Sun-Earth system context can be cross-referenced:

- SPDRO (stable periodic DRO): the central orbit of the stable region, specified by its size: the size is defined as the x-axis crossing distance on the side away from the secondary body, i.e., the maximum amplitude in the x direction.
- QPDRO (quasi-periodic DRO): quasi-periodic orbits surrounding the SPDRO, appearing as closed curves in a Poincaré section. They exist at all energies except two Jacobi constant values, where the stable region disappears (the SPDRO curve intersects the boundary unstable orbit curve). Thin layers of bounded chaotic orbits are also embedded in the stable region. For definitions, family structure, and transfer design, see [Quasi-Periodic Distant Retrograde Orbit](/en/glossary/orbits/quasi-periodic-dro/).
- BUPO / P3DRO (stable-region boundary): Scott 2010 calls the boundary unstable periodic orbit BUPO (belonging to Hénon's g3 family, with period 3 in the section). Wang 2025 calls it P3DRO, i.e., the periodic orbit produced from the DRO by a triple-period bifurcation, whose manifolds govern transport in the sticky region \cite{wangMechanismAnalysisDRO2025}. The two use different contexts (Sun-Earth vs. Earth-Moon) and different names, but both refer to the triple-period unstable orbit bounding the DRO stable region. The stable region and the sticky region together form a stability barrier that low-energy capture must cross \cite{wangMechanismAnalysisDRO2025}.

## Members within the Family

Resonant members. DROs whose orbital period is a simple integer ratio of the lunar period have mission value: the Earth-Moon-Sun geometry repeats on the synodic month, providing two mission opportunities per month. The 2:1 resonant DRO of Welch 2015 (relative to the 29.53-day synodic period) has a period of about half of it (14.8 days), a perilune distance of about 70,000 km, and an apolune distance of about 90,000 km \cite{welchMissionConsiderationsTransfers2015a}. Note that the resonance ratio has two reference conventions: Zhang 2021 and Zhou 2024 measure relative to the lunar sidereal period (27.32 days), and Zhang writes the ratio inverted (his 1:2 means a period of 13.66 days) \cite{zhangTransfersLunarDROs2021,zhouDesignCircumlunarGlobal2024}. The same 2:1 resonant DRO can differ in period by more than a day between papers; the convention must be stated when citing values.

Near-planar and three-dimensional DROs. Near-planar DROs (with very small z-amplitude) have better long-term stability than three-dimensional DROs \cite{welchMissionConsiderationsTransfers2015a} (cited from its reference [11]). Zhou 2024 instead actively designs three-dimensional DROs using the z-amplitude as a parameter to cover the lunar poles \cite{zhouDesignCircumlunarGlobal2024}. Stability and coverage are a design trade-off.

## Long-Term Boundedness in Real Models

- Long-term DRO: once solar gravity is included, periodic orbits are no longer guaranteed; an orbit that remains bounded before mission completion is called a long-term DRO. The duration over which boundedness is expected is called the DRO lifetime T. Given T, boundedness is determined by the initial solar phase angle ψ_S, and its feasible set is the [Launch Window](/en/glossary/fundamentals/launch-window/). Longer lifetimes mean narrower windows. The long-term DRO and its Jacobi constant are both quasi-periodic \cite{minghuTransferLongTerm2014}.
- DRO zone: a long-term DRO has upper and lower bounds J_max and J_min on its Jacobi constant over its lifetime. The DRO zone is defined as the bounded region where the orbit is mainly concentrated during that lifetime; practically, it is bounded by the two ideal DROs whose Jacobi constants equal J_max and J_min, respectively \cite{minghuTransferLongTerm2014}.
- Phase-free DRO: a simplified assumption that allows a spacecraft to enter a DRO at any solar phase angle in the rotating frame, used to study insertion transfers at arbitrary epochs. It is a modeling device for transfer design, not a new orbit type \cite{wangMechanismCharacteristicsAnalysis2025} (taken from Parrish et al. 2019).
- Orbit closure gap: the convergence quality of a quasi-periodic solution is measured by the orbit closure gap, which measures the position difference between the start and end of the refined orbit; the original text denotes it as dr = R1 − R_final. Quasi-periodic DROs in the ephemeris model are closed segment by segment using [Two-Level Differential Correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/); for the selection of patch points and adaptive case data, see [Quasi-Periodic Distant Retrograde Orbit](/en/glossary/orbits/quasi-periodic-dro/).

## Parameterization

Different papers parameterize the same orbit family differently, and the term amplitude has two opposite conventions that must be stated when cited:

- Near-side convention \cite{renFamiliesTransfersMoon2020}: DRO amplitude = the distance from the Moon when the orbit crosses the x-axis moving in the negative y direction. Its coordinate system has the Moon at the origin and Earth in the +x direction, so this crossing point lies between Earth and Moon, i.e., on the near-Earth side. Minghu 2014 likewise uses the x-axis crossing position x₀ as the family parameter \cite{minghuTransferLongTerm2014}.
- Far-side convention \cite{scottCalculatingTransferFamilies2010}: SPDRO size is the x-axis crossing distance on the side away from the Sun (secondary body), i.e., the maximum amplitude in the x direction. Large-amplitude DROs are markedly asymmetric front-to-back, so the numerical difference between the two conventions is not negligible.
- Phase factor σ (Wang 2025): the ratio of the spacecraft's time on the DRO to the orbital period, σ ∈ [0,1]. Zero phase is defined as the instant when the spacecraft is at the right perpendicular crossing point of the DRO \cite{wangMechanismAnalysisDRO2025}.
- Insertion angle τ (Welch 2015): an angle advanced uniformly along the DRO, mimicking the mean anomaly of a Keplerian orbit and used to mark the insertion point \cite{welchMissionConsiderationsTransfers2015a}.
- Three-dimensional DRO parameters (Zhou 2024): initial phase angle θ, mean period T̄, and z-amplitude Z_m \cite{zhouDesignCircumlunarGlobal2024}.
- Jacobi constant: both Minghu 2014 and Scott 2010 index family members by Jacobi constant \cite{minghuTransferLongTerm2014,scottCalculatingTransferFamilies2010}.

## Applications

- Circumlunar constellation (Zhou 2024): drawing on the Walker constellation concept, the trajectory of a DRO over one period is treated as a reference orbit (analogous to the orbital plane in the two-body problem), and satellites are deployed along it at equal phase intervals. The constellation is characterized by five parameters: total number of satellites, number of reference orbits, initial phase angle, initial z-component, and initial mean period \cite{zhouDesignCircumlunarGlobal2024}.
- Space station parking and return transfer (Zhang 2021): DROs can serve as long-term cislunar space station parking orbits. Return transfers from DRO to LEO/MEO/GSO are first solved by grid search for initial values and then optimized by nonlinear programming in the bicircular four-body model; the return cost is a key basis for selecting the parking DRO \cite{zhangTransfersLunarDROs2021}.
- Insertion transfers: via L1/L2 Lyapunov orbit manifolds \cite{demeyerTransferDistantRetrograde2007,minghuTransferLongTerm2014}, differential correction plus numerical continuation \cite{scottCalculatingTransferFamilies2010}, direct transfer and powered lunar flyby transfer \cite{welchMissionConsiderationsTransfers2015a}, transfer families departing from low lunar orbit \cite{renFamiliesTransfersMoon2020}, and low-energy entry through the weak stability boundary \cite{wangMechanismAnalysisDRO2025,wangMechanismCharacteristicsAnalysis2025}.
- Asteroid storage (Welch 2015): the ARM plan places an asteroid in a lunar DRO, justified by long-term stability and fuel-saving insertion \cite{welchMissionConsiderationsTransfers2015a}.
- Communication relay (Minghu 2014): because of its stability and orbital altitude, the DRO is regarded as a priority candidate for circumlunar relay/TT&C satellites \cite{minghuTransferLongTerm2014}.

## Term Variants

| Term | Meaning | Source |
|------|---------|--------|
| SPDRO | Stable periodic DRO, the central orbit of the stable region | \cite{scottCalculatingTransferFamilies2010} |
| QPDRO | Quasi-periodic DRO surrounding the SPDRO; see [Quasi-Periodic Distant Retrograde Orbit](/en/glossary/orbits/quasi-periodic-dro/) | \cite{scottCalculatingTransferFamilies2010} |
| P3DRO / BUPO | Triple-period unstable orbit bounding the stable region | \cite{wangMechanismAnalysisDRO2025} / \cite{scottCalculatingTransferFamilies2010} |
| 2:1 resonant DRO | DRO with a period about half the synodic period | \cite{welchMissionConsiderationsTransfers2015a} |
| Near-planar DRO | DRO with a very small z-amplitude | \cite{welchMissionConsiderationsTransfers2015a} |
| Long-term DRO | DRO that remains bounded under solar perturbations over its lifetime | \cite{minghuTransferLongTerm2014} |
| DRO zone | Bounded region where long-term DROs are mainly concentrated | \cite{minghuTransferLongTerm2014} |
| DRO amplitude | Distance from the Moon to the x-axis crossing point (near-side/far-side conventions) | \cite{renFamiliesTransfersMoon2020} / \cite{scottCalculatingTransferFamilies2010} |
| DRO phase factor σ | Ratio of time on orbit to orbital period | \cite{wangMechanismAnalysisDRO2025} |
| DRO reference orbit | Single-period trajectory used as a deployment reference in constellation design | \cite{zhouDesignCircumlunarGlobal2024} |
| Phase-free DRO | Design simplification for entry at arbitrary solar phase angles | \cite{wangMechanismCharacteristicsAnalysis2025} |

## Related Concepts

- [Launch Window](/en/glossary/fundamentals/launch-window/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Resonant Orbit Family](/en/glossary/orbits/resonant-orbit-family/)
- [Quasi-Periodic Orbit (QPO)](/en/glossary/orbits/qpo/)
- [Quasi-Periodic Distant Retrograde Orbit (QPDRO)](/en/glossary/orbits/quasi-periodic-dro/)
- [Space Threat Assessment](/en/glossary/observation/space-threat-assessment/)
- [Low Lunar Orbit (LLO)](/en/glossary/orbits/llo/)
- [Two-Level Differential Correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/)
- [Medium Earth Orbit (MEO)](/en/glossary/other/meo/)
- [Low Mars Orbit (LMO)](/en/glossary/orbits/lmo/)
