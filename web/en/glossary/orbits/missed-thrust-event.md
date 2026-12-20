---
title: Missed Thrust Event (MTE)
description: An event in low-thrust missions in which a planned thrust arc is not executed as scheduled, including complete failure to fire and premature shutdown after ignition. The spacecraft loses the velocity increment corresponding to that arc and deviates from the reference trajectory. The entry covers causes, deviation propagation, measures of recovery margin, trajectory design and control countermeasures, and engineering context in cislunar low-thrust transfer and Gateway NRHO insertion.
keywords: missed thrust event, Missed Thrust Event, MTE, missed thrust, thrust failure, thrust interruption, low-thrust trajectory, recovery margin, missed thrust recovery margin, Missed Thrust Recovery Margin, MTRM, cislunar transfer, NRHO insertion, electric propulsion
aliases:
  - Missed Thrust Event
  - missed thrust event
  - Missed Thrust
  - missed thrust
  - MTE
  - 漏推力事件
  - 推力失效事件
  - 推力中断
author: 天疆说
date: 2026-11-27
lastUpdated: 2026-11-27
wechatShare:
  title: Missed Thrust Event (MTE)
  desc: Events in which a thrust arc is not executed as planned in low-thrust missions, plus recovery margin and design countermeasures.
  image: /logo.png
og:
  title: Missed Thrust Event (MTE) Explained | Term Definition
  description: An event in low-thrust missions in which a planned thrust arc is not executed as scheduled, covering causes, deviation propagation, recovery margin, and trajectory design countermeasures.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Missed Thrust Event (MTE) Explained | Term Definition
  description: An event in which a thrust arc is not executed as planned in low-thrust missions, covering causes, deviation propagation, recovery margin, and trajectory design countermeasures.
  image: /logo.png
permalink: /en/glossary/orbits/missed-thrust-event/
related:
  - ref: orbits/low-thrust-trajectory
    relation: related
  - ref: orbits/nrho
    relation: related
  - ref: orbits/tcm
    relation: related
  - ref: dynamics/perturbation-models/forced-coast
    relation: related
---

# Missed Thrust Event (MTE)

## Definition

A missed thrust event (MTE) refers to a planned thrust arc in a low-thrust mission that is not executed as scheduled, including complete failure to fire and premature shutdown after ignition. The spacecraft therefore loses the planned velocity increment of that arc and flies a path different from the reference trajectory \cite{mccartyMissedThrustAnalysis2021,venigallaLowthrustTrajectoryOptimization2021}. The entry's aliases cover both "missed thrust event" and "thrust failure event" in Chinese usage.

An MTE is a discrete event, not a continuous thrust deviation. Thruster performance degradation manifests as thrust magnitude below the rated value, whereas an MTE is a complete absence or truncation of thrust over an arc. Low-thrust transfer arcs usually last from days to weeks, so losing an arc means a considerable velocity increment loss; the later the event occurs, the fewer remaining arcs are available for compensation.

## Causes

In engineering practice, MTE sources fall into three categories.

- Thruster failure or unintended shutdown, such as ignition failure, discharge interruption, or valve or propellant supply anomalies.
- Command and autonomy segments failing to execute planned thrust, such as uplinked commands not arriving, onboard timing errors, or fault-protection-triggered shutdown.
- Power and thermal control constraints preventing thruster operation, such as insufficient solar array output during eclipse or limited battery capacity.

The three causes have different impacts on recovery strategies. For command and autonomy events, the thruster is usually still available once the cause is cleared; thruster faults depend on whether the fault can be reset; power and thermal constraints require waiting for illumination or power conditions to recover, during which auxiliary propulsion or arc adjustment can be used.

## Deviation Propagation

Let the planned arc be $[t_1,t_2]$ and the thrust acceleration be $\mathbf a(t)$; the missing velocity increment is

$$
\Delta\mathbf v_{\text{miss}}=\int_{t_1}^{t_2}\mathbf a(t)\,dt .
$$

This velocity increment does not enter the spacecraft state, and position and velocity deviations propagate over the remaining flight segment via the state transition matrix. Cislunar three-body dynamics are sensitive to initial conditions; segments near libration points and perilune amplify small deviations, and terminal errors vary with event epoch, duration, and remaining flight time \cite{mccartyMissedThrustAnalysis2021}.

The consequence of the deviation is not only terminal position error. Low-thrust transfers usually allocate thrust directions and arc on/off times along a nominal trajectory; continuing the original plan after an event carries the deviation into subsequent arcs, and the difference between actual and reference trajectories grows. Post-event handling is therefore not simply adding back a velocity increment, but replanning the remaining arcs starting from the current state.

## Recovery and Recovery Margin

After an event, whether the mission can continue depends on three quantities: remaining propellant, remaining flight time, and thruster availability. There are four recovery paths.

