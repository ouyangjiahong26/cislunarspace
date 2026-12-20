---
title: Rephasing
description: A reconfiguration maneuver in near-circular orbit rendezvous whose objective is the along-track position. An along-track impulse changes the relative semimajor axis, placing the chaser on a drift orbit with a different period, so that the relative mean longitude accumulates linearly with time; a reversed impulse at the end of the drift restores the relative semimajor axis. The longer the available time, the smaller the required relative semimajor axis change and velocity increment.
keywords: rephasing, Rephasing, Rephasing Maneuver, phase rephasing maneuver, relative mean longitude, relative semimajor axis, phase drift, rendezvous, drift orbit
aliases:
  - Rephasing
  - Rephasing Maneuver
  - Phase Rephasing
author: 天疆说
date: 2026-12-12
lastUpdated: 2026-12-12
wechatShare:
  title: Rephasing
  desc: 'Trading relative semimajor axis for along-track phase: the rephasing maneuver in near-circular orbit rendezvous.'
  image: /logo.png
og:
  title: Rephasing Explained | Term Definition
  description: 'A reconfiguration maneuver in near-circular orbit rendezvous that targets relative mean longitude: an along-track impulse changes the relative semimajor axis to buy drift, and a longer drift time lowers the cost.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Rephasing Explained | Term Definition
  description: Trading relative semimajor axis for along-track phase; a longer drift time lowers the cost.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/rephasing/
related:
  - ref: dynamics/libration-point-orbits/phase-deviation
    relation: related
  - ref: navigation/phasing-maneuver
    relation: related
  - ref: dynamics/relative-guidance-control/indirect-phasing
    relation: related
  - ref: dynamics/relative-guidance-control/two-impulse-rendezvous
    relation: related
---

# Rephasing

## Definition

Rephasing refers to a maneuver in near-circular orbit rendezvous and relative-motion reconfiguration whose primary objective is to adjust the chaser's position ahead of or behind the target along its orbit\cite{costigliolaSimplifiedManeuveringStrategies2023}. The quantity being changed is the relative mean longitude $\delta\lambda$, namely the angular separation between the chaser and the target in the along-track direction. Compared with maneuvers that adjust relative eccentricity or relative inclination, it does not change the shape of the relative orbit or the orientation of the relative orbit plane, but only the chaser's position on the target orbit.

The implementation first converts the phase difference into a period difference. An along-track impulse changes the chaser's relative semimajor axis, that is, the difference between the chaser's orbital semimajor axis and the target's orbital semimajor axis, placing the chaser on a drift orbit with a period different from the target's. The rate of change of the relative mean longitude is proportional to the relative semimajor axis and accumulates linearly with time. Once the phase difference has accumulated to the target value, a reversed impulse restores the relative semimajor axis to its original value, and the two orbits have the same period again. The whole maneuver typically consists of two to three along-track impulses, with an impulse structure identical to that of a two-impulse rendezvous\cite{valladoFundamentalsAstrodynamicsApplications2022}.

The cost is determined by the available time. For a fixed phase difference, the required relative semimajor axis change is inversely proportional to the drift time, while the velocity increment for changing the relative semimajor axis is proportional to it; therefore the total velocity increment also decreases inversely with the drift time. Spreading the same phase difference over more revolutions saves impulse. A rephasing maneuver with tight timing requires a larger relative semimajor axis change, and the cost rises rapidly.

## Quantitative Relations

Let the relative semimajor axis between the chaser and the target be $\delta a$, and let the target orbit have semimajor axis $a$ and mean angular velocity $n$. The drift rate of the relative mean longitude is

$$
\dot{\delta\lambda} \approx -\frac{3}{2}\,\frac{n}{a}\,\delta a .
$$

On a circular orbit, the relation between an along-track impulse and the change in relative semimajor axis is $\Delta v = n\,|\delta a|/2$. The reversed impulse at the end of the drift pays the same cost again, so the two ends together cost about $n\,|\delta a|$.

