---
title: Lindstedt-Poincaré Method
description: A perturbation method that expands both coordinates and frequency as power series in a small parameter to eliminate secular terms, yielding uniformly valid periodic or quasi-periodic solutions. It is the standard tool for constructing analytical approximations of Halo, Lissajous, quasi-Halo, and vertical Lyapunov orbits near CR3BP libration points, providing initial guesses for numerical differential correction.
keywords: Lindstedt-Poincaré method, Lindstedt-Poincaré Method, perturbation method, secular terms, analytical Halo orbit solution, Richardson 1980, libration point orbits, frequency expansion
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Lindstedt-Poincaré Method
  desc: A perturbation method that expands both coordinates and frequency as power series in a small parameter to eliminate secular terms.
  image: /logo.png
og:
  title: Lindstedt-Poincaré Method Explained | Term Definition
  description: A perturbation method that expands both coordinates and frequency as power series in a small parameter to eliminate secular terms, yielding uniformly valid periodic or quasi-periodic solutions. It is the standard tool for constructing analytical approximations of Halo, Lissajous, quasi-Halo, and vertical Lyapunov orbits near CR3BP libration points, providing initial guesses for numerical differential correction.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lindstedt-Poincaré Method Explained | Term Definition
  description: A perturbation method that expands both coordinates and frequency as power series in a small parameter to eliminate secular terms, yielding uniformly valid periodic or quasi-periodic solutions. It is the standard tool for constructing analytical approximations of Halo, Lissajous, quasi-Halo, and vertical Lyapunov orbits near CR3BP libration points, providing initial guesses for numerical differential correction.
  image: /logo.png
permalink: /en/glossary/fundamentals/lindstedt-poincare-method/
related:
  - ref: dynamics/foundations/gmos-algorithm
    relation: related
  - ref: dynamics/libration-point-orbits/multiple-poincare-sections
    relation: related
---

# Lindstedt-Poincaré Method

## Definition

The Lindstedt-Poincaré method is a perturbation method for constructing uniformly valid periodic (or quasi-periodic) solutions of weakly nonlinear oscillatory systems. Its key distinction from ordinary perturbation methods is that both the coordinates and the frequency are expanded as power series in a small parameter $\varepsilon$. The extra degree of freedom introduced into the frequency is used to cancel, order by order, secular terms that would otherwise grow without bound with time, so that the truncated series remains uniformly valid for arbitrarily long times (Poincaré 1892; Nayfeh 1973).

## Core Idea

Consider $\ddot{x}+\omega_0^2 x = \varepsilon f(x,\dot{x})$ as an example. Ordinary perturbation $x=x_0+\varepsilon x_1+\cdots$ produces, at $O(\varepsilon)$, secular terms such as $t\sin\omega_0 t$ that grow linearly with $t$, and the approximation fails after a few periods. The Lindstedt-Poincaré method also expands the frequency:

$$\omega = \omega_0 + \varepsilon\omega_1 + \varepsilon^2\omega_2 + \cdots$$

Introducing the new time $\tau=\omega t$, one chooses $\omega_i$ at each order to suppress resonant forcing terms; the resulting series is uniformly valid for all $t$ (Nayfeh 1973; Yu Shengxian 2013)\cite{YuShengXianShenKongTanCeZhongDeGuiDaoFenXiSheJiYuKongZhi2013}.

## Application to CR3BP Libration Point Orbit Construction

Linearizing the CR3BP equations of motion at a collinear libration point yields two coupled harmonic oscillations, with in-plane and out-of-plane frequencies $\omega,\nu$. The Lindstedt-Poincaré construction expands the solution as power series in the in-plane amplitude $\alpha$ and out-of-plane amplitude $\beta$:

$$\begin{aligned}
x(t) &= \sum_{i,j\ge 1}\Bigl(\sum_{|k|\le i}x_{ijk}\cos(k\theta)\Bigr)\alpha^i\beta^j,\\
y(t) &= \sum_{i,j\ge 1}\Bigl(\sum_{|k|\le i}y_{ijk}\sin(k\theta)\Bigr)\alpha^i\beta^j,\\
z(t) &= \sum_{i,j\ge 1}\Bigl(\sum_{|k|\le i}z_{ijk}\cos(k\theta)\Bigr)\alpha^i\beta^j,
\end{aligned}$$

