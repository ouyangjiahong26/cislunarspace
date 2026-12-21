---
title: Impulsive Maneuvers & Rendezvous
description: Orbit design and rendezvous methods that approximate chemical-propulsion maneuvers by instantaneous velocity increments (impulses). Covers the Lambert problem and Hohmann transfer, two-impulse/three-impulse/multi-impulse maneuver strategies, two-impulse libration point transfers, NRHO impulsive rendezvous phasing, thrust-coast-thrust (TCT) sequences, impulse application rules and impulse interval design, and optimization metrics such as total delta-V and arrival impulse.
keywords: impulsive maneuver, Impulsive Maneuver, two-impulse rendezvous, Two-Impulse Rendezvous, multi-impulse, Multi-Impulse, three-impulse transfer, Three-Impulse Transfer, NRHO phasing, NRHO Phasing, Lambert problem, Hohmann transfer, impulse application rule, Impulse Application Rule, two-impulse libration point transfer, thrust-coast-thrust, TCT, total delta-V, Total Delta-V
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Impulsive Maneuvers & Rendezvous
  desc: Orbit maneuvers and rendezvous for chemical-propulsion spacecraft, from two impulses to multi-impulse and from two-body to libration point dynamics.
  image: /logo.png
og:
  title: Impulsive Maneuvers & Rendezvous Explained | Term Definition
  description: Orbit design and rendezvous methods that approximate chemical-propulsion maneuvers by instantaneous velocity increments (impulses). Covers the Lambert problem and Hohmann transfer, two-impulse/three-impulse/multi-impulse maneuver strategies, two-impulse libration point transfers, NRHO impulsive rendezvous phasing, TCT sequences, impulse application rules and impulse interval design, and optimization metrics such as total delta-V and arrival impulse.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Impulsive Maneuvers & Rendezvous Explained | Term Definition
  description: Orbit design and rendezvous methods that approximate chemical-propulsion maneuvers by instantaneous velocity increments (impulses). Covers the Lambert problem and Hohmann transfer, two-impulse/three-impulse/multi-impulse strategies, two-impulse libration point transfers, NRHO phasing, TCT sequences, and total Delta-V evaluation.
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/
---

# Impulsive Maneuvers & Rendezvous

## Definition

An impulsive maneuver is a mathematical approximation of the orbit maneuver of a chemical-propulsion spacecraft: assuming engine thrust $F \to \infty$ and burn time $\Delta t \to 0$, such that the impulse $F\Delta t$ is finite and the orbital velocity undergoes an instantaneous step change. This approximation holds when the burn time is much shorter than the orbital period, which is essentially satisfied in low Earth orbit transfers for typical high-thrust chemical rockets (thrust of hundreds of thousands of newtons, specific impulse 300--400 s)\cite{valladoFundamentalsAstrodynamicsApplications2022}.

Impulsive maneuvers reduce orbit design to solving for velocity increments $\Delta v$ (magnitude and direction) rather than integrating continuous thrust. Two core performance metrics:

- Total delta-V $\Delta v_{\text{total}}$: the sum of $\Delta v$ of all impulses required to complete a full orbit transfer. It is the basic measure of propellant consumption, mapped to propellant usage through the Tsiolkovsky equation.

- Arrival impulse $\Delta v_f$: the impulse applied at the final arrival at the target orbit. In the DRO insertion problem, Pareto front solutions show that $\Delta v_f$ decreases from about 98.5 m/s to about 2.2 m/s as transfer time increases, reflecting the fundamental trade-off between transfer time and fuel consumption.

## Impulsive Maneuvers in the Two-Body Problem

### Two Impulses: Lambert Problem and Hohmann Transfer

Two-impulse rendezvous is the most basic impulsive maneuver mode: a departure impulse is applied once on the initial orbit and an arrival impulse once on the final orbit, with the intermediate coast arc relying solely on natural gravitational motion. This corresponds to the Lambert problem: given two position vectors $\mathbf{r}_1, \mathbf{r}_2$ and a transfer time $t_f$, solve for the initial and terminal velocities of the transfer orbit.

