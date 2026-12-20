---
title: Ballistic Capture
description: A dynamical mechanism by which a spacecraft is naturally captured by the gravity of a target body without applying a deceleration impulse. Covers the Belbruno-Miller ballistic capture mechanism, energy conditions for temporary and permanent capture, weak stability boundary (WSB) theory, the relationship between Conley's theorem and invariant manifolds, and comparison of capture energies under different models.
keywords: ballistic capture, temporary capture, permanent capture, weak stability boundary, low-energy capture, Ballistic Capture, Temporary Capture, Permanent Capture, WSB, Weak Stability Boundary, Belbruno, Earth-Moon capture, lunar capture energy, invariant manifold
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-07
wechatShare:
  title: Ballistic Capture
  desc: A dynamical mechanism by which a spacecraft can be captured by lunar gravity without a deceleration impulse
  image: /logo.png
og:
  title: Ballistic Capture Explained | Term Definition
  description: A dynamical mechanism by which a spacecraft is naturally captured by the gravity of a target body without applying a deceleration impulse. Covers the Belbruno-Miller mechanism, energy conditions for temporary and permanent capture, weak stability boundary theory, and the relationship between Conley's theorem and invariant manifolds.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Ballistic Capture Explained | Term Definition
  description: A dynamical mechanism by which a spacecraft is naturally captured by the gravity of a target body without applying a deceleration impulse. Covers the energy conditions for temporary and permanent capture.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/ballistic-capture/
related:
  - ref: dynamics/foundations/weak-capture
    relation: related
  - ref: dynamics/foundations/ballistic-escape
    relation: related
---

# Ballistic Capture

> Author of this article: 天疆说
>
> Site URL: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

Ballistic capture refers to the mechanism by which a spacecraft, without applying an active deceleration impulse and relying solely on the natural dynamics of the multi-body gravitational environment, is captured into the gravitationally bound region of a target body (the Moon in the context of this article)\cite{belbrunoSunperturbedEarthtomoonTransfers1993,parker2014low,belbrunoCaptureDynamicsChaotic2004}. Within the classical two-body orbit transfer framework, changing from a hyperbolic orbit to an elliptic orbit requires applying a braking impulse (lunar capture requires a $\Delta v$ of the order of 0.6--0.8 km/s). Ballistic capture instead exploits solar gravitational perturbations or the natural structure of invariant manifolds, allowing the spacecraft to enter the vicinity of the target body without consuming additional propellant.

Ballistic capture is not a definite orbit type but a dynamical phenomenon: the Jacobi constant of the spacecraft changes slowly due to third-body perturbations, gradually reducing its energy until it transitions from an escapable state to a bound state\cite{koonDynamicalSystemsThreeBody2000}. In the restricted three-body problem framework, this transition corresponds to the spacecraft crossing the neck region of the zero-velocity surface (ZVS), i.e., the energy gateway near the libration point $L_1$ or $L_2$; see the work of Koon et al. 2000\cite{conleyLowEnergyTransit1968,szebehelyTheoryOrbitRestricted1967}.

## Physical Mechanism

### Energy scenarios and the opening and closing of necks

In the circular restricted three-body problem (CR3BP), the motion of the spacecraft is constrained by the Jacobi constant $C$. Let $C_1, C_2, C_3$ be the values of the Jacobi constant at the $L_1, L_2, L_3$ libration points, respectively (Earth-Moon system: $C_1 \approx 3.188$, $C_2 \approx 3.172$, $C_3 \approx 3.012$, in nondimensional units). The topology of the zero-velocity surface varies with $C$\cite{szebehelyTheoryOrbitRestricted1967}:

- $C > C_1$: The zero-velocity surface completely isolates the Earth region from the Moon region, and the spacecraft cannot cross.

- $C_2 < C < C_1$: A neck opens at $L_1$, and the spacecraft can travel between the Earth region and the Moon region; this is the energy range in which ballistic capture can occur.

- $C_3 < C < C_2$: A neck also opens at $L_2$, and the spacecraft can escape to the exterior region.

- $C < C_3$: All channels are open, and the spacecraft can leave the system in any direction.

After the spacecraft enters the Moon region, if its energy is further reduced by third-body perturbations (mainly the Sun) to $C > C_1$, the neck closes and the spacecraft becomes permanently trapped in the Moon region\cite{liangClassificationCislunarTrajectories2016}. If the energy only temporarily enters the capturable range, temporary capture results.

### Belbruno-Miller mechanism

Belbruno and Miller\cite{belbrunoSunperturbedEarthtomoonTransfers1993} first discovered the engineering feasibility of ballistic capture in the Sun-Earth-Moon four-body problem. The key idea is that after launch from Earth, the spacecraft first enters a large elliptic orbit whose apogee extends beyond the lunar orbit. Near apogee, solar gravitational perturbations change its angular momentum, allowing lunar gravity to capture the spacecraft. This mechanism was used to rescue the Japanese Hiten probe, which successfully entered lunar orbit through ballistic capture alone, saving the large $\Delta v$ required by traditional methods.

### Conley's theorem and invariant manifolds

Conley\cite{conleyLowEnergyTransit1968} proved a fundamental topological theorem in the CR3BP framework: if a crossing asymptotic orbit exists, then capture orbits must exist arbitrarily close to that orbit. Here, a crossing asymptotic orbit is an orbit on the invariant manifold of an $L_1$ or $L_2$ Lyapunov/Halo periodic orbit.

Giancotti et al.\cite{giancottiLunarCaptureTrajectories2012} visualized the geometric essence of Conley's theorem using a cylindrical isomorphic mapping: the homoclinic intersection of the stable and unstable manifold tubes forms the topological dividing boundary between temporary capture and permanent capture. The denser the manifold tubes overlap, the higher the degree of chaos in the region and the broader the distribution of capture durations.

