---
title: Discrete Mechanics and Optimal Control
description: A structure-preserving optimal control method based directly on discretization of the Lagrange-d'Alembert principle. It does not discretize the ODE; instead it discretizes the variational principle, using forced discrete Euler-Lagrange equations as constraints and the discrete action as the cost, and solves a finite-dimensional NLP. It is symplectic and momentum-preserving, and still yields solutions with good energy behavior at large step sizes for highly nonlinear problems such as low-energy cislunar transfers.
keywords: Discrete Mechanics and Optimal Control, DMOC, Discrete Mechanics and Optimal Control, variational integrator, Variational Integrator, symplectic, Symplectic, discrete Euler-Lagrange, Discrete Euler-Lagrange, Lagrange-d'Alembert, Junge-Marsden-Ober-Blöbaum
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Discrete Mechanics and Optimal Control (DMOC)
  desc: 'Discretizing the variational principle instead of the ODE: a structure-preserving direct method that is symplectic and momentum-preserving.'
  image: /logo.png
og:
  title: Discrete Mechanics and Optimal Control Explained | DMOC
  description: "A structure-preserving optimal control method based directly on discretization of the Lagrange-d'Alembert principle. Forced discrete Euler-Lagrange equations are constraints and the discrete action is the cost. Symplectic and momentum-preserving. Energy behavior remains good at large step sizes for highly nonlinear problems such as low-energy cislunar transfers."
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Discrete Mechanics and Optimal Control Explained | DMOC
  description: "A structure-preserving optimal control method based directly on discretization of the Lagrange-d'Alembert principle. Forced discrete Euler-Lagrange equations are constraints and the discrete action is the cost. Symplectic and momentum-preserving. Energy behavior remains good at large step sizes for highly nonlinear problems such as low-energy cislunar transfers."
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/discrete-mechanics-and-optimal-control/
---

# Discrete Mechanics and Optimal Control

## Definition

Discrete mechanics and optimal control (DMOC) is a structure-preserving branch of [direct methods](/en/glossary/dynamics/optimal-control/direct-methods/), proposed by Junge, Marsden, and Ober-Blöbaum; see Junge et al. 2005 and Ober-Blöbaum et al.\cite{ober-blobaumDiscreteMechanicsOptimal2011}. Its key difference is that it does not discretize the ODE but discretizes the variational principle. The system Lagrangian $L(\mathbf{q},\dot{\mathbf{q}})$ is discretized into a discrete Lagrangian $L_d(\mathbf{q}_k,\mathbf{q}_{k+1},h)$, and varying the discrete action yields the forced discrete Euler-Lagrange equations. Using these as NLP constraints and adding the control cost as the objective function solves a finite-dimensional constrained optimization problem\cite{mooreDiscreteMechanicsOptimal2011}.

DMOC is formally similar to [direct collocation](/en/glossary/dynamics/optimal-control/direct-collocation/) (both discretize first and then solve an NLP), but the discretization object differs: collocation discretizes $\dot{\mathbf{x}}=\mathbf{f}$, while DMOC discretizes Hamilton's principle $\delta\int L\,\mathrm{d}t = 0$. As a result, DMOC solutions preserve the symplectic structure and momentum map, with far better long-time energy behavior than non-symplectic integrators; see Marsden and West 2001.

## Mathematical Form

Consider a mechanical system with configuration $\mathbf{q}\in Q$, Lagrangian $L:TQ\to\mathbb{R}$, and external force $\mathbf{f}_{\text{ext}}$. The continuous Lagrange-d'Alembert principle is

$$\delta\int_0^T L(\mathbf{q},\dot{\mathbf{q}})\,\mathrm{d}t + \int_0^T \mathbf{f}_{\text{ext}}\cdot\delta\mathbf{q}\,\mathrm{d}t = 0.$$

Discretization: divide the time interval into $N$ segments of step size $h$, with configuration sequence $\{\mathbf{q}_k\}_{k=0}^N$. The discrete Lagrangian is approximated by midpoint quadrature:

$$L_d(\mathbf{q}_k,\mathbf{q}_{k+1},h)\approx h\,L\bigg(\frac{\mathbf{q}_k+\mathbf{q}_{k+1}}{2},\frac{\mathbf{q}_{k+1}-\mathbf{q}_k}{h}\bigg).$$

