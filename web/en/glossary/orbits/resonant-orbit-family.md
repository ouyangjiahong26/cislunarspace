---
title: Resonant Orbit Family
description: 'A family of orbits whose orbital period is in a simple integer ratio with some reference period. Two reference bases exist: the Moon''s sidereal period (27.32 days) and the synodic period (29.53 days), and papers differ on the writing direction of the resonance ratio. Resonant orbits are used for observation coverage, eclipse avoidance design, and intermediate transfer structures; the 9:2 synodic-resonance NRHO is the nominal Gateway orbit.'
keywords: resonant orbit, Resonant Orbit, resonant orbit family, synodic resonance, libration resonance, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Resonant Orbit Family
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Resonant Orbit Family Explained | Term Definition
  description: 'A family of orbits whose orbital period is in a simple integer ratio with some reference period. Two reference bases exist: the Moon''s sidereal period (27.32 days) and the synodic period (29.53 days), and papers differ on the writing direction of the resonance ratio. Resonant orbits are used for observation coverage, eclipse avoidance design, and intermediate transfer structures; the 9:2 synodic-resonance NRHO is the nominal Gateway orbit.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Resonant Orbit Family Explained | Term Definition
  description: 'A family of orbits whose orbital period is in a simple integer ratio with some reference period. Two reference bases exist: the Moon''s sidereal period (27.32 days) and the synodic period (29.53 days), and papers differ on the writing direction of the resonance ratio. Resonant orbits are used for observation coverage, eclipse avoidance design, and intermediate transfer structures; the 9:2 synodic-resonance NRHO is the nominal Gateway orbit.'
  image: /logo.png
permalink: /en/glossary/orbits/resonant-orbit-family/
---

# Resonant Orbit Family

## Definition

A resonant orbit is an orbit whose period is in a simple integer ratio with some reference period \cite{vaqueroLeveragingResonantorbitManifolds2014}. In the cislunar context, it specifically refers to resonance between a spacecraft orbit and the Moon's orbit. In the Earth-Moon three-body problem, resonant orbits are essentially Earth-centered two-body orbits that resonate with the Moon and are significantly perturbed by it \cite{parker2014low}. Resonant orbits generally are not attached to a specific libration point \cite{vaqueroLeveragingResonantorbitManifolds2014}.

Two caveats: in multi-body models, resonance holds only approximately: in the CR3BP, two-body initial values plus differential correction are needed to close a periodic resonant orbit, while in ephemeris models the orbit degenerates into a quasi-periodic orbit, but the approximate resonance ratio is preserved \cite{vaqueroLeveragingResonantorbitManifolds2014}.

## Reference Periods

What the resonance is with respect to must be stated explicitly; there are two main references in the literature:

- The Moon's sidereal period of 27.32 days (the CR3BP primary period): Vaquero \cite{vaqueroLeveragingResonantorbitManifolds2014}, Parker \cite{parker2014low}, Ding \cite{dingCislunarSpaceSituational2025}, Zhou \cite{zhouDesignCircumlunarGlobal2024}, Li Xingming \cite{LiXingMingDiYueZhouQiGuiDaoDuiDiYueL1YuL2FuJinHaloGuiDaoDeKeJianXingFenXi2024}, and the surveillance-orbit literature of Frueh 2021 and Gupta 2023 use this reference.
- The Moon's synodic period of 29.53 days (the interval over which the Earth-Moon-Sun geometry repeats): NRHO literature \cite{spreenTrajectoryDesignTargeting2021,singhLowthrustTransfersSouthern2021,fuStochasticOptimizationStationkeeping2022,zimovan-spreenDynamicalStructuresNearby2022} and space situational awareness literature \cite{vendlCislunarPeriodicOrbit2021,klonowski2023robust,visonneau2023optimizing} use this reference.
- Note on Sun-resonant \cite{gaoLowthrustStationkeepingControl2023}: in its quasi-bicircular model, the Sun's apparent motion period is numerically equal to the Moon's synodic period, so this is an equivalent expression of the synodic reference, not an integer ratio with the tropical year \cite{dingCislunarSpaceSituational2025}; that paper also gives T_sun/T_moon ≈ 1.0809.

