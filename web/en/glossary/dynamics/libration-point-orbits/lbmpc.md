---
title: Lyapunov-Based Model Predictive Control
description: Adds a contraction constraint based on an auxiliary control law to the receding-horizon optimization of model predictive control, making the closed loop at least as stable as the auxiliary Lyapunov controller. At each sampling instant, a finite-horizon optimal control problem is solved, with a hard constraint ensuring that the decrease rate of the Lyapunov function along the closed-loop trajectory is no less than that of the auxiliary control law.
keywords: Lyapunov-based model predictive control, LBMPC, Lyapunov-based model predictive control, contraction constraint, auxiliary control law, recursive feasibility, stationkeeping
author: 天疆说
date: 2026-11-06
lastUpdated: 2026-12-19
wechatShare:
  title: Lyapunov-Based Model Predictive Control
  desc: Contraction constraints, auxiliary control laws, recursive feasibility and stability, and applications in halo orbit stationkeeping and spacecraft swarms.
  image: /logo.png
og:
  title: Lyapunov-Based Model Predictive Control Explained | Term Definition
  description: Lyapunov-based model predictive control adds a contraction constraint to receding-horizon optimization so that the closed loop inherits the stability of the auxiliary control law; covers recursive feasibility, computational cost, and cislunar applications.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lyapunov-Based Model Predictive Control Explained | Term Definition
  description: Lyapunov-based model predictive control adds a contraction constraint to receding-horizon optimization so that the closed loop inherits the stability of the auxiliary control law; covers recursive feasibility, computational cost, and cislunar applications.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/lbmpc/
aliases:
  - LBMPC
  - Lyapunov-based model predictive control
  - Lyapunov-Based Model Predictive Control
  - Lyapunov-based MPC
  - Lyapunov model predictive control
  - Lyapunov-function-based model predictive control
  - Lyapunov predictive control
related:
  - ref: dynamics/libration-point-orbits/lyapunov-stability
    relation: related
  - ref: dynamics/optimal-control/linear-quadratic-optimal-control
    relation: related
  - ref: orbits/stationkeeping
    relation: related
  - ref: dynamics/optimal-control/chance-constraint
    relation: related
  - ref: dynamics/optimal-control/distributionally-robust-optimization
    relation: related
---

# Lyapunov-Based Model Predictive Control

## Definition

Lyapunov-based model predictive control (LBMPC) is a class of nonlinear control methods that explicitly adds a Lyapunov contraction constraint to the receding-horizon optimization of model predictive control. At each sampling instant it solves a finite-horizon optimal control problem; the objective is usually control energy or tracking error, and the constraints include the system dynamics, terminal conditions, state and control constraints, and a Lyapunov function decrease condition given by an auxiliary control law. The contraction constraint requires at the current sampled state that predictive control make the decrease rate of the Lyapunov function no lower than that of the auxiliary control law, so model predictive control inherits the stability of the auxiliary control law\cite{mhaskarStabilizationNonlinearSystems2006}.

Suppose the optimal control problem is solved at time $\tau$ over the interval $[\tau,t_{k+1}]$. Here $t_{k+1}-t_k$ is the segment length of the coarse time grid, the sampling interval $\delta$ of LBMPC is much smaller than it, and $\tau$ advances at each sampling instant within $[t_k,t_{k+1})$.

$$
\min_{\hat{\boldsymbol{u}}} J=\int_{\tau}^{t_{k+1}}\left\|\hat{\boldsymbol{u}}(t)\right\|^{2}dt,
$$

subject to

$$
\dot{\hat{\boldsymbol{x}}}=\boldsymbol{f}(\hat{\boldsymbol{x}},\hat{\boldsymbol{u}}),\qquad
\hat{\boldsymbol{x}}(t_{k+1})=\boldsymbol{x}_{d},\qquad
\hat{\boldsymbol{x}}(t)\in\mathcal{X}_{\mathrm{free}},
$$

$$
\frac{\partial V}{\partial\boldsymbol{x}}\boldsymbol{f}(\boldsymbol{x},\boldsymbol{u})
\le
\frac{\partial V}{\partial\boldsymbol{x}}\boldsymbol{f}(\boldsymbol{x},\boldsymbol{l}(\boldsymbol{x})),
$$

where $\boldsymbol{l}(\boldsymbol{x})$ is a pre-designed auxiliary control law, $V(\boldsymbol{x})$ is the corresponding positive-definite Lyapunov function, and the last inequality is the contraction constraint. It turns closed-loop stability from a property outside the optimization problem into a hard constraint inside the optimization problem, which is the main difference between LBMPC and standard model predictive control that guarantees stability only through a terminal cost or terminal set.

## Auxiliary Control Law and Contraction Constraint

