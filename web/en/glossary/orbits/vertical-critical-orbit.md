---
title: Vertical Critical Orbit (VCO)
description: A member of a planar periodic orbit family where out-of-plane (vertical) stability reaches its boundary, with Hénon's vertical stability parameter equal to plus or minus one and 3D periodic families bifurcating from it. Includes the criterion, conversion between two conventions for the stability index, and its position in the family tree as the origin of halo orbit families.
keywords: vertical critical orbit, Vertical Critical Orbit, VCO, vertical stability, vertical stability parameter, planar periodic orbit, 3D periodic orbit, bifurcation, halo orbit, CR3BP
author: 天疆说
date: 2026-11-10
lastUpdated: 2026-11-10
wechatShare:
  title: Vertical Critical Orbit (VCO)
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Vertical Critical Orbit (VCO) Explained | Term Definition
  description: A member of a planar periodic orbit family where out-of-plane (vertical) stability reaches its boundary, with Hénon's vertical stability parameter equal to plus or minus one and 3D periodic families bifurcating from it.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Vertical Critical Orbit (VCO) Explained | Term Definition
  description: A member of a planar periodic orbit family where out-of-plane (vertical) stability reaches its boundary, with Hénon's vertical stability parameter equal to plus or minus one and 3D periodic families bifurcating from it.
  image: /logo.png
permalink: /en/glossary/orbits/vertical-critical-orbit/
aliases:
  - Vertical Critical Orbit
  - vertical critical orbit
  - 垂直临界轨道
  - 垂直临界周期轨道
  - VCO
related:
  - ref: orbits/lyapunov-orbit
    relation: related
  - ref: orbits/bifurcation
    relation: related
  - ref: orbits/vertical-orbit
    relation: related
  - ref: orbits/halo-orbit
    relation: related
  - ref: dynamics/libration-point-orbits/stability-index
    relation: related
  - ref: dynamics/libration-point-orbits/floquet-multiplier
    relation: related
---

# Vertical Critical Orbit (VCO)

## Definition

A vertical critical orbit is a member of a planar periodic orbit family at which vertical stability reaches its boundary. A planar orbit itself has no out-of-plane component; its out-of-plane perturbation near the unperturbed orbit satisfies a linear equation with periodic coefficients, and half the trace of the out-of-plane monodromy matrix gives the vertical stability parameter $a_v$. For $|a_v|<1$ the out-of-plane perturbation oscillates and the orbit is vertically stable. $|a_v|=1$ is the boundary between vertical stability and vertical instability, and such a member is called a vertical critical orbit. For $|a_v|>1$ the out-of-plane perturbation grows exponentially and the orbit is vertically unstable. Three-dimensional periodic families bifurcate from the planar family at these critical members, so a vertical critical orbit is both a boundary of the stability classification and a branching node for continuation of the family tree \cite{henonVerticalStabilityPeriodic1973,campbellBifurcationsFamiliesPeriodic1999}.

## Criterion

Take the synodic frame and normalized units; a planar periodic orbit is $(x(t),y(t),0)$ with period $T$. After linearization, the equation for the out-of-plane coordinate $z$ decouples from the in-plane perturbation:

$$\ddot z=\Omega_{zz}(x(t),y(t),0)\,z=-\left[\frac{1-\mu}{r_1(t)^3}+\frac{\mu}{r_2(t)^3}\right]z,$$

that is,

$$\ddot z+q(t)z=0,\qquad q(t)=\frac{1-\mu}{r_1(t)^3}+\frac{\mu}{r_2(t)^3}>0.$$

This is a Hill equation with periodic coefficients. Take two fundamental solutions $z_1$ and $z_2$ with initial conditions $(z_1(0),\dot z_1(0))=(1,0)$ and $(z_2(0),\dot z_2(0))=(0,1)$, respectively; the out-of-plane monodromy matrix is

$$M_v=\begin{pmatrix}z_1(T)&z_2(T)\\\dot z_1(T)&\dot z_2(T)\end{pmatrix},\qquad \det M_v=1.$$

Hénon's vertical stability parameter takes half the trace:

$$a_v=\frac12\operatorname{tr}M_v=\frac12\left[z_1(T)+\dot z_2(T)\right].$$

The out-of-plane Floquet multipliers $\lambda_v$ and $1/\lambda_v$ satisfy $\lambda_v+1/\lambda_v=2a_v$. Accordingly there are three cases:

- $|a_v|<1$: the multipliers form a complex conjugate pair on the unit circle, the out-of-plane perturbation oscillates boundedly, and the orbit is vertically stable.
- $|a_v|>1$: the multipliers form a reciprocal real pair, the out-of-plane perturbation grows or decays exponentially, and the orbit is vertically unstable.
- $|a_v|=1$: the two multipliers merge at $+1$ or $-1$, and the orbit is vertically critical.

The criterion uses only the out-of-plane monodromy matrix and is independent of in-plane stability. The in-plane and out-of-plane stabilities of the same planar orbit can fall into different classes \cite{henonVerticalStabilityPeriodic1973,seydelPracticalBifurcationStability2010}.

## Conversion with the Stability Index

