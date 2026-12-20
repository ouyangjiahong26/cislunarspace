---
title: Expansion Maps
description: A design tool that visualizes the distance between two spacecraft on a quasi-periodic torus using sensitivity-matrix eigenvectors and relative-distance extrema. Plotting the minimum and maximum distances over a torus-angle grid as a pair of maps allows direct reading of the phase and angular-displacement ranges for a passive formation. The 2020 paper calls the same tool ellipse map.
keywords: expansion maps, Expansion Maps, expansion map, expansion maps, expansion map, ellipse map, ellipse map, Ellipse Map, quasi-periodic torus, sensitivity matrix, relative motion, passive formation, formation design, torus angle
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Expansion Maps
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Expansion Maps Explained | Term Definition
  description: Visualizes the distance between two spacecraft on a quasi-periodic torus using sensitivity-matrix eigenvectors and relative-distance extrema, for phase and angular-displacement design of passive formations.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Expansion Maps Explained | Term Definition
  description: Visualizes the distance between two spacecraft on a quasi-periodic torus using sensitivity-matrix eigenvectors and relative-distance extrema, for phase and angular-displacement design of passive formations.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/expansion-maps/
aliases:
  - expansion map
  - expansion maps
  - Expansion Map
  - Expansion Maps
  - ellipse map
  - Ellipse Map
related:
  - ref: fundamentals/invariant-torus
    relation: broader
  - ref: orbits/quasi-halo-orbit
    relation: related
  - ref: orbits/formation-flight
    relation: related
  - ref: orbits/lissajous-orbit
    relation: related
  - ref: orbits/qpo
    relation: related
---

# Expansion Maps

## Definition

Expansion Maps are a graphical tool for designing passive formations on a two-dimensional quasi-periodic torus. They plot how the relative distance between two spacecraft on the same torus varies with the torus angular coordinates on one map or a pair of maps, indicate with arrows the angular-displacement directions that extremize the distance, and use color to show the distance magnitude scaled by the angular displacement magnitude \cite{henryExpansionMapsDesigning2021,henrySpacecraftTrajectoryDesign2024}. The word map in the name refers to this graphical mapping, not to a dynamical map that maps states from one space to another. Designers use it to pick the formation phase and angular displacement directly, without having to integrate and screen each pair of initial conditions one by one.

## Relative Motion on the Torus

Let a two-dimensional quasi-periodic torus be given by the torus function $\psi(\boldsymbol{\theta})$, where $\boldsymbol{\theta}=(\theta_1,\theta_2)$ are the two angular coordinates. The torus function gives a state including position and velocity; formation design is concerned with position distance, so take its position component $\psi_p(\boldsymbol{\theta})$. The chief and deputy spacecraft lie on the same torus. The chief angular coordinates are $\boldsymbol{\theta}_c(t)=\boldsymbol{\theta}_c(0)+\boldsymbol{\omega}t$, and the deputy angular coordinates are $\boldsymbol{\theta}_d(t)=\boldsymbol{\theta}_c(t)+\delta\boldsymbol{\theta}$. Both spacecraft move on the same torus, and the angular displacement $\delta\boldsymbol{\theta}$ does not vary with time \cite{henrySpacecraftTrajectoryDesign2024}. The relative position is

$$
\delta\mathbf{r}(\boldsymbol{\theta}_c)
=\psi_p(\boldsymbol{\theta}_c+\delta\boldsymbol{\theta})
-\psi_p(\boldsymbol{\theta}_c).
$$

When $|\delta\boldsymbol{\theta}|$ is sufficiently small, the squared relative position distance linearizes to

$$
\|\delta\mathbf{r}\|^2
\approx \delta\boldsymbol{\theta}^{\top}S_r(\boldsymbol{\theta}_c)\delta\boldsymbol{\theta},
\qquad
S_r(\boldsymbol{\theta}_c)=J_p^{\top}J_p,
\qquad
J_p=\frac{\partial\psi_p}{\partial\boldsymbol{\theta}},
$$