If a phase difference $\Delta\lambda$ must be completed within drift time $T$, the required relative semimajor axis change and total velocity increment are

$$
|\delta a| \approx \frac{2}{3}\,\frac{a\,|\Delta\lambda|}{nT},
\qquad
\Delta v \approx n\,|\delta a| \approx \frac{2}{3}\,\frac{a\,|\Delta\lambda|}{T}.
$$

The velocity increment decreases inversely with $T$. This scaling relation is the most fundamental trade-off of rephasing: the available time becomes the main resource for phase adjustment.

When thrust is limited, rephasing instead accumulates over many revolutions with continuous low thrust. Wu Di et al. compiled the solutions of optimal low-thrust rephasing in circular orbits into an atlas indexed by revolution number and thrust level, for lookup and comparison in mission design\cite{WuDi2023}.

## Difference from Phasing Maneuvers

A phasing maneuver in cislunar space refers to the phase handover between the end of the Earth-Moon transfer leg and the start of the proximity operations leg\cite{bucchioniPhasingManeuverAnalysis2021}. Its target is usually a libration-point orbit such as an NRHO or Halo orbit, and phasing can be accomplished using libration-point orbits, invariant manifolds, and low-energy transfers; its dynamical setting is the three-body problem. Rephasing describes relative motion in terms of relative orbital elements, assumes near-circular orbits and linearized relative dynamics, and adjusts the along-track spacing during rendezvous. Both change phase, but their state variables, dynamical models, and available dynamical structures differ, so the terms are best kept separate.

## Engineering Use

Low Earth orbit rendezvous is constrained by launch windows and insertion dispersion, so the along-track spacing when the chaser reaches the target orbit often exceeds the capability of terminal approach. The practice is to perform rephasing first in the long-range phase, reducing the spacing to the order of tens of kilometers, after which close approach takes over\cite{adamoISSRendezvousPhasing2005}. On-orbit servicing and debris removal face noncooperative targets, where rephasing is often alternated with relative eccentricity adjustment to bring the chaser into a safe corridor near the target before handling cross-track and normal deviations.

The analytical strategy in the source paper uses mean relative orbital elements as state variables. In reconfiguration cases dominated by relative mean longitude, the required velocity increment is on average 49.88% lower than that of the method used in the AVANTI demonstration, and within 3.5% of the numerically computed global optimum. In numerical integration checks with $J_2$ perturbation, the achieved mean relative orbital elements deviate from the target by less than 3 m\cite{costigliolaSimplifiedManeuveringStrategies2023}.

## Related Concepts

- [Phasing Maneuver](/en/glossary/navigation/phasing-maneuver/)
- [Indirect Phasing](/en/glossary/dynamics/relative-guidance-control/indirect-phasing/)
- [Phase Deviation](/en/glossary/dynamics/libration-point-orbits/phase-deviation/)
- [Impulsive Maneuvers & Rendezvous](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)
- [Clohessy-Wiltshire Equations](/en/glossary/dynamics/libration-point-orbits/hill-clohessy-wiltshire-equations/)

## References

- Costigliola and Casalino, 2023, *Simplified Maneuvering Strategies for Rendezvous in Near-Circular Earth Orbits*, Aerospace, 10(12): 1027, DOI 10.3390/aerospace10121027
- Wu et al., 2023, *Atlas of Optimal Low-Thrust Rephasing Solutions in Circular Orbit*, Journal of Guidance, Control, and Dynamics, 46: 856--870, DOI 10.2514/1.G007138
- Vallado, D. A., 2022, *Fundamentals of Astrodynamics and Applications*, 5th ed., Microcosm Press
- Adamo, D., 2005, *ISS Rendezvous Phasing Considerations Pertaining to Optimal STS-114/LF1 Launch Opportunities*, AIAA Guidance, Navigation, and Control Conference, DOI 10.2514/6.2005-5857