- Make up the missing velocity increment with subsequent thrust arcs, at the cost of extra propellant or delayed arrival.
- Consume the mission's reserved propellant and time margin.
- Adjust the arrival time or target orbit, for example delaying the insertion window or switching to another transfer arc.
- Enable an auxiliary propulsion system to supplement the main thrust \cite{karnRecoveryMissedThrust2025}.

Recovery margin quantifies this recovery capability. Venigalla et al. define the missed thrust recovery margin (MTRM) as the longest interruption duration after a single interruption for which the spacecraft can still reach the target under remaining propellant and time constraints, and use maximizing this margin as the objective of low-thrust trajectory optimization \cite{venigallaLowthrustTrajectoryOptimization2021}. The larger the margin, the less sensitive the mission is to event epoch and duration. The cost of increasing the margin usually falls on nominal performance: more propellant reserve means a heavier propulsion system or lower delivered mass, and more time reserve means earlier arrival or longer transfer time.

## Trajectory Design and Control Countermeasures

In trajectory optimization, MTEs are often modeled with forced coast: at a specified epoch, a coast of fixed duration replaces the original thrust arc, and the subsequent arcs are re-optimized under remaining propellant and time constraints \cite{venigallaLowthrustTrajectoryOptimization2021}. Sweeping candidate event epochs and durations reveals which events remain recoverable. During design, recovery margin can be written into the objective function or constraints so the optimizer trades off nominal performance and robustness.

At the control level, countermeasures have guidance laws replan or track the reference trajectory after an event. Neural-network-based optimal control has been used to improve the robustness of long-duration transfers to missed thrust events \cite{rubinsztejnNeuralNetworkBased2020}, and neuro-adaptive tracking controllers have been validated on interruption cases where thrust is cut off along one direction \cite{pillayNeuroadaptiveModelReference2024}. Such methods build recovery capability into the feedback law, so ground-based re-solving of the entire trajectory is not needed after an event.

An additional direct engineering path is auxiliary propulsion. Main electric propulsion has low thrust and long arcs; once interrupted, the remaining time may be insufficient to make it up with electric propulsion, so a mission can reserve chemical auxiliary propulsion to provide a larger thrust acceleration after the event \cite{karnRecoveryMissedThrust2025}.

## Engineering Context

Cislunar low-thrust transfers have long arcs and tight terminal constraints, making them the main scenario for MTE analysis. McCarty and Grebow analyze missed thrust in low-thrust cislunar transfers, giving the event's impact on the trajectory and corresponding design methods \cite{mccartyMissedThrustAnalysis2021}. Gateway's NRHO insertion uses solar electric propulsion; an interruption in the spiral phase may jeopardize insertion, and Karn et al. study recovering from such interruptions with auxiliary propulsion \cite{karnRecoveryMissedThrust2025}.

A problem adjacent to MTE is insufficient thrust rather than missing thrust. Kikuchi et al. study NRHO transfers in which a powered lunar flyby achieves only 70% of its rated value, using trajectory correction maneuvers to make up the missing velocity increment of about 200 m/s \cite{kikuchiOffNominalTrajectoryDesign2024}. Such cases show that the propellant demand for fault recovery can approach the magnitude of an insertion maneuver and cannot be absorbed into the normal budget.

## Related Concepts

- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/): the scenario of MTE analysis, with long thrust arcs and tight terminal constraints
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/): Gateway's nominal orbit; low-thrust spiral insertion is a typical MTE analysis scenario
- [Trajectory Correction Maneuver (TCM)](/en/glossary/orbits/tcm/): a maneuver that uses remaining propulsion capability to make up deviations after an event, overlapping with MTE recovery means
- [Forced Coast](/en/glossary/dynamics/perturbation-models/forced-coast/): a modeling method that represents an interruption as a fixed-duration coast at a specified epoch of the reference trajectory

## References

- Karn S N, McCarty S L, McGuire M L. Recovery from Missed Thrust during Gateway's NRHO Insertion Using Auxiliary Propulsion. AAS Space Flight Mechanics Meeting, 2025: AAS 25-160.
- Kikuchi J, Matsumoto Y, Ueda S. Off-Nominal Trajectory Design of NRHO Transfer for Crewed Mission to Gateway. 29th International Symposium on Space Flight Dynamics, Darmstadt, 2024.
- McCarty S L, Grebow D J. Missed Thrust Analysis and Design for Low Thrust Cislunar Transfers. AAS/AIAA Astrodynamics Specialist Conference, 2021.
- Pillay Y T, Chace M, Steck J, Watkins J, Dutta A. Neuro-Adaptive Model Reference Tracking Controller for Cislunar Missions. AIAA SciTech Forum, Orlando, 2024.
- Rubinsztejn A, Sood R, Laipert F E. Neural Network Based Optimal Control: Resilience to Missed Thrust Events for Long Duration Transfers. AAS/AIAA Astrodynamics Specialist Conference, 2020.
- Venigalla C, Englander J A, Scheeres D J. Low-Thrust Trajectory Optimization for Maximum Missed Thrust Recovery Margin. AAS/AIAA Astrodynamics Specialist Conference, 2021.
