---
title: Sliding Mode Control and Optimal Sliding Mode Control (OSMC)
description: 'Sliding mode control (SMC) makes a closed-loop system invariant to matched uncertainties and external disturbances by designing a hypersurface (sliding surface) on which the state slides after reaching it. Optimal sliding mode control (OSMC) embeds LQR feedback gains in an integral sliding surface so that the sliding phase is optimal for a preset quadratic index, and then compensates disturbances with a discontinuous switching term. This entry presents the mathematical structure of SMC (equivalent control plus switching term, Lyapunov stability, chattering), the design of integral sliding surfaces, how LQR and SMC are coupled in OSMC, and engineering values for cislunar libration-point orbit keeping (k matched to disturbance magnitude, Q=10I, R=I).'
keywords: sliding mode control, SMC, optimal sliding mode control, OSMC, integral sliding surface, equivalent control, chattering, Lyapunov stability, libration point orbit keeping
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Sliding Mode Control and Optimal Sliding Mode Control (OSMC)
  desc: 'Sliding surfaces, equivalent control, and switching terms of SMC. OSMC embeds LQR in an integral sliding surface for an optimal and robust sliding phase.'
  image: /logo.png
og:
  title: Sliding Mode Control and Optimal Sliding Mode Control Explained | Term Definition
  description: 'Sliding mode control (SMC) makes the closed loop invariant to matched disturbances by designing a sliding surface. Optimal sliding mode control (OSMC) embeds LQR gains in an integral sliding surface so that the sliding phase is optimal and robust. This entry covers the mathematical structure of SMC, integral sliding surfaces, OSMC engineering values, and libration-point orbit keeping applications.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Sliding Mode Control and Optimal Sliding Mode Control Explained | Term Definition
  description: 'Sliding mode control (SMC) makes the closed loop invariant to matched disturbances by designing a sliding surface. Optimal sliding mode control (OSMC) embeds LQR gains in an integral sliding surface so that the sliding phase is optimal and robust. This entry covers the mathematical structure of SMC, integral sliding surfaces, OSMC engineering values, and libration-point orbit keeping applications.'
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/osmc/
---

# Sliding Mode Control and Optimal Sliding Mode Control (OSMC)

## Definition

Sliding mode control (Sliding Mode Control, SMC) is a class of variable-structure control methods: a low-dimensional manifold, the sliding surface $s(\boldsymbol{x},t)=0$, is designed in state space; the control law takes different structures in different regions and forces the system state to reach the sliding surface in finite time and slide along it. Once in the sliding phase, the closed-loop behavior is determined by the sliding surface equation and is invariant to model uncertainties and external disturbances that satisfy the matching condition, see Utkin 1977 and Slotine and Li 1991\cite{capelloSlidingmodeControlStrategies2017,utkinVariableStructureSystems1977,slotineAppliedNonlinearControl1991}.

Optimal sliding mode control (Optimal Sliding Mode Control, OSMC) embeds the feedback gain of [LQR](/en/glossary/dynamics/optimal-control/linear-quadratic-optimal-control/) into the sliding surface so that the sliding phase is optimal for a preset quadratic index, while retaining a discontinuous switching term to compensate disturbances. In this way it combines the optimality of LQR with the robustness of SMC\cite{zhangContinuousthrustStationkeepingCislunar2022}, see Utkin and Shi 1996.

## Mathematical Structure of SMC

Consider the uncertain system $\dot{\boldsymbol{x}} = \boldsymbol{A}\boldsymbol{x} + \boldsymbol{B}(\boldsymbol{u} + \boldsymbol{d})$, where $\boldsymbol{d}$ is a bounded matched disturbance $\|\boldsymbol{d}\|_\infty \le \bar d$. The control law consists of two parts

$$
\boldsymbol{u} = \boldsymbol{u}_{eq} + \boldsymbol{u}_{sw}.
$$

- Equivalent control $\boldsymbol{u}_{eq}$: the continuous control obtained by setting $\dot{s}=0$, describing the nominal dynamics of the sliding phase.
- Switching control $\boldsymbol{u}_{sw}$: typically of the form $-(\boldsymbol{G}\boldsymbol{B})^{-1}\boldsymbol{k}\,\mathrm{sgn}(\boldsymbol{s})$, used to maintain $\dot{s}\,s<0$ under disturbances.

Take the Lyapunov function $V=\tfrac{1}{2}\boldsymbol{s}^T\boldsymbol{s}$; then $\dot V = \boldsymbol{s}^T[-\boldsymbol{k}\,\mathrm{sgn}(\boldsymbol{s}) + \boldsymbol{G}\boldsymbol{d}]$. When $k_i > \bar d_i$ is chosen, $\dot V<0$ and the reaching condition holds, see Utkin 1977.

