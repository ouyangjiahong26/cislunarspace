---
title: Halo Orbit
description: A three-dimensional periodic orbit near the collinear libration points (L1/L2/L3) in the circular restricted three-body problem, symmetric about the xz plane, with northern and southern families mirroring each other. Most members are unstable and possess invariant manifolds; halo orbits are fundamental orbits for cislunar low-energy transfers and lunar communication/navigation constellations.
keywords: Halo Orbit, libration point orbit, NRHO, Lissajous, orbit design, periodic orbit, invariant manifold
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-15
wechatShare:
  title: Halo Orbit
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Halo Orbit Explained | Term Definition
  description: A three-dimensional periodic orbit near the collinear libration points (L1/L2/L3) in the circular restricted three-body problem, symmetric about the xz plane, with northern and southern families mirroring each other. Most members are unstable and possess invariant manifolds; halo orbits are fundamental orbits for cislunar low-energy transfers and lunar communication/navigation constellations.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Halo Orbit Explained | Term Definition
  description: A three-dimensional periodic orbit near the collinear libration points (L1/L2/L3) in the circular restricted three-body problem, symmetric about the xz plane, with northern and southern families mirroring each other. Most members are unstable and possess invariant manifolds; halo orbits are fundamental orbits for cislunar low-energy transfers and lunar communication/navigation constellations.
  image: /logo.png
permalink: /en/glossary/orbits/halo-orbit/
aliases:
  - L2 halo orbit
  - L2 晕轨道
  - 地月 L2 晕轨道
related:
  - ref: orbits/vertical-critical-orbit
    relation: related
---

# Halo Orbit

## Definition

A halo orbit is a three-dimensional periodic orbit near the collinear libration points (L1, L2, L3) in the circular restricted three-body problem (CR3BP) \cite{parkerDirectLunarHalo2008}. When the in-plane and out-of-plane frequencies of an orbit near a libration point are equal, the planar Lyapunov family bifurcates into the halo orbit family \cite{gomezDynamicsMissionDesign2001Vol1,alessiLeavingMoonMeans2009}. A halo orbit can also be described as the periodic solution degenerate from a Lissajous trajectory when the two frequencies are equal \cite{howellApplicationDynamicalSystems1997}. The orbit's projection on the yz plane is ring-shaped (hence the name halo); it is symmetric about the xz plane and crosses that plane vertically twice per revolution \cite{gomezDynamicsMissionDesign2001Vol1,contiDesignHaloOrbit2025}.

![Schematic of the northern and southern halo orbit families (yz-plane projection): near L₂, the northern and southern halo orbits are mirror images about the xy plane; each orbit is symmetric about the xz plane and crosses the xz plane vertically twice per revolution](../figures/orbits/halo-orbit/north-south-halo-families.svg)

Caption: Northern and southern halo orbit families near L₂ in the Earth-Moon rotating frame (yz-plane projection). Each halo orbit is symmetric about the xz plane and crosses the xz plane vertically twice per revolution. Those whose apoapsis lies above the xy plane belong to the northern family (Class I), and those below belong to the southern family (Class II); the two families are mirror images about the xy plane. Source: drawn by this site.

## Northern and Southern Families and Classes

The CR3BP force field is symmetric about the xy plane, while a single halo orbit is not symmetric about the xy plane, so halo orbits appear in pairs: those with apoapsis above the xy plane form the northern family, those below form the southern family; the two families are mirror images, and members within the same family differ only in the signs of the z and ż components \cite{parkerDirectLunarHalo2008,contiDesignHaloOrbit2025}. The northern family is Class I and the southern family is Class II \cite{howellApplicationDynamicalSystems1997,alessiLeavingMoonMeans2009}. Note the distinction between the two symmetries: a single halo orbit is symmetric about the xz plane, while the northern and southern families are mirror images about the xy plane.

Satellites in the southern family spend more than half their time below the lunar orbital plane, which benefits communication with the Moon's southern hemisphere \cite{parker2014low}. The northern family provides better coverage of the lunar north polar region \cite{gao2020coverage}.

## L1/L2/L3 Members

- L1 halo orbit: located between Earth and the Moon, it can see both Earth and the lunar nearside without obstruction \cite{parker2014low}. Its perilune is relatively close and the Moon's apparent diameter varies little, benefiting optical navigation \cite{qiAnalysisAutonomousOrbit2023}.
- L2 halo orbit: located on the far side of the Moon, covering the lunar farside. The Queqiao relay satellite operates in an Earth-Moon L2 halo orbit \cite{qiaoOrbitalParameterCharacterization2025}.
- L3 halo orbit: located on the side of Earth opposite the Moon, unstable and requiring active station-keeping. Stable members of the family have perigees below Earth's surface and are unusable; the selected unstable member has an apogee altitude of about 740,000 km and a period of about 26.6 days \cite{contiDesignHaloOrbit2025}.

