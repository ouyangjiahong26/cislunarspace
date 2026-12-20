---
title: Lissajous Orbit
description: A quasi-periodic orbit on the center manifold near a collinear libration point, formed by the superposition of an in-plane oscillation and an out-of-plane oscillation at a different frequency, with the in-plane and out-of-plane amplitudes as two free parameters. The L1/L2 orbits of the ARTEMIS mission belong to this class.
keywords: Lissajous orbit, quasi-periodic orbit, quasi-halo, ARTEMIS, libration point orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Lissajous Orbit
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Lissajous Orbit Explained | Term Definition
  description: A quasi-periodic orbit on the center manifold near a collinear libration point, formed by the superposition of an in-plane oscillation and an out-of-plane oscillation at a different frequency, with the in-plane and out-of-plane amplitudes as two free parameters. The L1/L2 orbits of the ARTEMIS mission belong to this class.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lissajous Orbit Explained | Term Definition
  description: A quasi-periodic orbit on the center manifold near a collinear libration point, formed by the superposition of an in-plane oscillation and an out-of-plane oscillation at a different frequency, with the in-plane and out-of-plane amplitudes as two free parameters. The L1/L2 orbits of the ARTEMIS mission belong to this class.
  image: /logo.png
permalink: /en/glossary/orbits/lissajous-orbit/
related:
  - ref: dynamics/libration-point-orbits/multiple-poincare-sections
    relation: related
  - ref: dynamics/foundations/expansion-maps
    relation: related
---

# Lissajous Orbit

## Definition

A Lissajous orbit is a quasi-periodic orbit on the center manifold near a collinear libration point: it is formed by the superposition of an in-plane (xy plane) oscillation and an out-of-plane (z-direction) oscillation at a different frequency, with the in-plane amplitude Ax and out-of-plane amplitude Az as two free parameters \cite{canaliasComputingNaturalTransfers2008,renk2010exploration}. Since the two frequencies are generally incommensurable, the orbit does not close but always stays within a bounded region near the libration point, and its projection forms a Lissajous figure. Dynamically, a Lissajous orbit is a two-dimensional torus around a vertical periodic orbit \cite{foltaEarthMoonLibration2014}. The name comes from the Lissajous figures studied by the French physicist Jules Antoine Lissajous.

## Relationship with Halo Orbits

When the in-plane and out-of-plane frequencies are equal, the Lissajous orbit degenerates into a periodic halo orbit \cite{renk2010exploration,gomezDynamicsMissionDesign2001Vol1}. The two have opposite symmetry: a Lissajous orbit maintains (quasi-)symmetry with respect to both the xy plane and the xz plane, whereas a halo orbit is symmetric only about the xz plane and has lost symmetry about the xy plane \cite{renk2010exploration}.

## Variants within the Family

- square Lissajous orbit: a Lissajous orbit with equal in-plane and out-of-plane amplitudes (α3=α4) \cite{alessiTwomanoeuvresTransfersLEOs2010a}. Note that "square" refers to the amplitude constraint; the two frequencies are still different, and the motion does not have the property of equal periods.
- quasi-halo: a quasi-periodic torus around a halo orbit \cite{foltaEarthMoonLibration2014}. Generation relation: when the out-of-plane amplitude exceeds a certain lower bound, the Lissajous orbit loses symmetry about the xy plane and a forbidden zone appears along the line of the primaries, becoming a quasi-halo \cite{renk2010exploration}. Thus the out-of-plane amplitude of a quasi-halo is not small; it corresponds to the large-amplitude end of the Lissajous family.
- high/low z-amplitude modes: in the nonlinear model the z amplitude is no longer constant but cycles between high and low modes. The entry phase determines which mode region of the torus it falls into. The low z-amplitude mode is also called the nearly-planar mode. At the L2 side ARTEMIS uses the high z-amplitude mode to accommodate the out-of-plane arrival condition of a ballistic transfer, while at the L1 side it uses the low z-amplitude (nearly-planar) phase to reduce the ΔV of entering a low-inclination lunar orbit \cite{foltaEarthMoonLibration2014}. Note that this mode is a property of large quasi-halo orbits (and of quasi-periodic orbits in general). Folta \cite{foltaEarthMoonLibration2014} explicitly states that Lissajous orbits (the central region of the Poincaré map) do not have a nearly-planar mode.

## Parameterization

- osculating Lissajous six elements \cite{renk2010exploration}: analogous to Keplerian elements: unstable amplitude A1 (exponentially growing term), stable amplitude A2 (exponentially decaying term), in-plane amplitude Ax (Ay is proportional to Ax and is not listed separately), out-of-plane amplitude Az, in-plane phase Φxy, and out-of-plane phase Φz. Setting A1=A2=0 yields a Lissajous orbit.
- Effective Phase Plane (EPP): the effective phases (Φ, Ψ) are in one-to-one correspondence with the states of a Lissajous orbit of given amplitude, and are used for two-spacecraft rendezvous and eclipse avoidance design \cite{perozziSpaceManifoldDynamics2010}.

## Applications

- ARTEMIS: P1 and P2 entered Earth-Moon L2 and L1 Lissajous orbits on 2010-08-25 and 2010-10-22, respectively, via a single Lissajous orbit insertion (LOI) maneuver \cite{foltaApplicationsMultibodyDynamical2012}. Under an ephemeris model containing errors, stationkeeping is optimal by orbit continuation, with a consumption lower bound of about 15 m/s/year and a budget within 25 m/s/year \cite{foltaStationkeepingLissajousTrajectories2010}. Post-mission analysis using Poincaré maps showed that the three ARTEMIS libration point orbits are actually arcs of a large quasi-halo orbit \cite{foltaEarthMoonLibration2014}. The design wording calls them Lissajous while the post-mission determination calls them quasi-halo; both terms have sources.
- Sun-Earth ↔ Earth-Moon natural transfer: the hyperbolic manifolds of the two three-body systems match in position on the Poincaré section, enabling maneuver-free transfers between Lissajous orbits; after multiple-shooting refinement, the coupling maneuver is generally less than 100 m/s \cite{canaliasComputingNaturalTransfers2008}.
- Eclipse avoidance: the two-parameter family of Lissajous orbits offers strong shape controllability, allowing solar eclipse avoidance at relatively low cost \cite{alessiTwomanoeuvresTransfersLEOs2010a}.

## Terminology Variants

| Terminology | Meaning | Source |
|------|------|------|
| Lissajous trajectory | Same as Lissajous orbit | \cite{canaliasComputingNaturalTransfers2008} |
| square Lissajous | Variant with equal in-plane and out-of-plane amplitudes | \cite{alessiTwomanoeuvresTransfersLEOs2010a} |
| Lissajous orbit insertion (LOI) | Maneuver that enters a Lissajous orbit from a transfer orbit | \cite{foltaApplicationsMultibodyDynamical2012} |
| quasi-halo | Quasi-periodic torus around a halo orbit (large-amplitude end of the Lissajous family) | \cite{renk2010exploration,foltaEarthMoonLibration2014} |
| high/low z-amplitude mode | Operating phase region at the peak/trough of the z amplitude on the torus | \cite{foltaEarthMoonLibration2014} |
| osculating Lissajous six elements | A1, A2, Ax, Az, Φxy, Φz | \cite{renk2010exploration} |

## Related Concepts

- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Quasi-Periodic Orbit (QPO)](/en/glossary/orbits/qpo/)
- [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [Multiple Poincaré Sections](/en/glossary/dynamics/libration-point-orbits/multiple-poincare-sections/)
- [Expansion Maps](/en/glossary/dynamics/foundations/expansion-maps/)
