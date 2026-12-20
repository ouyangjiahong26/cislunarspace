---
title: Relative Motion
description: 'The time evolution of the position and velocity of one spacecraft (deputy) relative to another reference spacecraft (chief). The dynamical foundation of formation flying, rendezvous and docking, and proximity operations: covers two-body HCW equations, CR3BP relative motion equations (CLERM/ELERM/CNERM), and analytical solutions at triangular libration points.'
keywords: relative motion, Hill equations, Clohessy-Wiltshire equations, HCW, Hill frame, CR3BP relative dynamics, CLERM, ELERM, CNERM, relative orbit determination, rendezvous guidance, periodicity conditions in relative orbital motion, Periodicity Conditions in Relative Orbital Motion
aliases:
  - Relative Motion Periodicity Conditions
  - Periodicity Conditions in Relative Orbital Motion
sharingurl: 
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-12
wechatShare:
  title: Relative Motion
  desc: 'The evolution of position and velocity of one spacecraft relative to another: HCW, CR3BP, and cislunar dynamics.'
  image: /logo.png
og:
  title: Relative Motion Explained | Term Definition
  description: 'The time evolution of the position and velocity of one spacecraft relative to another reference spacecraft: covers the Hill-Clohessy-Wiltshire equations, CR3BP relative motion equations (CLERM/ELERM/CNERM), and analytical solutions at triangular libration points. The dynamical foundation of formation flying and rendezvous and docking.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Relative Motion Explained | Term Definition
  description: Covers the Hill-Clohessy-Wiltshire equations, CR3BP relative motion equations (CLERM/ELERM/CNERM), and analytical solutions at triangular libration points.
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/relative-motion/
related:
  - ref: dynamics/relative-guidance-control/coupled-attitude-orbit-dynamics
    relation: related
---
# Relative Motion

## Definition

Relative motion refers to the time evolution of the position and velocity of one spacecraft (deputy/interceptor) relative to another reference spacecraft (chief/target). It is the common dynamical foundation of formation flying, rendezvous and docking, and proximity operations, whether on two-body Keplerian orbits or in a multi-body cislunar dynamical environment.

The essence of a relative motion model is to express the state vector $\delta\mathbf{r} = \mathbf{r}_{\text{deputy}} - \mathbf{r}_{\text{chief}}$ in a reference frame fixed to the chief. The choice of dynamical model (two-body vs. CR3BP) and linearization strategy (linear/nonlinear, circular/elliptic) determines the structure and range of applicability of the equations.

## Two-Body Near-Circular Formation: Hill-Clohessy-Wiltshire (HCW) Equations

Assuming that the chief is on a circular Keplerian orbit and the deputy is sufficiently close ($\rho = |\delta\mathbf{r}| \ll r_{\text{chief}}$), linearizing the two-body equations of motion in the RSW frame (radial-along-track-normal) fixed to the chief gives the Hill-Clohessy-Wiltshire (HCW) equations\cite{clohessy1960terminal,valladoFundamentalsAstrodynamicsApplications2022}, see §6.8:

$$
\ddot{x} - 2n\dot{y} - 3n^2 x = f_x, \quad
\ddot{y} + 2n\dot{x} = f_y, \quad
\ddot{z} + n^2 z = f_z
$$

where $n=\sqrt{\mu/r_{\text{chief}}^3}$ is the orbital angular velocity of the chief, and $(x,y,z)$ are the relative displacement components (radial, along-track, normal).

The mechanical meaning of each term is as follows: $-3n^2 x$ is the tidal stretching from the two-body radial differential, $\pm 2n\dot{y}, \pm 2n\dot{x}$ are the Coriolis accelerations produced by the rotating RSW frame, and the $z$ equation is an independent simple harmonic oscillation with angular frequency $n$.

The solution for free motion ($f_i=0$) is:

$$
\begin{aligned}
x(t) &= \frac{\dot{x}_0}{n}\sin(nt) - \left(3x_0 + \frac{2\dot{y}_0}{n}\right)\cos(nt) + \left(4x_0 + \frac{2\dot{y}_0}{n}\right) \\
y(t) &= \left(6x_0 + \frac{4\dot{y}_0}{n}\right)\sin(nt) + \frac{2\dot{x}_0}{n}\cos(nt) - (6n x_0 + 3\dot{y}_0)t + \left(y_0 - \frac{2\dot{x}_0}{n}\right) \\
z(t) &= z_0\cos(nt) + \frac{\dot{z}_0}{n}\sin(nt)
\end{aligned}
$$

The drift term $-(6n x_0 + 3\dot{y}_0)t$ in $y(t)$ is the most central empirical fact of HCW dynamics: unless the initial state satisfies $6n x_0 + 3\dot{y}_0 = 0$, the deputy drifts secularly in the along-track direction. When this condition is satisfied, the deputy traces a closed ellipse around the chief, the classic relative ellipse with a radial-to-along-track axis ratio of 1:2, which is the geometric starting point for all Earth-orbit formation designs worldwide.

