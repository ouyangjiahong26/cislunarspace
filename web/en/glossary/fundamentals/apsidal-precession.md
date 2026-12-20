---
title: Precession of the Line of Apsides
description: The phenomenon in which the line of apsides of an orbit slowly rotates in space, with a precession rate equal to the rate of change of the argument of periapsis. Covers the analytical expression under J2 perturbation, the critical inclination and frozen-orbit conditions, the roughly 8.85-year prograde precession of the lunar line of apsides, and Newton 1959's result of T minus 2π per period for periodic orbits passing close to Earth and the Moon.
keywords: apsidal precession, apsidal precession, precession of the line of apses, precession of the line of apsides, apsidal rotation, argument of periapsis precession, periapsis, apoapsis, critical inclination, frozen orbit, lunar apsidal precession, J2 perturbation, three-body orbit
author: 天疆说
date: 2026-11-07
lastUpdated: 2026-11-07
wechatShare:
  title: Precession of the Line of Apsides
  desc: The slow rotation of the orbit's major axis, from J2 perturbation to close three-body passes, with closed-form expressions for per-period precession.
  image: /logo.png
og:
  title: Precession of the Line of Apsides Explained | Term Definition
  description: The phenomenon in which the line of apsides of an orbit slowly rotates in space, with a precession rate equal to the rate of change of the argument of periapsis. Covers J2 perturbation, critical inclination, lunar apsidal precession, and Newton 1959's per-period precession result.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Precession of the Line of Apsides Explained | Term Definition
  description: The phenomenon in which the line of apsides of an orbit slowly rotates in space, with a precession rate equal to the rate of change of the argument of periapsis. Covers J2 perturbation, critical inclination, lunar apsidal precession, and Newton 1959's per-period precession result.
  image: /logo.png
permalink: /en/glossary/fundamentals/apsidal-precession/
aliases:
  - apsidal precession
  - precession of the line of apses
  - precession of the line of apsides
  - apsidal advance
  - apsidal motion
  - 拱线旋转
  - 近地点幅角进动
related:
  - ref: fundamentals/orbital-perturbations
    relation: related
  - ref: dynamics/foundations/orbital-element-drift
    relation: related
  - ref: fundamentals/osculating-orbital-elements
    relation: related
  - ref: dynamics/libration-point-orbits/cr3bp
    relation: related
  - ref: fundamentals/lunar-orbit-eccentricity
    relation: related
---

# Precession of the Line of Apsides

## Definition

Apsidal precession (also called apsidal rotation or argument-of-periapsis precession) refers to the phenomenon in which the line of apsides of an orbit slowly rotates in space. The line of apsides passes through the periapsis and apoapsis, its direction is given by the argument of periapsis $\omega$, and the precession rate is $\dot\omega$. For orbits with nonzero inclination, the rate of change $\dot\varpi$ of the longitude of periapsis $\varpi=\omega+\Omega$ is commonly used; it includes both the rotation of the line of apsides within the orbital plane and the regression of the nodes, satisfying $\dot\varpi=\dot\omega+\dot\Omega$.

The precession direction is taken as positive when it is in the same direction as the orbital motion. The time required for the line of apsides to complete one revolution is the precession period $T_\text{aps}=2\pi/|\dot\omega|$. In the two-body problem the line of apsides is fixed. As long as a perturbation produces radial or tangential acceleration within the orbital plane, $\dot\omega$ is no longer zero and the line of apsides precesses accordingly\cite{valladoFundamentalsAstrodynamicsApplications2022}.

Apsidal precession is a first-order secular term, distinct from the short-period oscillations of eccentricity and argument of periapsis. The instantaneous $\omega$ in the osculating elements oscillates within an orbital period; only by averaging its secular part does one obtain the precession rate discussed here.

## Mechanical Sources

### Central Body Oblateness

The apsidal precession rate caused by the J2 term of the central body is

$$\dot\omega=\frac{3}{4}nJ_2\left(\frac{R}{p}\right)^2\left(5\cos^2 i-1\right),$$

where $n=\sqrt{\mu/a^3}$ is the mean motion, $p=a(1-e^2)$ is the semilatus rectum, $R$ is the equatorial radius of the central body, and $i$ is the orbital inclination\cite{valladoFundamentalsAstrodynamicsApplications2022}. For $0\le i<63.43\degree$, $\dot\omega>0$ and the line of apsides precesses prograde. For $63.43\degree<i<116.57\degree$, $\dot\omega<0$ and the line of apsides regresses retrograde. For $i>116.57\degree$, $\dot\omega$ becomes positive again.