The frequencies $\omega,\nu$ themselves are also expanded as power series in $\alpha,\beta$ (Yu Shengxian 2013; Richardson 1980)\cite{YuShengXianShenKongTanCeZhongDeGuiDaoFenXiSheJiYuKongZhi2013,richardsonAnalyticConstructionPeriodic1980a}.

- When $\omega,\nu$ are incommensurable, the trajectory fills a two-dimensional torus, corresponding to a Lissajous (quasi-periodic) orbit.

- When $\omega=\nu$ (1:1 commensurability, reached when the amplitude is sufficiently large), the series collapses to a single period, yielding a Halo orbit, that is, a three-dimensional periodic orbit.

## Classic Results

- Farquhar & Kamel (1973): gave third-order analytical solutions for Lissajous orbits and fourth-order analytical solutions for Halo orbits in the Earth-Moon $L_2$ neighborhood, accounting for lunar orbit eccentricity and solar gravitational perturbation \cite{farquharQuasiperiodicOrbitsTranslunar1973}.

- Richardson (1980): third-order analytical construction of Halo orbits near collinear libration points, the de facto first step in modern numerical computation of Halo orbits. The method expands the equations of motion to third order at the libration point and uses an improved Lindstedt-Poincaré method to eliminate secular terms, yielding third-order analytical solutions in-plane and normal to the plane (Richardson 1980; Howell 1984)\cite{richardsonAnalyticConstructionPeriodic1980a,howellThreedimensionalPeriodicHalo1984}.

- Gómez and Masdemont (1998, 2005): high-order Lissajous and quasi-Halo solutions based on center manifold parameterization, with Lindstedt-Poincaré expansions reaching order 25 or higher; the expansion coefficients correspond to the Birkhoff normal form and can directly output high-precision initial conditions for invariant objects.

- Archambeau et al. (2011): analytical solutions for vertical Lyapunov orbits within the same framework.

## Place in Modern Workflows

Lindstedt-Poincaré approximations are usually not the final product; their role is to provide initial guesses for numerical refinement:

1. The Lindstedt-Poincaré series gives a rough periodic/quasi-periodic solution at a specified Jacobi constant.
2. Periodic orbits are refined by [differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/) (shooting method, Howell 1984)\cite{howellThreedimensionalPeriodicHalo1984}.
3. Quasi-periodic orbits are refined by multiple shooting plus Fourier series (on multiple Poincaré sections) (Kolemen et al. 2006; Jorba 2001; Gómez & Mondelo 2001).

This workflow is robust, but known limitations exist: the Lindstedt-Poincaré construction itself is intricate (different orbit families require different semi-analytical forms); Fourier correction of quasi-periodic orbits is time-consuming; and quasi-periodic orbits close to the planar Lyapunov family (whose invariant curves have cusps) are difficult to approximate with low-order Fourier expansions. Purely numerical alternatives (such as Ren & Shan 2014) use a trajectory arc as a seed and extend it via parameter optimization, completely skipping the analytical step \cite{renNovelAlgorithmGenerating2014}.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)

- [Continuation](/en/glossary/dynamics/numerical-methods/continuation/)

- [Center Manifold](/en/glossary/dynamics/libration-point-orbits/center-manifold/)

- [Small Denominator](/en/glossary/fundamentals/small-denominator/)

- [GMOS Algorithm](/en/glossary/dynamics/foundations/gmos-algorithm/)

- [Multiple Poincaré Sections](/en/glossary/dynamics/libration-point-orbits/multiple-poincare-sections/)

## References

- Poincaré H. Les méthodes nouvelles de la mécanique céleste, Vol. II[M]. Gauthier-Villars, 1892-1899.

- Nayfeh A H. Perturbation Methods[M]. Wiley, 1973.

- Gómez G, Mondelo J M. The dynamics around the collinear equilibrium points of the RTBP[J]. Physica D, 2001.

- Masdemont J J. High order expansions of invariant manifolds of libration point orbits with applications to mission design[J]. DCDIS-B, 2005.

- Archambeau G, Pellet F, Julvez J. Analytical construction of quasi-periodic and vertical Lyapunov orbits[J]. Celestial Mechanics and Dynamical Astronomy, 2011.

- Kolemen E, Kasdin N J, Girimaji P. Quasi-periodic orbits of the restricted three-body problem[J]. Advances in the Astronautical Sciences, 2006.