This constraint is the periodicity condition in relative orbital motion: the initial state brings the relative motion solution back to its initial value after one period of the reference orbit, with no secular drift in the along-track direction, so the configuration remains bounded. Within linearization accuracy, this condition is equivalent to energy matching between the chief and deputy, that is, both have the same semimajor axis and period, so that the relative motion becomes periodic. When the chief's eccentricity is non-negligible, the HCW equations are replaced by the Tschauner-Hempel equations, and the periodicity condition becomes an initial-condition constraint for a periodic solution of a time-varying-coefficient equation, which can be determined from the state transition matrix or by differential correction\cite{dangSolutionsTschaunerHempel2017}. When the framework is moved to the three-body case, the [Elliptic Linearized Equations of Relative Motion (ELERM)](/en/glossary/dynamics/relative-guidance-control/elliptic-linearized-equations-of-relative-motion/) linearizes about the reference orbit under the elliptic restricted three-body problem, while the [Circular Nonlinear Equations of Relative Motion (CNERM)](/en/glossary/dynamics/relative-guidance-control/cnerm/) retains the complete nonlinear gravitational terms of the chief-deputy position difference under the circular restricted three-body problem. The periodicity condition in these two models likewise requires the relative state to return after one reference period, and is generally solved by numerical shooting or differential correction. Natural companion formations for cislunar DROs select initial states according to the periodicity condition of linearized relative motion, allowing the deputy to maintain bounded relative motion over the long term without active control\cite{ZhangRuYueDiYueKongJianDROJinJuChiBianDuiXingJianCeLiangXiangDuiDingGui2025}.

Limitations: The HCW equations assume that the chief is on a circular orbit. When the chief's eccentricity is non-negligible, the error grows sharply; for example, at LEO $e = 0.152$, the daily drift error is about 9 km, see Figure 6-37. The extension to elliptic orbits is the Tschauner-Hempel equations. However, all two-body relative models neglect third-body gravity, and cislunar space is precisely where the effect of the Moon or Earth as a third body cannot be neglected, so the HCW equations and their variants cannot be applied directly in cislunar space.

## Relative Motion Equations in the CR3BP

When the chief and deputy are near a libration point, both are in the gravitational field of the two primaries, and the two-body HCW equations do not apply. The standard approach takes the chief trajectory as a reference orbit $\mathbf{x}_{\text{ref}}(t)$ in the CR3BP synodic frame and linearizes about it to obtain a time-varying linear system:

$$
\delta\dot{\mathbf{x}}(t) = A(t)\,\delta\mathbf{x}(t)
$$

where $A(t) = \partial\mathbf{f}/\partial\mathbf{x}|_{\mathbf{x}_{\text{ref}}(t)}$ is the $6\times6$ time-varying Jacobian evaluated on the reference orbit, including Coriolis coupling terms and second spatial derivatives of the pseudo-potential. This system is linear time-periodic (LTP), and its Floquet multipliers and eigenvectors determine formation stability, natural drift, and control requirements\cite{heritierDynamicalEvolutionNatural2014,scheeresStabilizingMotionRelative2003}.

Three models are cited in practice, in order of increasing accuracy:

- Circular Linearized Equations of Relative Motion (CLERM): the first-order variational equations of the CR3BP, $\delta\dot{\mathbf{x}} = A(t)\delta\mathbf{x}$. This is the standard model for formation dynamics analysis and controller design at libration points\cite{marchandControlStrategiesFormation2005}. $A(t)$ contains Coriolis coupling and time-varying gravity-gradient terms.

- Circular Nonlinear Equations of Relative Motion (CNERM): the chief-deputy position difference in the full nonlinear CR3BP equations. It retains all nonlinear gravitational terms and is suitable for guidance in the terminal phase of proximity rendezvous. Innocenti et al. report centimeter-level accuracy near apolune, meeting the requirements of proximity rendezvous guidance\cite{innocentiDynamicsControlAnalysis2022}.

- Elliptic Linearized Equations of Relative Motion (ELERM): linearization about the reference orbit within the elliptic restricted three-body problem (ER3BP) framework. $A(t)$ depends not only on time but is also parameterized by the chief's true anomaly. It is used for missions that must account for lunar orbital eccentricity ($e_M \approx 0.055$).

## Analytical Solution of Relative Motion at Triangular Libration Points

Catlin and McLaughlin derived an analytical solution for relative motion at the Earth-Moon $L_4$ point\cite{catlinEarthmoonTriangularLibration2007}. Linearizing the CR3BP equations in the principal-axis frame fixed to the chief yields two natural frequencies: the long-period frequency $s_1$ and the short-period frequency $s_2$, plus an independent normal simple harmonic oscillation (nondimensional frequency $s_z = 1$).

The general solution is a linear superposition of the two modes:

$$
\begin{aligned}
\bar{\xi}_r(t) &= A_1\cos(s_1 t) + B_1\sin(s_1 t) + A_2\cos(s_2 t) + B_2\sin(s_2 t) \\
\bar{\eta}_r(t) &= \bar{A}_1\cos(s_1 t) + \bar{B}_1\sin(s_1 t) + \bar{A}_2\cos(s_2 t) + \bar{B}_2\sin(s_2 t) \\
\bar{\zeta}_r(t) &= \bar{\zeta}_{r_0}\cos(t) + \dot{\bar{\zeta}}_{r_0}\sin(t)
\end{aligned}
$$

where $\xi_r, \eta_r, \zeta_r$ are synodic-frame relative coordinates with the origin at the leader and axes aligned with the principal-axis directions. Choosing initial conditions that excite only $s_1$ or only $s_2$ isolates a purely long-period or purely short-period relative ellipse, which can be used to design natural parallel formations or along-track leader-follower formations. The analytical approximation has a total amplitude error within 3% of the maximum amplitude compared with CR3BP numerical integration.

## Related Concepts

- [Spacecraft Formation Flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Elliptic Restricted Three-Body Problem (ER3BP)](/en/glossary/dynamics/libration-point-orbits/er3bp/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)

- [Hill Model](/en/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)

- [Linearization](/en/glossary/fundamentals/linearization/)

- [Monodromy Matrix](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)

- [Coupled Attitude-Orbit Dynamics](/en/glossary/dynamics/relative-guidance-control/coupled-attitude-orbit-dynamics/)

- [Mean Relative Orbital Elements](/en/glossary/dynamics/relative-guidance-control/mean-relative-orbital-elements/)
