---
title: "Thrust Direction & Control"
description: 'Description and control strategies for the thrust vector direction: the simplifying assumptions of tangential and anti-tangential thrust and the analysis of their efficiency in changing orbital energy. A comparison of parameterization methods for the thrust direction angle, direction cosines, and steering angle. Continuous-thrust control strategies and engineering constraints in low-thrust station-keeping.'
keywords: thrust direction, Thrust Direction, tangential thrust, Tangential Thrust, anti-tangential thrust, Anti-Tangential Thrust, thrust direction angle, Thrust Direction Angle, thrust direction cosine, Thrust Direction Cosines, thrust steering angle, Thrust Steering Angle, continuous-thrust station-keeping, Continuous-Thrust Station-Keeping, low-thrust control, Low-Thrust Control, thrust parameterization
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: "Thrust Direction & Control"
  desc: 'Parameterization and control of the thrust vector direction: efficiency analysis of tangential/anti-tangential thrust, comparison of direction angle/direction cosines/steering angle, and low-thrust station-keeping strategies.'
  image: /logo.png
og:
  title: "Thrust Direction & Control Explained | Term Definition"
  description: 'Description and control strategies for the thrust vector direction: the simplifying assumptions of tangential and anti-tangential thrust and the analysis of their efficiency in changing orbital energy. A comparison of parameterization methods for the thrust direction angle, direction cosines, and steering angle. Continuous-thrust control strategies and engineering constraints in low-thrust station-keeping.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: "Thrust Direction & Control Explained | Term Definition"
  description: 'Description and control strategies for the thrust vector direction: the efficiency of tangential/anti-tangential thrust, the comparison of parameterizations by direction angle/cosines/steering angle, and engineering constraints of low-thrust station-keeping.'
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/tangential-thrust-control/
---

# Thrust Direction & Control

## Definition

Thrust direction and control focuses on the direction description and optimal selection of the thrust vector of low-thrust engines. Unlike the impulsive instantaneous orbit changes of chemical propulsion, a continuous-thrust system must decide at every instant where the thrust points. This direction not only affects the instantaneous rate of orbital change but also determines the propellant efficiency of the entire integrated path.

In the most general case, the thrust direction is determined by optimal control theory: according to Pontryagin's minimum principle, the optimal thrust direction should align with the direction of the Lawden primer vector (the negative of the velocity co-state function)\cite{lawdenOptimalTrajectoriesSpace1963}. However, in analytical studies, initial value guesses, and engineering simplifications, specific simplified thrust direction assumptions are often adopted.

## Simplified Strategies for Thrust Direction

### Tangential Thrust and Anti-Tangential Thrust

Tangential thrust is the simplest thrust direction assumption: the thrust direction is always parallel to the velocity vector direction (along the trajectory tangent direction).

Anti-tangential thrust: the thrust direction is opposite to the velocity vector (along the negative trajectory tangent direction).

In the analysis of orbital element rates of change in the two-body problem, the efficiency of tangential/anti-tangential thrust can be understood through the variational equations in Gauss form:

$$
\frac{da}{dt} = \frac{2 a^2 e \sin f}{h} a_r + \frac{2 a^2 (1+e\cos f)}{h} a_t
$$

where $a_t$ is the transverse (along-velocity) thrust component and $a_r$ is the radial component. For near-circular orbits ($e \approx 0$), the semi-major axis rate is mainly contributed by $a_t$: the contribution of radial thrust, $ 2a^2 e\sin f / h$, is nearly zero. Conclusion: tangential thrust is the most efficient direction for changing the orbital semi-major axis (that is, orbital energy) over short times, see Du et al. 2024.

This simplifying assumption is widely used in practice:

- Acceleration scenario (tangential thrust): the optimal direction for an Earth-escape spiral. The thrust continuously does work on the spacecraft, increasing its orbital energy.

- Deceleration scenario (anti-tangential thrust): the optimal direction for a lunar capture spiral. The reverse work of the thrust gradually lowers the spacecraft from a high lunar orbit to a low lunar orbit.

- Analytical derivation of the exponential sinusoid: Izzo's exponential sinusoid shape method is based on the tangential thrust assumption $\alpha = \gamma$ (the thrust direction angle equals the flight path angle); under this assumption, both the thrust magnitude and the polar angle rate are uniquely determined by the shape parameters\cite{izzoLambertsProblemExponential2006}.

Note: tangential/anti-tangential thrust is a simplifying assumption, not an exact solution of optimal control. The actual optimal direction of a low-thrust engine usually needs to be solved in an optimal control framework (co-state equations + two-point boundary value problem); the tangential assumption is near-optimal only in specific orbital phases (phases dominated by energy change).

## Parameterization Methods for Thrust Direction

In numerical optimization, the thrust direction must be represented by a finite number of parameters. Three mainstream parameterization methods:

### 1. Thrust Direction Angle Parameterization

In a given reference coordinate system, the thrust vector is marked by two angles:

- Thrust direction angle: $\theta_1$ is the angle between the thrust vector and the $x$ axis in the $xOy$ plane, and $\theta_2$ is the angle between the thrust vector and the $xOy$ plane, see Du et al. 2024.

