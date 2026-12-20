---
title: Phase Deviation
description: The departure of a spacecraft's along-track phase on a periodic orbit from a reference trajectory. It arises because event-driven station-keeping methods such as x-axis crossing control do not constrain the time/phase component. Without constraints, phase drift can accumulate to several hours, affecting rendezvous, transit avoidance, and other mission requirements. PC-SCoP treats phase constraints as explicit constraints in the optimization problem rather than as differential corrections with an untunable weight.
keywords: Phase Deviation, Phase Deviation, phase drift, libration-point orbit station-keeping, x-axis crossing control, PC-SCoP, orbit maintenance, NRHO, absolute phase bias
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Phase Deviation
  desc: Causes, consequences, and control of phase offsets in libration-point orbit station-keeping, from x-axis crossing control to PC-SCoP.
  image: /logo.png
og:
  title: Phase Deviation Explained | Term Definition
  description: Phase drift on periodic orbits, where x-axis crossing control does not constrain the time component and phase offsets accumulate. PC-SCoP treats phase constraints as explicit constraints in SOCP. Covers causes, consequences, and precise definitions.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Phase Deviation Explained | Term Definition
  description: Causes and the PC-SCoP solution for phase offsets in libration-point orbit station-keeping.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/phase-deviation/
---

# Phase Deviation

## Definition and Causes

Phase deviation (phase deviation) refers to the position offset of a spacecraft along the direction of motion on a periodic orbit (such as a libration-point orbit or NRHO) relative to the reference trajectory; that is, it is ahead of or behind the nominal along-track motion\cite{shimaneOptimizationbasedPhaseconstrainedXaxis2025}. Unlike state-component deviations (position and velocity deviations), phase deviation accumulates tangentially along the nominal orbit. It does not affect maintenance of the orbit's geometric shape, but it does affect where along the orbit the spacecraft appears.

The root cause of phase deviation is event-driven maintenance strategy, most typically x-axis crossing control\cite{foltaEarthMoonLibration2014}. This strategy applies differential correction or optimization at the predicted event time when the spacecraft trajectory crosses the xz plane of the synodic frame (near perilune), so that the predicted state matches some state components of the nominal baseline (usually only matching velocity components $v_x, v_z$, etc.). The key problem is that one maneuver can control at most three of the six state components, while the crossing time $t_f$ (that is, the phase) is not constrained. As a result, the actual crossing time after each control can deviate numerically from the nominal crossing time. After accumulation over many periods, this produces a continuously growing phase deviation, namely phase drift, as reported by Davis et al. 2022.

For Gateway's NRHO, for example, x-axis crossing control (without phase constraints) in a 5-year (about 300-revolution) Monte Carlo simulation can accumulate a phase deviation, measured by perilune passage time, of about 2.1 hours, as shown in Fig. 4.

## Phase-Constrained X-Axis Crossing: From Differential Correction to SOCP

Earlier phase-constrained schemes use two-stage differential correction (DC): the residual vector includes target state components (such as $v_x, v_z$) and the crossing-time deviation $t_f - t_{f,\text{ref}}$, with a physically meaningless scaling weight $W_{t_f}$ adjusting the weight of the time deviation in the residual vector, as reported by Davis et al. 2022. Tuning the weight is not intuitive: $W_{t_f}$ must be found by manual trial and error to obtain a numerically stable value while maintaining satisfactory performance.

PC-SCoP (Phase-Constrained Sequential Cone Program) is the alternative proposed by Shimane et al. 2025: it formulates phase-constrained x-axis crossing control as a nonlinear programming (NLP) problem, with the objective taken as the $\ell_2$ norm of the velocity increment ($\Delta V$), and constraints on the state-component deviations ($\varepsilon_{\vartheta,\text{targ}}$) and crossing-time deviation ($\varepsilon_{t_f,\text{targ}}$). Sequential linearization converts the nonlinear dynamical constraints into successively solved second-order cone programming (SOCP) subproblems. Intuitive physical parameters (actually tolerance thresholds on position/velocity and time) replace the physically meaningless weight $W_{t_f}$ in the DC scheme.

### PC-SCoP Mathematical Formulation

Let $T$ be the maneuver vector in the synodic frame, $\delta T$ the maneuver correction, and $\delta t_f$ the time increment. At each sequential iteration, solve:

$$
\begin{aligned}
\min_{\delta T, \delta t_f} &\quad \|T + \delta T\|_2 \\
\text{s.t.} &\quad \|\vartheta(t_f, \text{ref}) - \vartheta(t_f, \text{pert})\| \le \varepsilon_{\vartheta,\text{targ}} \\
&\quad |t_f - t_{f,\text{ref}}| \le \varepsilon_{t_f,\text{targ}}
\end{aligned}
$$

The dependence of the dynamics on $\delta T, \delta t_f$ is linearized through variational equations; after each solve, the state estimate is updated and the problem is relinearized.

## Absolute Phase Bias: Phase Control in DRO Formations

Absolute phase bias is an approach to DRO formation station-keeping. By controlling the deputy spacecraft to cross the Moon-centered X-Z plane $\Delta t$ later than the chief spacecraft, the deputy maintains a fixed safe distance behind the chief\cite{AoHaiYueYuanJuChiNiXingGuiDaoDeJinJuChiBianDuiGuiDaoBaoChiCeLue2024}. Unlike relative-motion control based on a reference trajectory, this method controls the formation phase difference directly from the perspective of absolute motion, offering simplicity and safety advantages for long-term DRO operations that do not require continuous tracking of a complete reference trajectory.

## Related Concepts

- [Station-Keeping (SK)](/en/glossary/dynamics/relative-guidance-control/station-keeping/)

- [Constrained X-Axis Crossing Velocity](/en/glossary/dynamics/optimal-control/constrained-x-axis-crossing-velocity/)

- [Target Point Strategy](/en/glossary/dynamics/foundations/target-point-strategy/)

- [Near Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

## References

- Davis et al., 2022, *Orbit Maintenance Burn Details for Spacecraft in a Near Rectilinear Halo Orbit*, AAS/AIAA Astrodynamics Specialist Conference; trade-off analysis of two-stage differential-correction x-axis crossing control with phase constraints
