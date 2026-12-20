---
title: Lunar-Flyby-Assisted Plane Change
description: 'A transfer strategy that uses the out-of-plane velocity component established by a lunar flyby to replace an independent out-of-plane maneuver: the spacecraft departs from an in-plane cislunar transfer orbit, and a close lunar flyby (usually combined with a powered lunar flyby, PLF) produces an out-of-plane component; after the flyby the orbit plane has rotated into the target orbit plane, allowing single-impulse insertion into the stable manifold of a three-dimensional halo orbit (or changing inclination by tens of degrees during a DRO transfer), eliminating one out-of-plane impulse and saving on the order of 10^2 m/s.'
keywords: lunar-flyby-assisted plane change, flyby out-of-plane transfer, lunar flyby, powered lunar flyby, PLF, halo manifold insertion, inclination change, low-energy transfer
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Lunar-Flyby-Assisted Plane Change
  desc: Using the out-of-plane component of a lunar flyby instead of an out-of-plane maneuver saves impulses on the order of 10^2 m/s.
  image: /logo.png
og:
  title: Lunar-Flyby-Assisted Plane Change Explained | Term Definition
  description: 'A transfer strategy that uses the out-of-plane velocity component established by a lunar flyby to replace an independent out-of-plane maneuver: the spacecraft departs from an in-plane cislunar transfer orbit, and a close lunar flyby (usually combined with a powered lunar flyby, PLF) produces an out-of-plane component; after the flyby the orbit plane has rotated into the target orbit plane, allowing single-impulse insertion into the stable manifold of a three-dimensional halo orbit (or changing inclination by tens of degrees during a DRO transfer), eliminating one out-of-plane impulse and saving on the order of 10^2 m/s.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lunar-Flyby-Assisted Plane Change Explained | Term Definition
  description: 'A transfer strategy that uses the out-of-plane velocity component established by a lunar flyby to replace an independent out-of-plane maneuver: the spacecraft departs from an in-plane cislunar transfer orbit, and a close lunar flyby (usually combined with a powered lunar flyby, PLF) produces an out-of-plane component; after the flyby the orbit plane has rotated into the target orbit plane, allowing single-impulse insertion into the stable manifold of a three-dimensional halo orbit (or changing inclination by tens of degrees during a DRO transfer), eliminating one out-of-plane impulse and saving on the order of 10^2 m/s.'
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/lunar-flyby-plane-change/
---

# Lunar-Flyby-Assisted Plane Change

## Definition

Lunar-flyby-assisted plane change is a transfer strategy in which the out-of-plane velocity component established by a close lunar flyby plays the role of an independent out-of-plane maneuver, thereby eliminating a dedicated out-of-plane impulse. The spacecraft departs from an in-plane cislunar transfer orbit; during the flyby (usually combined with a powered lunar flyby, PLF), lunar gravity turns $\vec v_\infty$ to produce a $z$-direction component, and after the flyby the orbit plane already lies in the target orbit plane, so a single impulse can insert into the stable manifold of a three-dimensional halo orbit, or raise the inclination to the required value during a transfer to a DRO.

## Geometry and Savings

The flyby turning angle $\delta$ is large at low perilune altitude (see [Lunar Flyby](/en/glossary/dynamics/perturbation-models/lunar-flyby/)). If the incoming $\vec v_\infty$ lies in the cislunar orbit plane and the chosen B-plane aim point gives the outgoing $\vec v_\infty(t_{\rm out})$ a substantial $z$-component, the flyby is equivalent to performing an out-of-plane maneuver for free using lunar gravity; the equivalent $\Delta v$ can reach the order of $10^2$ m/s, see Section 5.1 of that article\cite{zanzotteraLowenergyEarthtohaloTransfers2011}. Peng et al. (2024) measured in a GTO–DRO transfer that the explicit in-plane impulse $\Delta v_\Sigma$ needed to fall into the cislunar orbit plane after the flyby can be suppressed to within 5 m/s, while the flyby itself equivalently provides a $z$-direction velocity change of more than 200 m/s.

For transfers from an in-plane departure to the stable manifold of a halo orbit, this is exactly the mechanism behind the single-impulse transfer: the flyby bends the in-plane cislunar transfer arc out of the cislunar orbit plane and directly onto the halo stable manifold, eliminating the originally independent out-of-plane maneuver.

## Method: Two-Body Screening + BCR4BP Correction

Because the BCR4BP is non-integrable, the engineering approach is first to use the lunar-centered two-body model to screen candidate perilune states and provide an initial guess for $\Delta\vec v_{\rm per}$. Then differential correction is performed in the BCR4BP rotating coordinate frame (ROT) so that the spacecraft falls into the cislunar orbit plane as required and matches the target in-plane state. The lunar-centered two-body relation $\tan\delta^+ = \hat v_p^z/\hat r_p^z$, which is Eq. 11 of the original paper, gives the turning angle needed to suppress the outgoing $z$-direction $\vec v_\infty$ to zero\cite{pengLowenergyTransfersLunar2024}; then energy conservation of the two hyperbola segments yields $|\Delta\vec v_{\rm per}|$. Differential correction zeroes the residual $z$ velocity and locks onto the target manifold.

## Application Points

- GTO–DRO low-energy transfer: chained with a WSB arc and a second PLF, the flyby out-of-plane component allows a low-energy transfer starting from an inclined GTO to still land in a planar DRO, with total $\Delta v$ controlled within 1200 m/s.

- Cislunar-to-halo transfer: Zanzottera et al. (2011) used a lunar flyby under solar perturbation to join an in-plane Earth departure arc with the three-dimensional halo stable manifold, a classic single-impulse Earth-to-halo transfer.

- Close lunar flyby: the close lunar flyby plane change transfer in another category is another name for the same mechanism, emphasizing using an extremely close perilune to maximize the turning angle.

## Related Concepts

- [Lunar Flyby and Lunar Gravity Assist](/en/glossary/dynamics/perturbation-models/lunar-flyby/)

- [Stable Manifold $W^s$](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Distant Retrograde Orbit (DRO)](/en/glossary/programs/dro/)

- [Bicircular Restricted Four-Body Problem (BCR4BP)](/en/glossary/dynamics/libration-point-orbits/bcr4bp/)

- [Lunar Sphere of Influence (SOI)](/en/glossary/dynamics/foundations/soi/)
