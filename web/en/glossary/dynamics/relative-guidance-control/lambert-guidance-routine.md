---
title: Lambert Guidance Routine
description: 'An algorithm that embeds the solution of Lambert''s problem into real-time closed-loop guidance during the boost phase: at each integration step it solves the Lambert problem from the current state to the target point to obtain the required velocity, uses the difference from the current velocity as the thrust direction command, and shuts down to ballistic flight when the remaining velocity increment reaches zero. Covers the velocity-to-be-gained $v_G$, the Lambert computation plane, differences from open-loop Lambert transfer and Q/explicit guidance, and extensions such as terminal velocity matching.'
keywords: Lambert Guidance Routine, Lambert guidance routine, Lambert guidance, LGR, velocity-to-be-gained, closed-loop guidance, intercept guidance, boost-phase guidance
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Lambert Guidance Routine
  desc: 'Embedding Lambert''s problem in a real-time closed loop: a classic boost-phase guidance algorithm.'
  image: /logo.png
og:
  title: Lambert Guidance Routine Explained | Term Definition
  description: 'An algorithm that embeds the solution of Lambert''s problem into real-time closed-loop guidance during the boost phase: at each integration step it solves the Lambert problem from the current state to the target point to obtain the required velocity, uses the difference from the current velocity as the thrust direction command, and shuts down to ballistic flight when the remaining velocity increment reaches zero.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lambert Guidance Routine Explained | Term Definition
  description: 'An algorithm that embeds the solution of Lambert''s problem into real-time closed-loop guidance during the boost phase: at each integration step it solves the Lambert problem from the current state to the target point to obtain the required velocity, uses the difference from the current velocity as the thrust direction command, and shuts down to ballistic flight when the remaining velocity increment reaches zero.'
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/lambert-guidance-routine/
---

# Lambert Guidance Routine

## Definition

