---
title: Predictor-Corrector Guidance
description: 'A closed-loop guidance strategy: in each guidance cycle, the current state and dynamical model are used to predict the terminal state or terminal deviation, then the maneuver or control is corrected according to the difference between the predicted value and the desired value so that the terminal deviation converges. It is contrasted with trajectory-tracking guidance, which follows a prescribed nominal trajectory.'
keywords: predictor-corrector guidance, predictor–corrector guidance, closed-loop guidance, terminal constraint, trajectory-tracking guidance, orbit maintenance, DRO
author: 天疆说
date: 2026-10-23
lastUpdated: 2026-11-05
wechatShare:
  title: Predictor-Corrector Guidance
  desc: A one-stop resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Predictor-Corrector Guidance Explained | Term Definition
  description: A closed-loop guidance strategy that predicts the terminal state and corrects the maneuver in each guidance cycle, contrasted with trajectory-tracking guidance.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Predictor-Corrector Guidance Explained | Term Definition
  description: A closed-loop guidance strategy that predicts the terminal state and corrects the maneuver in each guidance cycle, contrasted with trajectory-tracking guidance.
  image: /logo.png
permalink: /en/glossary/navigation/predictor-corrector-guidance/
aliases:
  - Predictor-Corrector Guidance
  - predictor–corrector guidance
  - predictor corrector guidance
  - 预测校正制导
  - 预测-校正制导方法
  - predictor-corrector guidance method
related:
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: dynamics/relative-guidance-control/station-keeping
    relation: related
  - ref: dynamics/libration-point-orbits/lyapunov-exponent
    relation: related
  - ref: navigation/iterative-guidance
    relation: related
  - ref: dynamics/relative-guidance-control/lambert-guidance-routine
    relation: related
  - ref: navigation/lyapunov-optimal-feedback-guidance
    relation: related
  - ref: dynamics/numerical-methods/adams-cowell-integrator
    relation: related
  - ref: dynamics/numerical-methods/continuation
    relation: related
  - ref: dynamics/numerical-methods/homotopy-method
    relation: related
  - ref: orbits/tcm
    relation: related
---

# Predictor-Corrector Guidance

## Definition

Predictor-corrector guidance is a class of closed-loop guidance strategies. In each guidance cycle, the current state and dynamical model predict the terminal state or terminal deviation, and the maneuver or control is then corrected according to the difference between the predicted value and the desired value so that the terminal deviation converges. The terminal target remains fixed, while the flight trajectory is updated from cycle to cycle \cite{huangRobustIntelligentGuidance2026}. It forms a pair of typical strategies with trajectory-tracking guidance: the latter follows a prescribed nominal trajectory, while the former recomputes the trajectory each cycle \cite{huangRobustIntelligentGuidance2026,chaiReviewAdvancedGuidance2021}.

## Prediction and Correction

The prediction step propagates the current state, the current control guess, and the dynamical model together to the terminal time to obtain the terminal state or terminal constraint residual. The propagation model can be two-body, three-body, or high-fidelity ephemeris; the control can be impulsive, continuous thrust, or aerodynamic. In DRO orbit maintenance in cislunar space, the guidance system makes a short-term prediction of the space station trajectory from the current state and dynamical model, the navigation system provides the actual trajectory, and the difference between them is used to correct the uncertainty in dynamical parameters \cite{huangRobustIntelligentGuidance2026}.

The correction step adjusts the control according to the predicted residual. Taking a single impulse as an example, let the terminal constraint be $\mathbf{c}(\Delta\mathbf{v})=0$ and the current guess be $\Delta\mathbf{v}_k$; the simplest correction uses Newton iteration

$$
\Delta\mathbf{v}_{k+1}=\Delta\mathbf{v}_k-\left[\frac{\partial \mathbf{c}}{\partial \Delta\mathbf{v}}\right]^{-1}\mathbf{c}(\Delta\mathbf{v}_k),
$$

where the sensitivity matrix is obtained by finite differences or the state transition matrix \cite{battinIntroductionMathematicsMethods1999}. In actual missions, the correction can be replaced by shooting, sequential optimization, or learned models. In DRO orbit maintenance, Huang et al. 2026 placed the correction in a dual-loop framework: the inner loop uses reinforcement learning to fit the uncertainty in dynamical parameters, and the outer loop takes a robust holding point as the periodic target and optimizes trajectory correction maneuvers \cite{huangRobustIntelligentGuidance2026}.

## Difference from Trajectory-Tracking Guidance

Trajectory-tracking guidance is given a nominal trajectory before flight and pulls the actual trajectory back to the nominal trajectory through multiple maneuvers during flight; it applies to missions such as planetary landing and Halo orbit tracking. Predictor-corrector guidance fixes only the terminal target, and the trajectory itself is updated each cycle, so the desired state can be reached with fewer maneuvers \cite{huangRobustIntelligentGuidance2026}. The cost is that accuracy depends more on initial state error and long-term trajectory prediction error, and model error enters the prediction step directly \cite{huangRobustIntelligentGuidance2026}. The boundary between the two is not absolute; the difference lies in whether the terminal constraint or the whole nominal trajectory is fixed.

