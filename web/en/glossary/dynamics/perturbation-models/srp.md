---
title: Solar Radiation Pressure (SRP)
description: A non-conservative perturbation caused by momentum exchange between solar photons and the spacecraft surface, with acceleration $\mathbf{a}_{srp} = -P_{\odot} (A/m) (1+C_R) \hat{\mathbf{r}}_{\odot}$ (cannonball model). It is a key perturbation source for long-term orbit evolution above GEO and in cislunar space. Covers the physical constant of light pressure, comparison of cannonball and panel models, eclipse effects, the historical COLIBRI case, solar-sail artificial libration point orbits, and its linear superposition relation with atmospheric drag.
keywords: solar radiation pressure, light pressure, Solar Radiation Pressure, SRP, cannonball model, reflectivity, eclipse model, solar sail artificial libration point, COLIBRI, station-keeping
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Solar Radiation Pressure (SRP)
  desc: Light pressure principles, cannonball/panel models, eclipse effects, and cislunar engineering applications.
  image: /logo.png
og:
  title: Solar Radiation Pressure (SRP) Explained | Term Definition
  description: A non-conservative perturbation caused by momentum exchange between solar photons and the spacecraft surface, with cannonball-model acceleration $\mathbf{a}_{srp} = -P_{\odot} (A/m) (1+C_R) \hat{\mathbf{r}}_{\odot}$. It is a key perturbation source for long-term orbit evolution above GEO and in cislunar space. Covers the light pressure constant, model comparison, eclipse effects, and solar sail engineering applications.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Solar Radiation Pressure (SRP) Explained | Term Definition
  description: A non-conservative perturbation caused by momentum exchange between solar photons and the spacecraft surface, with cannonball-model acceleration $\mathbf{a}_{srp} = -P_{\odot} (A/m) (1+C_R) \hat{\mathbf{r}}_{\odot}$. It is a key perturbation source for long-term orbit evolution above GEO and in cislunar space. Covers the light pressure constant, model comparison, eclipse effects, and solar sail engineering applications.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/srp/
---

# Solar Radiation Pressure (SRP)

## Definition

Solar radiation pressure (SRP, also called solar light pressure perturbation) is a non-conservative perturbing force caused by momentum exchange when the solar photon flux collides with the spacecraft surface. Together with atmospheric drag, it is a non-conservative perturbation (dissipating energy) and is modeled directly as a perturbing force. Above GEO and in cislunar space, atmospheric drag has disappeared or is very weak, and SRP rises to become the most important non-gravitational perturbation; see Vallado Section 8.6.4\cite{valladoFundamentalsAstrodynamicsApplications2022}.

The acceleration written for the simple cannonball model (which treats the satellite as a uniform sphere with isotropic reflection) is given in Eq. 8-44:

$$
\mathbf{a}_{srp} = -\frac{P_{\odot} A_{\odot}}{m} (1 + C_R) \hat{\mathbf{r}}_{sat\odot}
$$

where $P_{\odot}$ is the solar radiation pressure constant at 1 AU (about $4.534 \times 10^{-6}$ N/m$^2$ = $4.534$ μPa, see Eq. 8-42a), $A_{\odot}$ is the cross-sectional area of the spacecraft facing the Sun, $m$ is the mass, $C_R$ is the reflectivity coefficient ($C_R = 0$ for full absorption, $1$ for full reflection; typically 1.0–1.5), and $\hat{\mathbf{r}}_{sat\odot}$ is the unit vector from the satellite to the Sun.

> Vallado denotes the light pressure constant as $p_{srp}$ in Section 8.6.4; its physical value has varied slightly over time: $4.51 \times 10^{-6}$ N/m$^2$ was used in the 1960s, Wertz used $4.56 \times 10^{-6}$ N/m$^2$ in 1978, and Vallado gives $4.534 \times 10^{-6}$ N/m$^2$. When high accuracy is not required, $4.5 \times 10^{-6}$ N/m$^2$ suffices.

## Comparison with Atmospheric Drag

| Characteristic | Atmospheric Drag | Solar Radiation Pressure (SRP) |
|------|---------|-----------------|
| Physical nature | Gas molecule collisions | Photon collision/reflection |
| Velocity dependence | $\propto v^2$ | Independent of own velocity |
| Direction | Opposite to velocity | Approximately along the Sun-satellite vector |
| Energy | Dissipative (decelerating) | Direction of net energy change not fixed (depends on reflection characteristics) |
| Dominant region | LEO (<800 km) | GEO and above |
| Eclipse | Irrelevant | Pressure vanishes in shadow |

Vallado points out that the photon flux carried by the high-density solar wind at solar maximum produces a perturbation acceleration of the same order as drag in high orbits (above GEO), which is counterintuitive to many.

## Reflectivity and Complex Surface Models

The cannonball model is limited by two assumptions, isotropic reflection and a direction along the Sun-satellite line only, and is insufficient for real satellites. Multi-panel models (such as ROCK4 and ROCK42) decompose the satellite surface into multiple flat panels, and each panel computes the incident solar radiation pressure separately according to its own normal $\hat{n}$, giving the resultant force:

