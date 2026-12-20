---
title: Shape Parameter
description: A family of parameters that define trajectory geometry in the shape-based method, the best known being the four parameters $[k_0, k_1, k_2, \phi]$ of the exponential sinusoid. In the low-thrust Lambert problem with known departure velocity, the degrees of freedom reduce to a single shape parameter $k_2$, which is the core decision variable of the multi-revolution exponential sinusoid Lambert problem.
keywords: shape parameter, Shape Parameter, exponential sinusoid, shape-based method, low-thrust trajectory, multi-revolution Lambert problem, Petropoulos, Izzo
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Shape Parameter
  desc: 'Shape parameter of the exponential sinusoid: the core decision variable of the multi-revolution low-thrust Lambert problem.'
  image: /logo.png
og:
  title: Shape Parameter Explained | Term Definition
  description: A family of parameters defining trajectory geometry in the shape-based method. The four parameters $[k_0, k_1, k_2, \phi]$ of the exponential sinusoid define the polar-radius curve of a low-thrust trajectory. With known departure velocity, the single parameter $k_2$ becomes the core decision variable of the multi-revolution exponential sinusoid Lambert problem.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Shape Parameter Explained | Term Definition
  description: 'Shape parameter of the exponential sinusoid: the core decision variable of the multi-revolution low-thrust Lambert problem.'
  image: /logo.png
permalink: /en/glossary/fundamentals/shape-parameter/
---

# Shape Parameter

## Definition

In the shape-based method of trajectory design, shape parameters are the free parameters that define the geometric curve of a trajectory. They do not correspond to specific physical quantities; instead, the spacecraft's motion path is parameterized by assuming that the trajectory has some analytical shape (such as an exponential sinusoid or a polynomial curve). The thrust profile, flight time, and fuel consumption of each segment are obtained from the shape parameters by inverse dynamics \cite{izzoLambertsProblemExponential2006}.

The best-known shape parameter system is the exponential sinusoid proposed by Petropoulos (2002), defined by four parameters:

$$
r(\theta) = k_0 \exp\left[k_1 \sin(k_2\theta + \phi)\right]
$$

where $r$ is the polar radius and $\theta$ is the polar angle. The roles of the four parameters (Izzo 2006):

- $k_0$: controls the overall orbit size (distance scale) and determines the maximum and minimum polar radii.

- $k_1$: controls the amplitude of the polar-radius oscillation in each period: the larger $k_1$, the more pronounced the radial spiral fluctuation of the trajectory.

- $k_2$: controls the polar-angle frequency and determines the number of revolutions per orbital period. In Petropoulos's original formula, $k_2$ is exactly the narrow-sense meaning of the shape parameter.

- $\phi$: controls the phase, that is, the initial phase angle of the trajectory at $\theta=0$.

### Dynamical Feasibility

Assuming the spacecraft always thrusts along the tangent direction of the trajectory (tangential thrust), the thrust profile and the polar-angle time history are uniquely determined by the four parameters above (Petropoulos 2002; Izzo 2006):

$$
\frac{F}{m} = \frac{\mu}{r^2} \cdot a(\theta), \qquad \dot{\theta}^2 = \frac{\mu}{r^3} \cdot f(\theta; k_0, k_1, k_2, \phi)
$$

The key point: the trajectory is physically feasible (thrust is always positive and the trajectory does not fold back) if and only if $|k_1 k_2^2| < 1$ (Izzo 2006).

## Multi-Revolution Exponential Sinusoid Lambert Problem

When the departure planet velocity is known, the four parameters reduce to one free parameter $k_2$, the shape parameter. Given $r_1$ (departure position), $r_2$ (target position), $\psi$ (transfer polar angle), and $N$ (number of revolutions), all exponential sinusoids that can connect the two points form a one-parameter family $\mathcal{S}_{k_2}[r_1, r_2, \psi, N]$ parameterized by the departure flight path angle $\gamma_1$ (Izzo 2006).

For trajectories in this family that satisfy dynamical feasibility ($|k_1 k_2^2| < 1$), the flight time $T$ is a monotonic function of $\gamma_1$, which is crucial for the well-posedness and uniqueness of the multi-revolution exponential sinusoid Lambert problem. The Lambert problem is solved by numerical quadrature and the regula falsi method; given $k_2$, $N$, and the flight time, a unique corresponding exponential sinusoid trajectory can be found (Izzo 2006). In interplanetary global optimization, $k_2$ is one of the core decision variables: for example, the optimal N=0 solution from Sun-Earth to Mars corresponds to $k_2 \approx 0.928$, N=1 to $k_2 \approx 0.523$, and N=2 to $k_2 \approx 0.236$ (Izzo 2006, Table 1).

## Relation to Low-Thrust Transfer Design

The appeal of the shape-based method is that it simplifies a complex optimal control problem that would normally require an indirect method (Pontryagin maximum principle plus multi-point boundary value problem) into a search over a few shape parameters. The drawback is unavoidable when the number of shape parameters is limited (at most 4 for the exponential sinusoid): the trajectories it represents are only a subset of all feasible trajectories (shape-restricted optimal rather than globally optimal). Nevertheless, for scheme screening in the preliminary design phase, initial value generation for global optimization algorithms, and rapid scanning of large numbers of trajectory options, it is one of the most practical compromises currently available (Izzo 2006; Vasile et al. 2007).

For assumptions involving polynomially varying amplitude and phase: in low-thrust transfers near libration points, the amplitude and phase can be assumed to vary polynomially with time (linearly or to higher order) to fit spiral transfer characteristics, but this is only a heuristic model for a particular orbit family, and its generality is inferior to the shape parameters of the exponential sinusoid (Petropoulos 2002).

## Related Concepts

- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Newton-Raphson Method](/en/glossary/dynamics/numerical-methods/newton-raphson-method/)

## References

- Petropoulos, 2002, Ph.D. dissertation, Purdue University (original proposal of the exponential sinusoid shape-based method)

- Vasile, Schütze et al., 2007 (extension of the exponential sinusoid method with shape-based methods using more free parameters, trading curve fidelity against search dimension)
