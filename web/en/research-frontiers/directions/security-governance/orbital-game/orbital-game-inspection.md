---
title: Cislunar Non-Cooperative Spacecraft Orbital Game Research
description: In-depth interpretation of the paper by Han and Dang in Chinese Journal of Aeronautics on inspection and anti-inspection game strategies for cislunar non-cooperative spacecraft
keywords: cislunar space, orbital game, non-cooperative target, orbital inspection, game theory, LLO inspector
author: Matrix Agent
date: 2026-03-11
lastUpdated: 2026-10-01
permalink: /en/research-frontiers/directions/security-governance/orbital-game/orbital-game-inspection/
wechatShare:
  title: Cislunar Non-Cooperative Spacecraft Orbital Game Research
  desc: In-depth interpretation of game strategy research on cislunar non-cooperative spacecraft inspection
  image: /logo.png
og:
  title: Cislunar Non-Cooperative Spacecraft Orbital Game Research
  description: In-depth interpretation of the paper by Han and Dang in Chinese Journal of Aeronautics
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Cislunar Non-Cooperative Spacecraft Orbital Game Research
  description: In-depth interpretation of the paper by Han and Dang in Chinese Journal of Aeronautics
  image: /logo.png
---

> Original authors: Hongyu HAN, Zhaohui DANG, Northwestern Polytechnical University
>
> Original source: Chinese Journal of Aeronautics, 2026, 39(1): 103574
>
> DOI: 10.1016/j.cja.2025.103574

## Research Background and Problem Formulation

With rapid advances in aerospace technology, more spacecraft are deployed to cislunar space for various missions. At the same time, the number of space debris and failed satellites continues to grow. How to effectively conduct orbital inspection and surveillance of non-cooperative targets has become one of the core problems to be solved urgently in cislunar space security management\cite{maestriniGuidanceStrategyAutonomous2022,jiaoParametricDesignMethod2023}.

Unlike traditional orbital pursuit-evasion games, the essence of cislunar non-cooperative spacecraft inspection is not simple escape from pursuit\cite{ZhaoLiRanKongJianGuiDaoBoYiGaiNianYuanLiYuFangFa2021a}. Han and Dang point out that the target spacecraft's objective should be to continue its specific mission while avoiding the inspector, for example using lunar gravity assist to gain an energy advantage. This unique mission background makes the inspector a blocker whose core goal is not only to approach the target but also to prevent the target from using the optimal physical Earth-space communication lines (Physical CLOCs)\cite{hanGameTheoreticManeuveringStrategies2026}.

### Unique Advantages of LLO as an Inspection Position

The paper innovatively proposes deploying the inspector in Low Lunar Orbit (LLO). LLO has the following significant advantages:

1. Strategic position advantage: LLO has a short orbital period of about 2 hours and can serve as a chokepoint for cislunar transfers.
2. High mission-capable rate: an inspector in LLO is not constrained in Mission-Capable Rate (MCR) by orbital phase adjustments.
3. Unavoidability: unlike an inspector at the Lagrange point L1, an inspector in LLO cannot be easily bypassed by the target\cite{hanGameTheoreticManeuveringStrategies2026}.

## Research Methods and Model Construction

### Game Model Design

The authors construct a variable-duration, turn-based inspection and anti-inspection game model whose core elements include:

- Player rules: behavior constraints for the inspector and evader
- Victory conditions: termination conditions and objectives for each side
- Information assumptions: players have perfect information with no observation errors

More general orbital inspection game modeling and solution frameworks have also been studied, providing methods for finding epsilon-Nash equilibrium solutions\cite{liOrbitalInspectionGame2024}.

### Orbital Dynamics Model

The study uses the circular restricted three-body problem (CR3BP) to describe orbital motion in the Earth-Moon system and introduces three auxiliary coordinate frames:

- Earth-centered inertial (ECI) frame
- Moon-centered inertial (MCI) frame
- Velocity-normal-conormal (VNC) frame: used to describe the evader's maneuver direction

### Inspector Strategy

