---
title: Hill's Problem
description: 'A simplified form of the circular restricted three-body problem in the small mass-ratio limit, introduced by George Hill in 1878 when studying lunar motion. The origin is placed at one of the primary bodies (such as the Earth), and the equations of motion of the third body (Moon/spacecraft) explicitly contain solar tidal terms. This entry covers two derivations of the equations (the CR3BP limit and expansion of the original three-body equations), Hill''s variation orbit and zero-velocity curves, the relationship with the Clohessy-Wiltshire relative motion equations, and its role in modern applications such as the Earth-Moon and Jupiter-satellite systems.'
keywords: Hill's problem, Hill's Problem, Hill's equations, Hill sphere, Hill curves, variation orbit, Clohessy-Wiltshire, CW equations, relative motion equations, zero-velocity curves
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-10
wechatShare:
  title: Hill's Problem
  desc: 'Classic simplification of the CR3BP in the small mass-ratio limit, the common root of lunar theory, relative motion, and libration-point neighborhood dynamics.'
  image: /logo.png
og:
  title: Hill's Problem Explained | Cislunar Dynamics
  description: 'A simplified form of the circular restricted three-body problem in the small mass-ratio limit, introduced by George Hill in 1878 to study lunar motion. Covers derivation of the equations, Hill''s variation orbit, zero-velocity curves, the Clohessy-Wiltshire relationship, and modern applications.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Hill's Problem Explained | Cislunar Dynamics
  description: 'A simplified form of the circular restricted three-body problem in the small mass-ratio limit, introduced by George Hill in 1878 to study lunar motion.'
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/hills-problem/
---

# Hill's Problem

## Definition

Hill's problem is a simplified form of the circular restricted three-body problem (CR3BP) obtained in the small mass-ratio limit $\mu\to 0$ with the origin in the neighborhood of the smaller primary (such as the Earth)\cite{szebehelyTheoryOrbitRestricted1967}. George William Hill introduced this model in 1878 when studying lunar motion\cite{hillResearchesLunarTheory1878,szebehelyTheoryOrbitRestricted1967}; Szebehely 1967 Section 10.4 gives a systematic discussion. The core approach is:

1. Take the solar parallax to be zero (the Sun is at infinity and its gravity is a uniform tidal field).
2. Take the solar orbital eccentricity to be zero (a circular Sun-Earth orbit).
3. Take the lunar orbital inclination to be zero (coplanar motion).

Under these simplifications, the equations of motion of the third body (Moon/spacecraft) relative to the smaller primary, in a frame with origin at the smaller primary and rotating synchronously with the Sun's orbital angular velocity, take an autonomous form. There exists a periodic particular solution, Hill's variation orbit, which is the first-order intermediate orbit in Hill's lunar theory and the first non-conic intermediate orbit in history.

## Equations of Motion

### Derivation from the CR3BP Limit

The CR3BP equations of motion in the [synodic frame](/en/glossary/fundamentals/synodic-frame/) are (see [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/))

$$
\ddot{\vec r}+2\vec\omega\times\dot{\vec r}+\vec\omega\times(\vec\omega\times\vec r)=-\frac{\mu_1}{r_1^3}\vec r_1-\frac{\mu_2}{r_2^3}\vec r_2,
$$

Shift the origin to $P_2$ (the smaller primary), set $\vec\rho=\vec r-\vec r_2$, and assume $\mu=m_2/(m_1+m_2)\ll 1$. In the local region $|\vec\rho|\ll|\vec r_2|$, Taylor-expand the gravity of $P_1$ and retain terms through order $\mu^{2/3}$ to obtain the standard form of Hill's equations\cite{scheeresRestrictedHillFourbody1998}:

$$
\ddot{x}-2n\dot{y}=\Omega_x,\qquad \ddot{y}+2n\dot{x}=\Omega_y,\qquad \ddot{z}=\Omega_z,
$$

$$
\Omega(x,y,z)=\frac{\mu_2}{r}+\frac{3}{2}n^2 x^2,\qquad r=\sqrt{x^2+y^2+z^2},
$$

where $n$ is the orbital angular velocity of the two primary bodies and $\mu_2=Gm_2$. Note that the potential contains explicitly only the tidal term in $x$, which is precisely the manifestation of the solar tide in the $\mu\to 0$ limit.

### Derivation from the Original Three-Body Equations

Hill himself started from the Sun-Earth-Moon three-body equations and wrote the lunar equations of motion relative to the Earth; the derivation is given in Szebehely 1967 Section 10.4.2:

$$
\ddot{\vec\rho}_M+\frac{G(m_E+m_M)}{|\vec\rho_M|^3}\vec\rho_M=-Gm_S\!\left[\frac{\vec\rho_M-\vec\rho_S}{|\vec\rho_M-\vec\rho_S|^3}+\frac{\vec\rho_S}{|\vec\rho_S|^3}\right],
$$

The right-hand side is the difference between the Sun's gravitational attraction on the Moon and on the Earth. Under the assumption $|\vec\rho_S|\gg|\vec\rho_M|$, multipole-expand $1/|\vec\rho_M-\vec\rho_S|$ and retain the dominant tidal term (second order) to obtain the same Hill equations as above. This derivation reveals that Hill's problem is essentially Earth-Moon motion under a first-order solar tide approximation.

## Jacobi Integral and Hill Curves

Hill's equations admit the Jacobi integral

$$
C_H = 2\Omega - v^2,
$$

formally consistent with the [CR3BP Jacobi constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/), except that $\Omega$ retains only the two terms $\mu_2/r+3n^2x^2/2$. The zero-velocity curve $v=0$, i.e. $2\Omega=C_H$, gives the famous figure-eight in the $xy$ plane, known as Hill's curves of zero velocity:

