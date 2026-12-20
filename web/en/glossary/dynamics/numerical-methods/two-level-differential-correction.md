---
title: Two-Level Differential Correction
description: 'A hierarchical correction method that transitions simplified-model orbits to high-fidelity models such as ephemeris models: the position level fixes patch points and corrects each segment''s initial velocity and arrival time, while the velocity level adjusts patch point positions and flight times; the two levels iterate alternately until the trajectory closes.'
keywords: two-level differential correction, Two-Level Differential Correction, two-level correction, two-level targeter, Two-Level Targeter, TLT, patch point, ephemeris model, adaptive patch point, differential evolution
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Two-Level Differential Correction
  desc: Alternating position-level and velocity-level correction to transition simplified-model orbits to high-fidelity ephemeris models.
  image: /logo.png
og:
  title: Two-Level Differential Correction Explained | Term Definition
  description: 'A hierarchical correction method that transitions simplified-model orbits to high-fidelity models such as ephemeris models: the position level fixes patch points and corrects each segment''s initial velocity and arrival time, while the velocity level adjusts patch point positions and flight times; the two levels iterate alternately until the trajectory closes.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Two-Level Differential Correction Explained | Term Definition
  description: Alternating position-level and velocity-level correction to transition simplified-model orbits to high-fidelity ephemeris models.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/two-level-differential-correction/
aliases:
  - Two-Level Differential Correction
  - Two-Level Targeter
  - two-level corrector
  - two-level correction
  - two-level targeter
  - secondary-level differential correction
  - TLT
related:
  - ref: dynamics/numerical-methods/differential-correction
    relation: related
  - ref: orbits/multiple-shooting
    relation: related
  - ref: dynamics/foundations/patch-point
    relation: related
  - ref: dynamics/foundations/de
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: orbits/quasi-periodic-dro
    relation: related
---

# Two-Level Differential Correction

## Definition

Two-level differential correction is a hierarchical correction method for computing quasi-periodic orbits and transitioning simplified-model solutions to high-fidelity models such as ephemeris models. It splits a long trajectory into sub-arcs at patch points: first it fixes the patch point positions and corrects each segment's initial velocity and arrival time so that adjacent sub-arcs are position-continuous, then it adjusts patch point positions and segment flight times so that velocities are continuous on both sides of each patch point. The two levels iterate alternately until the trajectory closes in the target model\cite{howell1987numerical,chenCalculatingQuasiperiodicDistant2024}.

Single-level differential correction places position and velocity constraints in the same equation system, which for quasi-periodic orbits and long-duration trajectories easily diverges due to sensitivity to initial conditions. The two-level structure separates the constraints, with each level solving only a smaller underdetermined system and using minimum-norm solutions to keep corrections close to the initial guess, thereby expanding the convergence domain. The literature also calls it the two-level targeter (TLT).

## Division of Work Between the Two Levels

### First Level: Position Correction

The first level fixes the positions of all patch points and takes each segment's initial velocity $\mathbf{v}_i$ and the arrival time at the next patch point $\tau_{i+1}$ as free variables. For segment $i$, the terminal position deviation (target position minus current propagated position) is denoted $\delta\mathbf{r}_{i+1}$, and its linear relation with the corrections is

$$\delta\mathbf{r}_{i+1}=[\boldsymbol{\Phi}_{rv}(\tau_{i+1},\tau_i),\ \mathbf{v}_{i+1}^{-}]\begin{bmatrix}\delta\mathbf{v}_i\\ \delta\tau_{i+1}\end{bmatrix},$$

where $\boldsymbol{\Phi}_{rv}$ is the position-with-respect-to-velocity subblock of the [state transition matrix](/en/glossary/fundamentals/stm/), and the last column is the terminal velocity $\mathbf{v}_{i+1}^{-}$ at the next patch point on segment $i$. The equation is underdetermined, so the minimum Euclidean-norm solution is taken:

$$\begin{bmatrix}\delta\mathbf{v}_i\\ \delta\tau_{i+1}\end{bmatrix}=L^{T}(LL^{T})^{-1}\delta\mathbf{r}_{i+1},\quad L=[\boldsymbol{\Phi}_{rv}(\tau_{i+1},\tau_i),\ \mathbf{v}_{i+1}^{-}],$$

iterating segment by segment until the position deviation is below the threshold $\varepsilon_1$. This level only guarantees position continuity; velocity jumps $\mathbf{v}_i^{+}-\mathbf{v}_i^{-}$ are allowed on both sides of a patch point\cite{chenCalculatingQuasiperiodicDistant2024}.

### Second Level: Velocity Correction

The second level takes each patch point's position $\mathbf{r}_i$ and time $\tau_i$ as free variables and linearizes the velocity jumps $\Delta\mathbf{v}_i=\mathbf{v}_i^{+}-\mathbf{v}_i^{-}$ left by the first level:

$$M_i\,\delta\mathbf{z}_i=-\Delta\mathbf{v}_i,$$

where $\delta\mathbf{z}_i$ collects the position and time corrections of three adjacent patch points, and $M_i$ is formed from the velocity subblocks of the state transition matrices of each segment. After assembling the equations for all patch points, the Jacobian is a banded matrix with more variables than equations, and the minimum Euclidean-norm solution is again taken. After updating patch point positions and times, the process returns to the first level and recomputes until the velocity jump norm is below the threshold $\varepsilon_2$.

