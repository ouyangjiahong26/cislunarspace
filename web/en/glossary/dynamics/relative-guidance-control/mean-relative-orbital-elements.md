---
title: Mean Relative Orbital Elements
description: A six-dimensional relative state constructed from the difference of the mean absolute orbital elements of the chief and deputy, describing the relative motion of two spacecraft on near-circular orbits. Its quasi-nonsingular form avoids singularities as eccentricity approaches zero and corresponds one-to-one with the integration constants of the Hill-Clohessy-Wiltshire equations. It is a commonly used state quantity for formation configuration design and rendezvous guidance.
keywords: Mean Relative Orbital Elements, mean relative orbital elements, ROE, relative orbital elements, quasi-nonsingular relative orbital elements, relative eccentricity vector, relative inclination vector, relative mean longitude, near-circular orbit formation flying, rendezvous guidance, AVANTI
aliases:
  - Mean Relative Orbital Elements
  - Mean Relative Orbital Elements (ROE)
  - ROE
  - quasi-nonsingular relative orbital elements
  - QNS ROE
  - Relative Orbital Elements
  - Quasi-Nonsingular Relative Orbital Elements
author: 天疆说
date: 2026-12-12
lastUpdated: 2026-12-12
wechatShare:
  title: Mean Relative Orbital Elements
  desc: Relative motion described by differences of mean orbital elements, a state quantity for near-circular formation flying and rendezvous guidance.
  image: /logo.png
og:
  title: Mean Relative Orbital Elements Explained | Term Definition
  description: A six-dimensional relative state constructed from differences of mean absolute orbital elements of the chief and deputy, covering component construction, dynamical properties, formation flying, and rendezvous applications.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Mean Relative Orbital Elements Explained | Term Definition
  description: Construction, dynamical properties, and formation flying and rendezvous applications of quasi-nonsingular relative orbital elements.
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/mean-relative-orbital-elements/
related:
  - ref: dynamics/relative-guidance-control/relative-motion
    relation: related
  - ref: dynamics/relative-guidance-control/spacecraft-formation-flying
    relation: related
  - ref: dynamics/libration-point-orbits/hill-clohessy-wiltshire-equations
    relation: related
  - ref: fundamentals/osculating-orbital-elements
    relation: related
  - ref: orbits/pseudo-equinoctial-orbital-elements
    relation: related
  - ref: navigation/proximity-operations
    relation: related
---
# Mean Relative Orbital Elements

## Definition

Mean relative orbital elements (mean relative orbital elements, ROE) are a six-dimensional relative state constructed from the difference of the mean absolute orbital elements of the chief and deputy, used to describe the relative motion of two spacecraft on near-circular orbits \cite{dAmicoAutonomousFormationFlying2010}. They describe not the arithmetic difference of two position vectors, but a nonlinear combination of absolute orbital elements, and therefore simultaneously give the relative geometry, relative period, and relative phase. The commonly used quasi-nonsingular form is

$$
\delta\boldsymbol{\alpha}=
\begin{bmatrix}
\delta a\\
\delta\lambda\\
\delta e_x\\
\delta e_y\\
\delta i_x\\
\delta i_y
\end{bmatrix}=
\begin{bmatrix}
(a_d-a_c)/a_c\\
(u_d-u_c)+(\Omega_d-\Omega_c)\cos i_c\\
e_d\cos\omega_d-e_c\cos\omega_c\\
e_d\sin\omega_d-e_c\sin\omega_c\\
i_d-i_c\\
(\Omega_d-\Omega_c)\sin i_c
\end{bmatrix}
$$

where the subscripts c and d denote the chief and deputy respectively, a, e, i, Ω, ω are the classical orbital elements, u=M+ω is the mean argument of latitude, and M is the mean anomaly. The terms are respectively the relative semimajor axis, relative mean longitude, relative eccentricity vector, and relative inclination vector. Multiplying the whole vector by the chief semimajor axis a_c gives a form with dimensions of length, which is commonly used in engineering to directly represent meter-level relative baselines.

## Quasi-Nonsingular Form

Quasi-nonsingular means replacing the eccentricity and argument of perigee with the eccentricity vector (e_x, e_y) = (e cos ω, e sin ω), and replacing the direct difference of inclination and longitude of ascending node with the relative inclination vector. On near-circular orbits the argument of perigee tends to be undefined, while the eccentricity vector remains continuously differentiable, so ROE do not fail as e approaches zero. The relative inclination vector combines i and (Ω_d-Ω_c) sin i_c; at small inclinations the orientation of the relative orbital plane is still represented in a bounded way.

"Mean" means the input absolute elements are mean elements, with short-period perturbations already removed. Direct subtraction of osculating elements brings short-period jitter into the ROE; in orbit determination, osculating elements are usually first converted to mean elements before constructing the relative state \cite{lippeAdaptiveFilterOsculatingtomean2021}.