- For larger $C_H$, the curves close around the Earth and the Moon is confined to a finite region (Hill used this to prove the boundedness of the Earth-Moon distance).
- When $C_H$ drops to a critical value, the curves open two necks at the $L_1$ and $L_2$ positions on the $x$-axis, through which the Moon can escape or be captured.
- When $C_H$ is lowered further, the curves open completely.

The positions of these two necks, $x=\pm r_H$, give the Hill radius:

$$
r_H = \left(\frac{\mu_2}{3n^2}\right)^{1/3}.
$$

It is a geometric scale for the gravitational sphere of influence of the smaller primary: in the Earth-Moon system $r_H\approx 6.16\times 10^4$ km (about 0.16 of the Earth-Moon distance); the Jupiter-satellite, Mars-satellite, and other systems have corresponding $r_H$. The [Instantaneous Hill boundary](/en/glossary/dynamics/libration-point-orbits/hills-problem/) concept generalizes this static boundary to time-varying gravitational attraction from third bodies such as the Sun, defining the pulsation of the equivalent libration points over time.

## Hill's Variation Orbit and Hill's Equation

In Hill's problem, the symmetric particular solution with period equal to the lunar orbital period is called the variation orbit. Hill used it as an intermediate orbit and then studied the evolution of deviations from it. Let $\eta$ be a small deviation in some direction; linearizing along the variation orbit gives

$$
\ddot{\eta}+\theta(t)\eta=0,
$$

where $\theta(t)$ is a periodic function with the same period as the variation orbit. This is the original form of the classical Hill's equation. Hill used his infinite determinant to analyze the stability domain of this equation, establishing the stability of the Moon's revolution. The characteristic exponent theory later developed by Lyapunov, Poincaré, and others all originates here.

Note that in mathematical physics, Hill's equation is a general name for a broad class of second-order linear equations with periodic coefficients of the form $\ddot\eta+\theta(t)\eta=0$ (the Mathieu equation is a special case). In the cislunar context, it may refer to: (a) Hill's original variation equation from 1878; (b) the Hill/Clohessy-Wiltshire relative motion equations below. Readers should distinguish them by context.

## Relationship with the Clohessy-Wiltshire Relative Motion Equations

Treating the larger primary (such as the Earth) in Hill's problem as the target and the third body (spacecraft) as the chaser, and linearizing under the assumption that the target orbit is circular, yields the famous Clohessy-Wiltshire equations, i.e. the CW equations or Hill relative motion equations\cite{clohessy1960terminal,valladoFundamentalsAstrodynamicsApplications2022}:

$$
\ddot{x}-2n\dot{x}-3n^2 x = f_x,\quad \ddot{y}+2n\dot{x}=f_y,\quad \ddot{z}+n^2 z=f_z,
$$

where $(x,y,z)$ are the LVLH coordinates of the chaser relative to the target, $n$ is the target orbital angular velocity, and $\vec f$ is the control acceleration. The CW equations are essentially the linearized form of Hill's problem equations in the neighborhood of a circular orbit, so they share the same Coriolis + centrifugal + tidal structure as Hill's problem, only moving the origin from the larger primary to the orbiting target. These equations are the standard tool for [formation flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/) in low Earth orbit and for relative-motion analysis in rendezvous and docking.

Note that when the target orbit has large eccentricity, the orbit altitude is low, or the formation size reaches the kilometer scale, the error caused by the circular-orbit assumption of the CW equations grows rapidly; see Vallado 2022 Section 6.8.3.

## Connection with the CR3BP and Its Role

As the $\mu\to 0$ limit of the CR3BP, Hill's problem is a good approximation for both the Earth-Moon system ($\mu\approx 0.01215$) and the Sun-Earth system ($\mu\approx 3\times 10^{-6}$). It plays several roles in theory and engineering:

- Foundation of lunar theory: the precise lunar theories of Hill, Brown, De Sitter, and others all used Hill's variation orbit as an intermediate orbit.
- Satellite stability criterion: the Hill radius is the basic scale for judging whether a satellite orbit is stable; the stability range of distant retrograde orbits (DROs) is determined by the topology of Hill's curves\cite{henonNumericalExplorationRestricted1969}.
- Libration-point neighborhood dynamics: the local behavior in the neighborhoods of the Earth-Moon $L_1$ and $L_2$ becomes analytically tractable in the Hill limit, and many analytical approximations of Halo/Lyapunov orbit families (such as Richardson's third-order expansion) are based on the linearization of Hill's problem.
- Numerical continuation: periodic orbit families in Hill's problem can serve as a starting point and, through continuous continuation in the mass parameter $\mu$, return to the full CR3BP and then transition to a high-precision ephemeris model; this is a common starting point for numerical continuation workflows of [resonances](/en/glossary/dynamics/libration-point-orbits/orbital-resonance/) and [libration-point orbits](/en/glossary/orbits/halo-orbit/).
- Extension to the restricted four-body problem: Scheeres (1998) generalized Hill's problem to a restricted Hill four-body problem containing two sets of tidal terms, which can be used to approximately model spacecraft motion in the Sun-Earth-Moon three-primary environment.

## Key Application Points

- Stability-region estimation: $r_H$ gives the geometric upper limit for stable satellite orbits, and the radius of the Moon's sphere of influence is also estimated by the same formula.
- DRO and libration-point orbit design: Hill's problem serves as an analytical toy model for preliminary evaluation of orbit-family topology and of how stability indices vary with parameters.
- Relative motion analysis: the CW equations are a fast analysis tool for relative motion in near-circular orbits; combined with [differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/), they can be extended to a full force model.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)
- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)
- [Spacecraft Formation Flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Hill-Clohessy-Wiltshire Equations](/en/glossary/dynamics/libration-point-orbits/hill-clohessy-wiltshire-equations/)