## Difference from Iterative Guidance

Iterative guidance repeatedly solves an optimal control problem during flight and approaches the optimal solution by updating costate estimates; see [Iterative Guidance](/en/glossary/navigation/iterative-guidance/). The core of predictor-corrector guidance is predicting the terminal state and correcting the maneuver according to the residual; it does not require solving an optimal control problem every cycle. The two can appear together in one system, with the division of labor depending on the mission design. Treating them as synonyms would obscure this difference.

## Conceptual Distinctions: Three Kinds of Predictor-Corrector

The same term appears in three contexts, with different objects, and they must not be conflated.

- Numerical integration: multistep methods use a predictor formula to give an initial estimate and then a corrector formula to refine it; see [Adams-Cowell Integrator](/en/glossary/dynamics/numerical-methods/adams-cowell-integrator/). Here the predicted and corrected objects are the state and derivative values of the differential equation.
- Continuation and homotopy: path following first takes a step by tangential prediction and then returns to the solution curve by Newton correction; see [Numerical Continuation](/en/glossary/dynamics/numerical-methods/continuation/) and [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/). Here the predicted and corrected object is a point on the solution curve.
- Guidance: the predicted and corrected objects are the terminal state and the maneuver; this entry discusses only this kind.

The three share the structure of predicting first and correcting second, but the prediction object, correction object, and convergence criterion differ. When searching or writing on this site, do not treat them as the same concept just because "predictor-corrector" appears.

## Cislunar Application: DRO Orbit Maintenance

DRO is a class of retrograde periodic orbits around the Moon with good stability, suitable for deploying cislunar space stations \cite{huangRobustIntelligentGuidance2026}. Navigation errors, control errors, and dynamical parameter uncertainty cause the actual trajectory to drift from the nominal DRO, requiring orbit maintenance \cite{foltaEarthMoonLibration2014}. DRO orbit maintenance can be viewed as a guidance process that corrects the actual trajectory from the initial state toward the desired state, and predictor-corrector guidance is one class of such strategies \cite{huangRobustIntelligentGuidance2026}.

Huang et al. 2026 studied holding points for a 2:1 resonant DRO under the elliptic restricted three-body problem, using the [Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/lyapunov-exponent/) to select robust holding points insensitive to initial position and velocity errors, and then constructed a dual-loop predictor-corrector guidance framework with that holding point as the periodic target. The inner loop uses reinforcement learning to identify and fit the uncertainty in dynamical parameters, and the outer loop optimizes trajectory correction maneuvers. In the example, the holding-point segment is about 16,359 s, and a trajectory with an initial position error of 10 km and an initial velocity error of about 11.7 mm/s can converge to the holding point \cite{huangRobustIntelligentGuidance2026}. This example illustrates the value of predictor-corrector guidance in cislunar space: the terminal target is clear, the trajectory can be adjusted as navigation and the model are updated, and it is suitable for long-term on-orbit maintenance.

## Other Applications

Predictor-corrector guidance is not limited to cislunar space. In high-speed flight vehicle research, DDPG-based predictor-corrector guidance laws have been studied \cite{WangXiaoWeiJiYuDDPGDeGaoSuFeiXingQiYuCeXiaoZhengZhiDaoLuSheJi2024}. Ballistic interception combines [Zero-Effort-Miss (ZEM)](/en/glossary/dynamics/optimal-control/linear-quadratic-optimal-control/) with a predictor-corrector step, using the correction step to correct the interception trajectory \cite{jungCompositeZeroEffortMiss2024}. These applications use different dynamics and control means, but share the feature of re-predicting and correcting in every guidance cycle.

## Limitations and Engineering Constraints

There are two main limitations. First, prediction accuracy is affected by initial state error and long-term trajectory prediction error; long-arc prediction in cislunar space accumulates error, and unstable orbits amplify initial deviations, so the prediction horizon and target point must be traded off \cite{huangRobustIntelligentGuidance2026}. Second, the correction step requires real-time computation; the finer the model, the greater the onboard computing burden. Whether to adopt predictor-corrector guidance depends on the mission's trade-off among maneuver count, model accuracy, and computing power; it cannot simply be said to be superior to trajectory-tracking guidance.

## Related Concepts

- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Station-Keeping](/en/glossary/dynamics/relative-guidance-control/station-keeping/)
- [Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/lyapunov-exponent/)
- [Iterative Guidance](/en/glossary/navigation/iterative-guidance/)
- [Lambert Guidance Routine](/en/glossary/dynamics/relative-guidance-control/lambert-guidance-routine/)
- [Lyapunov Optimal Feedback Guidance](/en/glossary/navigation/lyapunov-optimal-feedback-guidance/)
- [Adams-Cowell Integrator](/en/glossary/dynamics/numerical-methods/adams-cowell-integrator/)
- [Numerical Continuation](/en/glossary/dynamics/numerical-methods/continuation/)
- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/)
- [Trajectory Correction Maneuver](/en/glossary/orbits/tcm/)