where $S_r$ is called the position sensitivity matrix \cite{henrySpacecraftTrajectoryDesign2024}. $S_r$ is a $2\times 2$ symmetric positive semidefinite matrix. Let its minimum and maximum eigenvalues be $\lambda_{\min}$ and $\lambda_{\max}$, with corresponding unit eigenvectors $\hat{\mathbf{s}}_{\min}$ and $\hat{\mathbf{s}}_{\max}$. Given an angular displacement magnitude $\delta\theta=|\delta\boldsymbol{\theta}|$, the extrema of the relative position distance are

$$
\delta r_{\min}=\sqrt{\lambda_{\min}(\boldsymbol{\theta}_c)}\,\delta\theta,
\qquad
\delta r_{\max}=\sqrt{\lambda_{\max}(\boldsymbol{\theta}_c)}\,\delta\theta,
$$

attained respectively when $\delta\boldsymbol{\theta}$ is along $\hat{\mathbf{s}}_{\min}$ and $\hat{\mathbf{s}}_{\max}$ \cite{henrySpacecraftTrajectoryDesign2024}. To constrain the extrema of velocity or another state component, replace $\psi_p$ with the corresponding component and repeat the same derivation.

## How to Read the Maps

Compute $S_r$ point by point on a grid over the torus angle $\boldsymbol{\theta}_c$, plot the eigenvectors on the grid, and use a color gradient to represent the corresponding minimum or maximum relative distance. An eigenvector has two opposite directions, so the figure shows both $\pm\hat{\mathbf{s}}_{\min}$ and $\pm\hat{\mathbf{s}}_{\max}$. For readability, the expansion maps are usually split into two maps, a minimum map and a maximum map \cite{henrySpacecraftTrajectoryDesign2024}.

- Arrow: at that torus phase, an angular displacement along the arrow direction makes the distance between the two spacecraft attain the extremum corresponding to that map.
- Color: the magnitude of the distance extremum scaled by the angular displacement magnitude $\delta\theta$. Only after multiplying the value on the map by the actual $\delta\theta$ do you obtain the distance.
- Minimum map and maximum map: the lower and upper bounds of the distance between the two spacecraft at the same phase. In regions where the two maps differ greatly, the distance is more sensitive to phase and angular-displacement direction.
- directed expansion map: a map computed over the entire torus with a fixed angular-displacement direction $\delta\hat{\boldsymbol{\theta}}$, directly giving the lower and upper distance bounds for that direction \cite{henrySpacecraftTrajectoryDesign2024}.

If the chosen direction coincides with the extremum arrow on the map, the distance is close to the value given by the map color. When the direction deviates from the arrow, the distance moves toward the extremum of the other map. Therefore, the maximum map gives the maximum separation achievable at that phase, and the minimum map gives the minimum separation achievable; together the two maps bound the distance envelope, within the linearized range, of any small-angular-displacement formation on the same torus.

## Passive Formation Design Procedure

Given a desired interval $[\delta r_{L,d},\delta r_{U,d}]$ for the relative distance, the design procedure is as follows \cite{henrySpacecraftTrajectoryDesign2024}.

1. Compare the distance upper bounds across phases on the maximum map, and choose a constant angular-displacement direction $\delta\hat{\boldsymbol{\theta}}$ that makes the distance upper bound over the whole torus as low as possible, thereby making the allowable range of $\delta\theta$ as large as possible.
2. Compute the directed expansion map for the chosen direction, and read the minimum distance $L_e$ and maximum distance $U_e$ over the whole torus, both per unit angular displacement.
3. Invert the desired interval to find the allowable range of the angular displacement magnitude:

   $$
   \delta\theta_L=\frac{\delta r_{L,d}}{L_e},
   \qquad
   \delta\theta_U=\frac{\delta r_{U,d}}{U_e}.
   $$

   When $\delta\theta_L<\delta\theta_U$, any $\delta\theta$ within that interval keeps the distance between the two spacecraft within the desired interval. If $\delta\theta_L\ge\delta\theta_U$, no constant angular displacement can satisfy the constraint over the whole torus; the maps can still be used to identify the phase intervals where the constraint is satisfied, that is, the arcs on which the formation can operate.