- Thrust steering angle: $u$ is the angle of the thrust vector relative to the local horizontal plane in the local meridional-radial plane, and $v$ is the angle of the thrust vector relative to the local vertical plane\cite{kluever1997nuclear}.

Angle parameterization is intuitive and has few variables (2 time-varying parameters per arc), but its disadvantage is directional singularity: when the thrust is close to the zenith/nadir direction ($\theta_2 \to \pm 90^\circ$), $\theta_1$ loses its definition and the numerical optimization gradient becomes singular.

### 2. Thrust Direction Cosine Parameterization

The thrust unit vector is expressed directly by its direction cosine components along the three coordinate axes:

$$
\hat{\mathbf{a}} = [a_r, a_t, a_h]^{\mathrm{T}},\quad a_r^2 + a_t^2 + a_h^2 = 1
$$

where $r, t, h$ correspond to the radial, transverse (along-velocity), and orbit-normal directions, respectively, see Kluever 1997.

Advantages of direction cosine parameterization: (1) singularity-free, any direction can be represented uniformly; (2) smooth gradients, suitable for nonlinear programming solvers. The cost is one extra variable (3 instead of 2), and an additional equality constraint is needed to ensure normalization.

### 3. Co-State-Driven Parameterization

In indirect methods, the thrust direction is not directly specified by design parameters but is determined as a function of the velocity co-state variable ${\lambda}_v$:

$$
\boldsymbol{\alpha}^* = -\frac{\lambda}_v}{\|{\lambda}_v\|}
$$

In this case no explicit angle or cosine parameterization is needed, and the co-state variables themselves are solutions of the differential equations. The advantage is that the necessary optimality conditions are automatically satisfied; the disadvantage is that the initial values of the co-state have no physical meaning and are highly sensitive, making BVP convergence difficult\cite{ZhuZhengFanKongJianXiaoTuiLiGuiDaoZuiYouBangBangKongZhiDeLiangLeiYanTuoJieFaZongShu2017}.

## Continuous-Thrust Station-Keeping

Station-keeping is an important application scenario for thrust direction control. Unlike the one-time optimal planning of transfer orbits, station-keeping is orbit correction carried out continuously throughout the mission life cycle.

Continuous-thrust station-keeping uses continuously operating electric propulsion engines to apply control forces without interruption so that the spacecraft remains near the nominal orbit for long periods\cite{zhangContinuousthrustStationkeepingCislunar2022}. It is applicable to various cislunar orbits such as DRO, Halo orbits, and NRHO.

Comparison with impulsive station-keeping:

| Feature | Impulsive Station-Keeping | Continuous-Thrust Station-Keeping |
|---------|----------|------------|
| Control frequency | Discrete impulses (intervals of hours to days) | Continuously applied |
| Thrust magnitude | Larger (newton level) | Small (millinewton level) |
| Control precision | Limited (drift between impulses) | Fine (continuous correction of deviations) |
| Engineering challenge | Pointing accuracy under attitude instability | Constraints on minimum thrust, maximum thrust, and thrust accuracy |

Key engineering constraints: (1) Thrust bounds: the engine has a minimum stable thrust $F_{\min}$ and a maximum thrust $F_{\max}$. The optimal solution may fall in a region where the required thrust is below $F_{\min}$, in which case either the thrust is increased to make control coarser or Bang-bang modulation is introduced. (2) Thrust direction rate of change: the attitude control system limits the rotation rate of the thrust vector direction.

For the 9:2 NRHO, because its perilune velocity changes drastically, the thrust magnitude required for station-keeping is much larger than that for a Halo orbit at the same Earth-Moon distance, making it a special case where thrust bounds deserve particular attention.

## Impulse Direction Angle

In the specific case of impulsive thrust, the thrust direction reduces to the direction of a single application. The impulse direction angle is the angle between the direction of applied impulsive thrust and the perpendicular to the radius. Lawden's 1963 optimal transfer theory showed that an optimal transfer requires applying an impulse perpendicular to the radius at the apsis (that is, a direction angle of zero) to maximize the contribution of thrust to velocity; this is physically consistent with the tangential thrust assumption for continuous thrust.

## Related Concepts

- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/): optimal switching logic for thrust magnitude, and the discrete pattern that may appear in station-keeping

- [Lawden Arc Law](/en/glossary/dynamics/foundations/lawden-arc-law/): the three-class division of thrust arcs, of which the tangential thrust assumption is a simplified counterpart

- [Electric Propulsion (EP)](/en/glossary/fundamentals/ep/): the physical basis of continuous-thrust systems

- [Two-Impulse Rendezvous](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/): thrust direction application strategies under the impulsive model

- [Pontryagin's Minimum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/): the mathematical basis of the optimal thrust direction

- [Co-state Variables](/en/glossary/dynamics/optimal-control/co-state-variables/): the physical quantities that determine the optimal thrust direction

- [Primer Vector](/en/glossary/dynamics/foundations/primer-vector/): the optimal thrust direction criterion tool proposed by Lawden

## References

- Du et al., 2024, variational analysis of orbital element changes under thrust, including the derivation of Gauss equations for tangential/anti-tangential thrust efficiency, bibliographic details to be completed
