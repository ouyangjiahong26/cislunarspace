---
title: Pseudospectral Method
description: 'An important branch of direct methods: approximates state and control with a single high-order global Lagrange polynomial, with collocation points at Legendre-Gauss (LG), Legendre-Gauss-Radau (LGR), or Legendre-Gauss-Lobatto (LGL) orthogonal nodes. It has spectral convergence, and the KKT conditions at the collocation points correspond one-to-one with the maximum principle of the continuous OCP (covector mapping). Covers GPM, RPM (flipped Radau), LPM, Chebyshev variants, and tools such as GPOPS-II.'
keywords: pseudospectral method, Pseudospectral Method, GPM, Gauss Pseudospectral Method, RPM, Radau Pseudospectral Method, LPM, Lobatto Pseudospectral Method, Chebyshev, Lagrange interpolation, Legendre-Gauss, spectral convergence, hp adaptation, GPOPS-II, DIDO, covector mapping
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-19
wechatShare:
  title: Pseudospectral Method
  desc: 'Global Lagrange polynomial + Legendre orthogonal nodes: spectral convergence and the costate mapping theorem.'
  image: /logo.png
og:
  title: Pseudospectral Method Explained | Optimal Control
  description: 'An important branch of direct methods: approximates state and control with a single high-order global Lagrange polynomial, with collocation points at Legendre-Gauss/Radau/Lobatto nodes. Spectral convergence, covector mapping. Covers GPM, RPM, LPM, Chebyshev variants, and GPOPS-II.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Pseudospectral Method Explained | Optimal Control
  description: 'An important branch of direct methods: approximates state and control with a single high-order global Lagrange polynomial, with collocation points at Legendre-Gauss/Radau/Lobatto nodes. Spectral convergence, covector mapping. Covers GPM, RPM, LPM, Chebyshev variants, and GPOPS-II.'
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/pseudospectral-method/
related:
  - ref: dynamics/optimal-control/costate-mapping
    relation: related
---

# Pseudospectral Method

## Definition

The pseudospectral method (also called spectral collocation) is a class of [direct methods](/en/glossary/dynamics/optimal-control/direct-methods/): the entire time interval is mapped to $[-1,1]$, a single high-order global Lagrange polynomial interpolates the state $\mathbf{x}(\tau)$ and control $\mathbf{u}(\tau)$, and the dynamics are enforced at orthogonal nodes. The collocation points are the roots of Legendre polynomials (or roots plus endpoints); the number of nodes $N$ is typically 20–100 per phase, far fewer than the total node count of [direct collocation](/en/glossary/dynamics/optimal-control/direct-collocation/). It has spectral (exponential) convergence for all smooth functions, see Canuto et al. 1988 and Fornberg 1998\cite{canutoSpectralMethodsFluid1988,fornbergPracticalGuidePseudospectral1996}.

## Mathematical Form

Map continuous time $t\in[t_0,t_f]$ to $\tau\in[-1,1]$:

$$t = \frac{t_f-t_0}{2}\tau + \frac{t_f+t_0}{2}.$$

Take $N+1$ orthogonal nodes $\{-1=\tau_0<\tau_1<\dots<\tau_N=1\}$ (their distribution is given in the next section); the state values at the nodes $\{\mathbf{x}_k\}_{k=0}^N$ are NLP variables. The state is approximated as

$$\mathbf{x}(\tau)\approx\sum_{k=0}^{N} L_k(\tau)\,\mathbf{x}_k,\quad L_k(\tau)=\prod_{\substack{j=0\\j\neq k}}^{N}\frac{\tau-\tau_j}{\tau_k-\tau_j}$$

where $L_k(\tau)$ are Lagrange basis functions. The values of its derivative at the nodes are given in one step by the differentiation matrix $\mathbf{D}$:

$$\dot{\mathbf{x}}(\tau_i)\approx\sum_{k=0}^{N} D_{ik}\,\mathbf{x}_k,\quad D_{ik}=\dot{L}_k(\tau_i).$$

The pseudospectral defect constraints (still called defects) are

$$\boldsymbol{\zeta}_i = \sum_{k=0}^{N} D_{ik}\,\mathbf{x}_k - \frac{t_f-t_0}{2}\,\mathbf{f}(\mathbf{x}_i,\mathbf{u}_i,\tau_i) = \mathbf{0},\quad i=0,\dots,N.$$

Note: unlike [direct collocation](/en/glossary/dynamics/optimal-control/direct-collocation/), the Jacobian of the pseudospectral method is dense: the defect constraint at each node depends on all $N+1$ state variables. This is the price of its global polynomial character.

## Node Selection and Variants

By collocation point location, mainstream pseudospectral methods fall into three classes, corresponding to different orthogonal families of Lagrange polynomials:

| Name | Nodes | Convergence/Characteristics |
| :--- | :--- | :--- |
| LPM (Lobatto pseudospectral method) | LGL: roots of the Legendre polynomial $P_N(\tau)$ plus both endpoints $\pm 1$ | Costates have boundary effects at the endpoints, requiring boundary-weighted corrections |
| GPM (Gauss pseudospectral method) | LG: roots of $P_{N+1}(\tau)$ (endpoints excluded) | Cleanest costate mapping; endpoint states are treated as additional variables, see Benson 2005 and Huntington 2007 |
| RPM (Radau pseudospectral method) | LGR: roots of $P_N(\tau)+P_{N+1}(\tau)$ (one endpoint included) | Continuous at one end and discrete at the other, with a more stable integration scheme. Flipped Radau (FRPM) is often used in SCP to improve sparsity\cite{garg2011direct} |

