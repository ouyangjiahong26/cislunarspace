---
title: Multi-Revolution NRHO Ephemeris Model Computation
description: 'Computation methods for multi-revolution NRHOs under real ephemeris models: multiple shooting, patch point selection strategies, and key numerical results.'
wechatShare:
  title: Multi-Revolution NRHO Ephemeris Model Computation
  desc: 'Computation methods for multi-revolution NRHOs under real ephemeris models: multiple shooting, patch point selection strategies, and key numerical results.'
  image: /logo.png
keywords: NRHO, multiple shooting, ephemeris model, patch point selection, state transition matrix, DE430
author: 天疆说
date: 2026-05-10
lastUpdated: 2026-10-01
permalink: /en/cislunar-orbits/nrho/ephemeris-computation/
---

> Article author: 天疆说
>
> Article edit source: [CislunarSpace](https://cislunarspace.cn)
>
> Source: <https://cislunarspace.cn>

# Multi-Revolution NRHO Ephemeris Model Computation

## Problem Background

In the CR3BP model, a single-revolution NRHO can be computed directly by continuation or differential correction; see [Design Parameters](/en/cislunar-orbits/nrho/design-parameters/). However, when computing multi-revolution NRHOs under a real ephemeris model such as JPL DE430, direct differential correction of the entire trajectory often fails: linearization errors accumulate with flight time, and NRHOs with a low perilune radius change rapidly in state near perilune, causing the correction process to diverge.

Existing methods such as forward and backward shooting by Williams et al. and two-level correction by Davis et al. can generate high-fidelity multi-revolution NRHOs, but they rely on dedicated optimization software such as SNOPT or NASA Copernicus, limiting reproducibility\cite{williams2017targeting}.

## Multiple Shooting

Multiple shooting is the standard method for resolving convergence difficulties in long-arc orbit computation, and it has been systematically applied to long-duration Earth-Moon libration point orbit design\cite{ZhuYanWeiXingLiMoXingXiaJiYuDuoChongDaBaPinJieDeChangQiJinZhiXianYunGuiDaoSheJiFangFa2026,deitosAdvantagesExploitingHierarchical2017}. The core steps are:

1. Divide the initial orbit from the CR3BP model into $n-1$ segments in time
2. Forward-integrate each segment separately under the ephemeris model
3. Impose state continuity constraints at the patch points between adjacent segments
4. Iteratively correct the state at each patch point via Newton-Raphson least squares

The constraint equations are:

$$F(\mathbf{X}) = \begin{bmatrix} X_1(t_2) \\ X_2(t_3) \\ \vdots \\ X_{n-1}(t_n) \end{bmatrix} - \begin{bmatrix} X_2 \\ X_3 \\ \vdots \\ X_n \end{bmatrix} = 0$$

where $X_i(t_{i+1})$ is the state obtained by forward integration from the $i$-th patch point to $t_{i+1}$, and $X_{i+1}$ is the initial state of the $(i+1)$-th patch point. The iterative correction formula involves a Jacobian matrix formed from state transition matrices $\Phi(t_i, t_{i-1})$.

## Patch Point Selection Strategy

The selection strategy proposed by Liu and Liu in 2025 revealed the critical influence of patch point locations on computational success\cite{liuNoteComputationMultirevolution2025} and provided a systematic selection method.

### Condition Number Analysis

The condition number $C$ of the state transition matrix $\Phi(t_i, t_{i-1})$ depends on the arc length and the starting point location. When the starting point is close to perilune, $C$ increases sharply, by up to several orders of magnitude, making the constraint system ill-conditioned and causing Newton-Raphson corrections to overshoot and diverge. Therefore, arc endpoints must be kept away from perilune.

### Relative Distance Parameter $s$

Define the relative x-direction distance $s$ to quantify the distance from the first and last patch points to the Moon:

$$s = \begin{cases} \dfrac{x_R - x_1}{x_R - x_L}, & \text{L1 case} \\[6pt] \dfrac{x_1 - x_L}{x_R - x_L}, & \text{L2 case} \end{cases}$$

where $x_L$ and $x_R$ are the x coordinates of the left and right intersections of the NRHO with the xz plane, and $x_1$ is the x coordinate of the first and last patch points. $s = 0$ corresponds to the perilune position, and $s = 1$ corresponds to the apolune position.

Each revolution is divided into $N$ segments: the first and last patch points are placed symmetrically about the xz plane so that perilune lies exactly in the middle of the first and last segments, and the remaining patch points are distributed at equal time intervals. Key conclusions:

- When $N = 2$, $s$ should be greater than 0.4
- When $N \geq 4$, $s$ can be reduced below 0.2
- The more segments, the closer the patch points can be to the Moon. NRHOs with larger perilune radii require larger $s$ values\cite{liuNoteComputationMultirevolution2025}

## Computation Results

Using the JPL DE430 ephemeris with an initial epoch of January 1, 2025, the main results are:

| Orbit family | Valid range | Minimum number of segments $N$ | Revolutions reachable |
|--------|----------|-------------|----------|
| L1 NRHO | Perilune radius < 12,000 km | 2, 4 recommended | 30+ |
| L2 NRHO | Period < 8.8 days | 2, 4 recommended | 30+ |

The valid period range of the L1 NRHO is about 7.88–10 days, and the corresponding perilune radius of the L2 NRHO is 1,850–11,000 km. L1 NRHOs with perilune radii greater than 12,000 km, or L2 NRHOs with periods longer than 8.8 days, can only be computed for 10–20 revolutions, and the orbit exhibits a loosely drifting pattern in the synodic frame. When 30 revolutions are reachable, the number of revolutions can be further extended to 100 or even 500\cite{liuNoteComputationMultirevolution2025}.

## Method Features

- Does not rely on dedicated optimization software such as SNOPT or Copernicus; uses only classical multiple shooting and differential correction
- Low implementation barrier, convenient for general users to reproduce
- Most effective for NRHOs with low perilune radii, which is also the range of interest for missions such as Gateway