## Stability

Most Earth-Moon halo orbits are unstable and therefore possess invariant manifolds, which is the dynamical foundation of low-energy transfer design \cite{parkerDirectLunarHalo2008}. The stability criterion constructs two indices ν1 and ν2 from the non-1 eigenvalues of the one-revolution state transition matrix (monodromy matrix): the halo orbit is called stable when both are real and have absolute values no greater than 1 \cite{contiDesignHaloOrbit2025}. A linearly stable subsegment exists in the middle of the family: for Earth-Moon L1, the stable segment has a period of about 9.4 days and an out-of-plane amplitude of about 74,000 km, and for L2 about 10 days and 77,600 km \cite{contiDesignHaloOrbit2025}. At the bifurcation from the Lyapunov family the stability index can be as high as several hundred, while the near-stable segment on the L2 side with a stability index of 1~1.69 is precisely the NRHO \cite{spreenTrajectoryDesignTargeting2021}; see [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/). Linear stability does not mean station-keeping is unnecessary: under the ephemeris model, the annual station-keeping cost of a stable halo orbit is about 7.79 m/s (\cite{gao2020coverage} citing Davis et al.).

## Parameterization and Analytical Construction

Halo orbits are sized by the out-of-plane amplitude Az, but there are three conventions for Az, which must be specified when citing:

- Expansion coefficient convention (Gómez 2001) \cite{gomezDynamicsMissionDesign2001Vol1}: In the Lindstedt-Poincaré expansion, α is the in-plane amplitude and β is the out-of-plane amplitude (taking the fundamental-frequency cosine term coefficient). The equal-frequency condition for the existence of a halo orbit reduces to the constraint relation Δ(α,β), and the in-plane amplitude must be no less than α_min; the family bifurcates from the Lyapunov family there.
- Maximum deviation convention (Kakoi 2014) \cite{kakoiAccessMarsEarth2014}: Az = the maximum |z| deviation of the orbit from the xy plane, the most commonly used in engineering literature (\cite{gordon2008transfers} sweeps the L2 halo family with Az=1000~10000 km).
- Peak-to-peak convention (Spreen 2021) \cite{spreenTrajectoryDesignTargeting2021}: Az = z_max minus z_min. For southern NRHOs, z_max≈0, so the peak-to-peak and maximum deviation conventions give similar values. For general halo orbits, the two can differ by nearly a factor of two.

Initial value construction: Richardson used the Lindstedt-Poincaré method to give a third-order analytical solution for periodic motion near collinear points; in engineering practice, the analytical solution generates initial values, which are then differentially corrected to obtain the exact periodic orbit \cite{gomezDynamicsMissionDesign2001Vol1,LiChenShuoJiYuRuoWenDingBianJieLiLunDeDiNengDiYueZhuanYiGuiDaoSheJi2024}. The analytical solution orbit also serves as the baseline for computing deviation and the starting point of the manifolds (the so-called nominal orbit).

## Applications and Transfers