Whether the contraction constraint can be satisfied depends on the design of the auxiliary control law. The auxiliary law is usually obtained by feedback linearization, backstepping, sliding mode control, or Lyapunov redesign, and is required to satisfy actuator constraints and path constraints in the state region of interest. If the auxiliary law itself is infeasible, the contraction constraint will empty the feasible region of the optimization problem.

For a relative motion model that can be written in affine form $\dot{\boldsymbol{x}}=\boldsymbol{A}\boldsymbol{x}+\boldsymbol{D}+\boldsymbol{u}$, take the quadratic Lyapunov function

$$
V=\tfrac{1}{2}\tilde{\boldsymbol{x}}^{\top}\boldsymbol{Q}\tilde{\boldsymbol{x}},\qquad
\tilde{\boldsymbol{x}}=\boldsymbol{x}-\boldsymbol{x}_{d},
$$

where $\boldsymbol{Q}$ is positive definite, and $\boldsymbol{A}$ and $\boldsymbol{D}$ are respectively the linear term of the model and the known term containing nonlinear terms and perturbations. Choose the auxiliary control law

$$
\boldsymbol{l}(\boldsymbol{x})=\dot{\boldsymbol{x}}_{d}-\boldsymbol{A}\boldsymbol{x}-\boldsymbol{D}-\boldsymbol{Q}_{L}\tilde{\boldsymbol{x}},
$$

where $\boldsymbol{Q}_{L}$ is positive definite. Substituting into the model yields $\dot{\boldsymbol{x}}-\dot{\boldsymbol{x}}_{d}=-\boldsymbol{Q}_{L}\tilde{\boldsymbol{x}}$, and along the auxiliary closed loop one obtains

$$
\dot V=-\tilde{\boldsymbol{x}}^{\top}\boldsymbol{Q}\boldsymbol{Q}_{L}\tilde{\boldsymbol{x}}<0,
\qquad \tilde{\boldsymbol{x}}\ne\boldsymbol{0}.
$$

Passing this inequality as a contraction constraint to model predictive control, the closed-loop $\dot V$ satisfies

$$
\dot V_{\mathrm{MPC}}\le\dot V_{\mathrm{aux}}<0.
$$

Under this constraint, model predictive control can choose control inputs different from the auxiliary law to obtain better fuel or tracking performance, without breaking the stability guarantee given by the auxiliary law. The cost is that the optimal solution is restricted to the set of stabilizing controls, so fuel optimality may be lower than that of unconstrained model predictive control.

## Differences from Standard Model Predictive Control

Standard model predictive control relies on a terminal cost, a terminal set, or a sufficiently long prediction horizon to prove stability, and recursive feasibility usually comes from the invariance of the terminal set. LBMPC writes stability into the contraction constraint at each step, so the terminal set can be omitted, and recursive feasibility is instead provided by the tail of the previous step's optimal solution or by the auxiliary law itself.

| Item | Standard Model Predictive Control | Lyapunov-Based Model Predictive Control |
| :--- | :--- | :--- |
| Source of stability | Terminal cost, terminal set, or sufficiently long horizon | Contraction constraint inheriting the auxiliary control law |
| Source of recursive feasibility | Invariance of the terminal set | Tail of the previous step's optimal solution, or the auxiliary law |
| Terminal constraint | Usually requires a terminal set or terminal equality | Terminal set can be omitted while retaining task-required terminal conditions |
| Feasible region | Determined by state and control constraints | Contraction constraint further shrinks the feasible region |
| Main design difficulty | Terminal set, weight matrices, and prediction horizon | Auxiliary control law and Lyapunov function |

When the contraction constraint is a hard constraint, the feasible region of LBMPC is generally smaller than that of standard model predictive control. Actuator saturation, sudden obstacles, or auxiliary-law failure may all make the problem infeasible. Engineering implementations usually prepare three fallbacks: soften the contraction constraint, switch to the auxiliary control law, or replan the reference trajectory.

## Recursive Feasibility and Stability

Under a deterministic model, if the optimal control problem is feasible at time $\tau$, it remains feasible at the next sampling instant $\tau+\delta$, where $\tau+\delta<t_{k+1}$, and the terminal time $t_{k+1}$ of each coarse time grid segment is fixed. The construction takes the nonempty tail of the previous optimal control over $[\tau+\delta,t_{k+1}]$ as the candidate solution. Since the model is deterministic and has no disturbance, the system evolves under the optimal control over $[\tau,\tau+\delta]$, so the starting point of the candidate solution lies exactly on the previous predicted trajectory and thus inherits the terminal conditions, path constraints, and contraction constraint. The existence of the candidate solution proves that the new problem is feasible.

