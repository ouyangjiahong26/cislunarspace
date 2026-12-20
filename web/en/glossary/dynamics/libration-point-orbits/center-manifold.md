---
title: Center Manifold & NHIM
description: The spectral decomposition of the center manifold at collinear libration points, action-angle parametrization, relative center manifolds, and the definition and role of the normally hyperbolic invariant manifold (NHIM) in orbit reduction.
keywords: Center Manifold, Center Manifold, normally hyperbolic invariant manifold, NHIM, action variables, relative center manifold, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Center Manifold & NHIM
  desc: The libration-point center manifold, normally hyperbolic invariant manifolds, and their role in orbit reduction.
  image: /logo.png
og:
  title: Center Manifold & NHIM Explained | Libration-Point Dynamics
  description: The spectral decomposition of the center manifold at collinear libration points, action-angle parametrization, relative center manifolds, and the definition and role of the normally hyperbolic invariant manifold (NHIM) in orbit reduction.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Center Manifold & NHIM Explained | Libration-Point Dynamics
  description: The spectral decomposition of the center manifold at collinear libration points, action-angle parametrization, relative center manifolds, and the definition and role of the NHIM in orbit reduction.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/center-manifold/
related:
  - ref: dynamics/libration-point-orbits/space-manifold-dynamics
    relation: related
---

# Center Manifold & NHIM

> Author of this article: 天疆说
>
> Site address: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

Near an equilibrium point of a dynamical system, the eigenvalues of the linearized matrix fall into three classes by real part: negative real part (stable), positive real part (unstable), and zero real part (center). The locally invariant manifold spanned by the center eigendirections is called the center manifold. The linearized spectrum of the CR3BP collinear libration points $L_1$, $L_2$, and $L_3$ has one pair of real eigenvalues $\pm d_1$ (hyperbolic direction) and two pairs of purely imaginary eigenvalues $\pm i\omega_1$, $\pm i\omega_2$ (center directions), so locally there exists a 4-dimensional center manifold together with a 1-dimensional stable manifold and a 1-dimensional unstable manifold, see the 1967 work of Szebehely and the 2001 work of Gómez et al.\cite{szebehelyTheoryOrbitRestricted1967,gomezDynamicsMissionDesign2001f}.

Motion on the center manifold is bounded; Lissajous orbits, Lyapunov orbits, and Halo orbits all lie on the center manifold or its continuation. The stable/unstable manifolds, in contrast, approach or recede from the equilibrium point exponentially in the hyperbolic directions.

## Reduction of the Center Manifold and Action Variables

The existence of the center manifold allows a high-dimensional system to be locally reduced to a low-dimensional Hamiltonian system: in center-manifold coordinates, the motion can be described by action-angle variables $(I_2,I_3;\theta_2,\theta_3)$\cite{meyerIntroductionHamiltonianDynamical2017}. $I_2$ is often associated with the motion amplitude in the $XY$ plane of the rotating frame, and $I_3$ with the amplitude in the $Z$ direction. Through suitable canonical transformations and the Lyapunov center theorem, families of periodic orbits on the center manifold can be systematically constructed, see the 2001 work of Gómez et al. and the 1992 work of Meyer and Hall.

## Normally Hyperbolic Invariant Manifold (NHIM)

The NHIM (Normally Hyperbolic Invariant Manifold) is a generalization of the center manifold concept: it can itself be a multidimensional invariant manifold, with strong hyperbolicity along its normal directions (exponential contraction/expansion along stable/unstable directions) and neutral or weakly hyperbolic behavior in the tangential directions\cite{wigginsNormallyHyperbolicInvariant1994}. In CR3BP, a libration-point periodic orbit is itself a one-dimensional NHIM: neutral tangentially along the orbit, with stable, unstable, and center directions in the normal directions. NHIM are bottleneck structures governing transport in phase space and form the basis for constructing heteroclinic cycles and invariant tori, see the 1994 work of Wiggins\cite{rossDynamicalSystemsThreebody2022}.

## Relative Center Manifold

In relative orbit dynamics, if the linearized matrix of the relative motion of two spacecraft has purely imaginary eigenvalues, the corresponding neutrally stable directions span a relative center manifold. Relative motion on this manifold is periodic or quasi-periodic, commonly used for formation flying and accompanying-flight analysis near libration-point orbits.

## Relation to Invariant Tori

The two pairs of center frequencies in the center manifold approximate the characteristic frequencies of the libration point at small amplitudes. When the ratio of the two frequencies is irrational and satisfies nonresonance conditions, a two-dimensional invariant torus filled with quasi-periodic orbits can exist on the center manifold. When the frequency ratio is rational, the torus may break up and produce periodic orbits. KAM theory guarantees the persistence of a large family of invariant tori under small perturbations. Thus, the center manifold is the shared geometric stage for understanding invariant tori and the Lissajous and Halo orbit families.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Libration Point](/glossary/fundamentals/libration-point/)

- [Invariant Manifold](/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Invariant Torus](/glossary/fundamentals/invariant-torus/)

- [KAM Theorem](/glossary/dynamics/libration-point-orbits/kam-theory/)

- [Halo Orbit](/glossary/orbits/halo-orbit/)

- [Modal Decomposition](/glossary/dynamics/foundations/modal-decomposition/)

- [Lyapunov Orbit](/glossary/orbits/lyapunov-orbit/)
- [Space Manifold Dynamics](/glossary/dynamics/libration-point-orbits/space-manifold-dynamics/)
