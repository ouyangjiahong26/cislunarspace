---
title: LQR and Riccati Equation
description: The linear quadratic regulator (LQR) is the closed-form optimal feedback control solution for a linear system under a quadratic performance index, with its gain obtained by solving a matrix Riccati equation (differential or algebraic form). This entry systematically introduces the mathematical structure of LQR, the finite/infinite-horizon forms of the Riccati equation, and experience in selecting weight matrices, and covers its engineering practice in libration-point orbit stationkeeping (typically Q=10I, R=I), its connections to output regulation (Francis-Byrnes-Isidori equations) and suboptimal control (SDRE, mediation factor), and ZEM/ZEV guidance as the analytical LQR solution for a double-integrator system.
keywords: linear quadratic optimal control, LQR, Riccati equation, matrix Riccati equation, suboptimal control, nonlinear regulation, ZEM/ZEV guidance, Francis-Byrnes-Isidori equation, SDRE, libration-point orbit stationkeeping
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-06
wechatShare:
  title: LQR and Riccati Equation
  desc: "Optimal feedback control of linear systems under a quadratic performance index: Riccati equations, weight matrix selection, output regulation, ZEM/ZEV guidance."
  image: /logo.png
og:
  title: LQR and Riccati Equation Explained | Term Definition
  description: The linear quadratic regulator (LQR) is the closed-form optimal feedback control solution for a linear system under a quadratic performance index, with its gain obtained by solving a matrix Riccati equation. This entry covers the mathematical structure of LQR, Riccati equations, weight matrix selection, output regulation, suboptimal control, and ZEM/ZEV guidance.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: LQR and Riccati Equation Explained | Term Definition
  description: The linear quadratic regulator (LQR) is the closed-form optimal feedback control solution for a linear system under a quadratic performance index, with its gain obtained by solving a matrix Riccati equation. This entry covers the mathematical structure of LQR, Riccati equations, weight matrix selection, output regulation, suboptimal control, and ZEM/ZEV guidance.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/linear-quadratic-optimal-control/
related:
  - ref: dynamics/libration-point-orbits/lbmpc
    relation: related
---

# LQR and Riccati Equation

## Definition

The linear quadratic regulator (LQR) is the closed-form optimal solution to the following problem: for the linear time-varying system $\dot{\boldsymbol{x}} = \boldsymbol{A}(t)\boldsymbol{x} + \boldsymbol{B}(t)\boldsymbol{u}$, find the state feedback control law $\boldsymbol{u}^* = -\boldsymbol{K}(t)\boldsymbol{x}$ such that the quadratic performance index

$$
J = \tfrac{1}{2}\boldsymbol{x}^T(t_f)\boldsymbol{S}_f\boldsymbol{x}(t_f) + \tfrac{1}{2}\int_{0}^{t_f}\!\left[\boldsymbol{x}^T\boldsymbol{Q}(t)\boldsymbol{x} + \boldsymbol{u}^T\boldsymbol{R}(t)\boldsymbol{u}\right]dt
$$

is minimized. Here $\boldsymbol{Q}\succeq 0$ is the state deviation weight, $\boldsymbol{R}\succ 0$ is the control cost weight, and $\boldsymbol{S}_f\succeq 0$ is the terminal weight. The core result of LQR is that the optimal feedback gain is uniquely determined by the solution of the matrix Riccati equation, see Kalman 1960 and Anderson and Moore 1990, thereby reducing a functional minimization problem to solving a matrix differential equation\cite{ContributionsTheoryOptimal2009,andersonOptimalControlLinear1990}.

## Two Forms of the Riccati Equation

Differential Riccati equation (finite-horizon LQR). Let $\boldsymbol{P}(t)$ be a symmetric matrix satisfying the terminal condition $\boldsymbol{P}(t_f) = \boldsymbol{S}_f$, and integrate backward in time

$$
-\dot{\boldsymbol{P}} = \boldsymbol{P}\boldsymbol{A} + \boldsymbol{A}^T\boldsymbol{P} - \boldsymbol{P}\boldsymbol{B}\boldsymbol{R}^{-1}\boldsymbol{B}^T\boldsymbol{P} + \boldsymbol{Q}。
$$