### Weak stability boundary (WSB)

The weak stability boundary (WSB) is another capture-oriented concept proposed by Belbruno in 2004. The WSB is defined as a fuzzy region in which the motion of the spacecraft is extremely sensitive to initial conditions, and a small perturbation can change whether it is ultimately captured or escapes. From an engineering perspective, the WSB is the target window in which ballistic capture occurs. Regarding the relationship between the WSB and invariant manifolds, Garcia and Gómez pointed out in 2007 that within the WSB region the motion of the spacecraft can be described by the stable/unstable manifold tubes of libration-point orbits; the two are different mathematical descriptions of the same dynamical phenomenon\cite{LiXiangYuSanTiGuiDaoDongLiXueYanJiuJinZhan2021}.

## Types of Capture

### Temporary Capture

Temporary capture refers to the phenomenon in which a spacecraft orbits the secondary body for a finite number of revolutions before eventually escaping\cite{fantinoNoteLibrationPoint2010}. Its characteristics are:

- The two-body Keplerian energy relative to the secondary body is temporarily negative ($E_{\text{Kep}} < 0$), so the spacecraft is locally bound.

- Under multi-body perturbations, the energy gradually becomes positive or the spacecraft impacts the secondary body, ending the capture.

- The capture duration and the number of revolutions depend on the initial conditions; the closer the orbit is to a libration-point periodic orbit (lower energy, larger $C$), the more persistent the capture.

In celestial mechanics, temporary capture explains the temporary satellite (minimoon) phenomenon of Earth, in which asteroids are temporarily captured by Earth's gravity for months to years; see the work of Granvik et al. 2012.

### Permanent Capture

Permanent capture refers to the case in which the Jacobi constant of the spacecraft permanently remains above $C_1$ (i.e., $C > C_1$), the neck of the zero-velocity surface closes, and the spacecraft is energetically isolated in the Moon region and cannot leave without thrust; see the work of Oshima et al. 2017.

By implementation means, it can be divided into:

- Natural permanent capture: purely gravitational mechanisms (such as solar perturbations or manifold patching) reduce the energy of the spacecraft below the neck-closing threshold; this is impossible in the CR3BP (the Jacobi constant is conserved), but can occur in the four-body problem (Sun-Earth-Moon) or the elliptic restricted three-body problem.

- Thrust-assisted permanent capture: ballistic mechanisms are first used to place the spacecraft in the Moon region (where $C_2 < C < C_1$), and low thrust is then used to gradually reduce energy and increase $C$ until the neck closes, such as the end-of-life lunar disposal scheme for GEO satellites proposed by Liang et al.\cite{liangClassificationCislunarTrajectories2016}.

### Ballistic capture residence time

The residence time of temporary capture (time of permanence in ballistic capture) is a core indicator for measuring capture depth. Through a Poincaré section grid scan, initial conditions can be classified into five categories according to capture behavior\cite{sousa-silvaFastEarthMoon2018}:

- G (good capture): stably orbits for many revolutions and eventually remains near the Moon

- L (low-orbit capture): small perilune distance, satisfying mission constraints

- H (high-orbit capture): relatively large perilune distance

- C (lunar impact): the trajectory intersects the lunar surface

- O (escape): not captured, leaves the Moon region

Capture energy (capture $\Delta v$) is defined as the minimum velocity increment required to bring the spacecraft from an uncaptured trajectory into a captured state. The lunar capture $\Delta v$ given by different gravitational models differs significantly: about 695.7 m/s for the two-body model, about 656.8 m/s for the Hill model, about 649.2 m/s for the CR3BP, and about 642.9 m/s for the spatial bicircular model (SBCM)\cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}. Multi-body model estimates are lower because they account for third-body gravity-assist effects.

## Escape and Non-escape Directions

The linear dynamics near a collinear libration point are characterized by four eigen-directions\cite{renk2010exploration}:

- Escape direction $\mathbf{u}$: lies in the $xy$ plane; a perturbation along this direction excites an exponentially growing term (corresponding to the tangent of the unstable manifold), and the spacecraft gradually moves away from the libration-point orbit.

- Non-escape direction $\mathbf{s}$: orthogonal to $\mathbf{u}$; a velocity increment along this direction only changes the orbit amplitude (corresponding to the center manifold direction) and does not excite exponential divergence.

In the numerical construction of ballistic capture, applying a small perturbation along the escape direction $\mathbf{u}$ from a libration-point orbit yields the initial condition of the unstable manifold. Applying the perturbation in the opposite direction yields the stable manifold. These two directions are the mathematical basis for constructing capture/escape channels.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Invariant Manifold](/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Weak Stability Boundary (WSB)](/glossary/dynamics/libration-point-orbits/wsb/)

- [Zero-Velocity Surface](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)

- [Jacobi Integral](/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Homoclinic Connection](/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/)

- [Poincaré Section](/glossary/dynamics/libration-point-orbits/poincare-section/)

- [Libration Point](/glossary/fundamentals/libration-point/)

- [Synodic Frame](/glossary/fundamentals/synodic-frame/)

- [Halo Orbit](/glossary/orbits/halo-orbit/)

- [Weak Capture](/glossary/dynamics/foundations/weak-capture/)

- [Ballistic Escape](/en/glossary/dynamics/foundations/ballistic-escape/)

## References

- Oshima et al., 2017, Permanent capture and escape in the Earth-Moon system, *Celest. Mech. Dyn. Astron.*, bibliographic details to be added