A third usage exists: constellation members' periods are integer multiples of one another (with reference to the smallest-period baseline orbit in the library), independent of celestial body periods \cite{heDesignCislunarNavigation2025}; see the glossary term resonant periodic orbit (constellation usage).

## Writing Direction of the Resonance Ratio

There are two opposite conventions for resonance labels; combined with the two references, the same label can correspond to completely different periods, so the convention must be confirmed first when quoting numbers:

- Forward notation (spacecraft revolutions : lunar revolutions): Vaquero \cite{vaqueroLeveragingResonantorbitManifolds2014}, Spreen \cite{spreenTrajectoryDesignTargeting2021}, Vendl \cite{vendlCislunarPeriodicOrbit2021}, Li Xingming \cite{LiXingMingDiYueZhouQiGuiDaoDuiDiYueL1YuL2FuJinHaloGuiDaoDeKeJianXingFenXi2024}. Example: 2:1 on a sidereal basis is about 13.66 days.
- Reverse notation (primary revolutions : spacecraft revolutions, or period ratio): Parker \cite{parker2014low}, Ding \cite{dingCislunarSpaceSituational2025}, Gao \cite{gaoLowthrustStationkeepingControl2023}. Example: Ding's 1:2 family is Vaquero's 2:1, and Gao's 1:4 is the 4:1 NRHO in the Purdue literature.

