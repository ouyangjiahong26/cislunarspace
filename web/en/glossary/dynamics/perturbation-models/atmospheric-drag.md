---
title: Atmospheric Drag Perturbation
description: A non-conservative perturbation force produced by the interaction between low-orbit spacecraft and the rarefied atmosphere, with acceleration $\mathbf{a}_d = -\frac{1}{2} \rho v^2 (C_D A / m) \hat{\mathbf{v}}$, and the dominant mechanism of LEO orbit decay. Covers atmospheric density models (NRLMSISE-00, Jacchia series), the physical meaning of the ballistic coefficient, DFAC drag-free attitude control technology, and drag handling strategies in the cislunar transition region.
keywords: atmospheric drag, atmospheric drag, atmospheric drag perturbation, drag perturbation, atmospheric perturbation, ballistic coefficient, atmospheric density model, NRLMSISE-00, Jacchia-Roberts, DFAC, drag-free attitude control, orbit decay
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-21
wechatShare:
  title: Atmospheric Drag Perturbation
  desc: 'Drag acceleration formula, atmospheric density models, ballistic coefficient, and DFAC: a complete analysis of atmospheric drag perturbations.'
  image: /logo.png
og:
  title: Atmospheric Drag Perturbation Explained | Term Definition
  description: A non-conservative perturbation force produced by the interaction between low-orbit spacecraft and the rarefied atmosphere, with acceleration $\mathbf{a}_d = -\frac{1}{2} \rho v^2 (C_D A / m) \hat{\mathbf{v}}$, and the dominant mechanism of LEO orbit decay. Covers atmospheric density models, ballistic coefficient, and DFAC drag-free control technology.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Atmospheric Drag Perturbation Explained | Term Definition
  description: A non-conservative perturbation force produced by the interaction between low-orbit spacecraft and the rarefied atmosphere, with acceleration $\mathbf{a}_d = -\frac{1}{2} \rho v^2 (C_D A / m) \hat{\mathbf{v}}$, and the dominant mechanism of LEO orbit decay. Covers atmospheric density models, ballistic coefficient, and DFAC drag-free control technology.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/atmospheric-drag/
related:
  - ref: orbits/lmo
    relation: related
---

# Atmospheric Drag Perturbation

> Author of this article: 天疆说
>
> Site URL: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

Atmospheric drag perturbation (atmospheric drag for short) is a non-conservative perturbation force caused by momentum exchange between a spacecraft and the rarefied atmosphere, directed opposite to the spacecraft's velocity relative to the atmosphere. It is a typical non-conservative perturbation (system energy is not conserved) and is modeled directly in the form of a perturbation force; the perturbation acceleration is written as follows, following the form in Section 8.6.2\cite{valladoFundamentalsAstrodynamicsApplications2022}:

$$
\mathbf{a}_d = -\frac{1}{2} \rho v^2 \frac{C_D A}{m} \hat{\mathbf{v}} = -\frac{1}{2} \rho v^2 B \hat{\mathbf{v}}
$$

where $\rho$ is the local atmospheric density (kg/m$^3$), $v$ is the magnitude of the spacecraft velocity relative to the atmosphere, $\hat{\mathbf{v}}$ is the unit vector in the direction of relative velocity, $C_D$ is the drag coefficient, $A$ is the cross-sectional area facing the velocity direction, $m$ is the spacecraft mass, and $B = C_D A / m$ is called the ballistic coefficient (m$^2$/kg).

Drag acceleration is proportional to density and to the square of velocity, which is the fundamental reason why drag perturbations are extremely strong in low Earth orbit (high speed, high density). At high altitudes and even at the apogee of highly eccentric orbits, the magnitude of drag is very low.

## Dominant LEO Perturbation

In low Earth orbit (LEO, <800 km), atmospheric drag is the most important perturbation source after J2, and can even exceed nonspherical gravity near the end of orbital life (the last few revolutions before reentry), see Section 8.6.2\cite{valladoFundamentalsAstrodynamicsApplications2022}. At an altitude of 300 km, typical drag acceleration magnitudes are $10^{-6}\text{--}10^{-5}$ m/s$^2$ for an object with ballistic coefficient $B \approx 0.02$ m$^2$/kg. The semi-major axis decay caused by this acceleration is on the order of a few to tens of meters per day, and orbital lifetime ranges from months to years.

## Atmospheric Density: The Largest Source of Uncertainty

The accuracy of drag modeling is limited by the estimation of atmospheric density $\rho$, while density itself is highly complex and cannot be precisely predicted; both Section 8.6.2 and the model framework of Witte et al. 2023 discuss this\cite{valladoFundamentalsAstrodynamicsApplications2022}. Density is mainly controlled by the following factors:

- Altitude: density decays approximately exponentially with altitude, with a scale height of $\sim 50$ km.

- Solar activity: the 11-year sunspot cycle causes extreme fluctuations in extreme ultraviolet (EUV) radiation flux; density during solar maximum can be tens of times higher than during solar minimum. The daily index is $F_{10.7}$ (10.7 cm radio flux).