The connection between the end of a segment and the start of a new segment also holds. The terminal equality guarantees $\boldsymbol{x}(t_{k+1})=\boldsymbol{x}_{d}$ for a deterministic model, so when the new segment starts at the coarse node $t_{k+1}$, the state lies exactly at the reference point. At this point take the auxiliary control law as the candidate control; it satisfies the constraints and the contraction constraint, and can provide a feasible solution where the previous segment's tail runs out, so feasibility continues across $t_{k+1}$.

Stability follows directly from the contraction constraint. Assume $V$ is positive definite and radially unbounded; the contraction constraint guarantees

$$
\dot V_{\mathrm{MPC}}\le\dot V_{\mathrm{aux}}<0,\qquad
\tilde{\boldsymbol{x}}\ne\boldsymbol{0},
$$

By Lyapunov's stability theorem, the closed-loop equilibrium is asymptotically stable. Here the auxiliary law and model predictive control do not need to produce the same control input; it suffices that the Lyapunov derivatives of the two along the same state satisfy the above inequality\cite{yuRobustStationkeepingHalo2026}.

The proof above relies on two premises. The model must be deterministic and disturbance-free, otherwise the tail of the candidate solution no longer coincides with the actual trajectory. The auxiliary law must be feasible at the initial state and throughout the reachable region, otherwise the contraction constraint may have no solution. Missions with disturbances need tube-based model predictive control, constraint tightening, or robust contraction constraints, and cannot directly apply the recursive feasibility conclusion of the nominal case.

## Use in Space Missions

Libration-point orbit stationkeeping is a typical scenario for LBMPC. The inherent instability of halo orbits causes errors to grow exponentially along the unstable manifold, and model predictive control can incorporate orbit determination errors, perturbations, and thrust constraints into the receding-horizon optimization together. Yu et al. proposed an auxiliary-controller-independent LBMPC for halo orbit stationkeeping, writing the dissipation condition of a robust control Lyapunov function as two contraction constraints, thereby weakening the dependence of stability on the specific auxiliary law. In numerical simulations under bounded uncertainty and control constraints, the stability region expands to 3 to 5 times that of traditional methods, and the tracking error is reduced by about 50%\cite{yuRobustStationkeepingHalo2026}. Such methods are suitable for cislunar missions requiring long-term autonomous maintenance.

Spacecraft swarm reconfiguration is another application. In a 2026 submitted manuscript, Ren et al. combined multi-agent reinforcement learning with LBMPC into a two-level architecture: reinforcement learning generates a global transfer trajectory on the coarse time grid, LBMPC performs grid refinement and tracking control between adjacent collocation points, and imposes collision avoidance constraints and contraction constraints at each sampling instant. Attitude determines the thrust direction, and the thrust direction in turn affects the relative orbital motion, so the framework optimizes attitude and orbital dynamics in the same six-degree-of-freedom model\cite{renMultiAgentNeuralTrajectory2026}. Reinforcement learning provides warm starts while LBMPC handles constraint satisfaction and stability; this division of labor reduces the online solution burden.

In more general formation keeping, rendezvous, and attitude tracking problems, LBMPC is used in the same way. First design an auxiliary control law that satisfies the constraints, then write its Lyapunov decrease condition as a constraint of model predictive control, and finally use receding-horizon optimization to improve performance within the set of stabilizing controls.

## Limitations

- The auxiliary control law and Lyapunov function must be designed for the specific dynamics. Their construction is not easy for high-dimensional, strongly nonlinear, or strongly coupled systems, and the quality of the auxiliary law directly determines the degree of conservatism.
- The contraction constraint shrinks the feasible region. The farther the auxiliary law is from the optimal control, the greater the fuel or time performance loss of LBMPC relative to standard model predictive control.
- Hard contraction constraints may become infeasible under disturbances, actuator saturation, and sudden constraints. Constraint softening, control-law switching, or replanning is needed; engineering implementations cannot rely only on feasibility proofs for the nominal case.
- Recursive feasibility and stability proofs usually assume a deterministic model, measurable states, and invariant constraints. Model errors, measurement noise, and moving obstacles in real missions break these assumptions and require robust or randomized treatment.
- Each sampling instant requires solving a nonlinear program containing dynamics, terminal conditions, collision avoidance, and contraction constraints, which is more expensive than lookup-table feedback laws. Real-time implementation relies on warm starts, sparse discretization, and efficient sequential convexification solvers.

## Related Concepts

- [Lyapunov Stability](/en/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [LQR and Riccati Equation](/en/glossary/dynamics/optimal-control/linear-quadratic-optimal-control/)
- [Stationkeeping](/en/glossary/orbits/stationkeeping/)
- [Chance Constraint](/en/glossary/dynamics/optimal-control/chance-constraint/)
- [Distributionally Robust Optimization](/en/glossary/dynamics/optimal-control/distributionally-robust-optimization/)
