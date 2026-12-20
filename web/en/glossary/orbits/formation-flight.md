---
title: Formation Flight
description: A mission mode in which multiple spacecraft fly cooperatively while maintaining a specific relative configuration. In the three-body environment, boundedness is analyzed using linearized relative motion equations and Floquet decomposition; typical configurations include parallel/circular formations near triangular libration points and companion/flyaround formations on DRO.
keywords: Formation Flight, flyaround formation, triangular libration point, DRO, relative motion
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Formation Flight
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Formation Flight Explained | Term Definition
  description: A mission mode in which multiple spacecraft fly cooperatively while maintaining a specific relative configuration. In the three-body environment, boundedness is analyzed using linearized relative motion equations and Floquet decomposition; typical configurations include parallel/circular formations near triangular libration points and companion/flyaround formations on DRO.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Formation Flight Explained | Term Definition
  description: A mission mode in which multiple spacecraft fly cooperatively while maintaining a specific relative configuration. In the three-body environment, boundedness is analyzed using linearized relative motion equations and Floquet decomposition; typical configurations include parallel/circular formations near triangular libration points and companion/flyaround formations on DRO.
  image: /logo.png
permalink: /en/glossary/orbits/formation-flight/
related:
  - ref: dynamics/foundations/geometric-configuration-invariant
    relation: related
---

# Formation Flight

## Definition

Formation flight is a mission mode in which multiple spacecraft fly cooperatively while maintaining a specific relative configuration. In the three-body environment, relative motion is analyzed using the linearized relative motion equations together with a Floquet decomposition: the bounded solution set itself contains periodic and quasi-periodic solutions, and only divergent solutions need to be removed; boundedness is the essential requirement for preventing drift and collisions among members \cite{yangCloseRelativeMotion2023}. Compared with two-body orbits, the strong nonlinearity of three-body dynamics makes maintaining formation configurations more dependent on the choice of dynamical structure.

## Triangular Libration Point Formations

Catlin & McLaughlin 2007 derived the relative motion near Earth-Moon L4 under CR3BP, decomposing relative motion into long-period and short-period components that are designed separately (when both periods coexist, the relative motion is a complex curve with an axis ratio of about 16/5 and a period of 458 days, unsuitable for a formation) \cite{catlinEarthmoonTriangularLibration2007}:

- Parallel formation: members maintain a fixed in-plane phase offset and identical out-of-plane components at all times. It is the most tolerant of initial insertion errors (under maintenance constraints, initial accuracy of 1000%, i.e., 26 km and 1 m/s, suffices), making it the most robust natural formation in the paper.
- Leader–follower formation: members follow the same trajectory one behind the other.
- Circular formation: the long-period motion has an elliptical axis ratio of about 16/3 (period about 92 days), so a naturally circular formation is impossible. The short-period motion (axis ratio about 2, period about one month) can be approximated in the plane to obtain an approximate circle with an inclination of about 60°, but it requires active control to maintain (a reset impulse at the end of each revolution or continuous correction).

Background and value: triangular libration points had not yet been reached by any spacecraft (as of 2007), and the arrival cost is significantly higher than for collinear points. Their value lies in unobstructed lines of sight for deep-space observation and radiation monitoring, and in future space station site selection. Perturbation ranking: solar point-mass gravity is the most significant, solar radiation pressure is second, and Earth J2 is negligible \cite{catlinEarthmoonTriangularLibration2007}.

## Relative Motion Modes on DRO

For a reference DRO (13.64 days, 2:1 resonance), the bounded solutions of linearized relative motion combine into three modes \cite{yangCloseRelativeMotion2023}:

- In-plane periodic mode (also called natural periodic mode): the deputy moves along the reference DRO with a phase offset. The trajectory lies only on one side of the chief, making it suitable as a parking orbit for rendezvous and docking.
- In-plane quasi-periodic mode: formed by combining two periodic components; the trajectory rotates around the chief and lies inside a bounded hollow region, and it is the basic mode of a flyaround formation. Note that long-term purely natural flyaround has an irregular geometry; an engineering flyaround is assembled from a natural segment within one DRO period plus a transfer segment, with only two impulses per revolution, and a 1 km-scale formation consumes less than 1 cm/s per revolution.
- Out-of-plane quasi-periodic mode: contains only the out-of-plane (z) component, used to extend planar formations into three dimensions. This mode can only be superimposed on a planar formation and cannot form a formation on its own.

## DRO Formation Design

Yang Chihang et al. 2023 (Chinese edition in Acta Aeronautica et Astronautica Sinica, a companion paper by the same team as the English edition above) present two design types \cite{YangChiHangYuanJuChiNiXingGuiDaoShangDeJinJuChiZiRanJiShouKongBianDui2023}:

- Natural companion formation: based on periodic solutions among the bounded solutions, the deputy flies long-term with low fuel consumption a few meters to hundreds of kilometers ahead of or behind the chief. However, natural configurations are very limited and the relative motion is slow.
- Circular controlled flyaround formation: uses a spatial circle as the reference trajectory and applies impulse control at uniformly distributed maneuver points for the deputy to fly around (the example uses 10 maneuver points per revolution, with a scale of 1–100 km). Fuel consumption depends on the circle's out-of-plane orientation, center position, and scale. It uses impulse control rather than continuous thrust.

## Phase Difference and Rendezvous

The angular separation along the orbit between two spacecraft on the same halo orbit is called the phase difference. In same-orbit rendezvous, for the same transfer time, a larger initial phase difference requires a larger velocity increment (Sun Yu 2017 example: on an L2 northern halo orbit, a 1° phase difference with a 3.46-day transfer requires only 3.40 m/s, while 5° with 7.35 days reaches 49.85 m/s) \cite{SunYuJiYuSanTiLambertSuanFaDePingDongDianJiaoHuiGuiDaoSheJi2017}. Rendezvous between halo orbits of different amplitudes requires a larger ΔV as the amplitude difference increases. Therefore, when safety permits, the phase difference should be as small as possible.

## Terminology Variants Comparison

| Term | Meaning | Source |
|------|---------|--------|
| Parallel formation | In-plane phase offset with identical out-of-plane motion (most robust) | \cite{catlinEarthmoonTriangularLibration2007} |
| Circular formation | Circular configuration based on short-period planar approximation plus active control | \cite{catlinEarthmoonTriangularLibration2007} |
| Triangular libration point formation | Formation design near L4/L5 | \cite{catlinEarthmoonTriangularLibration2007} |
| In-plane periodic mode | Deputy offset in phase on the reference DRO (= natural periodic mode) | \cite{yangCloseRelativeMotion2023} |
| In-plane quasi-periodic mode | Bounded hollow-region mode rotating around the chief (basis of flyaround) | \cite{yangCloseRelativeMotion2023} |
| Out-of-plane quasi-periodic mode | Out-of-plane component only, superimposed to extend formations to 3D | \cite{yangCloseRelativeMotion2023} |
| Controlled flyaround formation | Spatial circular reference trajectory + maneuver-point impulses | \cite{YangChiHangYuanJuChiNiXingGuiDaoShangDeJinJuChiZiRanJiShouKongBianDui2023} |
| Phase difference | Angular separation between two spacecraft on the same orbit | \cite{SunYuJiYuSanTiLambertSuanFaDePingDongDianJiaoHuiGuiDaoSheJi2017} |

## Related Concepts

- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Multi-Body Constellation](/en/glossary/orbits/multi-body-constellation/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Expansion Maps](/en/glossary/dynamics/foundations/expansion-maps/)
- [Geometric Configuration Invariant](/en/glossary/dynamics/foundations/geometric-configuration-invariant/)
