---
title: Bicircular Restricted Four-Body Problem
description: An approximate four-body model that superimposes the perturbation of a fourth body (such as the Sun) on the CR3BP framework. Covers the self-consistency defect of the Bicircular Problem (BCP) versus the coherent BCR4BP model, planar and spatial variants, the improved bicircular model, the Full-Ephemeris Restricted 4-Body Problem (FER4BP), and applications to weakly stable boundary transfers, the interplanetary superhighway, and cislunar transfers.
keywords: Bicircular Restricted Four-Body Problem, BCR4BP, Bicircular Problem, Bicircular Problem, BCP, Bi-circular model, BCM, Bicircular Model, four-body problem, restricted four-body problem, interplanetary superhighway, weakly stable boundary, cislunar transfer
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Bicircular Restricted Four-Body Problem (BCR4BP) Explained
  desc: 'Beyond CR3BP: how to add solar perturbation to a three-body model, from the bicircular problem to the full-ephemeris model.'
  image: /logo.png
og:
  title: Bicircular Restricted Four-Body Problem (BCR4BP) Explained | Cislunar Dynamics
  description: An approximate four-body model that superimposes a fourth-body perturbation on the CR3BP framework, covering the bicircular problem, BCR4BP, planar and spatial variants, and their applications to cislunar weakly stable transfers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Bicircular Restricted Four-Body Problem (BCR4BP) Explained | Cislunar Dynamics
  description: An approximate four-body model that superimposes a fourth-body perturbation on the CR3BP framework, covering the bicircular problem, BCR4BP, planar and spatial variants, and their applications to cislunar weakly stable transfers.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/bcr4bp/
aliases:
  - Bi-circular model (BCM)
  - Bi-Circular Model
  - BCM
  - Bicircular Model
---

# Bicircular Restricted Four-Body Problem

> Author of this article: 天疆说
>
> Site address: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

The Bicircular Restricted Four-Body Problem (BCR4BP) is an approximate four-body model formed by superimposing the perturbation of a fourth body onto the [CR3BP](/glossary/dynamics/libration-point-orbits/cr3bp/) framework. Taking the Earth-Moon-Sun system as an example: the Earth and Moon move in circles about their common barycenter (the Earth-Moon CR3BP), while the Sun is treated as a point mass moving in a circle on a larger scale, exerting an additional time-varying gravitational attraction. The spacecraft mass is negligible and is acted on by the gravity of the three bodies.

BCR4BP is approximate because its two circular-motion assumptions are not strictly self-consistent physically: if the Earth, Moon, and Sun strictly obeyed Newton's law of universal gravitation and the circular-orbit assumption, they could not simultaneously satisfy the equations of motion. Nevertheless, the model achieves satisfactory accuracy in orbit-design practice because it captures the time-varying perturbation that solar gravity exerts on Earth-Moon flight segments without the high computational cost of a full ephemeris integration.

Another common symmetric configuration is the Sun-Earth-Moon model: the Sun and Earth move in circles about the Sun-Earth barycenter (the Sun-Earth CR3BP), and the Moon acts as the fourth body exerting a time-varying perturbation.

## Distinction Between BCP and BCR4BP

The two abbreviations are often used interchangeably in the literature, but there is an important conceptual difference, as discussed in the 2001 work of Gómez et al.:

- BCP (Bicircular Problem): the original bicircular model first proposed by Simó et al., in which the two sets of circular motions—Earth-Moon and Earth-Moon barycenter-Sun—are kinematically inconsistent and do not satisfy Newton's third law\cite{simoBicircularModelTriangular1995}. BCP is an inconsistent simplified model, suitable for quickly exploring the approximate geometric characteristics of periodic orbits.

- BCR4BP (Bicircular Restricted Four-Body Problem): a newer self-consistent formulation that treats the fourth body's gravity as an explicit periodic forcing term on the CR3BP equations of motion, without requiring the two sets of circular motions to be dynamically self-consistent. BCR4BP retains the rotating frame of CR3BP, merely adding time-varying terms containing the solar mass parameter $\mu_s$ and the solar azimuth $\theta_s$ to the right-hand side.