The left and right discrete external forces $\mathbf{F}_k^-, \mathbf{F}_k^+$ are likewise approximated by quadrature. Varying the discrete action $S_d=\sum_k L_d$ yields the forced discrete Euler-Lagrange (DEL) equations:

$$D_2 L_d(\mathbf{q}_{k-1},\mathbf{q}_k) + D_1 L_d(\mathbf{q}_k,\mathbf{q}_{k+1}) + \mathbf{F}_k^- + \mathbf{F}_k^+ = \mathbf{0},\quad k=1,\dots,N-1.$$

DMOC treats the control force as the external force $\mathbf{f}_{\text{ext}} = \mathbf{u}(t)$, discretized as $\{\mathbf{u}_k\}$ at the nodes. The DEL equations are NLP equality constraints, initial/terminal conditions are boundary constraints, the control energy $\sum_k \|\mathbf{u}_k\|^2$ is the objective, and the problem is solved with SQP solvers such as SNOPT; see Ober-Blöbaum et al. 2011 and Chapter 2 of Moore 2011. Under the midpoint rule DMOC is 2nd-order accurate\cite{leyendeckerDiscreteMechanicsOptimal2010,jungeDISCRETEMECHANICSOPTIMAL2005}.

## Structure-Preserving Properties

DMOC solutions inherit the key properties of variational integrators:\cite{marsdenDiscreteMechanicsVariational2001}

- Symplectic: the symplectic 2-form on phase space is preserved exactly through the iterations.
- Momentum-preserving: the Noether momentum map corresponding to system symmetries is preserved exactly, independent of step size.
- Good energy behavior: symplecticity guarantees no significant energy dissipation or blow-up over long times, only small bounded oscillations.

These three points are the core advantages of DMOC over general [direct collocation](/en/glossary/dynamics/optimal-control/direct-collocation/), especially for CR3BP and low-energy cislunar transfers that require long-time integration and are sensitive to energy conservation; see Marsden and West 2001 and Moore 2011.

## Engineering Implementation Points

- Variable step size: standard DMOC assumes a uniform step $h$. In CR3BP, dynamics vary rapidly near the Moon and Sun and require very small steps, while steps can be relaxed at distant points. Moore proposed time-adaptive DMOC in 2011: introduce a time variable $t_k$ and constraint $h_k=t_{k+1}-t_k$ into the Lagrangian and perform a time-adapted variation. The cost is that it becomes an indirect method (extra costate variables).
- Initial value selection: DMOC is a local method and needs a good initial guess. Moore in 2011 used [invariant manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/) stitching (Sun-Earth + Earth-Moon manifolds intersecting on a Poincaré section) as the initial guess; after DMOC optimization, the intermediate $\Delta V$ required in the original manifold solution can be eliminated, yielding a fully fuel-free low-energy corridor.
- Comparison with other direct methods:

| Feature | DMOC | Direct Collocation |
| :--- | :--- | :--- |
| Discretized object | Variational principle | ODE |
| Symplectic | Yes | No |
| Momentum-preserving | Yes | No |
| Large step behavior | Still reasonable | Error accumulation |
| Generality | Restricted to Lagrangian systems | Any ODE |
| Tool maturity | Mainly academic | Industrial-grade ([OTIS](/en/glossary/other/otis/)/SOCS etc.) |

## Application Points

- Low-energy cislunar transfers: DMOC + invariant manifolds is a classic combination; manifolds provide the dynamical skeleton as an initial guess, DMOC refines it in the 4-body model and optimizes the intermediate impulses needed for manifold stitching to zero. See Chapter 3 of Moore 2011 and Moore et al.\cite{mooreTrajectoryDesignCombining2012}.
- Formation flying: for relative position resets of CubeSat formations, the momentum-preserving property of DMOC keeps formation geometry stable in long simulations.
- Not applicable: for systems with strong dissipation (such as atmospheric entry), nonconservative constraints (such as heat flux limits), or Lagrangians that are hard to write, DMOC loses its advantage and [direct collocation](/en/glossary/dynamics/optimal-control/direct-collocation/) is more suitable.

## Related Concepts

- [Direct Methods](/en/glossary/dynamics/optimal-control/direct-methods/)
- [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Symplectic Geometry](/en/glossary/dynamics/foundations/hamiltonian-normal-form/)
- [CR3BP](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