- Direct transfer (Parker & Born 2008) \cite{parkerDirectLunarHalo2008}: a two-impulse scheme: trans-lunar injection (TLI) from LEO + a tangential maneuver along the velocity direction at the manifold insertion point, placing the spacecraft onto the stable manifold of the target halo orbit for asymptotic entry. A 5-day fast transfer takes about 3.6~4.1 km/s. The minimum is about 3.6 km/s but requires more than three weeks.
- Manifold transfer (Gordon 2008, Peng Kun 2016) \cite{gordon2008transfers,PengKunJiYuBuBianLiuXingDeDiYueL2DianHaloGuiDaoZhuanYiGuiDaoSheJi2016}: Gordon 2008 applies a manifold insertion maneuver near the Moon to enter the stable manifold of an L2 low-amplitude halo orbit, with a minimum insertion maneuver of 0.282 km/s. Peng Kun 2016 works in reverse, departing from a 100 km lunar orbit and exploiting the stable manifold's proximity to the Moon for near-zero-cost insertion.
- Transfer between northern and southern families (Du 2023) \cite{duTwoTrajectoryConfigurations2023}: low-thrust transfer between L2 north↔south halo orbits; manifold configurations assembled from Lyapunov homoclinic connections as initial values for heteroclinic connections are comprehensively superior (still feasible at 10 mN thrust, 38.5 days, 1.7 kg fuel). Heteroclinic connections exist only in specific Jacobi constant intervals \cite{haapalaFrameworkConstructingTransfers2016}.
- Transfer between halo orbits of different systems (Kakoi 2014, Li Chenshuo 2024, Canalias 2008) \cite{kakoiAccessMarsEarth2014,LiChenShuoJiYuRuoWenDingBianJieLiLunDeDiNengDiYueZhuanYiGuiDaoSheJi2024,canaliasComputingNaturalTransfers2008}: maneuver-free transfers between Earth-Moon and Sun-Earth halo orbits are possible: the hyperbolic manifolds of the two three-body systems are matched in position on a Poincaré section, and after multiple shooting refinement the coupling-point maneuver is generally less than 100 m/s, and zero in the best case.
- Halo orbit crossing (Xu Ming 2010) \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}: crossing via LL1/LL2 halo orbits has one more design degree of freedom (the halo orbit phase) than crossing via the libration point, providing more [launch windows](/en/glossary/fundamentals/launch-window/), but requiring higher energy and greater consumption. When LL2 halo orbit crossing is used to construct WSB transfers, the window is spanned by the solar phase β and the halo orbit phase τ.
- Capture segment (Zanzottera 2011) \cite{zanzotteraLowenergyEarthtohaloTransfers2011}: the Earth-Moon segment of a two-segment low-energy transfer: using the outer branch of the target L2 halo orbit's stable manifold, integrate backward from the halo orbit to the section (forward integration is natural drift-in), describing the process of natural decay into the target halo orbit.
- Rendezvous and phasing (Bucchioni 2023) \cite{bucchioniPhasingRectilinearHalo2023}: compares three strategies—Butterfly-family parking, halo-family parking, and direct phasing—with no significant optimum. The safe approach is to target the unstable manifold of the target orbit rather than the orbit itself, with rendezvous occurring near apolune.
- Halo2GEO (Patel 2024): a connecting trajectory from an L1 halo orbit to GEO via manifold insertion plus one impulse, taking about 23 days in total; it is a hypothetical monitored-target orbit in the cislunar space situational awareness context.

## Terminology Variants Comparison

| Term | Meaning | Source |
|------|---------|--------|
| Northern/southern family | Two mirror-image families with apoapsis above/below the xy plane | \cite{parkerDirectLunarHalo2008} |
| Class I / Class II | Alternative names for the northern/southern families | \cite{howellApplicationDynamicalSystems1997} |
| L1/L2/L3 halo orbit | Halo orbit family for each of the three collinear libration points | \cite{parkerDirectLunarHalo2008} |
| EM/SE halo | Halo orbits of the Earth-Moon / Sun-Earth systems | \cite{kakoiAccessMarsEarth2014} |
| Nominal halo orbit | Baseline orbit generated by Richardson's third-order analytical solution | \cite{gomezDynamicsMissionDesign2001Vol1} |
| Stable halo orbit segment | Subsegment of the family where ν1 and ν2 are both real and \|ν\|≤1 | \cite{contiDesignHaloOrbit2025} |
| Amplitude Az | Out-of-plane amplitude, with three conventions (expansion coefficient / maximum deviation / peak-to-peak) | \cite{gomezDynamicsMissionDesign2001Vol1} / \cite{kakoiAccessMarsEarth2014} / \cite{spreenTrajectoryDesignTargeting2021} |
| Direct transfer | Two-impulse scheme: TLI + tangential maneuver at the manifold insertion point | \cite{parkerDirectLunarHalo2008} |
| Halo-to-halo transfer | Maneuver-free transfer between halo orbits of different three-body systems | \cite{kakoiAccessMarsEarth2014} |
| North–south transfer | Low-thrust heteroclinic connection between north↔south halo orbits | \cite{duTwoTrajectoryConfigurations2023} |
| Halo orbit crossing | Potential-well crossing via LL1/LL2 halo orbits | \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010} |
| Capture segment | Transfer segment entering the halo orbit naturally along the outer branch of the stable manifold | \cite{zanzotteraLowenergyEarthtohaloTransfers2011} |
| Halo2GEO | Manifold + impulse transfer from an L1 halo orbit to GEO | Patel 2024 |

## Related Concepts

- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Manifold Connection](/en/glossary/orbits/manifold-connection/)
- [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [Mirror Configuration](/en/glossary/dynamics/foundations/mirror-configuration/)
- [Vertical Critical Orbit](/en/glossary/orbits/vertical-critical-orbit/)

## References

- Patel et al., 2024, Research related to the Halo2GEO transfer
