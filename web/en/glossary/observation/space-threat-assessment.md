---
title: Space Threat Assessment
description: An assessment process that takes target state, maneuver capability, and reachable domain as inputs and outputs a threat level or probability. It covers five stages (observation, detection, classification, reachable domain, and metrics), provides four quantifiable criteria (time to intercept, attacker-defender cost ratio, safety distance maintenance capability, and collision probability), and distinguishes its boundaries with space domain awareness, cataloging, and maneuver detection.
keywords: Space Threat Assessment, threat assessment, threat level, time to intercept, cost ratio, safety distance, collision probability, reachable domain, non-cooperative target, cislunar space
author: 天疆说
date: 2026-11-06
lastUpdated: 2026-11-12
wechatShare:
  title: Space Threat Assessment
  desc: The assessment chain from observation, cataloging, and reachable domain to threat metrics, with four quantified criteria.
  image: /logo.png
og:
  title: Space Threat Assessment Explained | Term Definition
  description: An assessment process that takes target state, maneuver capability, and reachable domain as inputs and outputs a threat level or probability. It covers five stages (observation, detection, classification, reachable domain, and metrics) and provides four quantifiable criteria.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Space Threat Assessment Explained | Term Definition
  description: An assessment process that takes target state, maneuver capability, and reachable domain as inputs and outputs a threat level or probability. It covers five stages (observation, detection, classification, reachable domain, and metrics) and provides four quantifiable criteria.
  image: /logo.png
permalink: /en/glossary/observation/space-threat-assessment/
aliases:
  - Space Threat Assessment
  - Threat Assessment
  - 威胁评估
  - 空间威胁评估
  - 空间目标威胁度评估
related:
  - ref: dynamics/libration-point-orbits/poincare-section
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: navigation/angles-only-orbit-determination
    relation: related
  - ref: observation/valuable-region
    relation: related
  - ref: observation/cda
    relation: related
  - ref: observation/space-domain-awareness
    relation: related
  - ref: navigation/collision-avoidance-maneuver
    relation: related
---

# Space Threat Assessment

## Definition

Space threat assessment takes the state, maneuver capability, and reachable domain of a space object as inputs and, together with the position, value, and defensive resources of the protected object, outputs the threat level or threat probability of that object \cite{hanThreatAssessmentNoncooperative2026,patelRapidAutomaticReachability2023}. The question it answers is not where the target is, but how much damage the target can inflict on the protected object, within how long, and at what cost, and whether the defender can maintain the required safety margin. Assessment results are the basis for ranking and decisions and can drive avoidance maneuvers, observation resource scheduling, and diplomatic engagement.

Threat assessment builds on information from space domain awareness but sits closer to decision-making than space domain awareness. Space domain awareness describes what objects exist in the environment, their states, and their possible behaviors, while threat assessment places target states and the protected object in the same dynamical framework, computes possible future conjunctions, approaches, and evasions, and provides comparable quantitative conclusions.

## Assessment Chain

A complete threat assessment proceeds through five stages: observation, detection, classification, reachable domain, and metrics. Output errors from each stage propagate along the chain, so the accuracy of each later stage is limited by the preceding stage.

1. Observation. Optical and radar sensors obtain the line-of-sight direction, range, or range rate of the target. Cislunar distances are large and observation opportunities are sparse, so space-based optical observation and [angles-only orbit determination](/en/glossary/navigation/angles-only-orbit-determination/) are the main information sources \cite{baduraMultihypothesisApproachAnglesonly2026,chenResearchObservationMechanism2025}.

2. Detection. New targets are identified in observation data or lost tracks are reacquired, initial orbit determination is completed, and the target is associated with an existing orbit. Detection delay directly determines the usable warning time of threat assessment.

3. Classification. Cooperative and non-cooperative targets, active spacecraft and debris, platform types, and mission intent are distinguished. Hierarchical recognition of motion intent, operational intent, and mission intent can be performed using temporal motion features or language models \cite{jingIntentionRecognitionSpace2025,HuangHeXiangJiYuBiGRUWangLuoDeKongJianFeiHeZuoMuBiaoShouKongYunDongYiTuShiBie2025}. Classification results determine which set of criteria to use subsequently.

