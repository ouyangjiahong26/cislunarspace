---
title: Arc-length Continuation
description: Arc-length continuation is a numerical method for tracing solution curves along parameter branches; combined with the shooting method, it can effectively extend the solution range of periodic orbits.
keywords: arc-length continuation, Arc-length Continuation, parameter continuation, arc-length constraint, periodic orbit
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-04-26
permalink: /en/background/math/continuation/
wechatShare:
  title: Arc-length Continuation
  desc: Arc-length continuation is a numerical method for tracing solution curves along parameter branches; combined with the shooting method, it can effectively extend the solution range of periodic orbits.
  image: /logo.png
---

# Arc-length Continuation

> Author of this article: 天疆说
>
> Site address: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

Arc-length continuation (Arc-length Continuation) is a numerical method for tracing solution curves along parameter branches. Its core idea is: instead of treating the parameter as a free variable and solving directly, introduce the arc length in parameter space as a constraint, so that each iteration step along the solution curve advances in the arc-length direction, thereby bypassing singular points (such as limit points) and achieving global tracing of the solution curve.

## Principles

Arc-length continuation is usually used together with the shooting method. Let the parameter be $\lambda$ and the state variable be $\mathbf{x}$, with the shooting equation $\mathbf{F}(\mathbf{x}, \lambda) = 0$. The arc-length constraint equation is:

$$G(\mathbf{x}, \lambda, s) = \|\mathbf{x} - \mathbf{x}_0\|^2 + (\lambda - \lambda_0)^2 - \Delta s^2 = 0$$

where $\Delta s$ is the prescribed arc-length step size and $(\mathbf{x}_0, \lambda_0)$ is the currently known solution.

Predictor-corrector steps:

1. Predict: advance one step along the tangent vector direction to obtain $(\mathbf{x}_p, \lambda_p)$
2. Correct: using $(\mathbf{x}_p, \lambda_p)$ as the initial value, solve the coupled system of the shooting equation and the arc-length constraint by Newton iteration
3. Step size control: adaptively adjust $\Delta s$ according to the convergence of the correction

## Applications in Cislunar Space

- Halo orbit family continuation: starting from a known planar Lyapunov orbit ($A_z = 0$), gradually increase the $A_z$ amplitude, using the shooting method at each step to solve for the new orbit, until the target amplitude is reached
- DRO family tracing: trace DROs of different configurations along the $A_x$ parameter to draw the complete periodic orbit branch diagram
- NRHO family analysis: trace the branch evolution of Earth-Moon L1/L2 NRHOs as the mass parameter varies

Arc-length continuation extends the shooting method from solving a single orbit to systematically generating an entire orbit family, and is a core tool in libration point orbit design.

## Related Concepts

- [Shooting Method](/en/background/math/shooting-method/)
- [Distant Retrograde Orbit (DRO)](/glossary/orbits/distant-retrograde-orbit-dro/)
- [Near-Rectilinear Halo Orbit (NRHO)](/glossary/orbits/nrho/)
- [Circular Restricted Three-Body Problem (CR3BP)](/glossary/dynamics/libration-point-orbits/cr3bp/)

## References

- Kav movan E M. Characteristics and design strategies for near rectilinear halo orbits within the Earth-Moon system[D]. Purdue University, 2017.
- Seydel R. Practical bifurcation and stability analysis[M]. Springer, 2010.