The Lambert problem is solved through Lagrange coefficients or Gibbs' method, with branches including long-way and short-way solutions and multi-revolution solutions. When the two orbits are coplanar circles, the energy-optimal two-impulse solution reduces to the Hohmann transfer: both impulses are applied tangentially, accelerating at departure to place the spacecraft on an elliptical transfer orbit whose semimajor axis is exactly the average of the two orbit radii, and decelerating at arrival to circularize.

In the more general multi-revolution case, two-impulse rendezvous can be extended to transfers containing 0 to N additional full revolutions via multiple-revolution Lambert solutions\cite{shenOptimalTwoimpulseRendezvous2003}.

### Three and Multiple Impulses

When the two-impulse solution does not satisfy constraints (such as thrust direction limits or window constraints) or to further optimize propellant consumption, intermediate impulses are introduced:

- Three-impulse transfer: in the standard cislunar DRO insertion configuration, three impulses are applied in sequence at the departure point, perilune, and insertion point. The departure impulse sends the spacecraft from the Earth parking orbit into the cislunar transfer segment. The perilune impulse is applied at the lunar flyby periapsis, using the flyby to change the flight direction into the lunar-to-DRO transfer segment. The insertion impulse completes orbit matching at the DRO insertion point. The total impulse is the sum of the perilune impulse and the insertion impulse; this algorithm appears in the 2026 work of Wei Zan et al.

- Three-impulse insertion: the specific form of the three-impulse transfer for DRO capture scenarios: the first impulse departs low Earth orbit, the second turns at perilune, and the third inserts into the DRO.

- Multi-impulse maneuvers: repeated impulse maneuvers used in orbit transfer, which can adjust orbital parameters in segments for more flexible transfer trajectory design. In complex missions with long transfer times and many constraints, increasing the number of impulses usually reduces total propellant consumption at the cost of greater operational complexity\cite{klueverOptimalLowthrustThreedimensional1995}.

## Impulsive Maneuvers in the Three-Body Problem

In the multibody dynamics context of CR3BP, impulsive maneuvers go beyond the two-body Lambert framework and must account for the stable/unstable manifold structure of libration point orbits.

### Two-Impulse Libration Point Transfers

A spacecraft departing from a near-Earth parking orbit can reach a libration point periodic orbit with only two impulses\cite{PanXunPingDongDianShuangMaiChongZhuanYiGuiDaoDeKuaiSuJiSuanFangFa2017}. The strategy exploits the invariant manifolds of CR3BP:

1. First impulse (departure): sends the spacecraft from the near-Earth orbit into a spliced transfer segment flying toward the stable manifold of the target periodic orbit.
2. Coast arc: the spacecraft flies naturally along the spliced segment under gravity.
3. Second impulse (arrival): matches the state of the target orbit at the manifold splicing point, after which the spacecraft drifts powerless along the stable manifold toward the target periodic orbit.

The reason a two-impulse libration point transfer requires only two impulses is that it uses the natural dynamics of the manifolds: the coast arc is not a free Lambert arc but an automatic orbit transition guided by the manifold.

### NRHO Impulsive Rendezvous Phasing

On a near-rectilinear halo orbit (NRHO), rendezvous of spacecraft on the same orbit requires phasing. Li Shaofeng et al. 2026 give a two-impulse NRHO phasing scheme: the chaser spacecraft achieves phase matching with the target spacecraft through two impulses. The first impulse leaves the original NRHO to catch up with or wait for the target. After the transfer time, the second impulse restores the target orbit state. Compared with three-impulse schemes, two impulses suit large phase-difference rendezvous\cite{liOptimizationAnalysisNRHO2026}.

Fossa et al. further studied two-impulse and three-impulse phasing strategies on NRHO\cite{fossaTwoThreeImpulses2022}, noting that on a southern $L_2$ NRHO the total $\Delta v$ to a specific target phase can be as low as about 1.5 m/s, significantly lower than traditional multi-revolution drift schemes.

### Two-Impulse Transfers Between Libration Point Orbits

