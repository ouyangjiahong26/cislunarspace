---
title: Coriolis Theorem / Transport Theorem
description: 'The relation between the time derivatives of the same vector in an inertial frame and in a rotating frame: $(\mathrm d\vec q/\mathrm dt)_I=(\mathrm d\vec q/\mathrm dt)_R+\vec\omega\times\vec q$. This article covers its derivation, the process by which two applications to the position vector produce the Coriolis acceleration $2\vec\omega\times\vec v_R$ and the centrifugal acceleration $\vec\omega\times(\vec\omega\times\vec r)$, and the basic usage for deriving the CR3BP equations of motion in the [Synodic Frame](/en/glossary/fundamentals/synodic-frame/) and the precise soft-landing dynamics in body-fixed frames such as the lunar-fixed frame.'
keywords: Coriolis Theorem, Coriolis theorem, Transport Theorem, transport theorem, Coriolis acceleration, centrifugal acceleration, rotating frame, synodic frame, lunar-fixed frame
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Coriolis Theorem
  desc: The relation between time derivatives of a vector in inertial and rotating frames, the foundation for deriving CR3BP and body-fixed-frame equations of motion.
  image: /logo.png
og:
  title: Coriolis Theorem Explained | Equations of Motion in Rotating Frames
  description: The relation between time derivatives of the same vector in inertial and rotating frames. Covers the derivation, the process by which two applications to the position vector produce Coriolis and centrifugal accelerations, and basic usage for deriving spacecraft equations of motion in synodic and lunar-fixed frames.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Coriolis Theorem Explained | Equations of Motion in Rotating Frames
  description: The relation between time derivatives of the same vector in inertial and rotating frames. Covers the derivation, the process by which two applications to the position vector produce Coriolis and centrifugal accelerations, and basic usage for deriving spacecraft equations of motion in synodic and lunar-fixed frames.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/coriolis-theorem/
---

# Coriolis Theorem / Transport Theorem

## Definition

The Coriolis theorem (Coriolis theorem, also called the transport theorem) describes the relation between the time derivatives of the same vector in an inertial frame $\mathcal I$ and in a reference frame $\mathcal R$ rotating relative to the inertial frame with angular velocity $\vec\omega$. For any vector $\vec q$,

$$
\left(\frac{\mathrm d\vec q}{\mathrm dt}\right)_{\!\mathcal I}
=
\left(\frac{\mathrm d\vec q}{\mathrm dt}\right)_{\!\mathcal R}
+
\vec\omega\times\vec q.
$$

$\vec\omega$ is the instantaneous angular velocity of $\mathcal R$ relative to $\mathcal I$. The vector itself is independent of the reference frame, but its components and the operation of differentiation with respect to time vary with the reference frame, and the Coriolis theorem is exactly the transformation law for the latter. It is the basis for deriving spacecraft equations of motion in all rotating reference frames such as the [Synodic Frame](/en/glossary/fundamentals/synodic-frame/), the lunar-fixed frame, and the Earth-fixed frame\cite{szebehelyTheoryOrbitRestricted1967}.

## Derivation Key Points

Let the three unit basis vectors of $\mathcal R$ be $\hat e_1, \hat e_2, \hat e_3$; then $\vec q=q_1\hat e_1+q_2\hat e_2+q_3\hat e_3$. Differentiating with respect to $t$ in $\mathcal I$:

$$
\left(\frac{\mathrm d\vec q}{\mathrm dt}\right)_{\!\mathcal I}
= \sum_i \dot q_i\hat e_i + \sum_i q_i\!\left(\frac{\mathrm d\hat e_i}{\mathrm dt}\right)_{\!\mathcal I}.
$$

The first term is the derivative in $\mathcal R$ ($\hat e_i$ is treated as constant in $\mathcal R$). In the second term, the unit basis vectors rotate in $\mathcal I$ according to $\mathrm d\hat e_i/\mathrm dt=\vec\omega\times\hat e_i$. Substituting back gives the Coriolis theorem.

## Two Applications: Coriolis Acceleration and Centrifugal Acceleration

Applying the Coriolis theorem to the position vector $\vec r$ (the position of an object at the origin of the rotating frame relative to that origin), the first application gives the velocity transformation

$$
\vec v_I = \vec v_R + \vec\omega\times\vec r,
$$

where $\vec v_I, \vec v_R$ are the time derivatives of $\vec r$ in $\mathcal I, \mathcal R$, respectively. Differentiating once more with respect to $t$ (noting that $\vec\omega$ may also vary with time in $\mathcal R$) and collecting terms gives the acceleration transformation:

$$
\vec a_I
= \vec a_R
+ 2\,\vec\omega\times\vec v_R
+ \dot{\vec\omega}\times\vec r
+ \vec\omega\times(\vec\omega\times\vec r).
$$

