---
title: Trajectory Correction Maneuver
description: A small velocity-increment maneuver applied during a transfer coast to remove launch insertion errors, maneuver execution errors, navigation errors, and dynamical modeling errors, pulling the actual trajectory back toward the nominal one so the spacecraft reaches the insertion point or rendezvous interface at the scheduled time.
keywords: Trajectory Correction Maneuver, TCM, trajectory correction maneuver, midcourse correction, Earth-Moon transfer, NRHO, rendezvous, Monte Carlo
author: 天疆说
date: 2026-11-04
lastUpdated: 2026-11-27
wechatShare:
  title: Trajectory Correction Maneuver
  desc: Small velocity-increment maneuvers during Earth-Moon transfers that correct launch, execution, navigation, and modeling errors, and how they differ from insertion maneuvers and stationkeeping.
  image: /logo.png
og:
  title: Trajectory Correction Maneuver Explained | Term Definition
  description: A small velocity-increment maneuver applied during a transfer coast to remove launch insertion errors, maneuver execution errors, navigation errors, and dynamical modeling errors, pulling the actual trajectory back toward the nominal one.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Trajectory Correction Maneuver Explained | Term Definition
  description: A small velocity-increment maneuver applied during a transfer coast to remove launch insertion errors, maneuver execution errors, navigation errors, and dynamical modeling errors.
  image: /logo.png
permalink: /en/glossary/orbits/tcm/
aliases:
  - TCM
  - 轨迹修正机动
  - trajectory correction maneuver
  - midcourse correction
  - 中途修正
  - 中途修正机动
  - 轨道修正机动
related:
  - ref: orbits/trans-lunar-injection
    relation: related
  - ref: orbits/nrho
    relation: related
  - ref: orbits/hoi
    relation: related
  - ref: dynamics/relative-guidance-control/station-keeping
    relation: related
  - ref: dynamics/numerical-methods/differential-correction
    relation: related
  - ref: navigation/predictor-corrector-guidance
    relation: related
  - ref: orbits/capstone
    relation: related
  - ref: dynamics/relative-guidance-control/station-keeping-point
    relation: related
  - ref: orbits/indirect-transfer
    relation: related
  - ref: orbits/ballistic-lunar-transfer
    relation: related
  - ref: orbits/earth-moon-transfer-orbit
    relation: related
  - ref: orbits/missed-thrust-event
    relation: related
---

# Trajectory Correction Maneuver

## Definition

A trajectory correction maneuver (TCM) is a small velocity-increment impulse applied by a spacecraft during a transfer or coast phase. Its correction magnitude is computed from the difference between the actual state after a navigation update and the nominal trajectory; it removes launch insertion errors, maneuver execution errors, navigation errors, and dynamical modeling errors so that the spacecraft reaches the target point at the scheduled time, or reaches the initial state of the insertion maneuver \cite{yinMidcourseCorrectionEarthmoon2023}. The same class of maneuver is also called a midcourse correction or midcourse correction maneuver in the literature.

A TCM is a class of maneuvers defined by function, not the name of one fixed maneuver. A transfer plan is defined by deterministic main maneuvers such as trans-lunar injection, perilune braking, and NRHO insertion. TCMs correct only the deviations accumulated after the main maneuvers and do not change the transfer plan itself. Earth-Moon transfer arcs are sensitive to initial conditions, so direct Earth-Moon transfers, weak stability boundary transfers, and lunar gravity-assist transfers all need TCMs arranged along the way \cite{yinMidcourseCorrectionEarthmoon2023}.

## Where Errors Come From

Deviations that TCMs remove have four sources.

- Launch insertion errors. When the launch vehicle places the spacecraft onto the transfer orbit, the actual position and velocity deviate from their design values, and errors in velocity direction and magnitude amplify along the transfer arc. CAPSTONE's first correction was explicitly used to clear launch errors \cite{agasidCapstoneMissionOverview2023}.
- Maneuver execution errors. The main engine's thrust magnitude, thrust direction, and burn duration have errors, so the actual velocity increment differs from the commanded value \cite{gellerRobustCislunarTrajectory}.
- Navigation errors. State estimates from ground tracking and control or onboard autonomous navigation contain errors, so the inputs to the TCM calculation are themselves imprecise \cite{gellerRobustCislunarTrajectory}.
- Dynamical modeling errors. Truncation and parameter errors in modeling perturbations such as solar gravity, solar radiation pressure, and lunar nonspherical gravity separate the predicted trajectory from the true one \cite{gellerRobustCislunarTrajectory}.

Geller et al. place these error sources in one robust optimization framework and jointly optimize TCM locations and optical navigation scheduling to minimize the dispersion of total velocity increments \cite{gellerRobustCislunarTrajectory}. Parrish et al. perform Monte Carlo analysis of maneuver placement, tracking cadence, and statistical velocity-increment requirements for a [Ballistic Lunar Transfer (BLT)](/en/glossary/orbits/ballistic-lunar-transfer/) to NRHO, giving correction budgets under different navigation state errors \cite{parrishBallisticLunarTransfers2020}. Both works show that TCM design variables include not just a single velocity increment but also the day on which to correct and how often to track.

