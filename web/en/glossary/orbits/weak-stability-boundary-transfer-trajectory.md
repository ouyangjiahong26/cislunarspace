---
title: Weak Stability Boundary Transfer Trajectory
description: 'A low-energy transfer trajectory constructed using the weak stability boundary (WSB), the set of outermost distances of stable revolution: a spacecraft flies via lunar gravity assist to the Earth''s WSB and, with near-zero maneuver, joins a ballistic capture orbit on the lunar WSB, saving about 18% compared with Hohmann, first demonstrated by the Hiten mission in 1991.'
keywords: weak stability boundary, WSB, Weak Stability Boundary, ballistic capture, low-energy transfer, Belbruno
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Weak Stability Boundary Transfer Trajectory
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Weak Stability Boundary Transfer Trajectory Explained | Term Definition
  description: 'A low-energy transfer trajectory constructed using the weak stability boundary (WSB), the set of outermost distances of stable revolution: a spacecraft flies via lunar gravity assist to the Earth''s WSB and, with near-zero maneuver, joins a ballistic capture orbit on the lunar WSB, saving about 18% compared with Hohmann, first demonstrated by the Hiten mission in 1991.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Weak Stability Boundary Transfer Trajectory Explained | Term Definition
  description: 'A low-energy transfer trajectory constructed using the weak stability boundary (WSB), the set of outermost distances of stable revolution: a spacecraft flies via lunar gravity assist to the Earth''s WSB and, with near-zero maneuver, joins a ballistic capture orbit on the lunar WSB, saving about 18% compared with Hohmann, first demonstrated by the Hiten mission in 1991.'
  image: /logo.png
permalink: /en/glossary/orbits/weak-stability-boundary-transfer-trajectory/
related:
  - ref: orbits/indirect-transfer
    relation: related
  - ref: orbits/ballistic-lunar-transfer
    relation: related
---

# Weak Stability Boundary Transfer Trajectory

## Definition of the Weak Stability Boundary

- Heuristic definition (Belbruno & Miller 1993): stable motion around a central body breaks down at sufficiently large distance: there exists a critical distance r\*, for r<r\* a particle revolves repeatedly around the body, and for r>r\* it is pulled away by perturbations from other bodies. r\* varies with direction, velocity, and phase angle, and the set of these values is the weak stability boundary (WSB). The WSB can be viewed as a refinement of the sphere of influence concept: it is both where escape can occur and where capture can occur \cite{belbrunoSunperturbedEarthtomoonTransfers1993}.
- Algorithmic definition (Belbruno 2010): in the planar CR3BP, a trajectory that starts from the periapsis of an osculating ellipse on a radial line segment of the secondary body, makes n full revolutions around the secondary without orbiting the primary, and returns with negative Keplerian energy is called n-stable. The transition points between n-stable and n-unstable trajectories form the WSB of index n. The WSB resembles a Cantor set; it is not an invariant object, nor a manifold. It does not rely on the existence of manifolds and can be used in models such as the elliptic three-body problem and the bicircular four-body problem where manifolds are undefined \cite{belbrunoWeakStabilityBoundary2010}.

Location: the Earth's WSB is at about 4 times the Earth-Moon distance (about 1.5 million km; Wang 2025 cites literature giving a range of 3–5 times, and it is not strictly limited to that range) \cite{wangMechanismAnalysisDRO2025}. The Moon's WSB lies 0.08–0.39 times the Earth-Moon distance from the Moon and varies sharply with direction (Belbruno & Miller 1993) \cite{belbrunoSunperturbedEarthtomoonTransfers1993}. An outer transfer holds only when the apogee lies in the second or fourth quadrant of the geocentric frame (x-axis anti-sunward) (summarized by Topputo 2013) \cite{topputoOptimalTwoimpulseEarth2013a}.

## Relationship with Invariant Manifolds

Belbruno 2010 proved in the planar CR3BP that, within a certain energy range, points in the secondary's WSB are exactly points on the stable manifold of the L1/L2 Lyapunov orbit with zero radial velocity and negative Keplerian energy relative to the secondary. The WSB is the broader concept, and manifolds are its realization in the planar CR3BP over a certain energy interval \cite{belbrunoWeakStabilityBoundary2010}.