Then the optimal control is $\boldsymbol{u}^*(t) = -\boldsymbol{R}^{-1}\boldsymbol{B}^T\boldsymbol{P}(t)\boldsymbol{x}(t)$. The gain $\boldsymbol{K}(t) = \boldsymbol{R}^{-1}\boldsymbol{B}^T\boldsymbol{P}(t)$ generally depends explicitly on time; in engineering implementations it is often solved offline on the nominal trajectory and looked up online (for example, Floquet modal decomposition of a libration-point periodic orbit followed by LQR).

Algebraic Riccati equation (infinite-horizon LQR). When $(\boldsymbol{A},\boldsymbol{B})$ is stabilizable and $(\boldsymbol{Q}^{1/2},\boldsymbol{A})$ is detectable, let $t_f\to\infty$ and $\boldsymbol{Q},\boldsymbol{R}$ be constant matrices; $\boldsymbol{P}(t)$ converges to the steady-state solution $\boldsymbol{P}_\infty\succ 0$, satisfying

$$
\boldsymbol{P}\boldsymbol{A} + \boldsymbol{A}^T\boldsymbol{P} - \boldsymbol{P}\boldsymbol{B}\boldsymbol{R}^{-1}\boldsymbol{B}^T\boldsymbol{P} + \boldsymbol{Q} = \boldsymbol{0}，
$$

The gain $\boldsymbol{K} = \boldsymbol{R}^{-1}\boldsymbol{B}^T\boldsymbol{P}_\infty$ is a constant matrix, and the closed loop $\boldsymbol{A}-\boldsymbol{B}\boldsymbol{K}$ is asymptotically stable. This is the most commonly used form in attitude control and orbit stationkeeping.

## Weight Matrix Selection: Tracking Accuracy vs. Control Cost

The weight matrices $\boldsymbol{Q}, \boldsymbol{R}$ are the only subjective choice in LQR design and directly determine closed-loop performance. A large $\boldsymbol{Q}$ gives tight tracking and high energy consumption. A large $\boldsymbol{R}$ saves fuel at the cost of larger errors. In nondimensionalized CR3BP libration-point orbit stationkeeping, position deviations, velocity deviations, and control accelerations are of the same order; in a comparative study of DRO/Halo/NRHO, Zhang and Wang 2022 took $\boldsymbol{Q}=10\boldsymbol{I}_{6\times 6}$ and $\boldsymbol{R}=\boldsymbol{I}_{3\times 3}$ and obtained good tracking (annual correction 0.8–26 m/s, depending on differences in orbit stability indices)\cite{zhangContinuousthrustStationkeepingCislunar2022}. Because NRHO has a large velocity gradient near periapsis, the control input shows spikes near perilune, about two orders of magnitude higher than for DRO.

Common tuning methods for weight matrices include the Bryson method (first normalize the diagonal elements and then weight them uniformly), the iterative simulation method (first fix $\boldsymbol{R}$ and adjust the diagonal ratio of $\boldsymbol{Q}$), and the desired-configuration method based on closed-loop pole locations.

## Extension to Nonlinear Systems

LQR itself is optimal only for linear systems, but most scenarios in cislunar missions are nonlinear, so several approximate LQR usages have been developed:

Reference-trajectory linearized LQR. Expand the dynamics along the nominal orbit $\bar{\boldsymbol{x}}(t)$ (such as Halo or NRHO) as $\delta\dot{\boldsymbol{x}} = \boldsymbol{A}(t)\delta\boldsymbol{x} + \boldsymbol{B}\delta\boldsymbol{u}$, and design LQR feedback for the deviation system. This is the most common form of libration-point orbit stationkeeping; $\boldsymbol{A}(t)$ can be given by the state transition matrix ([STM](/en/glossary/dynamics/numerical-methods/variational-equations/)).

Suboptimal control and SDRE. Rewrite the nonlinear system in state-dependent linear form $\dot{\boldsymbol{x}} = \boldsymbol{A}(\boldsymbol{x})\boldsymbol{x} + \boldsymbol{B}(\boldsymbol{x})\boldsymbol{u}$, solve the algebraic Riccati equation instantaneously at each state point, and obtain a state-dependent Riccati gain. Such methods are often discussed together with the mediation factor in the Chinese literature to approximate the original nonlinear optimal solution. Their advantage is that no adjoint equation needs to be integrated; their disadvantages are the lack of a global optimality guarantee and a non-unique parameterization.