The inclination at which $\dot\omega=0$ is called the critical inclination:

$$i_c=\arccos\frac{1}{\sqrt5}\approx63.43\degree\ \text{or}\ 116.57\degree.$$

Near the critical inclination, the J2-induced periapsis drift is suppressed, and the periapsis altitude can remain stable over relatively long periods; this is one of the conditions for constructing frozen orbits. A frozen orbit also requires the eccentricity and argument of periapsis to satisfy $\dot e=0$ and $\dot\omega=0$ simultaneously; taking only the critical inclination is not sufficient.

### Third-Body and Tidal Effects

Third-body gravity produces periodically varying radial and tangential accelerations within the orbital plane; when their secular average is nonzero, they likewise drive apsidal precession. The Moon's orbit around Earth is a typical example: the lunar line of apsides completes a prograde revolution in about 8.85 years, and the periapsis continuously drifts eastward, which is why the anomalistic month (27.5545 days) is longer than the sidereal month (27.3217 days). For lunar orbits, Earth's third-body perturbation is one of the main sources of periapsis drift and, together with the Moon's nonspherical gravity, determines the periapsis altitude evolution of lunar parking orbits\cite{valladoFundamentalsAstrodynamicsApplications2022}.

The apsidal precession rate is sensitive to the perturbation model. Central body oblateness, third-body positions, tidal bulges, and relativistic corrections all alter $\dot\omega$. Long-term mission design requires numerical integration with a high-fidelity model followed by extraction of the secular term, rather than relying only on the J2 analytical expression.

## Apsidal Precession in the Three-Body Problem

In the three-body problem there is no global Keplerian ellipse. The line of apsides must be defined relative to some primary body, and taking Earth or the Moon as reference yields different lines of apsides. Newton 1959 studied periodic orbits of a planetoid repeatedly passing close to Earth $E$ and the Moon $M$, normalizing time so that the Earth-Moon synodic period is $2\pi$ and denoting the orbital period by $T$. The unperturbed period is $2\pi$, and the excess of the perturbed period over it is the apsidal precession per period:

$$\Delta\varpi=T-2\pi,$$

taken as positive in the Earth-Moon rotation direction, in radians\cite{newtonPeriodicOrbitsPlanetoid1959}. For orbits prograde around $E$, $T<2\pi$ and $\Delta\varpi<0$, i.e., precession is opposite to the Earth-Moon rotation direction. For orbits retrograde around $E$, $T>2\pi$ and $\Delta\varpi>0$. The paper further points out that the direction of apsidal precession is always opposite to the direction of the planetoid's motion near Earth.

These orbits are not fixed ellipses in shape. Newton pointed out that retrograde orbits appear as precessing ellipses in the inertial frame, with the major axis alternately stretching and contracting over adjacent revolutions, and that close passes by the Moon cause large short-period variations in the osculating orbital elements\cite{newtonPeriodicOrbitsPlanetoid1959}. Therefore, the per-period precession $T-2\pi$ describes the secular advance of the line of apsides direction; the osculating ellipse at a given instant cannot be taken directly as the entire orbit.

## Distinction from Neighboring Concepts

Apsidal precession is different from nodal precession. Nodal precession is the rotation of the intersection line between the orbital plane and the reference plane, described by $\dot\Omega$, and it changes the orientation of the orbital plane. Apsidal precession is the rotation of the major axis within the orbital plane, described by $\dot\omega$, and it changes the position of the periapsis within the orbital plane. For an orbit with zero inclination, the node is undefined, yet apsidal precession still exists.

Orbital element drift is a broader concept, encompassing the secular variation of all elements including semimajor axis, eccentricity, inclination, longitude of the ascending node, and argument of periapsis; apsidal precession is only its $\omega$ component. Periapsis altitude design requires examining both $\dot\omega$ and $\dot e$; considering only apsidal precession misses shape changes.

## Related Concepts

- [Orbital Perturbations](/en/glossary/fundamentals/orbital-perturbations/)
- [Orbital Element Drift](/en/glossary/dynamics/foundations/orbital-element-drift/)
- [Osculating Orbital Elements](/en/glossary/fundamentals/osculating-orbital-elements/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Lunar Orbit Eccentricity](/en/glossary/fundamentals/lunar-orbit-eccentricity/)
