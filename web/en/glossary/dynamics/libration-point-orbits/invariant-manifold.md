---
title: Invariant Manifold
description: 'Stable and unstable invariant manifolds of libration-point periodic orbits in the circular restricted three-body problem: definitions, monodromy matrix computation, manifold tubes and branches, parametrization, pseudo-manifold and disturbed-manifold engineering approximations, and Earth-Moon/Sun-Earth examples and cross-system connections.'
keywords: invariant manifold, Invariant Manifold, stable manifold, unstable manifold, Stable Manifold, Unstable Manifold, manifold tube, monodromy matrix, low-energy transfer, libration-point orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-15
wechatShare:
  title: Invariant Manifold
  desc: A core geometric tool in the three-body problem for manifold tubes, stable/unstable manifolds, and low-energy transfer design.
  image: /logo.png
og:
  title: Invariant Manifold Explained | Libration-Point Orbit Dynamics
  description: 'Stable and unstable invariant manifolds of libration-point periodic orbits in the circular restricted three-body problem: definitions, monodromy matrix computation, manifold tubes and branches, parametrization, engineering approximations, and Earth-Moon/Sun-Earth examples.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Invariant Manifold Explained | Libration-Point Orbit Dynamics
  description: 'Stable and unstable invariant manifolds of libration-point periodic orbits in the circular restricted three-body problem: definitions, monodromy matrix computation, manifold tubes and branches, parametrization, and Earth-Moon/Sun-Earth examples.'
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/invariant-manifold/
related:
  - ref: dynamics/foundations/gmos-algorithm
    relation: related
  - ref: dynamics/libration-point-orbits/finite-time-lyapunov-exponent
    relation: related
  - ref: dynamics/foundations/geometric-configuration-invariant
    relation: related
  - ref: dynamics/libration-point-orbits/space-manifold-dynamics
    relation: related
---

# Invariant Manifold

## Definition

In dynamical systems theory, an invariant manifold (invariant manifold) is a set that remains invariant under the flow of the system: if the state at some time lies on the set, then the states at all past and future times remain on it\cite{koonGenesisTrajectoryHeteroclinic1999}, see also Gómez et al. 2001\cite{gomezInvariantmanifoldsSpatial3body2001}. For the circular restricted three-body problem (CR3BP), the most commonly used invariant manifolds are the stable manifold $W^s$ and unstable manifold $W^u$ of periodic orbits at libration points (such as Halo and Lyapunov orbits).

![Invariant manifold illustration: the stable manifold Wˢ on the left side of periodic orbit Γ approaches the orbit in forward time, and the unstable manifold Wᵘ on the right moves away from the orbit in forward time](../../figures/dynamics/invariant-manifold/halo-invariant-manifold-tubes.svg)

Caption: Orbits on the stable manifold Wˢ of periodic orbit Γ approach Γ in forward time; orbits on the unstable manifold Wᵘ approach Γ in backward time and leave in forward time. All orbits of the same manifold form a manifold tube in phase space. Source: drawn on this site.

Let the periodic orbit be $\Gamma$, a nearby state be $x$, and the flow map be $\phi^t$; then

$$W^s(\Gamma)=\{x:\lim_{t\to+\infty}\mathrm{dist}(\phi^t(x),\Gamma)=0\},$$

$$W^u(\Gamma)=\{x:\lim_{t\to-\infty}\mathrm{dist}(\phi^t(x),\Gamma)=0\}.$$

Orbits on the stable manifold naturally approach the target periodic orbit in forward time and can be used for capture or arrival. Orbits on the unstable manifold approach the target orbit in backward time and leave in forward time and can be used for departure or escape.

## Monodromy Matrix and Local Linearization

The variational equation of the CR3BP state equation $\dot{x}=f(x)$ is

$$\dot{\Phi}(t,0)=A(t)\Phi(t,0),\quad A(t)=\frac{\partial f}{\partial x}\bigg|_{x(t)},\quad \Phi(0,0)=I.$$

Integrating along the periodic orbit $\Gamma$ for one period $T$ gives the monodromy matrix $M=\Phi(T,0)$. The eigenvalues of $M$ determine local stability: eigenvalues of a Hamiltonian system appear in reciprocal and conjugate pairs. Periodic orbits near collinear libration points usually have a pair of real eigenvalues $\lambda_s<1$, $\lambda_u=1/\lambda_s>1$ (hyperbolic direction), and two pairs of complex eigenvalues with modulus 1 (center directions), i.e., a saddle×center×center structure, see also Szebehely 1967\cite{szebehelyTheoryOrbitRestricted1967}.

The eigenvectors $v_s$, $v_u$ corresponding to $\lambda_s$, $\lambda_u$ give the local stable/unstable directions at each point of the periodic orbit. If $x_p(\tau)$ is the state at phase $\tau\in[0,T)$ on the orbit, the manifold initial condition can be taken as

$$x(0)=x_p(\tau)\pm\varepsilon\,\Phi(\tau,0)v_{s/u},\quad 0<\varepsilon\ll1,$$