## Typical Timing

The TCM timeline is determined jointly by navigation convergence and target-point constraints. The usual sequence is to wait after launch insertion for the tracking arc to determine the state, then perform the first correction, place midcourse corrections at navigation-update intervals, and finally compress the remaining error within the tolerance of the insertion or rendezvous interface.

CAPSTONE's [BLT transfer](/en/glossary/orbits/ballistic-lunar-transfer/) provides a complete example; the timing and published velocity increments of each maneuver are as follows \cite{agasidCapstoneMissionOverview2023}.

| Maneuver | Purpose | Timing | Velocity increment |
| :--- | :--- | :--- | ---: |
| TCM-1 | Clear launch errors | July 6, July 11 | 22 m/s combined for the two |
| TCM-2 | Expand the launch window | July 25 | 40 m/s |
| TCM-3 | Clear sensitive residuals left by TCM-2 | 60 days before insertion | Not listed separately |
| TCM-4 | Target the NRHO insertion state | 40 days before insertion | Not listed separately |
| TCM-5 | Target the NRHO insertion state | 10 days before insertion | Not listed separately |
| TCM-6 | Target the NRHO insertion state | 5 days before insertion | Not listed separately |

This timeline reflects two constraints. The first correction must wait for the tracking arc to converge and cannot be performed immediately after insertion. Final corrections are scheduled backward from the target point and must leave time for execution and confirmation; CAPSTONE placed its last correction 5 days before insertion \cite{agasidCapstoneMissionOverview2023}.

Short transfers compress the same timeline to a few days. In an [indirect transfer](/en/glossary/orbits/indirect-transfer/), after a Powered Lunar Swing-By (PLSB) at perilune there is only about one day until NRHO insertion, so the TCM must fall within this window to pull the spacecraft back to the nominal insertion point. The shorter the window, the more the correction depends on orbit determination shortly after insertion, and longer intervals rapidly increase the required velocity increment \cite{kikuchiOffNominalTrajectoryDesign2024}.

## Typical Magnitudes

A TCM is a correction and is usually significantly smaller than a main maneuver. CAPSTONE's main transfer-phase TCMs were 22 m/s and 40 m/s, compared with 120 m/s for NRHO insertion, 40 m/s for 18 months of stationkeeping, and 5 m/s for disposal \cite{agasidCapstoneMissionOverview2023}. A single correction is of the same order as a multi-year maintenance budget and smaller than the main insertion maneuver.

Magnitudes grow with errors. When a main maneuver delivers only part of its nominal value, the TCM must supply the missing velocity increment. In a case where PLSB delivered only 70% of its nominal value, the TCM needed to recover the trajectory was about 200 m/s, already close to the magnitude of an insertion maneuver \cite{kikuchiOffNominalTrajectoryDesign2024}. This is a fault-recovery boundary case and should not be used as a nominal TCM budget.

## How It Is Computed

TCM velocity increments are usually found by shooting or linear covariance methods. Let the state deviation at the correction epoch be $\delta\mathbf{x}_k$, the state transition matrix be $\boldsymbol{\Phi}(t_f,t_k)$, and the influence matrix mapping velocity increment to terminal position deviation be $\mathbf{B}$. Without a correction, the terminal position deviation is

$$
\delta\mathbf{r}_f=\begin{bmatrix}\mathbf{I}&\mathbf{0}\end{bmatrix}\boldsymbol{\Phi}(t_f,t_k)\delta\mathbf{x}_k
$$

Setting the corrected terminal position deviation to zero and solving with the pseudoinverse gives

$$
\Delta\mathbf{v}_k=-\mathbf{B}^{+}\delta\mathbf{r}_f
$$

$\mathbf{B}$ is the sensitivity matrix of terminal position to correction velocity increment, with dimensions $3\times3$; the pseudoinverse gives a minimum-norm solution when the matrix is singular. This is the standard use of [differential correction and shooting methods](/en/glossary/dynamics/numerical-methods/differential-correction/) \cite{valladoFundamentalsAstrodynamicsApplications2022}. Yin et al. use higher-order state transition tensors to give a semi-analytical formula for Earth-Moon transfer TCMs, extending linearization from first order to higher order, and then verify it with Monte Carlo \cite{yinMidcourseCorrectionEarthmoon2023}. When errors are large or correction intervals are long, linearization loses accuracy, and actual missions must verify with numerical shooting or sequence optimization.

The correction epoch itself is a design variable. Correcting too early bakes navigation error into the velocity increment, while correcting too late requires a larger velocity increment to recover the drift; Geller et al. therefore optimize TCM locations together with optical navigation observation epochs \cite{gellerRobustCislunarTrajectory}.

## Difference from Insertion Maneuvers and Stationkeeping

All three are expressed as velocity increments, but they serve different purposes.

