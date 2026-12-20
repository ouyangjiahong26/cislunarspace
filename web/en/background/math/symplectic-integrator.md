---
title: Symplectic Integrator
description: A symplectic integrator is a class of numerical integration methods that preserve the geometric structure of the phase space of Hamiltonian systems (the symplectic form), and can keep the system's energy and other conserved quantities free of systematic drift over long-term integration.
keywords: symplectic integrator, Symplectic Integrator, Hamiltonian system, symplectic-preserving integration, energy conservation, numerical methods in celestial mechanics
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-04-26
permalink: /en/background/math/symplectic-integrator/
wechatShare:
  title: Symplectic Integrator
  desc: A symplectic integrator is a class of numerical integration methods that preserve the geometric structure of the phase space of Hamiltonian systems (the symplectic form), and can keep the system's energy and other conserved quantities free of systematic drift over long-term integration.
  image: /logo.png
---

# Symplectic Integrator

> Author of this article: 天疆说
>
> Site address: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

A symplectic integrator (Symplectic Integrator) is a special class of numerical integration methods whose core property is preserving the geometric structure of the phase space of Hamiltonian systems, namely the symplectic form (Symplectic Form). For conservative systems in celestial mechanics (Hamiltonian systems), symplectic integrators can keep conserved quantities such as energy free of systematic drift over long-term integration.

## Principles

### Hamiltonian Systems

The equations of motion of a Hamiltonian system can be written as:

$$\dot{\mathbf{q}} = \frac{\partial H}{\partial \mathbf{p}}, \quad \dot{\mathbf{p}} = -\frac{\partial H}{\partial \mathbf{q}}$$

where $H(\mathbf{q}, \mathbf{p})$ is the Hamiltonian, $\mathbf{q}$ is the generalized coordinate, and $\mathbf{p}$ is the generalized momentum.

### Symplectic Geometry

The phase space flow of a Hamiltonian system is a symplectic flow, i.e., it preserves the symplectic 2-form $d\mathbf{q} \wedge d\mathbf{p}$. Ordinary numerical integration methods (such as standard Runge-Kutta methods) do not preserve the symplectic structure, resulting in systematic energy drift over long-term integration.

### Symplectic Euler

The simplest first-order symplectic integrator:

$$\mathbf{p}_{n+1} = \mathbf{p}_n + \Delta t \cdot \frac{\partial H}{\partial \mathbf{q}}(\mathbf{q}_n, \mathbf{p}_{n+1})$$
$$\mathbf{q}_{n+1} = \mathbf{q}_n + \Delta t \cdot \frac{\partial H}{\partial \mathbf{p}}(\mathbf{q}_n, \mathbf{p}_{n+1})$$

### Störmer-Verlet Method

A second-order symplectic integrator, also known as the leapfrog method:

$$\mathbf{p}_{n+1/2} = \mathbf{p}_n + \frac{\Delta t}{2} \cdot \frac{\partial H}{\partial \mathbf{q}}(\mathbf{q}_n)$$
$$\mathbf{q}_{n+1} = \mathbf{q}_n + \frac{\Delta t}{2} \cdot \left( \frac{\partial H}{\partial \mathbf{p}}(\mathbf{q}_n) + \frac{\partial H}{\partial \mathbf{p}}(\mathbf{q}_{n+1}) \right)$$
$$\mathbf{p}_{n+1} = \mathbf{p}_{n+1/2} + \frac{\Delta t}{2} \cdot \frac{\partial H}{\partial \mathbf{q}}(\mathbf{q}_{n+1})$$

### Splitting Methods

Decompose the Hamiltonian into separable parts $H = T(\mathbf{p}) + V(\mathbf{q})$, and integrate kinetic energy and potential energy separately:

$$\mathbf{p} \leftarrow e^{\Delta t \cdot \nabla_{\mathbf{p}} T} \mathbf{p} \quad \text{(drift)}$$
$$\mathbf{q} \leftarrow e^{\Delta t \cdot \nabla_{\mathbf{q}} V} \mathbf{q} \quad \text{(kick)}$$

Typical implementation: Spring integrator (physical interpretation of Störmer-Verlet)

## Applications in Cislunar Space

- Long-term orbit evolution simulation: long-term propagation of interplanetary probe orbits requires $10^5$~$10^8$ revolutions of integration; symplectic integrators guarantee no energy drift and reliable results
- Multi-body problem integration: for long-term integration of the restricted three-body problem, symplectic integrators perform better than ordinary RK methods
- Nested three-body problems in the Solar System: long-term orbital evolution studies of giant planets such as Jupiter and Saturn
- Periodic orbit computation: symplectic integrators can be used to search for periodic orbits (through phase diagram analysis) and are an important tool in CR3BP periodic orbit research

## Comparison with Runge-Kutta Methods

| Feature | Symplectic Integrator | Standard Runge-Kutta |
| :--- | :--- | :--- |
| Energy conservation | Preserved long-term | Systematic drift |
| Phase space structure | Preserves symplectic form | Not preserved |
| Accuracy | Comparable at the same order | Comparable at the same order |
| Computational cost | Comparable | Comparable |
| Applicable scenarios | Long-term integration, separable Hamiltonian systems | Short-term integration, non-conservative systems |

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/glossary/dynamics/libration-point-orbits/cr3bp/)
- Ephemeris Model
- [Shooting Method](/en/background/math/shooting-method/)

## References

- Hairer E, Lubich C, Wanner G. Geometric numerical integration[M]. Springer, 2006.
- Sanz-Serna J M, Calvo M P. Numerical Hamiltonian problems[M]. Chapman & Hall, 1994.