Chattering. The sign function $\mathrm{sgn}(\cdot)$ oscillates at high frequency on the switching surface and excites unmodeled dynamics. Common mitigation methods include boundary layers (replacing $\mathrm{sgn}$ with $\mathrm{sat}(s/\varepsilon)$), second-order/higher-order sliding modes (such as super-twisting), and dynamic sliding surfaces.

## Integral Sliding Surface

An integral sliding surface adds the integral of the state deviation to the conventional state deviation term, so that the sliding surface contains accumulated deviation information from the initial time and eliminates steady-state error. Its general form is

$$
\boldsymbol{s}(\boldsymbol{x},t) = \boldsymbol{G}\big[\boldsymbol{x}(t) - \boldsymbol{x}(0)\big] - \boldsymbol{G}\int_{0}^{t}\!\big[\boldsymbol{A}-\boldsymbol{B}\boldsymbol{R}^{-1}\boldsymbol{B}^T\boldsymbol{P}\big]\boldsymbol{x}(\tau)\,d\tau,
$$

where $\boldsymbol{P}$ satisfies the Riccati equation. Because $\boldsymbol{s}(\boldsymbol{x}_0,0)=0$, the state lies on the sliding surface from the initial time, eliminating the reaching phase, see Utkin and Shi 1996\cite{utkinIntegralSlidingMode2002}. Substituting $\dot{\boldsymbol{s}}=0$ yields the equivalent control $\boldsymbol{u}_{eq}^* = -\boldsymbol{R}^{-1}\boldsymbol{B}^T\boldsymbol{P}\boldsymbol{x}$, which is exactly the optimal LQR feedback law; therefore the sliding phase is optimal for the preset quadratic index.

## Engineering Values of OSMC and Libration-Point Station-Keeping

Cislunar libration-point orbit keeping (DRO, halo, NRHO) is a typical application scenario of OSMC. This study adopts $\boldsymbol{G}=\boldsymbol{B}^T=[\,\boldsymbol{0}_{3\times3}\ \ \boldsymbol{I}_{3\times3}\,]$ (ensuring $\boldsymbol{G}\boldsymbol{B}$ is nonsingular), takes the weight matrices $\boldsymbol{Q}=10\boldsymbol{I}_{6}$ and $\boldsymbol{R}=\boldsymbol{I}_3$, and configures the switching gains according to disturbance magnitude:

| Disturbance source | Nondimensional magnitude | Switching gain $\boldsymbol{k}$ |
| --- | --- | --- |
| Jupiter gravity (weak disturbance) | $\sim 10^{-7}$ | $2\times10^{-7}\boldsymbol{I}_3$ |
| Solar radiation pressure SRP (strong disturbance) | $\sim 10^{-4}$ | $2\times10^{-4}\boldsymbol{I}_3$ |

Numerical simulation shows that OSMC performs comparably to LQR when only insertion error is present. When a strong disturbance at the SRP level exists, the LQR position deviation no longer converges to zero, whereas OSMC still returns near the nominal orbit in a short time, demonstrating its robustness advantage. Under more realistic constraints (navigation error 1 km / 1 cm/s, propulsion error 2%, navigation interval 2 days, thrust upper bound $5\times10^{-4}$ m/s²), OSMC achieves a 99% success rate on the 9:2 NRHO, with an annual correction of about 26 m/s.

## Design Points

- $k$ must be strictly greater than the disturbance upper bound. When $k_i \le \bar d_i$, the reaching condition fails. However, too large a $k$ aggravates chattering and increases fuel consumption. In OSMC practice, $k$ is configured according to the disturbance magnitude (as in the table above), unlike fixed LQR gains.
- Chattering and sampling/actuation frequency. The boundary layer thickness $\varepsilon$ should match the actuator time constant and the control period. Too small has no smoothing effect; too large is equivalent to losing the sliding mode characteristics.
- Matching condition restriction. SMC invariance is valid only for $\boldsymbol{d}$ lying in the column space of $\boldsymbol{B}$ (i.e., matched disturbances). Unmatched disturbances require higher-order sliding modes or adaptive gains.
- Discrete-time implementation. When the control period is large (such as 2 days on the NRHO), the reaching condition for discrete sliding mode must be rederived, see Drakunov and Utkin 1989\cite{drakunovDISCRETETIMESLIDINGMODES1990}; the sign function should be implemented as the discrete equivalent of $\mathrm{sgn}$.

## Related Concepts

- [Linear Quadratic Optimal Control and the Riccati Equation (LQR)](/en/glossary/dynamics/optimal-control/linear-quadratic-optimal-control/)
- [Co-state Variables](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Pontryagin Minimum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
