---
title: Three-Body Linear Relative Equations of Motion (3B-LERM)
description: A linear time-varying model obtained by first-order Taylor expansion of the gravitational acceleration of relative motion in the restricted three-body problem at the target position, in the target spacecraft's local vertical local horizontal frame. The entry covers the state-space form of 3B-LERM, its differences from 3B-NLERM and 3B-ENLERM, its specialized forms under CR3BP and ER3BP, and cislunar rendezvous and loiter applications.
keywords: 3B-LERM, 3B LERM, Three-Body Linear Relative Equations of Motion, Three-Body Linearized Equations of Relative Motion, Three-Body Linear Relative Equations of Motion, restricted three-body problem, LVLH, CR3BP, ER3BP, CLERM, ELERM, relative motion, state transition matrix, rendezvous, loiter
author: 天疆说
date: 2026-12-15
lastUpdated: 2026-12-15
wechatShare:
  title: Three-Body Linear Relative Equations of Motion (3B-LERM)
  desc: Three-body linear relative dynamics in the target LVLH frame, covering model derivation, state-space form, and cislunar rendezvous applications.
  image: /logo.png
og:
  title: Three-Body Linear Relative Equations of Motion (3B-LERM) Explained | Term Definition
  description: A time-varying linear model obtained by first-order linearization of relative motion in the restricted three-body problem at the target position, covering both CR3BP and ER3BP primary-body motion assumptions.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Three-Body Linear Relative Equations of Motion (3B-LERM) Explained | Term Definition
  description: A time-varying linear model obtained by first-order linearization of relative motion in the restricted three-body problem at the target position.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/3b-lerm/
aliases:
  - 3B-LERM
  - 3B LERM
  - Three-Body Linearized Relative Equations of Motion
  - Three-Body Linearized Equations of Relative Motion
related:
  - ref: dynamics/relative-guidance-control/relative-motion
    relation: related
  - ref: dynamics/relative-guidance-control/elliptic-linearized-equations-of-relative-motion
    relation: related
  - ref: dynamics/libration-point-orbits/cr3bp
    relation: related
  - ref: dynamics/libration-point-orbits/er3bp
    relation: related
  - ref: dynamics/relative-guidance-control/cnerm
    relation: related
  - ref: dynamics/libration-point-orbits/orbital-coordinate-frames
    relation: related
  - ref: fundamentals/stm
    relation: related
---

# Three-Body Linear Relative Equations of Motion (3B-LERM)

> Author of this article: 天疆说
>
> Site URL: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

The Three-Body Linear Relative Equations of Motion (3B-LERM) are a linear time-varying model describing the motion of a chaser spacecraft relative to a target spacecraft in the restricted three-body problem. Khoury and Howell establish a local vertical local horizontal (LVLH) coordinate frame with the target spacecraft as the origin, and make a first-order Taylor expansion of the gravitational acceleration in the three-body relative motion equations at the target position, obtaining linear differential equations satisfied by the relative position and relative velocity\cite{khouryOrbitalRendezvousSpacecraft2021}.

Let $\boldsymbol{\rho}=\mathbf{r}_c-\mathbf{r}_t$ be the position vector of the chaser relative to the target, $L$ the target LVLH frame, $I$ the inertial frame, $\Omega_{L/I}$ the skew-symmetric matrix of the angular velocity of $L$ relative to $I$, $\dot{\Omega}_{L/I}$ the skew-symmetric matrix of the angular acceleration, and $G(\tau)$ the Jacobian matrix of the relative gravitational acceleration with respect to $\boldsymbol{\rho}$ at the target position; then the uncontrolled linearized equations are

$$
[\ddot{\boldsymbol{\rho}}]_L =
-2\Omega_{L/I}[\dot{\boldsymbol{\rho}}]_L
-(\dot{\Omega}_{L/I}+\Omega_{L/I}^2)\boldsymbol{\rho}
+G(\tau)\boldsymbol{\rho}.
$$

where $\tau$ is the dimensionless time of the target reference orbit. Introducing the relative state $\mathbf{x}=[\boldsymbol{\rho}^{\mathsf T},[\dot{\boldsymbol{\rho}}]_L^{\mathsf T}]^{\mathsf T}$ and the control input $\mathbf{u}$, the state-space form with thrust is written as

$$
\dot{\mathbf{x}}(\tau)=A(\tau)\mathbf{x}(\tau)+B\mathbf{u}(\tau),\qquad
A(\tau)=
\begin{bmatrix}
\mathbf{0}_{3\times3} & \mathbf{I}_{3\times3}\\
A_{\rho\rho}(\tau) & -2\Omega_{L/I}(\tau)
\end{bmatrix},
\quad
B=\begin{bmatrix}\mathbf{0}_{3\times3}\\
\mathbf{I}_{3\times3}\end{bmatrix},
$$

