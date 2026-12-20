---
title: Absolute Magnitude (H)
description: The V-band apparent magnitude of a solar system body at a heliocentric distance and geocentric distance of 1 AU each and a phase angle of 0, normalizing photometry from different distances and observation geometries to a unified standard. For asteroids, absolute magnitude together with geometric albedo determines diameter, and is a fundamental quantity for size estimation and target screening.
keywords: Absolute Magnitude, H, H magnitude, phase function, geometric albedo, asteroid diameter, near-Earth asteroid, photometric model
aliases:
  - 绝对星等
  - 绝对星等 H
  - H 星等
  - Absolute Magnitude
  - Absolute Magnitude H
  - H magnitude
author: 天疆说
date: 2026-11-22
lastUpdated: 2026-11-22
wechatShare:
  title: Absolute Magnitude (H) Explained
  desc: V-band brightness under standard geometry, which together with geometric albedo determines small body diameter.
  image: /logo.png
og:
  title: Absolute Magnitude (H) Explained | Term Definition
  description: The V-band apparent magnitude of a solar system body under standard geometry, which together with geometric albedo determines diameter and is used for asteroid size estimation and capture target screening.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Absolute Magnitude (H) Explained | Term Definition
  description: The V-band apparent magnitude of a solar system body under standard geometry, which together with geometric albedo determines diameter and is used for asteroid size estimation and capture target screening.
  image: /logo.png
permalink: /en/glossary/observation/absolute-magnitude/
related:
  - ref: observation/space-domain-awareness
    relation: related
---

# Absolute Magnitude (H)

## Definition

Absolute magnitude (H) is the standard brightness quantity in photometric models of solar system bodies, defined as the V-band apparent magnitude of a body at a heliocentric distance and geocentric distance of 1 AU each and a phase angle of 0 \cite{bowellApplicationPhotometricModels1989}. The actually observed apparent magnitude varies with heliocentric distance, geocentric distance, and observation geometry; only after normalizing brightness to this unified geometry can the reflecting abilities of different bodies be compared directly. A smaller H means a brighter body, and at equal reflectivity a larger size.

Stars also have a quantity called absolute magnitude, defined at 10 pc. The H of solar system bodies uses 1 AU as the standard distance; the two differ in both definition and value and must not be conflated in citations. Ephemerides of asteroids, comet nuclei, and irregular satellites usually give H directly. Asteroids generally have H between 10 and 25 mag; with a geometric albedo of 0.15, a body of 1 km diameter corresponds to H of about 17.7 mag.

## Phase Function and Observation Reduction

H is not a directly observed quantity. Observations give the apparent magnitude at phase angle $\alpha$, which is reduced using the H, G phase function \cite{bowellApplicationPhotometricModels1989}:

$$
V(\alpha) = H + 5\log_{10}(r\Delta) - 2.5\log_{10}\left[(1-G)\Phi_1(\alpha) + G\Phi_2(\alpha)\right]
$$

where $r$ is heliocentric distance and $\Delta$ is geocentric distance, both in AU, and $G$ is the slope parameter describing the curvature of the phase curve at intermediate-to-high phase angles, usually taken as 0.15 for main-belt asteroids. $\Phi_1$ and $\Phi_2$ are the two basis functions of phase angle, both equal to 1 at $\alpha=0$, so $V=H$ when $r=\Delta=1$ AU and $\alpha=0$.

When phase angle coverage is insufficient, H and G cannot be determined reliably at the same time. Most asteroids have only sparse photometry, and cataloging organizations often fix G or adopt a simplified phase function; the accuracy of H is usually a few tenths of a magnitude. A difference of 0.1 mag in H corresponds to about a 5% change in diameter, and 1 mag corresponds to about a 58% change.

## Diameter and Albedo Conversion

For a spherical body with uniform surface albedo, the diameter $d$ (km) is related to H and V-band geometric albedo $p_V$ by:

$$
d = \frac{1329}{\sqrt{p_V}} 10^{-H/5}
$$

The solar flux reflected by the body is proportional to $p_V d^2/(r^2\Delta^2)$, and fixing the above standard geometry and calibrating with the solar V-band magnitude yields the formula. The constant 1329 km corresponds to the commonly used solar V magnitude zero point; differences in zero points among references cause the constant to vary at the percent level.

Albedo is independent of H and must be measured by thermal infrared photometry, polarimetry, or radar; when unmeasured, only typical values can be assumed. Taking H=18 as an example, $p_V=0.15$ gives $d \approx 0.86$ km, $p_V=0.05$ gives $d \approx 1.49$ km, and $p_V=0.25$ gives $d \approx 0.67$ km. Varying albedo from 0.05 to 0.25 changes diameter by about a factor of 2.2. Once diameter is determined, mass follows from spherical volume and bulk density, with mass cubically sensitive to diameter.

## Engineering Usage

Gargioni et al. study using the Lunar Orbital Platform-Gateway (LOP-G) and reusable spacecraft for a multi-asteroid near-Earth asteroid capture mission. Candidate targets come from the JPL CNEOS database, and diameters are estimated from H and geometric albedo $a$ using Eq. (6) of the paper \cite{gargioniMultipleAsteroidRetrieval2019}:

$$
d = 10^{0.5(6.259 - \log_{10} a - 0.4H)}
$$

This expression assumes a sphere and uniform surface, with albedo uniformly taken as 0.25. Converted to the form in the previous section, it corresponds to a constant of 1347 km, differing from 1329 km due to the adopted solar magnitude zero point. Mass is then obtained from volume and an effective bulk density of about 1.05 g/cm$^3$, corresponding to a grain density of 1.5 g/cm$^3$ and 30% porosity. The worked example in the paper gives a body about 2.24 m in diameter and 6.19 t in mass, an extremely small target suitable for whole-body capture.

H serves as an initial screen in this flow. A smaller H means a brighter body, and under an assumed albedo a larger diameter and mass. A difference of 1 mag in H corresponds to a diameter ratio of about 1.58 and a mass ratio of about 4. Capture and return velocity increments rise with mass, so H together with accessible mass determines whether a candidate target enters the mission sequence.

## Terminological Distinction

- Apparent Magnitude: apparent brightness at the observation epoch, varying with heliocentric distance, geocentric distance, and phase angle. H is apparent magnitude reduced to standard geometry.
- Stellar absolute magnitude: defined at 10 pc, used for stars and galaxies. The H of solar system bodies is defined at 1 AU.
- Geometric Albedo: the ratio of reflected flux at zero phase angle to that of an ideal diffuse body of the same cross-section, written $p_V$. Together with H it determines diameter; neither quantity alone fixes size.
- H, G phase function: an empirical model describing how apparent magnitude varies with phase angle. G affects only the shape of the phase curve and does not change body size.

## Related Concepts

- [Space Domain Awareness (SDA)](/en/glossary/observation/space-domain-awareness/)
- Apparent Magnitude
- Geometric Albedo
- H, G Phase Function
