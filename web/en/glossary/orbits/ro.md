---
title: Resonant Orbit
description: A periodic orbit whose orbital period is an integer ratio (such as 2:1 or 3:1) of the Moon's orbital period. The resonance puts the Moon back in the same relative phase after a fixed number of perigee passes, so each lunar flyby repeats the same geometry. Typical applications include the IBEX spacecraft using 3:1 resonance for its extended mission and the TESS mission using a 2:1 resonant orbit for science observations.
keywords: resonant orbit, Resonant Orbit, RO, orbit, Halo orbit, DRO, resonance, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Resonant Orbit
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Resonant Orbit Explained | Term Definition
  description: A periodic orbit whose orbital period is an integer ratio (such as 2:1 or 3:1) of the Moon's orbital period. The resonance puts the Moon back in the same relative phase after a fixed number of perigee passes, so each lunar flyby repeats the same geometry. Typical applications include the IBEX spacecraft using 3:1 resonance for its extended mission and the TESS mission using a 2:1 resonant orbit for science observations.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Resonant Orbit Explained | Term Definition
  description: A periodic orbit whose orbital period is an integer ratio (such as 2:1 or 3:1) of the Moon's orbital period. The resonance puts the Moon back in the same relative phase after a fixed number of perigee passes, so each lunar flyby repeats the same geometry. Typical applications include the IBEX spacecraft using 3:1 resonance for its extended mission and the TESS mission using a 2:1 resonant orbit for science observations.
  image: /logo.png
permalink: /en/glossary/orbits/ro/
---

# Resonant Orbit

## Definition

A resonant orbit is a periodic orbit whose period is an integer ratio, such as 2:1 or 3:1, of the orbital period of another body. In the Earth-Moon system it denotes a geocentric orbit whose period is in a simple integer ratio with the Moon's orbital period, such as 2:1 or 3:1, so that every fixed number of perigee passes the Moon returns to the same relative phase and each lunar flyby repeats the same geometry. Typical applications include the IBEX spacecraft using a 3:1 resonance for its extended mission and the TESS mission observing in a 2:1 resonant orbit \cite{vaqueroLeveragingResonantorbitManifolds2014,carricoLunarresonantTrajectoryDesign2012}.

## Physical Mechanism and Engineering Value

In the rotating frame a resonant orbit is a periodic solution whose period is an integer multiple of the Moon's period. It passes the Moon once per period with the same geometry, and lunar gravity gives the orbit the same small change at every flyby. If the design is right the changes cancel and the orbit persists, otherwise they accumulate into escape or impact, which is the core of stability and bifurcation analysis for these orbits \cite{liStabilityBifurcationAnalyses2021}. Their invariant manifolds link the perigee region with the libration point region, and heteroclinic connections between resonant orbits form intermediate legs of low-energy transfers \cite{vaqueroLeveragingResonantorbitManifolds2014}.

In engineering, the predictable repeated lunar flybys give a fixed cadence for gravity assists, communications, and observation, and stable members are cheap to keep. The apoapsis of a geocentric resonant orbit lies near the Moon's orbit, so long-term evolution is affected by solar perturbation and by the eccentricity and inclination of the lunar orbit and must be assessed in a four-body or ephemeris model. Low-energy lunar trajectory design treats resonant orbits as the transition family between libration point orbits and near-Earth orbits \cite{parker2014low}.

## Related Concepts

- [Initial Periodic Orbit](/en/glossary/orbits/ipo/)
- Low-Thrust Transfer
- [Radial Amplitude](/en/glossary/orbits/ax/)
- [z-direction Motion Amplitude](/en/glossary/orbits/zm/)
- [Resonant Orbit Family](/en/glossary/orbits/resonant-orbit-family/)
- [Cislunar Periodic Orbit](/en/glossary/orbits/cislunar-periodic-orbit/)
- [Manifold Connection](/en/glossary/orbits/manifold-connection/)