4. Reachable domain. Given a thrust upper limit, velocity increment budget, and time window, the set of states the target can reach from its current state is computed. The reachable domain expands the single nominal trajectory from cataloging into a region of possibly reachable space, and is a key step that distinguishes threat assessment from pure orbit propagation \cite{patelRapidAutomaticReachability2023,liEfficientReachableDomain2025}. For non-cooperative targets, thrust and fuel are unknown, so several maneuver capability levels are usually assumed across a type spectrum, and reachable domains are computed separately to give a conservative envelope.

5. Metrics. Criteria such as time to intercept, attacker-defender cost ratio, safety distance maintenance capability, and collision probability are computed within the reachable domain, weighted according to the protected object and mission phase, and synthesized into a threat level or threat probability. Weights can be calibrated by expert rules, analytic hierarchy processes, or supervised learning, and are updated and corrected as observations arrive.

Uncertainty at any step in the chain should be propagated explicitly. Large cataloging covariance, unknown target maneuvers, and truncation errors in dynamical models all amplify the spread of threat assessment, so results are usually given as probabilities or intervals rather than a single deterministic value.

## Quantifiable Criteria

### Time to Intercept

Time to intercept is the minimum flight time for which a feasible control exists that brings an interceptor with a given initial state, thrust or velocity increment limit, and terminal rendezvous condition to the target. It is written as an optimization problem

$$t_\text{int} = \min \left\{ t \mid \exists\, \boldsymbol{u}(\cdot),\ \lVert \boldsymbol{u} \rVert \le u_\text{max},\ \boldsymbol{x}(t) \in \mathcal{T} \right\},$$

where $\mathcal{T}$ is the rendezvous terminal set, which can be a collision sphere, a companion corridor, or a specified relative state. Target threat increases as $t_\text{int}$ decreases. If multiple feasible transfer windows exist, the window width and the required velocity increment within the window should also be given; wider windows and lower increments make it harder for the defender to exclude the threat by timing choices.

This criterion applies when interceptor states are known, the target orbit is cataloged, and both maneuver models can be parameterized. In cislunar space, transfer times can range from days to months, and low thrust and three-body dynamics make windows non-Keplerian, requiring reachable domain or Lambert arc search methods \cite{hanThreatAssessmentNoncooperative2026,colaninnoReachabilityMapsGeneration2021}. Traditional ranking by closest distance ignores transfer window structure and ranks distant targets with wide windows below close but unreachable targets; this has been compared in interception scenarios \cite{hanThreatAssessmentNoncooperative2026}.

### Attacker-Defender Cost Ratio

The attacker-defender cost ratio is the ratio of the cost required for the attacker to achieve its goal to the cost required for the defender to neutralize the threat. Cost can be measured by velocity increment, propellant mass, response time, or mission interruption time. Taking velocity increment as an example,

$$R_c = \frac{\Delta V_\text{attacker}}{\Delta V_\text{defender}}.$$

The smaller $R_c$ is, the harder it is for the defender to eliminate the threat at acceptable cost, and the higher the target threat. If both sides maneuver rationally, single-sided optimal control cannot describe the confrontation; pursuit-evasion or blocking game models are needed to compare both sides' costs under equilibrium strategies \cite{hanOptimalDeltaVbasedStrategies2023,hanOrbitalBlockingGame2023a}. Both blocking games near the Earth-Moon L1 point and interception analyses in geosynchronous orbit show that standby orbit and launch timing affect the cost ratio no less than the number of interceptors \cite{hanOrbitalBlockingGame2023a,hanBlockingGeosynchronousOrbits2025}.

This criterion applies to confrontation scenarios where both sides have maneuver capability and the defender can choose response strategies. For debris or failed targets without maneuver capability, the cost ratio degenerates to the defender's one-sided avoidance cost, and safety distance and collision probability criteria should be used instead. The cost ratio is sensitive to model assumptions; when target thrust and fuel are unknown, only interval estimates can be given.