where $A_{\rho\rho}(\tau)=-(\dot{\Omega}_{L/I}+\Omega_{L/I}^2)+G(\tau)$ collects the angular acceleration, centrifugal term of the LVLH frame, and gravitational gradient at the target position. The Relative State Transition Matrix (RSTM) corresponding to this time-varying system can be used to solve relative boundary value problems and rendezvous maneuvers from the target's perspective\cite{khouryOrbitalRendezvousSpacecraft2021}.

## Relationship with the Three-Body Nonlinear Model and Other Linear Models

In the restricted three-body problem, the relative motion equations that retain all nonlinearities of the gravitational terms of both primaries are denoted 3B-NLERM. Khoury and Howell wrote 3B-ENLERM under the assumption of elliptic primary motion, and then made a first-order linearization of the gravitational acceleration at the target position to obtain 3B-LERM\cite{khouryOrbitalRendezvousSpacecraft2021}. Therefore, 3B-LERM is a local linear approximation, not the complete nonlinear relative dynamics, and cannot replace 3B-NLERM or 3B-ENLERM when the relative separation is large.

The specific form of 3B-LERM depends on the motion model of the two primaries. Under the circular restricted three-body problem (CR3BP) assumption, the corresponding linearized form is the circular linearized equations of relative motion (CLERM). Under the elliptic restricted three-body problem (ER3BP) assumption, the corresponding form is the elliptic linearized equations of relative motion (ELERM). 3B-LERM is the unified term covering these two primary-body motion assumptions, and CLERM and ELERM are its two more specific models. Related entries in this repository introduce these concepts from the perspectives of synodic-frame variational equations and reference-orbit linearization; see [Relative Motion](/glossary/dynamics/relative-guidance-control/relative-motion/), [Elliptic Linearized Equations of Relative Motion (ELERM)](/glossary/dynamics/relative-guidance-control/elliptic-linearized-equations-of-relative-motion/), [Circular Restricted Three-Body Problem (CR3BP)](/glossary/dynamics/libration-point-orbits/cr3bp/), and [Elliptic Restricted Three-Body Problem (ER3BP)](/glossary/dynamics/libration-point-orbits/er3bp/).

Compared with two-body relative motion models, 3B-LERM retains the gravitational terms and their gradients of both the Earth and the Moon, so it can describe third-body-dominated relative dynamics near libration-point orbits and near-rectilinear halo orbits. The two-body Hill-Clohessy-Wiltshire equations and two-body LERM neglect third-body gravity and cannot directly replace 3B-LERM in cislunar space\cite{khouryOrbitalRendezvousSpacecraft2021}. The [Circular Nonlinear Equations of Relative Motion (CNERM)](/en/glossary/dynamics/relative-guidance-control/cnerm/) retains the complete nonlinear gravitational terms under CR3BP and can be used for accuracy comparison with 3B-LERM in short-range rendezvous.

## Accuracy Boundaries and Engineering Applications

The accuracy of 3B-LERM depends on the ratio of the relative separation to the distance from the target to the two primaries. As the relative separation increases, the proportion of neglected second- and higher-order gravitational terms rises, and the linearization error increases accordingly. Khoury and Howell point out that 3B-LERM has high accuracy near apolune, and use it to construct the relative state transition matrix and a shooting scheme, analyze impulsive rendezvous on the Earth-Moon 9:2 L2 near-rectilinear halo orbit (NRHO) and large DROs, and then discuss natural loitering without maneuvers and bounded loitering maintained by maneuvers. The examples cover initial relative separations from 300 m to 1000 km and compare results under the CR3BP and ER3BP assumptions\cite{khouryOrbitalRendezvousSpacecraft2021}.

3B-LERM provides a local model suitable for constructing initial values of rendezvous or loiter trajectories, analyzing local relative motion modes, and solving relative state transition matrix and guidance problems. When higher fidelity is required, the results should be transferred to the full nonlinear model or ephemeris model. The paper lists transitioning from CR3BP and ER3BP models to higher-fidelity ephemeris models as future work\cite{khouryOrbitalRendezvousSpacecraft2021}.

## Related Concepts

- [Relative Motion](/glossary/dynamics/relative-guidance-control/relative-motion/)
- [Elliptic Linearized Equations of Relative Motion (ELERM)](/glossary/dynamics/relative-guidance-control/elliptic-linearized-equations-of-relative-motion/)
- [Circular Restricted Three-Body Problem (CR3BP)](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Elliptic Restricted Three-Body Problem (ER3BP)](/glossary/dynamics/libration-point-orbits/er3bp/)
- [Circular Nonlinear Equations of Relative Motion (CNERM)](/en/glossary/dynamics/relative-guidance-control/cnerm/)
- [Spacecraft Local Orbital Coordinate Frames (RSW / LVLH / VNC / Hill / Euler-Hill Frame)](/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)
- [State Transition Matrix](/glossary/fundamentals/stm/)

## References

- Khoury F, Howell K C. Orbital Rendezvous and Spacecraft Loitering in the Earth-Moon System[C]//AAS/AIAA Astrodynamics Specialist Conference. 2021. AAS 20-719.