The inspector uses a two-body Lambert problem combined with shooting:

1. Assume the target no longer maneuvers and propagate its current state to lunar periapsis
2. Use two-body dynamics to construct the target's super-orbit
3. Use multi-revolution Lambert transfers to obtain a preliminary maneuver plan
4. Apply corrections accounting for three-body gravitational perturbations

### Evader Strategy

The evader's objective is to maximize the inspector's fuel consumption while keeping the energy of each lunar gravity assist unchanged. Analysis shows:

- Under the constraint of constant C₃ energy, the evader's maneuver yaw angle has a one-to-one correspondence with its lunar periapsis altitude change
- The evader affects the inspector's transfer efficiency by changing periapsis altitude

## Simulation Results and Analysis

### Single-Step Game Results

Simulations show that when the evader makes a 5 m/s maneuver, the inspector needs 34 m/s of Delta-V to maintain the inspection state. This reveals the sensitivity of cislunar transfer orbits to initial velocity changes: the target spacecraft is on a highly sensitive transfer orbit, and its ability to change periapsis altitude is much greater than that of the inspector deeply seated in the lunar gravity well in LLO.

### Multi-Step Game Results

In a typical multi-step game scenario:

- Evader total maneuver: 7 maneuvers, 35 m/s total
- Inspector Delta-V consumption: 300.3 m/s
- Efficiency ratio: inspector consumption is about 8 times the evader's

This clearly shows that the inspector is at a significant strategic disadvantage under the current game framework.

### Key Findings

1. Zigzag maneuver strategy: the evader uses a zigzag maneuver strategy, repeatedly changing lunar periapsis altitude to continuously drain the inspector's fuel
2. Timing effect: the farther the evader is from the Moon, the more significant the effect of the same maneuver
3. Limited inspection time impact: during the game, the evader changes inspection time by only about 4 minutes, but those 4 minutes are enough for an LLO inspector to travel a considerable distance

## Comparison of LLO and L1 Deployment Schemes

The paper also compares LLO deployment with deployment at the Earth-Moon Lagrange point L1:

| Metric | LLO Inspector | L1 Inspector |
| ------ | ---------- | --------- |
| DV needed to enter the game state | about 111 m/s | about 140 m/s |
| Efficiency ratio against evader maneuvers | about 1:8 | about 1:1.5 |
| Forming an initial inspection posture | Easier | Relatively difficult |
| Responding to evasion maneuvers | Disadvantage | Advantage |

Conclusion: an LLO inspector forms an initial inspection posture more easily but is at a disadvantage responding to evasion maneuvers. The L1 inspector is the opposite. Both deployment schemes have advantages and disadvantages and must be chosen according to mission needs.

## Research Contributions and Outlook

### Main Contributions

1. Innovative game model: proposed a variable-duration turn-based inspection game model based on cislunar characteristics
2. Strategy construction method: built effective strategy generation methods for both players based on dynamical characteristics
3. In-depth analysis: systematically analyzed the inspector's strategic disadvantage and its roots

### Limitations and Future Directions

1. Intent recognition: in real games, the evader may use intermediate orbit strategies such as feints and counterintuitive maneuvers, placing higher demands on the inspector's decision-making
2. Simultaneous energy and direction satisfaction: the current model considers only energy constraints; future work should consider both energy and orbit direction
3. Orbital plane adjustment: an LLO inspector must handle diverse target B-planes, and the fuel cost of orbital plane adjustment deserves further study

## Conclusion

This research by Han and Dang provides an important theoretical framework and practical guidance for cislunar non-cooperative target inspection missions. Through detailed game modeling and systematic simulation analysis, the study reveals the inspector's strategic disadvantage in responding to evasion maneuvers and provides valuable reference for future orbital servicing mission design\cite{hanGameTheoreticManeuveringStrategies2026}.

---

*This article interprets a paper; for details refer to the original: Han H, Dang Z. Game-theoretic maneuvering strategies for orbital inspection of non-cooperative spacecraft in cislunar space. Chinese Journal of Aeronautics, 2026, 39(1): 103574.*
