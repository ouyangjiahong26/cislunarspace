---
title: Lunar Orbit Eccentricity
description: 'The eccentricity of the Moon''s orbit around Earth (about 0.0549), which causes the Earth-Moon distance to vary between perigee (about 363,300 km) and apogee (about 405,500 km). In high-fidelity ephemerides, the elliptical character of the orbit significantly affects transfer time and energy: the eccentricity phase at departure directly determines the effectiveness of available transfer options. Quantitative evaluation of CR3BP approximation accuracy at small eccentricity (such as the Sun-Earth system $e \approx 0.0167$) can be performed through eccentricity sensitivity analysis.'
keywords: lunar orbit eccentricity, Lunar Orbit Eccentricity, elliptic restricted three-body problem, ER3BP, Earth-Moon distance variation, eccentricity sensitivity analysis, transfer orbit design
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-07
wechatShare:
  title: Lunar Orbit Eccentricity
  desc: '$e \approx 0.0549$: the quantitative impact of the elliptical orbit on Earth-Moon transfer design.'
  image: /logo.png
og:
  title: Lunar Orbit Eccentricity Explained | Term Definition
  description: The eccentricity of the Moon's orbit around Earth (about 0.0549), which makes the Earth-Moon distance vary between perigee and apogee. Elliptical effects make transfer performance depend on the eccentricity phase at departure. Eccentricity sensitivity analysis can quantitatively evaluate the fidelity of the CR3BP approximation.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lunar Orbit Eccentricity Explained | Term Definition
  description: '$e \approx 0.0549$: the quantitative impact of the elliptical orbit on Earth-Moon transfer design.'
  image: /logo.png
permalink: /en/glossary/fundamentals/lunar-orbit-eccentricity/
related:
  - ref: fundamentals/apsidal-precession
    relation: related
---

# Lunar Orbit Eccentricity

## Definition and Values

The Moon's orbit around Earth is approximately elliptical, with a current eccentricity of about $e \approx 0.0549$. This produces an Earth-Moon distance variation of about 42,200 km: perigee is about 363,300 km and apogee is about 405,500 km. The eccentricity itself is not constant: under solar and planetary perturbations, $e$ undergoes long-period variations between about 0.0255 and 0.0775 \cite{valladoFundamentalsAstrodynamicsApplications2022}.

The angle between the lunar orbital plane (the ecliptic-like lunar plane) and the ecliptic plane is about $5.145\degree$, and the direction of perigee is not fixed but precesses around Earth once in about 8.85 years. Together with eccentricity, these two factors affect the Moon's precise position and ensure that no realistic ephemeris calculation can rely solely on an averaged circular-orbit approximation.

## Why the Circular Restricted Three-Body Problem (CR3BP) Is an Approximation

CR3BP assumes that the two primary bodies orbit each other on circular orbits, i.e., $e=0$. For the Earth-Moon system, $e = 0.0549$ is not negligible (Wang et al. 2021). When using the elliptic restricted three-body problem (ER3BP), the two primaries move on time-varying elliptical orbits:

- The distance between the primaries varies periodically with time ($P \approx 27.3$ days), making the equations of motion non-autonomous: time appears explicitly in the equations, and the Jacobi integral is no longer a conserved quantity.

- The eccentricity phase at departure (the position between perigee and apogee) significantly affects transfer time and velocity increment. Wang et al. (2021) found that transfer orbits departing on certain dates can perform better in ER3BP than the nominal CR3BP results.

## Eccentricity Sensitivity Analysis

Eccentricity sensitivity analysis is a method for quantitatively evaluating the fidelity of the CR3BP approximation in a given system. The basic idea is to treat eccentricity $e$ as an augmented state variable, propagate uncertainty through second-order state transition tensors (STTs), and compare optimal control differences between CR3BP and ER3BP (Kulik et al. 2023, JGCD)\cite{jacksonkulikStateTransitionTensors2023}.

Kulik et al. (2023) applied the method to relative motion near Sun-Earth Halo orbits. The results showed that the optimal control cost error of the CR3BP model does not exceed 1%, validating the rationality of using low-fidelity models for option comparison in the Sun-Earth system ($e \approx 0.0167$, only 30% of the Earth-Moon system's value) \cite{jacksonkulikStateTransitionTensors2023}. For the Earth-Moon system ($e$ more than three times larger), similar analyses have not yet been publicly reported.

## Engineering Impact

- Transfer design: high-fidelity Earth-Moon transfer design must account for the eccentricity phase at departure. The Moon is not on a circular orbit, and differences in the instantaneous Earth-Moon distance directly change the required velocity increment.

- Launch windows: the availability and optimality of launch windows vary with the lunar eccentricity phase: a Moon near perigee requires more energy (gravity is stronger when closer to Earth), while a Moon near apogee requires less energy but has a longer arrival time.

- Model selection: CR3BP is usually reasonable at the conceptual design stage. Detailed design must use eccentricity sensitivity to judge whether and when to upgrade to ER3BP or an ephemeris model.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Orbital Element Drift](/en/glossary/dynamics/foundations/orbital-element-drift/)

- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)

- [State Transition Matrix (STM)](/en/glossary/fundamentals/stm/)

- [Precession of the Line of Apsides](/en/glossary/fundamentals/apsidal-precession/)

## References

- Wang et al., 2021 (high-fidelity ephemeris analysis of elliptic effects in Earth-Moon transfers)