The costate mapping theorems for the three take different forms: the KKT multipliers of GPM and RPM correspond directly to continuous costates, while LPM requires additional endpoint weighting, see Benson et al. 2006 and Garg et al. 2010. This is the main reason why tools such as GPOPS-II have shifted to RPM/FRPM in recent years\cite{gargUnifiedFrameworkNumerical2010}.

Another family uses Chebyshev nodes (Chebyshev-Gauss-Lobatto): the Chebyshev pseudospectral method (CPM), which has closed-form expressions for nodes and differentiation matrices and is more computationally efficient. Conformal mapping plus barycentric interpolation can significantly alleviate the ill-conditioning of the standard CPM differentiation matrix\cite{caiBangbangOptimalControl2016}, see Kosloff and Tal-Ezer 1993\cite{kosloffModifiedChebyshevPseudospectral1993}.

## Spectral Convergence and hp Adaptation

Spectral convergence means that for analytic solutions the error decreases with node count $N$ as $O(\rho^{-N})$ ($\rho>1$), faster than any polynomial order. For nonsmooth solutions (such as bang-bang control in low-thrust fuel-optimal problems), however, the global polynomial exhibits Gibbs oscillations and spectral convergence fails.

The engineering countermeasure is hp adaptation:

- h-type: split the entire segment into multiple phases at control discontinuities, discretize each phase independently with pseudospectral methods, and connect phases with state/control continuity constraints, see Darby et al. 2011\cite{darbyHpAdaptivePseudospectral2010}.
- p-type: refine the number of nodes within each segment based on error estimates.

Tools such as GPOPS-II and SPARTAN have built-in hp adaptation. For strongly bang-bang problems, the recently developed flipped Radau with switching-time extraction can accurately locate switching times, discretize the control into piecewise constants, and then optimize\cite{hofmannRapidLowthrustTrajectory2021}.

## Costate Mapping Theorem

A core theoretical result of pseudospectral methods is the covector mapping theorem, see Benson 2005 and Benson, Huntington, and Rao 2006: after an appropriate linear transformation, the KKT multipliers $\tilde{\boldsymbol{\lambda}}_k$ of the GPM/RPM discretized NLP correspond strictly at the nodes to the costates $\boldsymbol{\lambda}(\tau_k)$ of the continuous OCP\cite{bensonGaussPseudospectralTranscription2005,bensonDirectTrajectoryOptimization2006,huntingtonAdvancementAnalysisGauss2007}.

Engineering significance:

- The pseudospectral method directly yields the costate time history without analytically deriving Pontryagin's maximum principle.
- Check whether the Hamiltonian $H(\mathbf{x},\mathbf{u},\boldsymbol{\lambda},t)$ is constant along the trajectory as an accuracy verification of the solution.
- Use pseudospectral costates as initial values for [indirect methods](/en/glossary/dynamics/optimal-control/indirect-methods/) or [homotopy methods](/en/glossary/dynamics/numerical-methods/homotopy-method/), achieving a hybrid pseudospectral-indirect solution.

## Tools and Software

| Tool | Algorithm | Source |
| :--- | :--- | :--- |
| GPOPS-II | hp-adaptive LGR collocation + Ipopt/SNOPT | Patterson & Rao 2014, MATLAB |
| DIDO | Legendre pseudospectral | Ross et al., MATLAB |
| GPOPS (original) | Gauss pseudospectral | Rao et al. 2010 |
| SPARTAN | flipped Radau | Sagliano 2017 |
| CasADi + custom collocation | any | CasADi symbolic framework |

## Application Notes

- Libration-point orbit transfers: for transfers between low-thrust Halo and NRHO orbits and within the Halo family, pseudospectral methods are a preferred choice because of their few collocation points and high costate accuracy, see Liu 2025 and Kayama 2022.
- Multiphase problems: for multiphase missions such as launch, stage separation, orbit insertion, and reentry, GPOPS-II's interphase event constraints can handle them naturally (Jorris et al.)\cite{pattersonGPOPSIIMATLABSoftware2014}.
- As the discretization backend for SCP: in [successive convex programming](/en/glossary/dynamics/optimal-control/scp/), FRPM is widely used because its sparsity is better than GPM\cite{saglianoRadauPseudospectralMethod2017}.
- When not applicable: strongly bang-bang fuel-optimal problems exhibit Gibbs oscillations unless hp refinement is applied. For high-rate state changes (such as 6DOF rotation-translation coupling), direct collocation is more stable.

## Related Concepts

- [Direct Methods](/en/glossary/dynamics/optimal-control/direct-methods/)
- [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Collocation](/en/glossary/dynamics/optimal-control/collocation/)
- [Successive Convex Programming (SCP)](/en/glossary/dynamics/optimal-control/scp/)
- [Costate Variable](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Pontryagin's Maximum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/)
- [Legendre-Clebsch Condition](/en/glossary/fundamentals/conjugate-point/)
- [Karush-Kuhn-Tucker Conditions](/en/glossary/dynamics/optimal-control/kkt-system/)
- [Costate Mapping](/en/glossary/dynamics/optimal-control/costate-mapping/)