### Safety Distance Maintenance Capability

Safety distance maintenance measures the defender's ability to keep the relative distance outside a safety threshold over a future period. Two quantities are commonly used: the minimum predicted distance

$$d_\text{min} = \min_{t_0 \le t \le t_0 + T} \lVert \boldsymbol{r}_\text{rel}(t) \rVert,$$

and the probability that the distance falls below the threshold

$$P_\text{unsafe} = \Pr\left( d_\text{min} < d_\text{safe} \right).$$

$d_\text{safe}$ is determined by the size of the protected object, mission constraints, and collision avoidance capability. For large facilities such as Gateway, a valuable region constructed along a reference orbit can serve as the protection boundary \cite{aAnalysisAccidentalSpacecraft2023}. For rendezvous and docking or proximity operations, safety distance is maintained jointly through parking point allocation, passively safe orbits, and active avoidance maneuvers \cite{bucchioniFullySafeRendezvous2022}. Guidance methods with keep-out sphere constraints write safety distance directly into path constraints, guaranteeing in planning that the protection sphere is not violated \cite{scorsoglioRelativeMotionGuidance2023}.

This criterion applies when the protected object is clearly defined and relative motion can be described by linear or nonlinear relative dynamics. It is more conservative than collision probability and suitable as a hard constraint. Its drawbacks are the subjectivity of threshold selection and the fact that it describes only geometric distance, without distinguishing whether the target has hostile intent.

### Collision Probability

Collision probability is the probability that the relative position of two objects falls within the combined sphere during the conjunction window. Let the relative position error follow a probability density $p(\delta \boldsymbol{r})$, and let the combined sphere radius $R$ be the sum of the equivalent radii of the two objects; then

$$P_c = \int_{\lVert \delta \boldsymbol{r} \rVert \le R} p(\delta \boldsymbol{r})\, \mathrm{d}V.$$

Short-duration conjunctions often linearize relative motion and compute the integral over a circular domain with a two-dimensional Gaussian or a series expansion \cite{chanSpacecraftCollisionProbability2008,serraFastAccurateComputation2016,massonFastReliableComputation2024}. Over long arcs, strong nonlinearity, or multi-body dynamics, the linearization assumption fails, and Monte Carlo, high-order polynomial expansion, or covariance propagation methods are needed \cite{morselliHighOrderMethod2015a,vittaldevSpaceObjectCollision2017}; method selection and accuracy limits are reviewed in \cite{liReviewSpaceobjectCollision2022}.

This criterion applies when relative position error can be described by covariance and conjunction time and geometry are predictable. It gives comparable probabilities convenient for setting avoidance thresholds. Its limitation is strong dependence on covariance modeling: in cislunar space, observation arcs are short and orbit determination errors are large, so the covariance itself may be underestimated \cite{chenResearchObservationMechanism2025}. Collision probability also does not reflect a target's intent to maneuver actively, so it must be used together with time to intercept and attacker-defender cost ratio.

The inputs, applicability conditions, and representative literature for the four criteria are summarized below.

| Criterion | Main inputs | Applicability conditions | Representative literature |
| :--- | :--- | :--- | :--- |
| Time to intercept | States of both sides, thrust and velocity increment limits, terminal set | Interceptor state known, target orbit catalogable | \cite{hanThreatAssessmentNoncooperative2026,colaninnoReachabilityMapsGeneration2021} |
| Attacker-defender cost ratio | Maneuver models of both sides, response strategy, mission value | Both sides can maneuver, adversarial strategy choice exists | \cite{hanOptimalDeltaVbasedStrategies2023,hanOrbitalBlockingGame2023a} |
| Safety distance maintenance capability | Relative dynamics, protection boundary, failure modes | Protected object clear, relative motion modelable | \cite{aAnalysisAccidentalSpacecraft2023,bucchioniFullySafeRendezvous2022} |
| Collision probability | State covariance, combined sphere radius, conjunction geometry | Error covariance-characterizable, conjunction predictable | \cite{serraFastAccurateComputation2016,liReviewSpaceobjectCollision2022} |

