---
title: Ballistic Capture
description: A capture mechanism in which the two-body (Keplerian) energy of a spacecraft relative to the secondary body changes from positive to negative, so it becomes gravitationally bound without propulsion. In Earth-Moon transfers only temporary capture can occur; permanent capture requires dissipative forces. It is the arrival-end mechanism of low-energy transfers, first applied by the Hiten mission in 1991.
keywords: ballistic capture, Ballistic Capture, temporary capture, permanent capture, low-energy transfer, weak stability boundary
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-07
wechatShare:
  title: Ballistic Capture
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Ballistic Capture Explained | Term Definition
  description: A capture mechanism in which the two-body (Keplerian) energy of a spacecraft relative to the secondary body changes from positive to negative, so it becomes gravitationally bound without propulsion. In Earth-Moon transfers only temporary capture can occur; permanent capture requires dissipative forces. It is the arrival-end mechanism of low-energy transfers, first applied by the Hiten mission in 1991.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Ballistic Capture Explained | Term Definition
  description: A capture mechanism in which the two-body (Keplerian) energy of a spacecraft relative to the secondary body changes from positive to negative, so it becomes gravitationally bound without propulsion. In Earth-Moon transfers only temporary capture can occur; permanent capture requires dissipative forces. It is the arrival-end mechanism of low-energy transfers, first applied by the Hiten mission in 1991.
  image: /logo.png
permalink: /en/glossary/orbits/ballistic-capture/
related:
  - ref: dynamics/foundations/weak-capture
    relation: related
  - ref: orbits/ballistic-lunar-transfer
    relation: related
---

# Ballistic Capture

## Definition and Energy Criterion

Ballistic capture is the process in which a spacecraft's Keplerian energy H_k relative to a body changes from zero (or positive) to negative, so it becomes gravitationally bound without propulsion \cite{belbrunoSunperturbedEarthtomoonTransfers1993,topputoOptimalTwoimpulseEarth2013a} (Topputo 2013 definition: two-body energy relative to the secondary body H₂≤0). A captured orbit has no hyperbolic excess velocity V_∞ at perilune, so the energy subsequently required to stabilize the capture is greatly reduced. Operational definition: under natural dynamics, entering within the lunar Hill radius (about 60,000 km) and making at least one revolution around the Moon counts as ballistic capture by the Moon, at which point a small ΔV achieves stable capture \cite{rossDynamicalSystemsThreebody2022}. Note that the capture target is the secondary body (the Moon in the Earth-Moon system).

## Temporary and Permanent Capture

- Temporary ballistic capture: H₂≤0 over some time interval and positive outside it \cite{topputoOptimalTwoimpulseEarth2013a}. The unstable manifolds of libration point orbits govern temporary capture; the smaller the parent orbit (the larger the Jacobi value), the more capture revolutions \cite{fantinoNoteLibrationPoint2010}.
- Permanent capture: H₂≤0 from some finite time onward \cite{topputoOptimalTwoimpulseEarth2013a}. Within the Earth-Moon transfer framework only temporary ballistic capture can occur. Permanent capture requires a dissipative force (such as atmospheric braking or propulsion).
- The cost of stabilizing ballistic capture into permanent capture is significantly lower than that of a Hohmann transfer \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}.

## Dynamical Mechanism

- Conley classification \cite{conleyLowEnergyTransit1968}: based on long-term behavior relative to the neck region of a libration point, orbits are classified into oscillating (infinitely many crossings), asymptotic (tending to an unstable periodic orbit), and captured (crossing sometimes, but no longer crossing after some finite time; for a libration point between two bodies, an orbit eventually captured by one of them), among others. Theorem: in any neighborhood of an asymptotic orbit that crosses the neck there exist captured orbits (Conley's own note: such asymptotic orbits were not yet proved to exist at the time).
- Capture arc and escape arc \cite{pergolaThreebodyInvariantManifold2010}: in the context of touring Uranian moons, the capture arc is constructed using the stable manifold of a satellite's L2 point, guiding the spacecraft from the outer region toward the satellite into multiple closed revolutions around it. It then leaves naturally via a heteroclinic connection between the L2 stable manifold and the L1 unstable manifold to the next satellite. Stays last from several days to nearly a month; the number of revolutions and duration depend on the perturbation parameters used in the manifold computation.

## Capture Windows and Lunar Surface Capture

For a WSB transfer passing through LL2-Halo, the capture/escape window is jointly determined by the solar phase angle β and the Halo orbit phase τ, and the usable set is very small \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}. Lunar surface capture energy (the ΔV required for permanent capture into a grazing lunar orbit with perilune radius r_p=1738 km): two-body model 695.7 m/s, Hill model 656.8 m/s, CR3BP 649.2 m/s, bicircular four-body model as low as 642.9 m/s; solar perturbations make the capture energy lower than the three-body model value \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}.

## Spectrum and Missions

- Lunar surface ballistic spectrum \cite{andersonSurveyBallisticTransfers2012}: Earth-to-lunar-surface ballistic trajectories form a continuum, with flight times from 3.4 days for Apollo-style direct transfers to 101 days for low-energy transfers. Solar perturbations allow Earth-originating trajectories to exist up to a Jacobi constant C≈3.16 (without the Sun, none exist above C=2.8). Most of the lunar surface is physically reachable.
- Missions: Hiten (1991, the first ballistic capture transfer). GRAIL (2011, twin spacecraft inserted directly into lunar orbit from low-energy transfers one after the other). ARTEMIS (2010, near-ballistic transfer including a series of orbit-raising maneuvers, lunar gravity assists, and correction maneuvers, not strictly thrust-free \cite{foltaApplicationsMultibodyDynamical2012}).

## Non-ballistic Comparisons

- Low-thrust spiral capture \cite{klueverOptimalLowthrustThreedimensional1995}: the final segment of the optimal low-thrust LEO-to-LLO transfer, using continuous low-thrust braking along a gradually shrinking spiral into the target perilune orbit (three segments: Earth escape spiral, trans-lunar coast, lunar capture spiral). It is low-thrust capture, not ballistic capture.
- Non-ballistic capture \cite{wangMechanismCharacteristicsAnalysis2025}: a capture mode in DRO capture trajectories in which the two-body energy is greater than zero: when the Jacobi energy is low, the trajectory lingers outside the DRO for a while before final capture and enters in a non-ballistic manner.

## Terminology Variants

| Term | Meaning | Source |
|------|---------|--------|
| ballistic capture transfer | Earth-Moon transfer ending with ballistic capture | \cite{belbrunoSunperturbedEarthtomoonTransfers1993} |
| capture orbit | a class in Conley's long-term behavior classification | \cite{conleyLowEnergyTransit1968} |
| temporary / permanent ballistic capture | finite / infinite time interval with H₂≤0 | \cite{topputoOptimalTwoimpulseEarth2013a} |
| capture arc / escape arc | arc entering along the L2 stable manifold / leaving along the L1 unstable manifold | \cite{pergolaThreebodyInvariantManifold2010} |
| lunar surface ballistic trajectory | Earth-to-lunar-surface ballistic trajectory spectrum (3.4~101 days) | \cite{andersonSurveyBallisticTransfers2012} |
| lunar capture window | set of capture opportunities determined by solar phase and Halo phase | \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010} |
| non-ballistic capture | DRO capture mode with positive two-body energy | \cite{wangMechanismCharacteristicsAnalysis2025} |

## Related Concepts

- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Weak Capture](/en/glossary/dynamics/foundations/weak-capture/)
- [Ballistic Lunar Transfer](/en/glossary/orbits/ballistic-lunar-transfer/)