- 27-day cycle: modulation of the EUV radiation flux caused by solar rotation, varying with a 27-day period.

- Geomagnetic storms: when geomagnetic indices $K_p$ and $a_p$ rise, the atmosphere heats and expands, and density at high latitudes can jump within hours.

- Diurnal effect: density is higher on the sunlit side than on the nightside; the maximum daytime bulge is not at noon but at local time around 14:00.

- Semiannual variation: density peaks occur near the equinoxes.

Common empirical atmospheric models are as follows, see App. B and the work of Picone et al. 2002\cite{valladoFundamentalsAstrodynamicsApplications2022}:

- NRLMSISE-00: built from radar incoherent scatter and satellite drag data, covering from the ground to high altitude, and currently the most widely used upper-atmosphere density model\cite{piconeNRLMSISE00EmpiricalModel2002}.

- Jacchia-Roberts (JR-71): based on satellite drag inversion, with few parameters and concise code, still used in some operational programs.

- DTM (Drag Temperature Model): based on balloon temperature data and spherical harmonic expansion, more sensitive to solar activity.

## Ballistic Coefficient B

The ballistic coefficient $B = C_D A / m$ is a comprehensive parameter reflecting the drag sensitivity of a spacecraft. The smaller $B$ is, the smaller the drag effect. Physical factors affecting $B$ include:

- $C_D$ (drag coefficient): in the free-molecular flow regime (LEO), usually taken as 2.0–2.2, see Section 8.6.2\cite{valladoFundamentalsAstrodynamicsApplications2022}. It is affected by surface material and atmospheric composition.

- $A/m$ (area-to-mass ratio): objects with small mass and large cross-sectional area (such as debris and solar sails) have significant drag effects. Typical space debris area-to-mass ratios are $0.001\text{--}1$ m$^2$/kg.

- Attitude: $A$ is the projected area, which varies with spacecraft attitude. For tumbling targets, the effective value of the ballistic coefficient is difficult to determine. High-precision modeling usually treats $B$ as an unknown parameter to be estimated.

## Special Role of Atmospheric Drag in Cislunar Space

Cislunar space (near the Moon) has no atmosphere, and drag perturbation is zero. However, in the following scenarios the orbit passes through or near Earth's upper atmosphere, where drag cannot be ignored, see the model framework of Witte et al. 2023:

- Initial phase of Earth-Moon transfer: spacecraft departing from a near-Earth parking orbit experience drag decay during the initial ascent phase. Earth escape altitudes are generally above 200 km, where drag is significant.

- Return and reentry: when a spacecraft returns to Earth, drag begins to act at the top of the atmosphere (~120 km), and the reentry trajectory strongly depends on the ballistic coefficient.

- Beyond apogee of highly eccentric Earth-Moon orbits: if perigee is as low as a few hundred km, then although most of the time is spent far away, each perigee passage produces cumulative decay of the semi-major axis.

In the cislunar debris orbit determination practice presented by Witte et al. 2023, the NRLMSISE-00 model is enabled only when the perigee encounters the low-orbit region.

## DFAC: Drag-Free Attitude Control

Drag-Free and Attitude Control (DFAC) is an active control technology that cancels atmospheric drag using micro-thrusters, keeping a freely floating proof mass inside the spacecraft at zero acceleration—essentially creating a drag-free inertial environment onboard the spacecraft.

Working principle:

1. The proof mass floats freely inside the spacecraft and is not dragged by the housing.
2. Sensors detect the micro-displacement of the proof mass relative to the housing.
3. The control system drives micro-thrusters (cold gas, electric propulsion, etc.) so that the housing follows the motion of the proof mass, compensating external drag acceleration.

The engineering purpose of DFAC is not attitude control, but using micro-thrust to cancel the equivalent acceleration produced by drag; this is the exact meaning of Drag-Free (i.e., drag-free, rather than drag-free plus attitude control). DFAC technology was first implemented on NASA's TRIAD satellite (1972) for gravity-field mapping missions. Its most precise current application is the drag-free center-of-mass control of LISA Pathfinder\cite{fichterLISAPathfinderDragfree2005}. In high-precision autonomous orbit determination of cislunar navigation satellites, the low-noise acceleration environment provided by DFAC is a prerequisite for precision sensor measurements\cite{witteModelFrameworkHighAccuracy2024}.

## Related Concepts

- [Orbital Perturbations](/glossary/fundamentals/orbital-perturbations/)

- [Nonspherical Gravity Perturbation](/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)

- [Solar Radiation Pressure (SRP)](/glossary/dynamics/perturbation-models/srp/)

- [Adams-Cowell Integrator](/en/glossary/dynamics/numerical-methods/adams-cowell-integrator/)

- [Low Mars Orbit (LMO)](/glossary/orbits/lmo/)

## References

- Vine, 1973, The TRIAD drag-free satellite mission, the world's first drag-free satellite mission, bibliographic details to be completed