## Distinction from Neighboring Concepts

Threat assessment shares observation data and dynamical models with space domain awareness, cataloging, and maneuver detection, but its outputs differ. Confusing these concepts blurs mission requirements and system metrics.

Space domain awareness (often called situational awareness) is upstream of threat assessment and produces a description of the space environment; see [Space Domain Awareness (SDA)](/en/glossary/observation/space-domain-awareness/). Threat assessment is the decision layer downstream of space domain awareness and produces threat judgments for a specific protected object. Doing space domain awareness well does not automatically make threat assessment valid; the latter also needs protected object models, defensive resource models, and a criteria system.

Cataloging is the process of continuously maintaining an object catalog containing identity, orbit, physical attributes, and state history. Cataloging provides input to threat assessment but does not judge whether an object poses a threat. Cataloging accuracy sets the lower bound of threat assessment uncertainty, and a cataloging outage prevents threat levels from being updated \cite{chenResearchObservationMechanism2025}.

Maneuver detection identifies whether a target maneuvered, when, and by how much, and is a key trigger and input for threat assessment. Detecting a maneuver only indicates that target behavior has changed; whether it constitutes a threat still depends on the reachable domain after the maneuver and its relation to the protected object. Three-body dynamics in cislunar space make maneuver detection harder than in low Earth orbit, and detection delay directly compresses the warning time of threat assessment \cite{zhangImpulsiveManeuverDetection2025}.

Intent recognition sits between classification and metrics and infers what a target wants to do rather than what it can do. The reachable domain describes capability, while intent recognition describes propensity; combining the two narrows threat from possibility to probability \cite{jingIntentionRecognitionSpace2025}. This entry treats intent recognition as the classification stage of the assessment chain rather than listing it as a separate criterion.

## Particularities of Cislunar Space Scenarios

Cislunar threat assessment differs from low Earth orbit threat assessment in three respects.

First, observations are sparse and cataloging accuracy is low. Targets are distant, illumination conditions are limited, and observation arcs are short; in angles-only orbit determination the line-of-sight depth direction is weakly observable, so state covariance is large. Threat assessment must explicitly propagate this uncertainty into its criteria; otherwise collision probability and time to intercept both give falsely precise values \cite{baduraMultihypothesisApproachAnglesonly2026,chenResearchObservationMechanism2025}.

Second, the reachable domain is shaped by three-body dynamics. Invariant manifolds near libration points form low-energy channels through which a small velocity increment can send a target into distant regions; Keplerian reachable domain estimates severely underestimate the threat scope. Poincaré sections and invariant manifolds can be used to construct transfer windows and geometric pictures of reachable domains; the role of [Poincaré sections](/en/glossary/dynamics/libration-point-orbits/poincare-section/) in identifying orbit families and classifying crossing behavior is an example. An escaping party can also actively adjust the reference orbit phase, trading greater cost for evasion space, and such behavior requires differential game modeling \cite{fotiadisAdversarialPursuits2025}.

Third, high-value targets stay for long periods. The [distant retrograde orbit](/en/glossary/orbits/distant-retrograde-orbit-dro/) is linearly stable, and spacecraft can remain near it for decades, making it a candidate orbit for surveillance platforms and high-value assets. The other side of stability is that phase and position are predictable long in advance, giving an attacker ample time to choose a transfer window. When assessing threats to such targets, time to intercept is usually measured in days to months, and attacker-defender cost ratio and safety distance maintenance capability discriminate threat levels better than collision probability.

## Related Concepts

- [Poincaré Section / Surface of Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Angles-Only Orbit Determination](/en/glossary/navigation/angles-only-orbit-determination/)
- [Valuable Region](/en/glossary/observation/valuable-region/)
- [Cislunar Domain Awareness](/en/glossary/observation/cda/)
- [Space Domain Awareness (SDA)](/en/glossary/observation/space-domain-awareness/)
- [Collision Avoidance Maneuver (CAM)](/en/glossary/navigation/collision-avoidance-maneuver/)