In the context of spacecraft orbit design, BCR4BP usually refers to the self-consistent model, while "bicircular problem" is a generic term used interchangeably.

## Planar and Spatial Variants

| Abbreviation | Full Name | Description |
| :--- | :--- | :--- |
| PBR4BP / PBRFBM / PBRFBP | Planar Bicircular Restricted Four-Body Problem | All motion is constrained to the same orbital plane, suitable for qualitative analysis and Poincaré sections |
| SBCM | Spatial Bi-Circular Model | Three-dimensional spatial version allowing the spacecraft and fourth-body orbital planes to be not fully coplanar |
| Improved Bi-Circular Model | Improved Bi-Circular Model | Introduces extra correction terms to improve the accuracy of the bicircular approximation, as a compromise between BCP and high-fidelity models |
| FER4BP | Full-Ephemeris Restricted 4-Body Problem | Abandons the bicircular assumption and directly integrates with time-varying primary-body positions consistent with ephemerides. Highest accuracy, and also the highest computational cost |

## Equations of Motion

Take the Earth-Moon CR3BP plus solar perturbation as an example. In the normalized Earth-Moon synodic frame, the dimensionless equations of motion of BCR4BP are:

$$
\begin{cases}
\ddot{x} - 2\dot{y} = \dfrac{\partial \Omega}{\partial x} + a_{s,x} \\[1em]
\ddot{y} + 2\dot{x} = \dfrac{\partial \Omega}{\partial y} + a_{s,y} \\[1em]
\ddot{z} = \dfrac{\partial \Omega}{\partial z} + a_{s,z}
\end{cases}
$$

where $\Omega$ is the effective potential of the CR3BP. The solar perturbation acceleration $\mathbf{a}_s$ is derived from the time-varying position $\mathbf{r}_s(t)$ of the fourth body and the fourth-body mass parameter $\mu_s$ (mass normalized in Earth-Moon mass units; for the Sun-Earth-Moon system, $\mu_s \approx 3.289 \times 10^5$):

$$\mathbf{a}_s = -\mu_s \left(\frac{\mathbf{r} - \mathbf{r}_s}{|\mathbf{r} - \mathbf{r}_s|^3} + \frac{\mathbf{r}_s}{|\mathbf{r}_s|^3}\right)$$

The key point is the second term in parentheses, $\mu_s \mathbf{r}_s / |\mathbf{r}_s|^3$, which comes from the barycenter acceleration term and ensures that the rotating frame fully expresses the difference between the Sun's direct attraction on the spacecraft $-$ the Sun's attraction on the Earth-Moon barycenter. This term is often omitted by careless direct-gravity perturbation formulas.

## Applications

BCR4BP fills an important gap between CR3BP and full-ephemeris models in cislunar mission design\cite{koonDynamicalSystemsThreebody1999,gomezDynamicsMissionDesign2001f}:

- Weakly Stable Boundary (WSB) Transfer: solar perturbation is the key mechanism that makes Earth-Moon ballistic capture feasible\cite{belbrunoCaptureDynamicsChaotic2004}. BCR4BP captures the time-varying influence of the Sun without the cost of full-ephemeris integration, and is the working model for WSB transfer design.

- Interplanetary Superhighway: stitching invariant manifolds between the Sun-Earth and Earth-Moon systems is most effectively analyzed in the BCR4BP framework: intersecting the Sun-Earth outbound manifolds with the Earth-Moon inbound manifolds in the time-varying BCR4BP system.

- Fourth-body perturbation screening: for specific orbits (such as DROs and NRHOs), BCR4BP can estimate the long-term cumulative effect of solar perturbation, helping determine which orbits need verification under high-fidelity models.

## Related Concepts

- [CR3BP](/glossary/dynamics/libration-point-orbits/cr3bp/)

- [ER3BP](/glossary/dynamics/libration-point-orbits/er3bp/)

- [Libration Point](/glossary/dynamics/libration-point-orbits/libration-point/)

- [Invariant Manifold](/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Weak Stability Boundary](/glossary/dynamics/libration-point-orbits/wsb/)

- [Ballistic Capture](/en/glossary/dynamics/foundations/ballistic-capture/)