Nonlinear output regulation (Francis-Byrnes-Isidori equation). When both the reference signal and the disturbance can be generated by an exosystem (such as a quasi-halo orbit and periodic eccentricity disturbance), output regulation theory gives a feedback law that achieves tracking and disturbance rejection simultaneously; the key is to solve a set of structural equations called FBI equations, see Isidori and Byrnes 1990 and Di Giamberardino and Monaco 1996\cite{isidoriOutputRegulationNonlinear1990}. This method can be nested with LQR/SDRE in libration-point orbit stationkeeping, see Elobaid et al. 2022.

## ZEM/ZEV: Analytical LQR Solution for Double-Integrator Systems

Zero-Effort-Miss (ZEM) and Zero-Effort-Velocity (ZEV) guidance are the closed form of LQR for second-order systems. Consider the double-integrator dynamics $\ddot{\boldsymbol{r}} = \boldsymbol{u} + \boldsymbol{g}(\boldsymbol{r})$ and remaining flight time $t_{go}=t_f-t$, and define

$$
\boldsymbol{r}_{ZEM}(t) = \boldsymbol{r}(t) + \boldsymbol{v}(t)t_{go} + \int_{t}^{t_f}\!(t_f-\tau)\boldsymbol{g}(\boldsymbol{r}(\tau))\,d\tau,\quad \boldsymbol{v}_{ZEV}(t) = \boldsymbol{v}(t) + \int_{t}^{t_f}\!\boldsymbol{g}(\boldsymbol{r}(\tau))\,d\tau。
$$

For a uniform gravitational field $\boldsymbol{g}$, the closed-form LQR solution minimizing $\int\!\|\boldsymbol{u}\|^2 dt$ gives the classical gain $\boldsymbol{u}^* = \frac{6}{t_{go}^2}(\boldsymbol{r}_{ZEM}) - \frac{2}{t_{go}}(\boldsymbol{v}_{ZEV})$, that is, $K_R=6$, $K_V=-2$. The generalized ZEM/ZEV algorithm replaces these two constant gains with time-varying gains $K_R(t), K_V(t)$ so as to remain near-optimal in non-uniform gravitational fields (such as lunar powered descent and CR3BP transfers)\cite{scorsoglioRelativeMotionGuidance2023}, see also Ebrahimi et al. 2008\cite{ebrahimiOptimalSlidingmodeGuidance2008}. ZEM/ZEV is widely used for lunar powered descent and NRHO rendezvous.

## Application Points

- Numerical implementation. The Riccati equation is symmetric, so only the upper triangle needs to be propagated. The steady-state solution can be obtained with `scipy.linalg.solve_continuous_are` or a dedicated Schur method, see Arnold 1984.
- Robustness margin. LQR has at least a 60° phase margin and a $[1/2, \infty)$ gain margin, see Safonov and Athans 1977; this property keeps it usable under model uncertainty\cite{safonovGainPhaseMargin1977}. However, when actual disturbances reach the SRP level (nondimensional $\sim 10^{-4}$), standard LQR cannot converge stably and must be switched to a robust framework (such as [Optimal Sliding Mode Control](/en/glossary/dynamics/optimal-control/osmc/)).
- Do not overuse it. LQR is valid only in a small neighborhood of the nominal trajectory; large deviations (such as an insertion error of 100 km) require replanning rather than feedback.

## Related Concepts

- [Co-state Variables](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Pontryagin Minimum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [Optimal Sliding Mode Control (OSMC)](/en/glossary/dynamics/optimal-control/osmc/)
- [Hybrid Differential Dynamic Programming (HDDP)](/en/glossary/dynamics/optimal-control/hddp/)
- [Variational Equations](/en/glossary/dynamics/numerical-methods/variational-equations/)
- [Lyapunov-Based Model Predictive Control](/en/glossary/dynamics/libration-point-orbits/lbmpc/)

## References

- Elobaid, M., et al., 2022, bibliographic details to be completed
