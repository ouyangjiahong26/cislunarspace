---
title: Amplitude Condition & Effective Phase
description: 'The amplitude-phase parameterization of Lissajous/halo orbits near CR3BP libration points: the in-plane amplitude $A_x$ and out-of-plane amplitude $A_z$ are coupled into a halo periodic solution through the Richardson third-order nonlinear amplitude constraint $l_1 A_x^2 + l_2 A_z^2 + \Delta = 0$. The effective phase $(\Phi, \Psi)$ maps the four-dimensional Lissajous torus onto a two-dimensional effective phase plane (EPP), simplifying orbital maneuver design and transit avoidance analysis.'
keywords: amplitude condition, Amplitude Condition, effective phase, Effective Phase, EPP, effective phase plane, Richardson third-order solution, halo orbit, Lissajous orbit, in-plane amplitude, out-of-plane amplitude, amplitude correction maneuver
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Amplitude Condition & Effective Phase
  desc: 'The amplitude-phase parameterization of Lissajous/halo orbits near CR3BP libration points: from the Richardson constraint to the EPP plane.'
  image: /logo.png
og:
  title: Amplitude Condition & Effective Phase Explained | Term Definition
  description: 'The amplitude-phase parameterization of Lissajous/halo orbits near CR3BP libration points: in-plane and out-of-plane amplitudes are coupled into a halo periodic solution through the Richardson third-order nonlinear constraint. The effective phase maps the four-dimensional torus onto the two-dimensional EPP plane, simplifying orbital maneuvers and transit avoidance.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Amplitude Condition & Effective Phase Explained | Term Definition
  description: 'The amplitude-phase parameterization of Lissajous/halo orbits near CR3BP libration points: the Richardson constraint and the EPP plane.'
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/amplitude-condition/
---

# Amplitude Condition & Effective Phase