$$
\hat{\mathbf{a}}_{srp} = -\sum_{i=1}^{N} \frac{P_{\odot} A_i \cos(\phi_i)}{m} \left[ 2\left( \frac{C_{R_d}}{3} + C_{R_s} \cos\phi_i \right) \hat{n}_i + (1 - C_{R_s}) \hat{s} \right]
$$

where $\phi_i$ is the angle between the panel normal $\hat{n}_i$ and the solar direction $\hat{s}$, and $C_{R_d}$ and $C_{R_s}$ are the diffuse and specular reflection coefficients, respectively. The ROCK model approximates the full model results with Fourier series for speed and is widely used in precise orbit determination of GPS satellites; see Fliegel et al. 1992\cite{fliegelGlobalPositioningSystem1992}.

## Eclipse Effect

The eclipse effect interrupts light pressure when the spacecraft enters the shadow region, producing intermittent jumps in orbital dynamics. Treatment ranges from simple to complex:

- Cylindrical Earth shadow: treats the Earth as a single disk, handles entry and exit with a binary switching function; simple, but ignores the gradual transition of the penumbra.

- Conical Earth shadow (umbra/penumbra model): the Earth is a non-point light source with a penumbra transition band, where sunlight changes smoothly from partial blocking to full blocking; necessary for high-accuracy orbit determination, see Vallado Section 3.10.

- Elliptical Earth shadow and lunar shadow: particularly important for lunar orbits; lunar satellites may pass through the Moon's shadow (lunar eclipse) and may also have sunlight blocked by the Earth's shadow.

With eclipse, the cannonball acceleration must be multiplied by the illumination fraction $\nu$ (0 for full shadow, 1 for full sunlight, between 0 and 1 in the penumbra).

## SRP Station-Keeping

The long-term accumulated drift caused by solar radiation pressure on GEO and geosynchronous libration point orbits is not negligible: without correction, long-term orbit extrapolation can deviate to the order of several kilometers after several months. SRP station-keeping techniques are divided into passive and active, see Vallado Section 11.3:

- Passive: by selecting an appropriate attitude profile (such as sailboat mode), the light pressure partially cancels other perturbations; it consumes no fuel but applies only to orbits with good symmetry.

- Active: using low thrust (usually electric propulsion) to periodically perform Sun-face corrections and eliminate out-of-plane drift caused by SRP. Station-keeping maneuvers of GEO satellites usually plan the SRP effect together with east-west/north-south position errors.

In high-orbit mission design (GEO, cislunar libration points), SRP is often handled by an on-orbit mean plus long-term correction strategy, which shares similarities with semi-analytical perturbation methods in orbit analysis.

## Solar Sails: Active Use of SRP

SRP is not only a disturbance to be eliminated, but can also be actively exploited through solar sails. A solar sail is a propellantless propulsion system that uses a large-area thin film to reflect solar photons and generate continuous thrust; it is not a perturbation source but a propulsion device, see Vallado Section 8.6.4. By actively adjusting the orientation of the reflective surface near a libration point, a solar sail can construct an artificial libration point outside the natural libration point, expanding the degree of freedom in orbit selection, see Gómez et al. 2001\cite{gomezDynamicsMissionDesign2001f}. Solar sail propulsion has natural advantages in the concept of a Sun-Earth $L_1$ north-pole-viewing mission.

From the standpoint of terminology classification, however, solar-sail artificial libration point orbits and solar sail propulsion belong to the propulsion/trajectory category rather than the perturbation category, and should not be included in this family.

## Actual Magnitude of SRP in Cislunar Space

Based on the practice of cislunar debris orbit determination, see Witte et al. 2024, a rocket stage with cross-sectional area $A = 37.14$ m$^2$ (such as the Chang'e-2 upper stage) with $C_R = 1.2$ has a cannonball-model SRP acceleration of about $2 \times 10^{-7}$ m/s$^2$. Compared with the third-body perturbation acceleration of the Moon near the libration point ($\sim 10^{-4}$ m/s$^2$), SRP is smaller by about three orders of magnitude, but it accumulates over the long term, see Casanova et al. 2015; together with the ubiquitous tumbling of debris (uncertain direction, fluctuating $C_R$), it becomes a non-negligible error source in long-term predictions of several months or more\cite{casanovaLongtermEvolutionSpace2015}.

In orbit determination, $C_R$ is a routinely estimated parameter, but when the window is too short (<4 months) it is prone to overfitting and yields unreasonable values (such as $C_R \approx 14$ or $-0.9$). Estimating $C_R$ and ground-station bias terms simultaneously can improve out-of-sample prediction performance, see Witte et al. 2024\cite{witteModelFrameworkHighAccuracy2024}.

## Related Concepts

- [Orbital Perturbations](/en/glossary/fundamentals/orbital-perturbations/)

- [Non-Spherical Gravity Perturbation](/en/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)

- [Atmospheric Drag Perturbation](/en/glossary/dynamics/perturbation-models/atmospheric-drag/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