Strictly speaking, when the reference orbit is exactly equatorial, (Ω_d-Ω_c) sin i_c is identically zero and the longitude of ascending node information degenerates; in this case a fully nonsingular ROE form or separate treatment of the equatorial case is required.

## Correspondence with Relative Motion

For near-circular orbits with relative distances much smaller than the orbital radius, the ROE are small quantities and can be written, via a linear mapping, as the relative position in the RTN frame \cite{dAmicoAutonomousFormationFlying2010}:

$$
\begin{bmatrix}x\\y\\z\end{bmatrix}
\approx a_c
\begin{bmatrix}
\delta a-\delta e_x\cos u-\delta e_y\sin u\\
\delta\lambda+2\delta e_x\sin u-2\delta e_y\cos u\\
\delta i_x\sin u-\delta i_y\cos u
\end{bmatrix}
$$

where x, y, z are along the radial, along-track, and normal directions respectively. δa offsets the relative ellipse center radially, δλ offsets it along-track, (δe_x, δe_y) gives an ellipse with radial-to-along-track axis ratio of about 1:2, and (δi_x, δi_y) gives normal-direction harmonic oscillation. These relations correspond one-to-one with the integration constants of the HCW equations; the ROE can be viewed as an element-wise form of the HCW solution \cite{willisSecondorderSolutionRelative2020}.

## Dynamical Properties

Under unperturbed two-body dynamics, δa, δe_x, δe_y, δi_x, δi_y are constant, and only the relative mean longitude drifts linearly with time:

$$
\dot{\delta\lambda}=-\frac{3}{2}n\,\delta a
$$

where n is the chief mean angular velocity. When δa=0 the two spacecraft have the same period and the relative motion is bounded. When δa is nonzero, the along-track relative position accumulates according to the above equation; this is precisely the physical basis of rendezvous phasing adjustment and the reason formation keeping requires semimajor axis matching.

J2 perturbation causes long-term drift in each component, and the relative mean longitude also has an additional drift induced by J2; high-precision missions require ROE variational equations including J2 or numerical propagation \cite{gaiasImpulsiveManeuversFormation2015}.

## Engineering Applications

Formation configuration design uses the ROE to directly give geometric constraints. δa=0 guarantees bounded relative motion, (δe_x, δe_y) sets the shape and phase of the relative ellipse, and (δi_x, δi_y) sets the out-of-plane amplitude and phase. Staggering the phases of the relative eccentricity vector and the relative inclination vector can make the relative trajectories of the two spacecraft non-intersecting, yielding a passively safe configuration \cite{ardaensSpaceborneAutonomousRelative2009}.

Rendezvous and proximity operations write the states of the target and chaser as ROE. The effect of an impulsive maneuver is an instantaneous jump in the ROE; the maneuver time and magnitude can be obtained from analytical relations, which is more direct than numerical optimization on Cartesian states. The AVANTI flight demonstration and subsequent analytical guidance schemes both use mean ROE as the state \cite{gaiasImpulsiveManeuversFormation2015,costigliolaSimplifiedManeuveringStrategies2023}. Deployment and configuration establishment of multi-satellite formations also use ROE to describe the target state of each member \cite{scalaThreeSatellitesFormation2021}.

Relative orbit determination can directly use ROE as the filter state, making it convenient to impose boundedness and safety constraints and to handle perturbations at the mean-element level \cite{lippeAdaptiveFilterOsculatingtomean2021}.

## Distinctions

From osculating elements: osculating elements are instantaneous quantities containing all short-period and long-period variations, whereas the ROE use mean elements and remove short-period jitter. Design uses mean ROE, while real-time control and navigation require conversion between osculating and mean elements.

From Cartesian relative states: relative position and velocity vary rapidly with time, whereas the ROE are conserved under two-body dynamics except for the relative mean longitude, so configuration properties can be read directly from the elements.

From elliptic-orbit ROE: the above definition is built on the assumption that the reference orbit is near-circular. When the reference orbit eccentricity is non-negligible, the definitions of the mean longitude and eccentricity vector need to be modified, forming variants such as elliptic ROE, and the two-body conservation properties and linear mapping are rewritten accordingly.

## Related Concepts

- [Relative Motion](/en/glossary/dynamics/relative-guidance-control/relative-motion/)
- [Spacecraft Formation Flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [Clohessy-Wiltshire Equations](/en/glossary/dynamics/libration-point-orbits/hill-clohessy-wiltshire-equations/)
- [Osculating Orbital Elements](/en/glossary/fundamentals/osculating-orbital-elements/)
- [Pseudo-Equinoctial Orbital Elements](/en/glossary/orbits/pseudo-equinoctial-orbital-elements/)
- [Proximity Operations](/en/glossary/navigation/proximity-operations/)
