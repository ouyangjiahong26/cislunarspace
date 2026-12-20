---
title: Sims-Flanagan Transcription
description: A direct shooting transcription method in low-thrust trajectory optimization that approximates continuous thrust by piecewise midpoint impulses. The trajectory is divided into segments by flight time, forward and backward propagation are matched at the split point, and each segment's impulse vector is a decision variable; suitable for use with global optimization to generate initial guesses.
keywords: Sims-Flanagan transcription, Sims-Flanagan Transcription, low-thrust trajectory optimization, direct methods, shooting method, impulse approximation, TUDAT
author: 天疆说
date: 2026-10-17
lastUpdated: 2026-11-03
wechatShare:
  title: Sims-Flanagan Transcription
  desc: Direct shooting transcription for low-thrust trajectory optimization with piecewise midpoint impulse approximation and forward-backward matching.
  image: /logo.png
og:
  title: Sims-Flanagan Transcription Explained | Low-Thrust Trajectory Optimization
  description: Direct shooting transcription for low-thrust trajectory optimization with piecewise midpoint impulse approximation and forward-backward matching.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Sims-Flanagan Transcription Explained | Low-Thrust Trajectory Optimization
  description: Direct shooting transcription for low-thrust trajectory optimization with piecewise midpoint impulse approximation and forward-backward matching.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/sims-flanagan-transcription/
aliases:
  - Sims-Flanagan Model
---

# Sims-Flanagan Transcription

## Definition

Sims-Flanagan transcription is a direct shooting transcription method commonly used in low-thrust trajectory optimization, proposed by Sims and Flanagan in 1999 for interplanetary mission preliminary design\cite{simsPreliminaryDesignLowThrust1999}. It divides a transfer segment equally into $N$ segments by flight time, approximates continuous thrust within each segment by one instantaneous velocity increment at the segment midpoint, and converts the continuous optimal control problem into a finite-dimensional nonlinear programming problem with the impulse vector of each segment as decision variables.

## Transcription Model

Let the transfer segment flight time be $T$, and the duration of segment $i$ be $\Delta t=T/N$. The decision variable of segment $i$ is the impulse vector $\Delta\mathbf{v}_i$, usually represented by the normalized throttle vector $\mathbf{u}_i$:

$$\Delta\mathbf{v}_i=\frac{T_{\max}\Delta t}{m_i}\mathbf{u}_i,\qquad \|\mathbf{u}_i\|\le 1,$$

where $T_{\max}$ is the maximum engine thrust and $m_i$ is the spacecraft mass at the start of the segment. The constraint $\|\mathbf{u}_i\|\le 1$ means that the average thrust within the segment does not exceed $T_{\max}$, transcribing the continuous thrust magnitude constraint into a constraint on impulse magnitude.

Propagation is divided into forward and backward halves. The forward half propagates forward from the departure state, applying an impulse at each segment midpoint and continuing to the segment end. The backward half propagates backward from the arrival state, with impulse and mass updates reversed in time. The two halves are required to match at the split point, commonly chosen as the flight time midpoint:

$$\mathbf{x}_f(T/2)-\mathbf{x}_b(T/2)=\mathbf{0},$$

where the state vector consists of position, velocity, and mass. The split point is not restricted to the midpoint; some implementations use the split ratio as a parameter in $[0,1]$. Mass is updated with each segment impulse by the Tsiolkovsky rocket equation, and propellant consumption corresponds to impulse magnitude.

The optimization objective is usually minimum total velocity increment, which is equivalent to maximum terminal mass for fixed flight time:

$$\min J=\sum_{i=1}^{N}\|\Delta\mathbf{v}_i\|.$$

Launch epoch, arrival epoch, and flight time can serve as outer-layer variables optimized together with the segment impulses.

## Relationship to Other Direct Method Branches

Direct methods are divided by discretization strategy into shooting methods, collocation methods, differential inclusion methods, etc.; Sims-Flanagan transcription belongs to shooting methods\cite{bettsPracticalMethodsOptimal2010,conwaySpacecraftTrajectoryOptimization2010}. Its difference from [direct collocation](/en/glossary/dynamics/optimal-control/direct-collocation/) is that only control quantities are decision variables, states are obtained by segment-wise propagation, and equality constraints are imposed only at the matching point of the forward and backward halves. Its difference from multiple shooting is that state continuity constraints are not imposed at every segment boundary, so defect constraints are fewer and variable dimension is lower.

This structure brings two engineering consequences. First, the optimization scale of a single transfer segment is small, so it can be embedded in global search methods such as genetic algorithms and differential evolution for initial screening of multi-gravity-assist missions. Second, the matching constraint covers only one split point, so propagation error is not suppressed by per-segment constraints; when segment length is large, trajectory deviation between the forward and backward halves directly becomes constraint residual.

## Method Characteristics and Costs

Impulse approximation is the main error source. Continuous thrust within a segment is compressed into one impulse at the segment midpoint; when the segment length is non-negligible relative to the orbital period, discretization error in impulse direction and magnitude is significant and subdivision is needed. Multi-revolution low-thrust transfers often require hundreds of segments, and the variable scale rises accordingly.

The propagator determines the balance between accuracy and speed. In the preliminary design stage, two-body Kepler analytical propagation is commonly used, with small per-segment computation. When moving to ephemeris models or high-fidelity perturbation models, segment-wise propagation requires numerical integration and computational cost rises markedly; in that case the method is more used to generate initial guesses, refined by collocation methods or indirect methods.

## Application Points

Sims-Flanagan transcription is suitable for preliminary design and global search of low-thrust transfers, commonly used in interplanetary multi-segment missions and the concept phase of cislunar low-thrust transfers. When using it, first determine the number of segments and the split point, then provide initial guesses with [shape-based method and velocity hodograph](/en/glossary/dynamics/optimal-control/shape-based-method/) or impulsive transfer schemes, and finally hand to nonlinear programming or global optimization solvers. [TUDAT](/en/resources-tools/) listed in the site's resources and tools page provides an implementation of this transcription.

## Related Concepts

- [Direct Methods](/en/glossary/dynamics/optimal-control/direct-methods/)
- [Direct Shooting](/en/glossary/dynamics/optimal-control/direct-shooting/)
- [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Shape-Based Method and Velocity Hodograph](/en/glossary/dynamics/optimal-control/shape-based-method/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Impulsive Maneuvers & Rendezvous](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)
