---
title: Vertical Orbit
description: A periodic orbit family near collinear libration points dominated by out-of-plane (z-direction) oscillation, also called a vertical Lyapunov orbit. It is doubly symmetric, its y-z projection is figure-eight-shaped, and large-amplitude members bend toward the lunar poles, making it a candidate orbit for polar coverage and libration-point-to-libration-point transfers.
keywords: vertical orbit, Vertical Orbit, vertical Lyapunov orbit, libration point orbit, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Vertical Orbit
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Vertical Orbit Explained | Term Definition
  description: A periodic orbit family near collinear libration points dominated by out-of-plane (z-direction) oscillation, also called a vertical Lyapunov orbit. It is doubly symmetric, its y-z projection is figure-eight-shaped, and large-amplitude members bend toward the lunar poles, making it a candidate orbit for polar coverage and libration-point-to-libration-point transfers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Vertical Orbit Explained | Term Definition
  description: A periodic orbit family near collinear libration points dominated by out-of-plane (z-direction) oscillation, also called a vertical Lyapunov orbit. It is doubly symmetric, its y-z projection is figure-eight-shaped, and large-amplitude members bend toward the lunar poles, making it a candidate orbit for polar coverage and libration-point-to-libration-point transfers.
  image: /logo.png
permalink: /en/glossary/orbits/vertical-orbit/
related:
  - ref: orbits/vertical-critical-orbit
    relation: related
---

# Vertical Orbit

## Definition

A vertical orbit is a periodic orbit family near collinear libration points dominated by out-of-plane (z-direction) oscillation. Under linearization, the center subspace at a collinear point decomposes into two normal oscillations, in-plane ($\omega_p$) and out-of-plane ($\omega_v$); the periodic solution exciting only the out-of-plane center mode is the vertical orbit (Belló 2010) \cite{belloInvariantManifoldsLagrangian2010}. In the literature it is also called a vertical Lyapunov orbit; together with the planar Lyapunov family, its existence is guaranteed by Lyapunov's center theorem, and the two families are sibling families of the same rank (Parker & Anderson 2014; Alessi 2009) \cite{parker2014low,alessiLeavingMoonMeans2009}.

Parker & Anderson 2014 describe its position crossing the xy plane as at the libration point itself (piercing the plane at the Lagrange point itself), referring to the orbit oscillating above and below with the libration point as its center \cite{parker2014low}.

## Geometry and Symmetry

A vertical orbit is a doubly symmetric orbit: it is symmetric about the xz plane and follows the same path in the upper and lower half-spaces (Parker & Anderson 2014; Grebow 2008) \cite{parker2014low,grebowMultibodyOrbitArchitectures2008}. Its y-z projection is figure-eight-shaped (Grebow 2008) \cite{grebowMultibodyOrbitArchitectures2008}; nonlinear vertical orbits have appreciable in-plane motion, and the x-y projection being a single point holds only in the linearized/Hill limit (Gómez 2001) \cite{gomezDynamicsMissionDesign2001Vol1}. As the family is continued, large-amplitude vertical orbits can enclose both primaries and bend toward the lunar north and south poles (Grebow 2008) \cite{grebowMultibodyOrbitArchitectures2008}.

## Relation to Other Families

- A vertical orbit is the Lissajous limit as the in-plane amplitude tends to 0, and the Lissajous torus surrounds the vertical orbit (Belló 2010; Folta 2014) \cite{belloInvariantManifoldsLagrangian2010,foltaEarthMoonLibration2014}. It is connected to the planar Lyapunov family by a quasi-periodic torus family (Guzzetti 2016: for JC∈[3.15, 3.17], the two L2 families are connected by tori of the same energy) \cite{guzzettiRapidTrajectoryDesign2016}.
- The halo family passes near the vertical orbit during continuation; in the Hill problem analysis, the L2 halo family terminates at the vertical collision orbit (Gómez 2001) \cite{gomezDynamicsMissionDesign2001Vol1}.
- The axial family at L4/L5 bifurcates from the vertical Lyapunov family and is no longer symmetric (He 2026) \cite{heReviewCislunarConstellation2026}.

## History and Range of Existence

Moulton already pointed out the existence of vertical orbits in 1920 (cited by Grebow 2008) \cite{grebowMultibodyOrbitArchitectures2008}. Vertical families exist near the collinear points L1/L2/L3 and the triangular points L4/L5 (Folta 2015; Vaquero & Howell 2014; He 2026) \cite{foltaEarthMoonSystem2015,vaqueroLeveragingResonantorbitManifolds2014,heReviewCislunarConstellation2026}.

## Applications

- Polar coverage: vertical orbits below an altitude of 100,000 km bend toward the poles and are used in lunar south pole coverage constellations (Grebow 2008) \cite{grebowMultibodyOrbitArchitectures2008}.
- Libration-point-to-libration-point transfer: homoclinic connections of the L2 vertical orbit and L2↔L3 transfers via vertical orbit manifolds (Haapala 2013) \cite{haapalaTrajectorySelectionStrategy2013}.
- Situational awareness: the L1/L2 vertical families are listed as candidate observer orbit families for cislunar space situational awareness (Klonowski 2024) \cite{klonowskiCislunarSpaceDomain2024}.

## Terminology Variants

| Term | Meaning | Source |
|------|---------|--------|
| Vertical Lyapunov orbit | Another name for the vertical orbit | \cite{parker2014low}, \cite{belloInvariantManifoldsLagrangian2010} |
| Vertical periodic orbit | Same as above. Reduces to pure z-direction oscillation in the linear limit | \cite{gomezDynamicsMissionDesign2001Vol1} |

## Related Concepts

- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Axial Orbit](/en/glossary/orbits/axial-orbit/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)
- [Butterfly Orbit](/en/glossary/orbits/butterfly-orbit/)
- [Vertical Critical Orbit](/en/glossary/orbits/vertical-critical-orbit/)