The site's [stability index](/en/glossary/dynamics/libration-point-orbits/stability-index/) page describes two common conventions, and the vertical critical reading differs between them.

The signed convention $\nu_v=(\lambda_v+1/\lambda_v)/2$ is simply $a_v$, with the stable region $|\nu_v|<1$ and the critical value $|\nu_v|=1$. When plotting $\nu_v$ against the family parameter, the members where the curve crosses $\pm1$ are the vertical critical members.

The modulus convention $\nu_v=(|\lambda_v|+1/|\lambda_v|)/2$ is identically $1$ for stable members and is also $1$ for critical members, so the two situations cannot be distinguished. When screening families with this convention, one cannot judge criticality from $\nu_v=1$; check whether the out-of-plane multipliers reach the unit circle, or switch to the signed convention \cite{brouckeStabilityPeriodicOrbits1969,henonVerticalStabilityPeriodic1973}.

Other literature records $\lambda+1/\lambda$ directly as the stability parameter, with the criterion written as $|a|\le2$; before citing numerical values, first check whether a $1/2$ factor is included \cite{brouckeStabilityPeriodicOrbits1969}.

## Bifurcation and Family Tree

As the amplitude or Jacobi constant is varied continuously along a planar periodic orbit family, $a_v$ varies continuously. When a member crosses $|a_v|=1$, the out-of-plane multipliers reach the unit circle, the vertical stability of the planar orbit changes, and a three-dimensional periodic family bifurcates at that member. Starting from this member, give the out-of-plane component a small amplitude and numerically continue along the new branch to obtain the three-dimensional family \cite{henonVerticalStabilityPeriodic1973,campbellBifurcationsFamiliesPeriodic1999}. Multiple vertical critical members can appear on the same planar family, corresponding to different three-dimensional branches \cite{campbellBifurcationsFamiliesPeriodic1999,howellFamiliesOrbitsVicinity2001}. Three-dimensional families themselves can continue to bifurcate; a new three-dimensional periodic solution bifurcating from a halo family is one example \cite{howellThreeDimensionalPeriodic1999}.

The halo orbit family is the most typical example. A vertical critical member of the planar Lyapunov family bifurcates into the halo orbit family, whose linear limit corresponds to a 1:1 resonance between the in-plane and out-of-plane frequencies. Near the critical point, the out-of-plane amplitude of the three-dimensional family grows from small values, and the family shares that critical member with the planar family \cite{gomezDynamicsMissionDesign2001Vol1,belloInvariantManifoldsLagrangian2010}.

## Distinction from Adjacent Concepts

- Vertical orbit: a vertical orbit is the three-dimensional family itself, and the orbit has nonzero out-of-plane amplitude. A vertical critical orbit is a member of the planar family with zero out-of-plane amplitude, marking only the starting point of the three-dimensional branch. The two cannot be used interchangeably \cite{henonVerticalStabilityPeriodic1973}.
- Vertical Lyapunov orbit: this is another name for the vertical orbit and still refers to the three-dimensional family. The site also has a [Vertical Lyapunov Orbit Family](/en/glossary/dynamics/libration-point-orbits/vertical-lyapunov-orbit/) entry; both point to the same family, and for a complete introduction to the three-dimensional family see [Vertical Orbit](/en/glossary/orbits/vertical-orbit/).
- General bifurcation point: bifurcation is a broader mechanism that can be triggered by in-plane multipliers, out-of-plane multipliers, or a complex conjugate pair crossing the unit circle. Vertical criticality refers only to the out-of-plane multiplier pair crossing at $\pm1$, and is the entry point of bifurcation in this particular planar-to-three-dimensional direction \cite{seydelPracticalBifurcationStability2010}.

## Engineering Usage

- Family scanning. When continuing a planar family, integrate the out-of-plane variational equations simultaneously and record the sign and crossings of $a_v$. After finding a crossing, switching to the three-dimensional branch is less laborious than blindly searching for initial values in three-dimensional space \cite{campbellBifurcationsFamiliesPeriodic1999}.
- Initial values for three-dimensional orbits. Use the vertical critical member as a seed, give the out-of-plane position or velocity a small perturbation, and close the three-dimensional periodic solution by differential correction. Halo orbits start from this step, while three-dimensional families bifurcating further from a halo family use halo family members as seeds \cite{howellThreeDimensionalPeriodic1999,howellFamiliesOrbitsVicinity2001}.
- Out-of-plane manifolds. Beyond a vertical critical member, planar Lyapunov members carry out-of-plane unstable modes, and their out-of-plane stable and unstable manifolds can be used to change the orbit plane. Oshima 2019 uses this structure to construct an NRHO-to-planar-DRO transfer \cite{oshimaUseVerticalInstability2019}.

## Related Concepts

- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Bifurcation](/en/glossary/orbits/bifurcation/)
- [Vertical Orbit](/en/glossary/orbits/vertical-orbit/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Stability Index](/en/glossary/dynamics/libration-point-orbits/stability-index/)
- [Floquet Multiplier](/en/glossary/dynamics/libration-point-orbits/floquet-multiplier/)