> Author of this article: 天疆说
>
> Site URL: [https://cislunarspace.cn](https://cislunarspace.cn)

## What Is the Amplitude Condition?

The linearized motion near a CR3BP libration point can be decomposed into two approximately independent simple harmonic oscillations in the xy-plane and along the z-axis. The in-plane oscillation frequency is $\omega$ and the out-of-plane frequency is $\nu$; the two are generally incommensurable, which is the linear approximation of a Lissajous orbit\cite{richardsonAnalyticConstructionPeriodic1980a}.

Halo-type periodic orbits require the in-plane and out-of-plane frequencies to be equal after nonlinear corrections. When Richardson\cite{richardsonAnalyticConstructionPeriodic1980a} constructed a third-order analytic approximation with the Lindstedt-Poincaré method, he found that secular terms that cannot be eliminated through frequency expansion appear in the third-order z equation. To complete a third-order expansion free of secular terms, a nonlinear algebraic constraint between the in-plane amplitude $A_x$ and the out-of-plane amplitude $A_z$ must be imposed, namely the amplitude condition\cite{richardsonAnalyticConstructionPeriodic1980a}:

$$
l_1 A_x^2 + l_2 A_z^2 + \Delta = 0 \tag{18}
$$

where $l_1$, $l_2$, and $\Delta$ are constant coefficients determined by the libration point location and the mass parameter $\mu$; specific values are given in Appendix I of Richardson's 1980 work, and values for the Sun-Earth libration points are listed in the tables of that paper\cite{richardsonAnalyticConstructionPeriodic1980a}. This condition shows that $A_x$ and $A_z$ are not independent parameters: once one is selected, the other is constrained. When the amplitude condition is not satisfied, the orbit degenerates into an unclosed Lissajous trajectory whose in-plane and out-of-plane frequencies are incommensurable, rather than a periodic halo orbit.

The amplitude condition also has two branches (n=1 and n=3), distinguished by the switching function $\delta_n = 2-n$ in the phase constraint relation $\psi = \phi + n\pi/2$, corresponding to the Northern and Southern family bifurcations of halo orbits\cite{richardsonAnalyticConstructionPeriodic1980a}. Changing the sign of $A_z$ switches from the Northern family to the Southern family.

The amplitude condition sets a lower bound on $A_x$ for halo orbits ($A_{x,\min}=\sqrt{-\Delta/l_1}$ when $A_z=0$). For the Sun-Earth $L_1$ point, for example, $A_{x,\min}$ is about 14% of the normalized distance, equivalent to about 200,000 km\cite{richardsonAnalyticConstructionPeriodic1980a}.

## In-Plane and Out-of-Plane Amplitudes

Together referred to as the two amplitude parameters of a libration point orbit:

- In-plane amplitude $A_x$: the maximum deviation of a Lissajous/halo orbit within the xy-plane (the orbital plane of the synodic frame), directly related to the scale of the orbit in the x and y directions ($y_{\max} = \bar{k} A_x$, where $\bar{k}$ is a linear system constant).

- Out-of-plane amplitude $A_z$: the maximum oscillation height of a Lissajous/halo orbit along the z direction, determining how far the orbit rises relative to the libration point orbital plane.

In the Sun-Earth system, Canalias and Masdemont\cite{canaliasComputingNaturalTransfers2008} showed that Lissajous orbits with large in-plane amplitude (above about $10^5$ km) and small out-of-plane amplitude (below about $1.5\times 10^5$ km) are best suited as target orbits for inter-system (Sun-Earth to Earth-Moon) transfers, because the manifolds of such orbits are easier to patch across systems with low delta-v.

## Effective Phase and the Effective Phase Plane (EPP)

Belló et al.\cite{belloInvariantManifoldsLagrangian2010} noted that the solutions for Lissajous orbits (and the linear approximation of halo orbits) have the following form:

$$
\begin{aligned}
x(t) &= A_x \cos(\omega t + \phi), \\
y(t) &= \bar{k} A_x \sin(\omega t + \phi), \\
z(t) &= A_z \cos(\nu t + \psi).
\end{aligned}
$$

The CR3BP is an autonomous system, so the time origin can be shifted arbitrarily. This leads to the key observation: with amplitudes $A_x$ and $A_z$ unchanged, a time reset $t \to t - t_0$ is equivalent to a phase shift $\phi \to \phi + \omega t_0$, $\psi \to \psi + \nu t_0$. Therefore one can define:

- In-plane effective phase $\Phi = \omega t + \phi \pmod{2\pi}$,

- Out-of-plane effective phase $\Psi = \nu t + \psi \pmod{2\pi}$,

They compress time and the original phases into two angular variables. On a Lissajous orbit with given amplitudes, the state $(\vec{r}, \vec{v})$ is in one-to-one correspondence with the effective phase pair $(\Phi, \Psi)$. From a dynamical systems perspective, a Lissajous orbit is a two-dimensional torus (2-torus), and $\Phi$ and $\Psi$ are precisely its action-angle variables\cite{belloInvariantManifoldsLagrangian2010}.

The Effective Phases Plane (EPP) is the two-dimensional plane with coordinates $(\Phi, \Psi)$. In the EPP:

- A Lissajous trajectory is a straight line segment moving at constant speed with slope $\nu/\omega$ (about 0.966–0.965 for Sun-Earth $L_1$/$L_2$), appearing as a polyline that periodically crosses boundaries within the compact representation $[0,2\pi] \times [0,2\pi]$.

- Transit exclusion zones (such as the 3° solar disk cone for Sun-Earth $L_1$ or the Earth penumbra disk for $L_2$) appear in the EPP as quasi-elliptical curves. Transit times are then given by the intersection of the trajectory line with the exclusion zone boundary, turning transit prediction and avoidance into geometric calculations rather than high-dimensional integration\cite{belloInvariantManifoldsLagrangian2010}.

### EPP-Based Orbital Maneuver Design

Within the EPP framework, an in-plane maneuver (xy-plane impulse) changes the in-plane effective phase $\Phi$, while an out-of-plane maneuver (z-direction impulse) changes the out-of-plane effective phase $\Psi$, without changing the amplitudes ($A_x$ and $A_z$ remain unchanged):

$$
\phi_f - \phi_i = -2(\omega t_m - \beta + \phi_i) \pmod{2\pi}, \quad
\psi_f - \psi_i = -2(\nu t_m + \psi_i) \pmod{2\pi}
$$

where $\beta$ is a direction angle determined by the linear system constants $c$ and $\bar{k}$. This is the mathematical basis of the LOEWE (Lissajous Orbit Ever Without Eclipse) strategy proposed by Belló et al.: a single impulse maneuver at a corner of the Lissajous figure in the yz projection (where velocity is minimum) can skip the exclusion zone without changing the orbital amplitude. For a Lissajous orbit on the scale of the Sun-Earth Herschel/Planck mission, this strategy requires only about 15 m/s per 6 years\cite{belloInvariantManifoldsLagrangian2010}.

### Amplitude Correction Maneuver

When the Lissajous orbit reached by a zero-cost transfer (natural entry using manifolds) deviates significantly from the target amplitude, an amplitude correction maneuver must be applied. In the EPP framework, the z impulse to correct the out-of-plane amplitude from $A_z^{(i)}$ to $A_z^{(f)}$ is given by the following formula\cite{belloInvariantManifoldsLagrangian2010}:

$$
\frac{\Delta \dot{z}}{\nu} = A_z^{(i)} \sin(\nu t_m + \psi_i) \pm \sqrt{A_z^{(f)2} - A_z^{(i)2} \cos^2(\nu t_m + \psi_i)}
$$

Increasing the amplitude ($A_z^{(f)} \ge A_z^{(i)}$) can be performed at any time. Decreasing the amplitude is feasible only when the current z component does not exceed the target amplitude. The optimal maneuver time satisfies $\nu t_m + \psi_i = \pi/2 + k\pi$, at which the minimum fuel consumption is $|A_z^{(f)} - A_z^{(i)}|$. In-plane amplitude correction follows a similar rule, but must additionally account for the constraint of nulling the unstable mode ($A_1$ component)\cite{canaliasComputingNaturalTransfers2008,belloInvariantManifoldsLagrangian2010}.

## Related Concepts

- [Halo Orbit](/glossary/orbits/halo-orbit/)

- [Lissajous Orbit](/glossary/orbits/lissajous-orbit/)

- [Lindstedt-Poincaré Method](/glossary/fundamentals/lindstedt-poincare-method/)

- [Circular Restricted Three-Body Problem (CR3BP)](/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Invariant Manifold](/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Action-Angle Variables](/en/glossary/dynamics/foundations/canonical-variables/)