The complete WSB transfer path: the spacecraft leaves Earth along the stable manifold branch of a Sun-Earth L1/L2 Lyapunov orbit, then returns to the Earth-Moon region along the unstable manifold of the same orbit, and finally enters a transit orbit inside the Earth-Moon L2 Lyapunov stable manifold tube to be captured by the Moon (Fantino 2010; Sousa-Silva 2018; Ross 2022) \cite{fantinoNoteLibrationPoint2010,sousa-silvaFastEarthMoon2018,rossDynamicalSystemsThreebody2022}. Note the literature disagreement: some Chinese literature (Xu Ming 2010 §3.2, Xu 2013) states that the Earth-Moon side is a splicing of the LL2 unstable manifold \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010,xuConstructionLowenergyCislunar2013}, whereas the Koon school and most literature (Howell & Kakoi 2006; Topputo 2013; Wang 2025) use the pairing of a Sun-Earth side manifold plus a transit orbit inside the Earth-Moon L2 stable manifold tube \cite{howellTransfersEarthMoon2006,topputoOptimalTwoimpulseEarth2013a,wangMechanismAnalysisDRO2025}; this entry adopts the latter.

## Transfer Construction and Windows

Classical construction (Belbruno & Miller 1993): lunar gravity assist out → Earth WSB → near-zero maneuver → ballistic capture orbit on the lunar WSB \cite{belbrunoSunperturbedEarthtomoonTransfers1993,LiChenShuoJiYuRuoWenDingBianJieLiLunDeDiNengDiYueZhuanYiGuiDaoSheJi2024}. It saves about 18% ΔV compared with Hohmann (total ΔV to insert into a 100 km lunar circular orbit: 0.695 vs 0.848 km/s), with a flight time of 3–5 months.

Transit analysis (Xu Ming 2010): an LL1 transit is the minimum-energy transfer, with an available solar phase window of Δβ≈89°. LL2 transits are divided into inner and outer: the inner is essentially an LL1 transit, while the outer is the WSB transfer with an available window of only Δβ≈3°. For an LL2-Halo transit, the window is determined jointly by the solar phase β and the Halo orbit phase τ, and the available set is very small \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}. Xu 2013 names the outer transfer an outer WSB trajectory (geometrically identical to Belbruno's theory in the inertial frame) \cite{xuConstructionLowenergyCislunar2013}.

## Variants and Generalizations

- Belbruno-Miller trajectory: another name for the WSB transfer, referring to a low-energy Earth-Moon transfer achieving ballistic capture with zero hyperbolic excess velocity (no V_∞ at perilune) (Belbruno & Miller 1993 \cite{belbrunoSunperturbedEarthtomoonTransfers1993}; this name appears in Krish 1991).
- WSB-like (Chao 2022): a low-energy transfer arc using solar gravity assist, distinct from the classical WSB based on lunar gravity capture; it can circle Earth more than once with a total duration not exceeding 100 days, may include a powered lunar flyby en route, and in the degenerate case does not extend beyond the lunar orbit. The context is an LFO-to-DRO transfer in the bicircular four-body model (globally optimal ΔV 104 m/s) \cite{chaoExploringMoreSolutions2022}.
- Low-energy transfer gateway (LETG, Wang 2025): using 5 times the lunar sphere-of-influence radius (about 0.86 times the Earth-Moon distance) as the DRO capture projection plane, the forward WSB transfer trajectory and the reverse capture trajectory are matched in mechanical energy on the projection plane, and the set of matching intersections is called the LETG. With the LETG as the splicing interface, the convergence rate of the two-impulse DRO transfer reaches 73.6% \cite{wangMechanismAnalysisDRO2025}.

## Mission Verification

Hiten (arrived at the Moon in October 1991; the midcourse maneuver was in practice reduced to zero; the first WSB/ballistic capture transfer). SMART-1 (2004; combination of low thrust and WSB). GRAIL (2011; low-energy transfer with direct lunar orbit insertion). BepiColombo (Mercury mission applying the WSB, Belbruno 2010) \cite{belbrunoWeakStabilityBoundary2010}.

## Terminology Variants

| Term | Meaning | Source |
|------|---------|--------|
| WSB transfer | Abbreviation of weak stability boundary transfer | \cite{belbrunoSunperturbedEarthtomoonTransfers1993} |
| Outer WSB transfer | Manifold-splicing transfer geometrically identical to Belbruno's in the inertial frame | \cite{xuConstructionLowenergyCislunar2013} |
| Belbruno-Miller trajectory | Low-energy Earth-Moon transfer with zero-hyperbolic-excess ballistic capture | Krish 1991 |
| LL1/LL2 transit | Potential-well transit through Earth-Moon L1/L2 (LL1 = minimum energy; LL2 outer = WSB) | \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010} |
| WSB-like | Solar-assisted low-energy arc (distinct from lunar-capture WSB) | \cite{chaoExploringMoreSolutions2022} |
| LETG | Low-energy transfer gateway (set of mechanical-energy matches on the DRO capture projection plane) | \cite{wangMechanismAnalysisDRO2025} |

## Related Concepts

- [Indirect Transfer](/en/glossary/orbits/indirect-transfer/)
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Ballistic Capture](/en/glossary/dynamics/foundations/ballistic-capture/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Ballistic Lunar Transfer](/en/glossary/orbits/ballistic-lunar-transfer/)