Under the forward convention of Vaquero & Howell (p/q = T_Moon/T_spacecraft): p > q are interior resonant orbits (shorter period than the Moon, such as IBEX's 3:1). p < q are exterior resonant orbits (longer period than the Moon, whose manifolds can tour the entire cislunar space).

## Families and Continuation

- The same resonance ratio continuously extends into a family: two-body initial values are closed by differential correction and then continued by pseudo-arclength continuation. Members of a family share characteristics and are distinguished by specific parameters \cite{vaqueroLeveragingResonantorbitManifolds2014}. Three-dimensional families bifurcate from planar families: a z-direction perturbation plus xz-plane symmetry correction yields out-of-plane resonant orbits (symmetric about the xz plane). Asymmetric three-dimensional resonant orbits are called axial resonant orbits (see [Axial Orbit](/en/glossary/orbits/axial-orbit/)).
- The same resonance ratio plus the same resonance phase angle σ forms a family: σ is a resonance angle constructed from modified Delaunay variables, and equilibrium points of the integrable approximate Hamiltonian in the (e, σ) plane correspond to periodic resonant orbits. Fixing the resonance ratio and σ while varying the unperturbed eccentricity continues the family \cite{dingCislunarSpaceSituational2025}.
- Stability varies with mass parameter: the Earth-Moon 4:3 resonant family is entirely unstable but provides a continuous touring path to all five libration points. The Saturn-Titan 4:3 family is mostly linearly stable \cite{vaqueroLeveragingResonantorbitManifolds2014}.

## Typical Members

- 9:2 synodic-resonance NRHO (period 6.556 days): the nominal Gateway orbit. Other resonant members of the same family include 4:1 (7.38 days), 24:5 (6.07 days), and others \cite{singhLowthrustTransfersSouthern2021,fuStochasticOptimizationStationkeeping2022}. See [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/).
- IBEX's 3:1 lunar resonant orbit (sidereal basis, period about 9.1 days): the first such orbit entered by maneuver in 2011, long-term stable. Orbit selection factors were radiation dose, science observations, and eclipse avoidance. TESS was also designed in a long-term stable Earth orbit resonant with the Moon \cite{vaqueroLeveragingResonantorbitManifolds2014}.
- 2:1/3:1 surveillance orbits: they frequently approach Earth and the Moon and cover the entire cislunar region within twenty revolutions, used for cislunar surveillance constellations (Frueh 2021, Gupta 2023; cited via Patel 2024, Bhadauria & Frueh 2025).
- Resonant DRO: near DRO resonance ratios of 2:1 to 4:1, gravitational field asymmetry is stronger and favorable for autonomous orbit determination through inter-satellite measurements; the 4:1 orbit has the largest polar elevation angle \cite{zhouDesignCircumlunarGlobal2024}. The capture segment of a WSB transfer to a 2:1 DRO contains four classes of quasi-resonant orbit segments at 2:1, 3:1, 4:1, and 5:1; 4:1 appears only at higher Jacobi energy \cite{wangMechanismCharacteristicsAnalysis2025}.

## Applications

- Space situational awareness observation: retrograde periodic orbits resonant with the Moon's synodic period have excellent observation performance \cite{vendlCislunarPeriodicOrbit2021}: an L1 Lyapunov orbit with 1:1 resonance plus about a 210° phase shift is optimal, with local peaks at 1:1, 4:3, 3:2, and 2:1. The mechanism is that synodic resonance plus the correct phase keeps the target region nearly continuously illuminated by the Sun. Constellation geometry repeats every least-common-multiple number of synodic months \cite{klonowski2023robust,klonowskiCislunarSpaceDomain2024}. Constraining the orbital period to an integer multiple of the solar synodic period allows the optimal illumination geometry to be maintained over the long term \cite{dingCislunarSpaceSituational2025}.
- Eclipse avoidance: synodic resonance makes orbital geometry repeat on the synodic month, and careful selection of the resonance ratio and epoch allows Earth and Moon shadows to pass through gaps in the trajectory \cite{spreenTrajectoryDesignTargeting2021}: a 9:2 NRHO has lunar eclipse passages <90 minutes, and a 4:1 NRHO has a 19-year quasi-continuously eclipse-free solution.
- Navigation constellations: selecting orbits with integer-multiple periods from an orbit library forms a resonant constellation; the combination of an L2 north/south NRHO and L4/L5 vertical orbits performs best in near-Earth and lunar regions \cite{heDesignCislunarNavigation2025}.
- Intermediate transfer structures: 4:3 and similar resonant orbits and their manifolds construct low-cost transfers from LEO to all five libration points and system-wide tours \cite{vaqueroLeveragingResonantorbitManifolds2014}. Resonant orbits can serve as parking/quarantine orbits \cite{parker2014low}. 3:4 and 4:3 resonant orbits serve as intermediate orbits for NRHO↔DRO transfers \cite{zimovan-spreenDynamicalStructuresNearby2022}.

## Terminology Variants

| Term | Meaning | Source |
|------|---------|--------|
| resonance ratio | Integer ratio of the orbital period to the reference period (two writing directions coexist) | \cite{vaqueroLeveragingResonantorbitManifolds2014} |
| synodic resonance | Resonance based on the Moon's synodic period (29.53 days) | \cite{spreenTrajectoryDesignTargeting2021} |
| cislunar resonant orbit | General term for cislunar resonant orbits on a sidereal basis | \cite{SunCongDiYueKongJianTaiShiGanZhiJiShuYanJiuXianZhuangYuFaZhan2025a} |
| lunar resonant | Earth orbits resonant with the Moon (IBEX 3:1, TESS) | \cite{vaqueroLeveragingResonantorbitManifolds2014} |
| sidereal resonant | Resonant orbits based on the Moon's sidereal period (surveillance context) | Gupta 2023 |
| interior / exterior resonant orbits | p>q / p<q under the forward convention | \cite{vaqueroLeveragingResonantorbitManifolds2014} |
| out-of-plane resonant orbit | Three-dimensional resonant orbit symmetric about the xz plane | \cite{vaqueroLeveragingResonantorbitManifolds2014} |
| quasi-resonant orbit segment | Arc segment in the capture segment exhibiting 2:1 to 5:1 resonance characteristics | \cite{wangMechanismCharacteristicsAnalysis2025} |
| synodic resonant periodic orbit | Periodic orbit on a synodic basis (three names used by Vendl 2021 / Klonowski 2023 / Visonneau 2023 refer to the same thing) | \cite{vendlCislunarPeriodicOrbit2021} |
| Sun-resonant | Reference = Sun's apparent motion period = Moon's synodic period | \cite{gaoLowthrustStationkeepingControl2023} |
| resonant periodic orbit (constellation usage) | Member whose period is an integer multiple of the constellation baseline orbit's period | \cite{heDesignCislunarNavigation2025} |

## Related Concepts

- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Axial Orbit](/en/glossary/orbits/axial-orbit/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