4. Choose the chief's initial torus angle $\boldsymbol{\theta}_c(0)$ and the angular-displacement vector $\delta\boldsymbol{\theta}=\delta\theta\,\delta\hat{\boldsymbol{\theta}}$, so the deputy's initial angle is $\boldsymbol{\theta}_d(0)=\boldsymbol{\theta}_c(0)+\delta\boldsymbol{\theta}$. Map both angular coordinates back through the torus function to obtain the Cartesian states of the two spacecraft \cite{henrySpacecraftTrajectoryDesign2024}.

## Relationship with Ellipse Maps

The 2020 AIAA SciTech paper calls the same suite of torus relative-motion analysis and design tools ellipse map, while the 2021 journal paper calls them expansion maps within the same framework \cite{henryGeneralizedSpacecraftFormation2020,henryExpansionMapsDesigning2021}. The abstracts of both papers give the same setup: two spacecraft on the same quasi-periodic torus, separated by a small angular displacement, examining relative distance, and applied to the averaged-J2 problem and to Lissajous and quasi-halo formations in the CR3BP.

Under linearization, the level set of a fixed relative position distance $\delta r$ in the two-dimensional angular-displacement plane is given by $\delta\boldsymbol{\theta}^{\top}S_r\delta\boldsymbol{\theta}=\delta r^2$, an ellipse with axes along the eigenvectors of $S_r$. This is consistent with the name ellipse map. The 2021 paper's abstract likewise restricts the analysis to small angular displacements, and Henry's 2024 dissertation derives from the linearized sensitivity matrix; the available material does not present expansion maps as a complete version with the approximation removed \cite{henryExpansionMapsDesigning2021,henrySpacecraftTrajectoryDesign2024}. The difference between the two generations of names is handled according to what can be verified from the papers, without supplying an unverified evolutionary relationship.

## Applications

The 2021 paper applies expansion maps to the averaged-J2 problem and the CR3BP, examining Lissajous and quasi-halo formations in the CR3BP and covering both the averaged-J2 and Earth-Moon CR3BP environments \cite{henryExpansionMapsDesigning2021}. The value of the method lies in laying out the relative-distance extremum information across the entire torus at once, so designers can directly read off the available phase and angular-displacement ranges, replacing numerical integration screening of pairs of initial conditions.

In cislunar space, Capannolo et al. use a quasi-periodic torus parameterization for formation reconfiguration of NRHOs near Gateway, correcting the relative configuration online with model predictive control \cite{capannoloModelPredictiveControl2023}. This application chain shows that torus parameterization is not only for offline design but can also serve as a relative-motion description for online control. Expansion maps themselves give the distance envelope of uncontrolled passive formations; control strategies address a different problem, and the two should not be conflated when citing.

## Related Concepts

- [Invariant Torus & Quasi-Periodic Tori](/en/glossary/fundamentals/invariant-torus/)
- [Quasi-Halo Orbit](/en/glossary/orbits/quasi-halo-orbit/)
- [Formation Flight](/en/glossary/orbits/formation-flight/)
- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)
- [Quasi-Periodic Orbit (QPO)](/en/glossary/orbits/qpo/)

## References

- Henry, D. B., Scheeres, D. J. Expansion Maps: Designing Relative Trajectories on Quasi-Periodic Orbits. Journal of Guidance, Control, and Dynamics, 2021, 44(3): 457-468.
- Henry, D. B., Scheeres, D. J. Generalized Spacecraft Formation Design through Exploitation of Quasi-Periodic Tori Families. AIAA Scitech 2020 Forum, 2020.
- Henry, D. B. Spacecraft Trajectory Design and Control Leveraging Quasi-Periodic Orbits. Ph.D. dissertation, University of Colorado, 2024.
- Capannolo, A., Zanotti, G., Lavagna, M., Cataldo, G. Model Predictive Control for Formation Reconfiguration Exploiting Quasi-Periodic Tori in the Cislunar Environment. Nonlinear Dynamics, 2023, 111(8): 6941-6959.
