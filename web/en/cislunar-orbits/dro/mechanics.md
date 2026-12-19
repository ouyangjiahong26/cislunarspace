---
title: DRO Dynamical Mechanisms
description: Retrograde geometry, Jacobi constant constraints and analysis of the sources of stability in CR3BP for distant retrograde orbits.
wechatShare:
  title: DRO Dynamical Mechanisms
  desc: Retrograde geometry, Jacobi constant constraints and analysis of the sources of stability in CR3BP for distant retrograde orbits.
  image: /logo.png
keywords: DRO dynamics, retrograde geometry, Jacobi constant, CR3BP stability, Coriolis effect
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-10-01
permalink: /en/cislunar-orbits/dro/mechanics/
---

> Author of this article: 天疆说
>
> Editing source of this article: [CislunarSpace](https://cislunarspace.cn)
>
> Source: <https://cislunarspace.cn>

# DRO Dynamical Mechanisms

## Retrograde Geometry

The most prominent feature of DRO in the Earth-Moon rotating coordinate system is its retrograde motion, i.e., Retrograde motion: the direction of the spacecraft's orbital motion is opposite to the rotation direction of the Earth-Moon line. In the rotating coordinate system, the orbital angular velocity is $\dot{\theta} < 0$, meaning the spacecraft appears to move backward as seen from the rotating coordinate system \cite{perozziDistantRetrogradeOrbits2017}.

This geometric property can be explained by the angular momentum in the synodic frame. Let the spacecraft's angular momentum in inertial space be $h$; then its effective angular momentum in the rotating coordinate system is:

$$h_{eff} = h - r^2 \dot{\theta}_{frame}$$

For a retrograde orbit, $h_{eff} < 0$, corresponding to a negative effective angular momentum direction. This negative rotation makes the influence of the Coriolis effect on orbital stability completely different from that for prograde orbits.

## Jacobi Constant Constraints

The existence of DRO is constrained by conservation of the CR3BP Jacobi constant $C_J$:

$$C_J = 2 - v^2 + \frac{2(1-\mu)}{r_1} + \frac{2\mu}{r_2} = 2\Omega - v^2$$

where $\Omega = \frac{1-\mu}{r_1} + \frac{\mu}{r_2}$ is the effective potential function.

The $C_J$ values corresponding to DRO are usually in the range $3.0 < C_J < 3.1$, which is a special collision-free region in CR3BP phase space: this region lies between the two main potential wells and corresponds to stable oscillation outside the lunar sphere of influence.

In the rotating coordinate system, $C_J$ can be rewritten as:

$$C_J = x^2 + y^2 + \frac{2(1-\mu)}{r_1} + \frac{2\mu}{r_2} - \dot{x}^2 - \dot{y}^2$$

This shows that at a given position $(x,y)$, the kinetic energy has an upper bound, i.e., Jacobi energy conservation.

## Sources of Stability

DRO's relatively high inherent stability in CR3BP stems from the special interaction between retrograde motion and the Coriolis effect \cite{perozziDistantRetrogradeOrbits2017}.

### Role of the Coriolis Effect

In the rotating coordinate system, the motion of an object is subject to the Coriolis force $-2\boldsymbol{\omega} \times \mathbf{v}$. For prograde orbits, the Coriolis force points radially outward, similar to enhanced centrifugal force, which causes perturbations in certain directions to be amplified. For retrograde orbits, the Coriolis force points radially inward, acting like a stabilizing spring and suppressing the growth of perturbations.

### Connection with Lyapunov Orbits

DRO has a common-origin branch relationship with the Lyapunov periodic orbits near L1/L2, i.e., a bifurcation connection that varies with the energy parameter. As the Jacobi constant $C_J$ decreases and energy increases, the Lyapunov orbit transitions into a DRO through bifurcation. This branch relationship shows that DRO is not an isolated orbit family but part of the CR3BP periodic orbit family \cite{ChenGuanHuaDiYueKongJianDeYuanJuChiNiXingGuiDaoZuJiQiFenChaYanJiu2022}.

## Velocity Components and Orbit Morphology

In the rotating coordinate system, the velocity components of DRO satisfy:

$$v_x^2 + v_y^2 + v_z^2 = 2\Omega - C_J$$

The retrograde characteristic means that, under the convention that the rotation direction is positive y, $v_y < 0$; but this does not mean the entire orbit is reversed, rather it means the net angular momentum is negative. The $v_x$ component of DRO may be positive or negative at different phases of the orbit, forming a nearly elliptical orbit shape \cite{kimuraAnalyticalExpressionDistant2019}; in the three-dimensional case, there are analytic constraints between the amplitude ratios in each direction and the angular velocity ratios, and the eigenvalues of the monodromy matrix can give stability criteria \cite{nishimuraAnalysisDistantRetrograde2020}.

## Numerical Demonstration

The planar CR3BP integrator below demonstrates the shapes of the above two types of orbits in the rotating coordinate system. The trajectories are integrated in the browser by a MoonBit-compiled Wasm module using fixed-step RK4. The initial conditions and mass ratio are taken from e2m2e, and the dynamical equations and Jacobi constant use the same convention. The amplitude slider covers the converged members actually reached by the e2m2e family generation interface within the public envelope, and the actual first and last amplitudes of the current family are displayed below the slider. The demonstration covers the range of members actually generated by this family within the public envelope, including members with C_J below 3.0 and above 3.1, as well as low-amplitude members within the lunar sphere of influence. The description in the main text of 3.0 to 3.1 and outside the sphere of influence refers to the common engineering sub-interval of this family.

<Cr3bpWasmDemo />