NRHO insertion is a deterministic main maneuver that brings the spacecraft from the transfer trajectory into the target orbit. In a comparison of transfer schemes for the HTV-X resupply mission, indirect-transfer NRHO insertion is about 240 m/s and the perilune rendezvous method about 55 m/s \cite{kikuchiComparisonTransferTrajectory2024}. TCMs target the initial state of this maneuver; they do not replace it in performing insertion. CAPSTONE's TCM-4 through TCM-6 are all labeled as targeting NRHO insertion, while insertion itself is still performed by the 120 m/s NRHO insertion maneuver \cite{agasidCapstoneMissionOverview2023}.

[Stationkeeping](/en/glossary/dynamics/relative-guidance-control/station-keeping/) begins only after insertion and is applied repeatedly at periodic intervals to counter drift on unstable orbits. CAPSTONE's 18-month maintenance budget was 40 m/s \cite{agasidCapstoneMissionOverview2023}. A TCM occurs during the transfer phase and aims at a one-time arrival. Stationkeeping occurs during the mission operations phase and aims at long-term maintenance near the nominal orbit. Confusing TCMs with stationkeeping obscures the error-correction cost of the transfer phase.

In DRO stationkeeping, Huang et al. call the correction maneuver at a maintenance point a trajectory correction maneuver because its role is likewise to cancel trajectory deviations \cite{huangRobustIntelligentGuidance2026}. Judging which class a maneuver belongs to depends on the mission phase and objective, not the name. During transfer, targeting insertion or a rendezvous interface means a TCM; after insertion, periodic maintenance of the nominal orbit means a stationkeeping maneuver.

## Engineering Key Points

- The correction epoch must wait for navigation convergence. Correcting immediately after insertion bakes tracking and control error into the velocity increment; typically several hours to several days of tracking arc are needed \cite{gellerRobustCislunarTrajectory}.
- Time must be left between the final correction and insertion for execution and confirmation. CAPSTONE placed its final correction 5 days before insertion \cite{agasidCapstoneMissionOverview2023}.
- TCM budgets are statistical, not a single nominal value. Monte Carlo propagates launch insertion errors, execution errors, and navigation errors together, and takes the statistical upper bound as the budget \cite{parrishBallisticLunarTransfers2020,yinMidcourseCorrectionEarthmoon2023}.
- Correction capability must cover fault-recovery boundary cases, but nominal and fault budgets must be listed separately. When PLSB delivers only 70%, about 200 m/s of supplemental correction is needed; such values cannot be amortized into the nominal TCM of every mission \cite{kikuchiOffNominalTrajectoryDesign2024}.

## Role in Gateway Resupply Missions

For HTV-X logistics resupply to Gateway, Nakamura et al. designed the Earth-to-NRHO transfer, rendezvous, and close-proximity operations in NRHO, ran Monte Carlo over all phases, identified the effects of navigation and control errors, evaluated fuel consumption, safety, and operational feasibility, and derived guidance, navigation, and control requirements for NRHO rendezvous \cite{nakamuraRendezvousTrajectoryDesign2023}. Along this mission chain, transfer-phase TCMs compress launch and midcourse navigation errors into a range acceptable at the rendezvous interface, and terminal guidance in the rendezvous phase then handles the relative state. The two error budgets are computed separately and cannot substitute for each other.

## Applicability Boundaries

- Linear correction formulas hold only near the nominal trajectory. When launch errors are very large or a main maneuver fails, linearized predictions become inaccurate, and the trajectory must be redesigned rather than forced back by increasing the TCM \cite{kikuchiOffNominalTrajectoryDesign2024}.
- The TCM feasible domain is limited by the propulsion system's minimum impulse and the tracking arc. The smaller the velocity increment, the larger the fraction of execution error in the total.
- TCM budgets are tied to the navigation plan. Tracking interval, measurement accuracy, and optical navigation availability all change the required velocity increment, and the budget must be recomputed after changing the navigation plan \cite{parrishBallisticLunarTransfers2020,gellerRobustCislunarTrajectory}.

## Related Concepts

- [Indirect Transfer](/en/glossary/orbits/indirect-transfer/)
- [Trans-Lunar Injection (TLI)](/en/glossary/orbits/trans-lunar-injection/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Halo Orbit Insertion (HOI)](/en/glossary/orbits/hoi/)
- [Station-Keeping / Orbit Maintenance](/en/glossary/dynamics/relative-guidance-control/station-keeping/)
- [Differential Correction and Shooting Methods](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Predictor-Corrector Guidance](/en/glossary/navigation/predictor-corrector-guidance/)
- [CAPSTONE Mission](/en/glossary/orbits/capstone/)
- [Station-Keeping Point](/en/glossary/dynamics/relative-guidance-control/station-keeping-point/)
- [Ballistic Lunar Transfer](/en/glossary/orbits/ballistic-lunar-transfer/)
- [Earth-Moon Transfer Orbit](/en/glossary/orbits/earth-moon-transfer-orbit/)
- [Missed Thrust Event (MTE)](/en/glossary/orbits/missed-thrust-event/): a fault-recovery case in which remaining propulsion capability corrects the deviation after the event