Integrating forward along the stable direction and backward along the unstable direction yields the stable manifold, and vice versa yields the unstable manifold. The sign $\pm$ produces the two branches of the same manifold, which in position space often point toward different regions.

## Manifold Tubes, Branches, and Direction Conventions

In the CR3BP, all stable (or unstable) manifolds of a periodic orbit form invariant manifold tubes in phase space. In the planar problem, the manifold tube is a dividing line on the 3-dimensional energy surface separating transit orbits from non-transit orbits. In the spatial problem, the manifold tube is still a topological channel for designing low-energy transfers\cite{howellTransfersEarthMoon2006}.

For cislunar $L_2$ Halo orbits, the stable manifold is often divided into:

- interior branch: extends toward the Moon, and can be used for low-energy transfers from lunar orbits to Halo orbits.

- exterior branch: extends away from the Moon toward the outside of the cislunar system, and can be used for transfers from low-Earth orbits to Halo orbits.

Similarly, unstable manifolds can also be divided into interior/exterior branches according to the forward evolution direction. Some literature also calls branches perpendicular to the orbit plane the vertical stable/unstable manifolds, used to study out-of-plane deviation evolution.

## Computation and Engineering Approximations

In practical missions, invariant manifolds are usually generated by:

1. Solving the target periodic orbit with differential correction.
2. Numerically integrating the state transition matrix to compute the monodromy matrix and eigenvectors\cite{valladoFundamentalsAstrodynamicsApplications2022}.
3. Applying small perturbations along eigen-directions at discrete points of the periodic orbit to obtain manifold initial conditions/starting points.
4. Integrating along the corresponding time direction to obtain the sequence of states on the manifold, i.e., manifold propagation.

To accelerate optimization, manifold interpolation databases are often precomputed: using orbit phase $\tau$ and manifold integration time $t$ as two indices, storing six-dimensional states, then querying manifold points quickly by two-dimensional interpolation\cite{pontaniPolyhedralRepresentationInvariant2016}.

Natural manifolds may not exactly satisfy mission constraints (such as perilune altitude and arrival time). Two types of approximations are introduced in engineering:

- pseudo-manifold: applying a small velocity increment on the ideal CR3BP manifold so that the trajectory satisfies constraints and the feasible domain is expanded, see also Davis, Born, and Butcher 2013\cite{davisTransfersEarthMoon2013}.

- disturbed manifold: applying one maneuver at a specific location on the natural unstable manifold to change the evolution path so that it hits the target orbit.

A piercing point is the intersection of a manifold with a reference plane, for example the $yz$ plane through the Earth ($x=-\mu$) in Earth-Moon transfers. The geocentric distance, inclination, and eccentricity of the piercing point are important bases for selecting transfer initial conditions.

## Earth-Moon and Sun-Earth Manifolds and Cross-System Connections

Libration-point orbits in the Earth-Moon and Sun-Earth systems each have invariant manifolds. When the positions of the two sets of manifolds projected onto a common reference plane (such as a Poincaré section) overlap, a system-to-system transfer can be completed at the intersection with a single velocity increment. Such manifold overlap is the geometric prerequisite for constructing low-energy channels between Sun-Earth $L_2$ and Earth-Moon $L_1/L_2$, and is the concrete realization of the interstellar highway in Earth's neighborhood\cite{PengKunJiYuBuBianLiuXingDeDiYueL2DianHaloGuiDaoZhuanYiGuiDaoSheJi2016,rossDynamicalSystemsThreebody2022}.

## Key Application Points

- Low-energy transfers: using the unstable manifold to depart and the stable manifold to arrive can significantly reduce the $\Delta V$ required for transfer.

- Orbit maintenance: the target-point method of orbit maintenance essentially keeps the spacecraft returning to the reference orbit along the stable manifold\cite{QianYingJingDiYueKongJianNiZhouQiGuiDaoShangHangTianQiZiZhuDaoHangYuGuiDaoBaoChiYanJiu2014}.

- Mission design workflow: the manifold provides good initial conditions, which are then transitioned to a high-precision ephemeris model by differential correction.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Monodromy Matrix](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)

- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)

- [Halo Orbit](/en/glossary/orbits/halo-orbit/)

- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)

- [Weak Stability Boundary (WSB)](/en/glossary/dynamics/libration-point-orbits/wsb/)

- [Invariant Manifold Tube](/en/glossary/dynamics/libration-point-orbits/flow-tube/)

- [Center Manifold](/en/glossary/dynamics/libration-point-orbits/center-manifold/)

- [GMOS Algorithm](/en/glossary/dynamics/foundations/gmos-algorithm/)
- [Finite-Time Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/finite-time-lyapunov-exponent/)
- [Geometric Configuration Invariant](/en/glossary/dynamics/foundations/geometric-configuration-invariant/)
- [Space Manifold Dynamics](/en/glossary/dynamics/libration-point-orbits/space-manifold-dynamics/)
