---
title: Tadpole Orbit
description: An orbit that makes small-amplitude co-orbital libration near the triangular libration points L4 or L5, named for the elongated shape of its zero-velocity curve, with angular extent ending at the direction of L3. Periodic orbit families near L4/L5 also include the short-period family (about 28 days), long-period family (about 92 days), and vertical family.
keywords: Tadpole Orbit, L4, L5, triangular libration point, short-period orbit, horseshoe orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Tadpole Orbit
  desc: Your one-stop resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Tadpole Orbit Explained | Term Definition
  description: An orbit that makes small-amplitude co-orbital libration near the triangular libration points L4 or L5, named for the elongated shape of its zero-velocity curve, with angular extent ending at the direction of L3. Periodic orbit families near L4/L5 also include the short-period family (about 28 days), long-period family (about 92 days), and vertical family.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Tadpole Orbit Explained | Term Definition
  description: An orbit that makes small-amplitude co-orbital libration near the triangular libration points L4 or L5, named for the elongated shape of its zero-velocity curve, with angular extent ending at the direction of L3. Periodic orbit families near L4/L5 also include the short-period family (about 28 days), long-period family (about 92 days), and vertical family.
  image: /logo.png
permalink: /en/glossary/orbits/tadpole-orbit/
---

# Tadpole Orbit

## Definition

In the restricted three-body problem, a particle starting near L4 or L5 librates with small amplitude around the equilibrium point. As the initial separation increases, the orbit elongates toward L3 and is named a tadpole orbit for the shape of its zero-velocity curve (Murray & Dermott 1999, §3.9) \cite{murraySolarSystemDynamics1999}. Its angular extent is bounded: the critical tadpole orbit just reaches the direction of L3 (closest angular distance 23.5°, i.e., a maximum angular extent of about 156.5°, stopping at L3 without enclosing it). With still larger amplitude it transitions into a [horseshoe orbit](/en/glossary/orbits/horseshoe-orbit/) around L3, L4, and L5. The triangular points are linearly stable (see [Libration Point](/en/glossary/orbits/lagrangian-point/) for the mass-ratio condition), but the stability of individual orbit members varies.

## L4/L5 Periodic Orbit Families

Planar motion near the triangular points has two modal frequencies: the short-period mode ω₁≈0.9546 and the long-period mode ω₂≈0.2979 (in units of lunar mean motion), near a 3:1 resonance (Gómez 2001, Vol. 2, paraphrasing Breakwell–Pringle) \cite{gomezDynamicsMissionDesign2001Vol2}:

- Short-period family: emanates from L4/L5, with a limiting (linear) period of about 28.6 days that decreases monotonically with increasing amplitude. It continues to bifurcating orbit B₄₅, where it connects with the Lyapunov family emanating from L3.
- Long-period family: limiting period about 91.6 days.
- Vertical family (L4V/L5V): predominantly non-planar periodic orbits extending perpendicular to the Earth-Moon orbital plane (the z direction of the rotating frame), symmetric about the XZ plane. A resonant navigation constellation combined with L2 north/south NRHO family orbits gives the best performance (He 2025).

SPO (short-period orbit): representative L4/L5 short-period orbit members selected in the literature as transfer-network nodes have a period of 28.3488 days and a Jacobi constant of 2.9132; L4 and L5 are mirror images about the x axis of the rotating frame. They are approximately stable and have no manifolds usable as transfer initial values (Capdevila & Howell 2018) \cite{capdevilaTransferNetworkLinking2018}. The L4P/L5P family of He 2025 (period about 27.3 days) and the L4 planar short-period orbit in Xu 2026's navigation study are different names for members of the same family \cite{heDesignCislunarNavigation2025,xuAdaptiveRobustCubature2026}.

Planar orbits (SDA context): the observer candidate catalog for cislunar space domain awareness includes L4/L5 planar orbits. However, almost no planar observers appear on the Pareto front: planar observers have gaps when observing planar transfer trajectories due to Sun-pointing constraints, while the z motion of non-planar observers (such as L4/L5 axial orbits) can fill those gaps (Klonowski 2024) \cite{klonowskiCislunarSpaceDomain2024}.

## Applications

Orbits in the L4/L5 region provide dual coverage of Earth and Moon and uninterrupted communications. Two-impulse transfers between DRO and L4/L5 short-period orbits form one branch of a lunar-hub transfer network (Capdevila & Howell 2018) \cite{capdevilaTransferNetworkLinking2018}. A near-coplanar dual-satellite configuration of an L4 planar short-period orbit and DRO is used for inter-satellite-link autonomous orbit determination research (Xu 2026) \cite{xuAdaptiveRobustCubature2026}.

## Terminology Variants

| Term | Meaning | Source |
|------|---------|--------|
| Short-period orbit (SPO) | Triangular-point short-period family orbit (about 27.3–28.6 days, varying with amplitude) | \cite{capdevilaTransferNetworkLinking2018} |
| Long-period orbit | Triangular-point long-period family orbit (about 91.6 days) | \cite{gomezDynamicsMissionDesign2001Vol2} |
| L4P/L5P, L4 planar short-period orbit | Different names for short-period family members | \cite{heDesignCislunarNavigation2025}, \cite{xuAdaptiveRobustCubature2026} |
| L4V/L5V | Triangular-point vertical family orbits | \cite{heDesignCislunarNavigation2025} |
| Planar orbit | L4/L5 planar family (SDA observer catalog context) | \cite{klonowskiCislunarSpaceDomain2024} |

## Related Concepts

- [Libration Point](/en/glossary/orbits/lagrangian-point/)
- [Horseshoe Orbit](/en/glossary/orbits/horseshoe-orbit/)
- [Libration Point Orbit (LPO)](/en/glossary/orbits/libration-point-periodic-orbit/)
- [Resonant Orbit Family](/en/glossary/orbits/resonant-orbit-family/)