The Lambert Guidance Routine (Lambert Guidance Routine, LGR, also abbreviated Lambert guidance) is an algorithm that embeds the solution of [Lambert's problem](/en/glossary/fundamentals/lamberts-problem/) into real-time closed-loop guidance during the boost phase. Each guidance cycle performs the following three steps\cite{burnsLambertGuidanceRoutine2004}:

1. Solve Lambert's problem once using the current state $(\vec r_M,\vec v_M)$, the predetermined target point $\vec r_2$, and the remaining flight time $t_f$, to obtain the velocity that should be held, $\vec v_{\text{LAMBERT}}$.
2. Compute the velocity-to-be-gained $\vec v_G=\vec v_{\text{LAMBERT}}-\vec v_M$.
3. Command thrust along the direction of $\vec v_G$; when $|\vec v_G|$ falls below a threshold, shut down the engine and switch to ballistic flight to the target.

This is a closed-loop iterative process: each step re-solves Lambert's problem based on the current actual state, so it is naturally robust to perturbations, wind loads, and thrust deviations, without needing to pre-design an accurate open-loop nominal trajectory.

## Lambert Computation Plane and Coordinate Transformation

$\vec r_1$ (the current missile/spacecraft position) and $\vec r_2$ (the target point) uniquely determine a plane called the Lambert computation plane. The two-dimensional Lambert equation is solved in the plane for $\vec v_{\text{LAMBERT}}^{(2D)}$, and the result is transformed back to the ECI inertial frame through two rotations about $Z$ and $Y'$ and one roll about $X''$; see the appendix for details. This two-dimensional solution plus three-dimensional mapping approach avoids direct iteration in three dimensions.

The transfer angle $\theta_f$ is given by the dot product of the two vectors:

$$
\cos\theta_f=\frac{\vec r_1\cdot\vec r_2}{|\vec r_1|\,|\vec r_2|}
$$

and the dimensionless energy parameter $\lambda=|\vec r_1|V^2/\mu$ (the ratio of twice the kinetic energy to the potential energy) is defined: $\lambda<2$ is an elliptic orbit, $\lambda=2$ is parabolic, and $\lambda>2$ is hyperbolic. Common implementations use the secant method to iterate the Lambert equation to convergence, with the allowed range of $\lambda$ restricted to elliptic.

## Differences from Open-Loop Lambert Transfer and Other Guidance Methods

- Compared with open-loop Lambert transfer (Lambert orbit transfer): the open-loop usage solves Lambert's problem once offline to obtain the initial velocity increment $\Delta\vec v$, applies it, and then flies ballistically without real-time correction. LGR re-solves it every guidance cycle and automatically corrects deviations. The former is an orbit design tool, the latter a guidance law.
- Compared with Q guidance and explicit guidance ([explicit guidance law](/en/glossary/dynamics/relative-guidance-control/explicit-guidance-law/)): Q guidance is based on a costate-gain matrix. Explicit guidance directly integrates the nominal equations and requires terminal constraints to be satisfied. The distinguishing feature of LGR is that it explicitly calls a Lambert solver as the module that computes the velocity that should be held.
- Compared with Apollo lunar module P64 guidance: P64 is polynomial / Lambda guidance, not Lambert guidance. Chinese literature occasionally states that one of the most demanding tasks of the Apollo guidance computer was Lambert guidance, which is a confusion; Apollo's Lambert solutions were used for mission planning (on the ground), not for real-time flight guidance.
- Compared with midcourse Lambert corrections: Lambert solutions are also used as reference-impulse computations for midcourse orbit corrections (see [multi-impulse maneuver](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)); that is offline impulse design and differs from LGR.

## Key Engineering Parameters

- Scheduled arrival time $T_A$ / flight time $t_f$: determines the orbit shape (high trajectory vs. low trajectory) and the terminal velocity matching $\Delta v$. The longer $t_f$, the higher the trajectory and the smaller the terminal velocity, so the larger the velocity difference that must be supplied. Powell's method is commonly used to optimize $t_f$ (equivalently, the launch delay $T_D$) so as to minimize the terminal $\Delta v$.

- Shutdown threshold: main thrust stops when $|\vec v_G|$ falls below the threshold. If too low, guidance cycles are tight and real-time algorithm requirements are high. If too high, the residual is large.

- Pitch program in the atmosphere: a fixed fly-out flight-path angle schedule is used in the low-altitude segment to suppress aerodynamic losses; after leaving the atmosphere, switch to pure Lambert commands.

- Target position offset (White offset): compensates for systematic errors from Lambert assumptions such as instantaneous burns and a uniform gravity field by artificially offsetting the guidance target by a small amount so that the actual trajectory lands at the desired point.

## Extension: Position + Velocity Dual Matching

Classic LGR guarantees only terminal position matching. In the interceptor scenario, Burns-Scherock adds a fourth-stage short impulse so that the terminal velocity also matches the target; after position and velocity are both matched, the interceptor flies along with the target's trajectory. The procedure is:

1. The first pass guides to the target position $\vec R_T$ using LGR and estimates $\Delta\vec V$ at closest approach.
2. Bias the guidance target to $\vec R_{\text{offset}}=\vec R_T-\Delta\vec R$ ($\Delta\vec R$ is the position deviation caused by the fourth-stage impulse).
3. The fourth stage ignites along the direction of $\Delta\vec V$ at a distance $\Delta T$ from the target.
4. Because the second-pass path changes slightly, $\Delta\vec V$ must be iterated to convergence, usually converging in 2-3 iterations.

## Key Application Points

- Boost-phase intercept guidance: the standard guidance mode for ballistic missile interceptors and strategic target missiles\cite{joonhyungparkMissAnalysisLambert2000}.

- Launch vehicle orbit insertion: boost guidance for reaching the insertion point at a fixed time.

- Ascent-phase intercept/rendezvous: real-time guidance from a ground or suborbital launch to a specified point in space.

- Cannot directly control terminal velocity: classic LGR controls position only; velocity matching requires an additional impulse.

## Related Concepts

- [Lambert's Problem](/en/glossary/fundamentals/lamberts-problem/)

- [Explicit Guidance Law](/en/glossary/dynamics/relative-guidance-control/explicit-guidance-law/)

- [Multi-Impulse Maneuver](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)

- [Double-Pulse Orbit Transfer](/en/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