The three terms on the right-hand side are respectively called:

- Coriolis acceleration $2\vec\omega\times\vec v_R$: appears only when the object moves relative to the rotating frame, with direction perpendicular to $\vec v_R$.
- Euler acceleration $\dot{\vec\omega}\times\vec r$: appears only when the angular velocity of the rotating frame changes, and is zero for a uniformly rotating frame.
- Centrifugal acceleration $\vec\omega\times(\vec\omega\times\vec r)$: always points away from the rotation axis, with magnitude $\omega^2\rho$ ($\rho$ is the distance to the rotation axis).

## Application in the CR3BP Synodic Frame

The standard derivation of the [circular restricted three-body problem](/en/glossary/dynamics/libration-point-orbits/cr3bp/) is a direct application of the Coriolis theorem, see Szebehely and Vallado\cite{szebehelyTheoryOrbitRestricted1967,valladoFundamentalsAstrodynamicsApplications2022}, Section 1.5. Suppose that in the [Synodic Frame](/en/glossary/fundamentals/synodic-frame/) the two primaries are fixed and the whole frame rotates with the orbital angular velocity $\vec\omega=n\hat z$ of the two primaries. Moving Newtonian gravity $\vec a_I=-\mu_1\vec r_1/r_1^3-\mu_2\vec r_2/r_2^3$ into the rotating frame gives

$$
\ddot{\vec r}+2\vec\omega\times\dot{\vec r}+\vec\omega\times(\vec\omega\times\vec r)
= -\frac{\mu_1}{r_1^3}\vec r_1-\frac{\mu_2}{r_2^3}\vec r_2,
$$

or written as

$$
\ddot{\vec r} = -\nabla\Omega - 2\vec\omega\times\dot{\vec r},\qquad
\Omega = \frac{\mu_1}{r_1}+\frac{\mu_2}{r_2}+\tfrac{1}{2}\omega^2(x^2+y^2).
$$

After $\Omega$ is written as a unified scalar function of the two-body gravitational potentials plus the centrifugal potential, the Coriolis term $-2\vec\omega\times\dot{\vec r}$ on the right-hand side of the equation of motion is a gyroscopic force (it does no work and is perpendicular to velocity), from which conservation of the [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/) can be derived. This is the mechanical origin of the Coriolis and centrifugal terms in the synodic frame equations.

## Application in Body-Fixed Frames

Missions such as lunar soft landing and Earth reentry require establishing dynamical equations in the lunar-fixed frame or Earth-fixed frame (a reference frame rotating synchronously with the celestial body)\cite{goldsteinClassicalMechanics2002}. Taking the lunar-fixed frame as an example\cite{ZhouJingYangYueQiuTanCeQiRuanZhaoLuJingQueJianMoJiZuiYouGuiDaoSheJi2007}:

$$
\vec V_I = \vec V_L + \vec\omega_M\times\vec R,
$$

where $\vec V_I$ is the inertial-frame velocity, $\vec V_L$ is the lunar-fixed-frame velocity, $\vec\omega_M$ is the lunar rotation angular velocity, and $\vec R$ is the position vector. Differentiating the above equation and applying the Coriolis theorem yields the relative motion equation containing the Coriolis acceleration $2\vec\omega_M\times\vec V_L$ and the centrifugal acceleration $\vec\omega_M\times(\vec\omega_M\times\vec R)$; adding lunar nonspherical gravity, control force, and other terms then constitutes the precise dynamical model of lunar soft landing. This is the foundation for deriving engineering-grade landing guidance laws.

## Common Misconceptions

- Does the Coriolis force do work? No. The Coriolis term $2\vec\omega\times\vec v_R$ is always perpendicular to $\vec v_R$ and contributes nothing to the energy integral. This is also one of the reasons why the [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/) is conserved.
- Is Coriolis acceleration the cost of relative velocity? Yes. It is the additional rotation of relative motion as seen by an inertial observer: when an object moves in the rotating frame, its track is dragged along by the rotating frame in the inertial frame, and the difference between the two is the Coriolis acceleration.
- Distinction from colloquial usage of Coriolis force: the Coriolis force of everyday experience (rivers eroding the right bank in the Northern Hemisphere, Foucault pendulum deflection, etc.) is the result of multiplying the acceleration term by mass and treating it as a fictitious force. Strictly speaking, it is a kinematic effect, not a physical force.
- Reference frame of $\vec\omega$: the $\vec\omega$ in the Coriolis theorem is the angular velocity of $\mathcal R$ relative to $\mathcal I$, not the angular velocity of the object relative to $\mathcal R$.

## Related Concepts

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Inertial Reference Frames](/en/glossary/fundamentals/inertial-reference-frames/)
