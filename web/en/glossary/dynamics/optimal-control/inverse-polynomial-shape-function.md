---
permalink: /en/glossary/dynamics/optimal-control/inverse-polynomial-shape-function/
title: Shape-Based Method
description: A class of trajectory design methods that parameterize the geometry of low-thrust orbits with analytic function families (inverse polynomials, exponential sinusoids, Fourier series, etc.) and derive the thrust profile by inverting the equations of motion. The resulting approximate trajectories are used as initial guesses for subsequent numerical optimization (direct collocation or indirect methods), greatly narrowing the search space.
keywords: shape-based method, shape-based method, inverse polynomial shape function, exponential sinusoid, low-thrust orbit design, trajectory initial guess generation, low-thrust transfer, orbit optimization, astrodynamics
---

# Shape-Based Method

## Definition

The shape-based method prescribes the geometric shape of a low-thrust orbit in advance (usually parameterizing the polar radius $r(t)$ or polar angle $\theta(t)$ as an analytic function of time), then derives from the equations of motion the thrust acceleration profile $\mathbf{a}_T(t)$ required to realize that shape\cite{wallShapeBasedApproachLowThrust2009}. This bypasses the full optimal control solution and gives fast approximate trajectories as initial guesses for subsequent high-fidelity numerical optimization (direct collocation or [indirect shooting](/en/glossary/dynamics/optimal-control/indirect-shooting/)), see Petropoulos and Longuski 2004\cite{petropoulosShapeBasedAlgorithmAutomated2004}.

It is especially useful in the initial design stage of low-thrust missions: the design space is huge and NLP solvers struggle to converge without an initial guess.

## Inverse Polynomial Shape Function

The inverse polynomial shape function specifies the orbit's polar radius in the following form:

$$
r(\theta) = \frac{1}{a_0 + a_1\theta + a_2\theta^2 + \dots + a_n\theta^n}
$$

where $\theta$ is the polar angle (usually the true anomaly or a generalized angular coordinate). The coefficients $a_i$ are design variables that must satisfy initial and final position and velocity boundary conditions and keep the thrust magnitude within the allowable range.

The "inverse" meaning lies in the representation $r = 1/P(\theta)$ rather than $r = P(\theta)$, which has a natural advantage for trajectories with large radial variation ($r$ spans three orders of magnitude from LEO altitude of about 300 km to lunar distance of about 384,000 km): $r \to \infty$ corresponds to $P(\theta) \to 0$, which is a well-conditioned limit.

Derivation of the thrust profile: substitute the shape into the polar equations of motion:

$$
\ddot{r} - r\dot{\theta}^2 = -\frac{\mu}{r^2} + a_{T,r}, \qquad r\ddot{\theta} + 2\dot{r}\dot{\theta} = a_{T,\theta}
$$

and solve for $a_{T,r}(\theta)$ and $a_{T,\theta}(\theta)$.

## Other Shape Functions

| Shape type | Functional form | Typical use |
|---|---|---|
| Inverse polynomial | $r = 1 / \sum a_i \theta^i$ | Large radial span, Earth escape spiral |
| Exponential sinusoid | $r = k_0 \exp[k_1 \sin(k_2\theta + \phi)]$ | Low-thrust spiral transfer (Petropoulos and Longuski) |
| Fourier series | $r(\theta) = a_0 + \sum(a_n\cos n\theta + b_n\sin n\theta)$ | Periodic orbits, resonant transfers |
| Polynomial (direct) | $r(\theta) = \sum a_i \theta^i$ | Short arcs, small radial variation |
| Velocity shaping | Directly prescribe $v_r(\theta)$, $v_\theta(\theta)$ | Designs with constrained thrust direction or eclipse considerations |

## Why Use Shape-Based Methods

1. Fast: the thrust is solved analytically, and the shape determination stage does not require an NLP.
2. Feasibility screening: design options that exceed the thrust magnitude limit or produce retrograde motion can be ruled out very early, without NLP cost\cite{depascalePreliminaryDesignLowThrust2006}.
3. Automatically satisfies boundary conditions: the shape satisfies endpoint position and velocity constraints by construction\cite{gondelachHodographicShapingMethodLowThrust2015}.
4. Initial guess within the convergence domain: shape-based trajectories usually lie within the convergence basin of the high-fidelity optimizer, greatly shortening the total solve time.

Limitations: the shape-based method forces a prescribed functional form, which may not contain the true optimal trajectory. It is only a starting point and cannot replace rigorous optimization.

## Applications to Cislunar Trajectories

For cislunar low-thrust transfers, inverse polynomial and exponential sinusoid shapes have been used to generate initial guesses for direct collocation solvers (Gauss pseudospectral method, Hermite-Simpson). The large radial variation from LEO altitude (~300 km) to lunar distance (~384,000 km) naturally fits the inverse polynomial form.

For transfers between periodic orbits in the CR3BP (such as halo to DRO), the shape is usually specified in the rotating frame, the required thrust is solved in the synodic frame, and then transformed to the inertial frame for propagation\cite{taheriShapeBasedApproximation2012}.

## Related Concepts

- [Direct Collocation and Numerical Methods for Optimal Control](/en/glossary/dynamics/optimal-control/hermite-simpson-method/)

- [Gauss Pseudospectral Method (GPM)](/en/glossary/dynamics/optimal-control/pseudospectral-method/)

- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)

- [Low-Thrust Propulsion](/en/glossary/fundamentals/ep/)

- [Chebyshev Polynomial](/en/glossary/fundamentals/chebyshev-polynomial/)