A two-impulse maneuver (TI) uses two impulses to transfer between collinear libration point orbits, solving for the impulsive velocity increments through the state transition matrix (STM) linearization of relative dynamics. The method computes the deviation between the target orbit state and the current state at the initial impulse, propagates it to the target point via the STM, and solves for the impulse satisfying terminal conditions. The method is computationally efficient and suitable for online guidance, but high-accuracy requirements need iterative solving to compensate for linearization error\cite{cuevasdelvalleRelativeDynamicsModern2022}.

## Impulse Application Rules

Based on the differential relation between the Jacobi constant and velocity increments in CR3BP, two energy-optimal impulse application principles can be derived\cite{QiaoChenYuanDiYueL1DianDiNengZhuanYiGuiDaoSheJiYuYouHua2024}:

1. Deceleration maneuvers should be applied at velocity maxima, with the velocity increment collinear and opposite to the velocity. This is because at maximum velocity the same $\Delta v$ reduces orbital energy (the Jacobi constant) the most.

2. Direction-change maneuvers should be applied at velocity minima. The energy cost of changing velocity direction is proportional to the current speed, so lower speed means less propellant consumption.

These rules provide physical explanations for impulse location and direction selection in multibody gravitational fields and are important qualitative bases for initial guesses and result evaluation in trajectory optimization\cite{prussingPrimerVectorTheory2010,lawdenOptimalTrajectoriesSpace1963}.

## Impulse Intervals and Engineering Constraints

In station-keeping missions, impulses are not applied at arbitrary times but at fixed time intervals.

The impulse interval is the time interval between two orbit-maintenance impulses and is a core design parameter of the station-keeping strategy; Zhang et al. 2022 systematically analyzed it:

- Longer intervals generally yield lower annual propellant consumption, but larger position deviations.

- For stable or weakly unstable orbits (such as DRO and NRHO), impulse intervals of 1--7 days or even longer may be allowed.

- For unstable orbits (such as Halo), overly long intervals cause exponential orbit divergence, requiring shorter impulse intervals (several hours to half a day).

Impulse application rules give the optimal choice of impulse direction and location, while impulse intervals embed them into a time scheduling framework; together they define a complete impulsive station-keeping strategy.

## Comparison with Continuous-Thrust Control

| Attribute | Impulsive Maneuver | Continuous Thrust |
|------|---------|---------|
| Thrust model | $F \to \infty$, $\Delta t \to 0$ | Finite $F$, continuously on |
| Propulsion system | Chemical rocket | Electric propulsion |
| $I_{sp}$ | 100--400 s | 2000--10000 s |
| Orbit solving | Lambert problem / linear algebra | Optimal control / two-point boundary value problem |
| Propellant consumption | High (more propellant) | Low (less propellant) |
| Transfer time | Short (several days) | Long (weeks to months) |
| Thrust arc | Departure/arrival instants only | Thrust arcs throughout or switched in bang-bang mode |

See the [Electric Propulsion (EP)](/en/glossary/fundamentals/ep/) and [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/) entries.

## Related Concepts

- [Electric Propulsion (EP)](/en/glossary/fundamentals/ep/): physical basis of continuous-thrust systems and complementary thrust type to the impulsive model

- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/): fuel-optimal on-off law for continuous thrust; the two-impulse solution is its continuation initial guess

- [Lawden's Arc Law](/en/glossary/dynamics/foundations/lawden-arc-law/): classification law for three arc types; the MT arc shrinks to an impulse under high thrust

- [Tangential Thrust Control](/en/glossary/dynamics/relative-guidance-control/tangential-thrust-control/): thrust direction strategy under continuous thrust

- [CR3BP (Circular Restricted Three-Body Problem)](/en/glossary/dynamics/libration-point-orbits/cr3bp/): dynamical framework for impulsive libration point transfers

- [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/): boundary of the reachable region determined by the Jacobi constant, geometric background of the impulse application rules

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/): reference target for impulsive libration point orbit transfers

- [Halo Orbit](/en/glossary/orbits/halo-orbit/): typical target orbit family for two-impulse and multi-impulse transfers

## References

- Wei Zan et al., 2026, three-impulse transfer and orbit insertion, Journal of Beijing University of Aeronautics and Astronautics. Standard three-impulse configuration for DRO insertion, bibliographic details to be completed

- Zhang et al., 2022, engineering design analysis of impulse intervals and station-keeping, bibliographic details to be completed