Thresholds are set according to mission accuracy. For a DRO example in the ephemeris model, $\varepsilon_1=0.001$ km, $\varepsilon_2=0.0001$ km/s, with at most 100 iterations\cite{chenCalculatingQuasiperiodicDistant2024}.

## Origin and Naming

The structure was proposed by Howell and Pernicka in 1987 when computing Lissajous trajectories\cite{howell1987numerical}. Marchand et al. 2007 extended the correction process to constrained N-body trajectory design, and the division of labor between the position and velocity levels has been used since\cite{marchandImprovedCorrectionsProcess2007}. Subsequent [multiple shooting](/en/glossary/orbits/multiple-shooting/) work extended continuation splicing to long-duration trajectories covering dozens of revolutions\cite{liuNoteComputationMultirevolution2025}.

## Selection of Patch Points

The traditional approach places points on the reference orbit at equal phase intervals or equal time intervals. Equal spacing is simple to implement, but orbits of different amplitudes differ greatly in per-segment sensitivity, making it unsuitable for most DROs\cite{chenCalculatingQuasiperiodicDistant2024}.

## Adaptive Two-Level Differential Correction

The adaptive variant first uses a [differential evolution algorithm](/en/glossary/dynamics/foundations/de/) to optimize patch point positions, then performs two-level correction. The objective function is the single-revolution orbit closure gap $\|\mathbf{r}(T)-\mathbf{r}_0\|$ or the maximum $z$-direction amplitude, and the optimization variables are the relative position coefficients of each patch point on the reference orbit, with constraints preserving patch point order. Differential evolution requires no gradients, which suits this point-selection problem with a nonsmooth objective function and a narrow feasible region.

The journal version compared 2 to 6 patch points for a single-revolution DRO, finding that 4 points gave the best combined performance in single-revolution orbit closure gap and computation time\cite{chenCalculatingQuasiperiodicDistant2024}. The dissertation example applied the same workflow to a one-year quasi-periodic DRO with 24 revolutions and 96 patch points in total; the adaptive method took 1,366.46 s with an orbit closure gap of 26,143.21 km, while the equal-time-interval traditional method took 1,875.05 s with a closure gap of 39,974.56 km\cite{ChenYuJieMianXiangDiYueKongJianTaiShiGanZhiDeDROGuiDaoSheJiYuKongZhiYanJiu2024}. The journal example used 15 revolutions and 60 patch points, with adaptive 623.01 s and 40,462.98 km versus traditional 1,629.87 s and 50,323.93 km\cite{chenCalculatingQuasiperiodicDistant2024}. The two sets of examples have different epochs and orbits, so the values are not directly comparable.

## Differences from Multiple Shooting

[Multiple shooting](/en/glossary/orbits/multiple-shooting/) treats the position, velocity, and time of every patch point as unknowns and assembles all inter-segment continuity equations into one large Newton system solved at once, with variable dimension growing linearly with the number of patch points. Two-level correction does not place patch point states in the same system; instead it splits position and velocity into two levels, each solving a smaller underdetermined system and approaching the solution gradually with minimum-norm solutions. The former suits trajectories that must satisfy multiple constraint types simultaneously, while the latter suits quasi-periodic orbits and transitions from simplified models to ephemeris models, especially when there are many patch points and single-level correction struggles to converge\cite{pavlakTrajectoryDesignOrbit2013,liuNoteComputationMultirevolution2025}.

## Applications in Cislunar Space

- Ephemeris realizations of [quasi-periodic DROs](/en/glossary/orbits/quasi-periodic-dro/) and Lissajous orbits. Using CR3BP solutions as initial values, two-level correction closes position and velocity level by level to obtain mission orbits that can propagate long-term in the ephemeris model\cite{howell1987numerical,chenCalculatingQuasiperiodicDistant2024}.
- Patch point selection research. Adaptive strategies treat patch point positions as optimization variables to provide better discretizations for two-level correction and multiple shooting, representing one class of improvements in this direction\cite{chenCalculatingQuasiperiodicDistant2024}.

## Convergence and Engineering Points

- Initial value quality determines convergence. CR3BP periodic or quasi-periodic orbit solutions are the best initial values; starting from arbitrary guesses usually does not converge.
- Thresholds and patch point counts must match. Overly strict thresholds amplify numerical noise, while overly loose ones let the trajectory drift quickly in high-fidelity models.
- The number of alternating iterations between the two levels is not fixed; it is determined by meeting the velocity jump criterion.
- More patch points are not always better. Increasing the number of points raises the convergence probability and also significantly increases the computational cost per iteration\cite{chenCalculatingQuasiperiodicDistant2024}.

## Related Concepts

- [Differential Correction and Shooting Methods](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Multiple Shooting](/en/glossary/orbits/multiple-shooting/)
- [Patch Point](/en/glossary/dynamics/foundations/patch-point/)
- [Differential Evolution Algorithm](/en/glossary/dynamics/foundations/de/)
- [Distant Retrograde Orbit](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [State Transition Matrix](/en/glossary/fundamentals/stm/)
- [Ephemeris Model](/en/glossary/dynamics/libration-point-orbits/ephemeris-based-n-body-model/)
