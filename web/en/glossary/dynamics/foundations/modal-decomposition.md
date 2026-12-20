---
title: Modal Decomposition
description: A method that decomposes the linearized relative motion near a reference orbit into a set of independent modes according to the Floquet spectrum. For a periodic reference orbit the decomposition is given by the eigendecomposition of the monodromy matrix; for a quasi-periodic reference orbit it is generalized after approximating the dynamics as periodic over one quasi-period. Covers the geometric meaning of unstable, stable, and center modes, the one-periodic-plus-two-quasi-periodic mode structure of the 2:1 DRO, and the use of modal decomposition in formation design and orbit stationkeeping.
keywords: Modal Decomposition, Modal Decomposition, modal decomposition, Floquet modal decomposition, relative motion, fundamental solution set, periodic orbit, quasi-periodic orbit, quasi-periodic orbit, monodromy matrix, Floquet multiplier, DRO, formation flying
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Modal Decomposition
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Modal Decomposition Explained | Term Definition
  description: Linearized relative motion decomposed into independent modes by the Floquet spectrum, covering both periodic and quasi-periodic reference orbits and applications in DRO formations and orbit stationkeeping.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Modal Decomposition Explained | Term Definition
  description: Linearized relative motion decomposed into independent modes by the Floquet spectrum, covering both periodic and quasi-periodic reference orbits and applications in DRO formations and orbit stationkeeping.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/modal-decomposition/
aliases:
  - modal decomposition
  - Floquet modal decomposition
  - Floquet 模态分解
related:
  - ref: dynamics/foundations/fundamental-solution-set
    relation: related
  - ref: dynamics/libration-point-orbits/floquet-multiplier
    relation: related
  - ref: dynamics/libration-point-orbits/monodromy-matrix
    relation: related
  - ref: dynamics/libration-point-orbits/floquet-modal-method
    relation: related
  - ref: dynamics/libration-point-orbits/center-manifold
    relation: related
  - ref: fundamentals/invariant-torus
    relation: related
  - ref: dynamics/libration-point-orbits/arnold-tori
    relation: related
---

# Modal Decomposition

## Definition

Modal decomposition is a method that decomposes the linearized relative motion near a reference orbit into a set of independent modes according to the Floquet spectrum. For a periodic reference orbit, it is given by the eigendecomposition of the monodromy matrix. For a quasi-periodic reference orbit, it is generalized by treating the dynamics as a periodic system over one quasi-period and applying the same eigendecomposition. Each mode has an independent growth, decay, or oscillation behavior, and any relative motion can be expressed as a linear combination of the modes\cite{yangCloseRelativeMotion2023,burnettModalDecompositionSpacecraft2021}. Modal decomposition provides the natural basis for relative motion, and formation-configuration design, rendezvous and parking orbit selection, and modal control all start from this basis.

## Modal Decomposition on a Periodic Reference Orbit

Let the reference orbit be the solution $\mathbf{x}^\ast(t)$ of period $T$. The linearized equation for the relative state $\boldsymbol{\xi}$ is

$$
\dot{\boldsymbol{\xi}}=A(t)\boldsymbol{\xi},
\qquad
A(t+T)=A(t).
$$

The Floquet theorem gives the decomposition of the fundamental solution matrix

$$
\Phi(t,0)=P(t)e^{Kt},
\qquad
P(t+T)=P(t),
$$

where $K$ is a constant matrix and the monodromy matrix is $M=\Phi(T,0)=e^{KT}$. Taking the eigendecomposition $M\mathbf{v}_i=\lambda_i\mathbf{v}_i$ of $M$ and writing $\lambda_i=e^{\rho_iT}$, the $i$-th mode is

$$
\boldsymbol{\xi}_i(t)=P(t)\mathbf{v}_i e^{\rho_i t}.
$$

When $M$ has a nontrivial Jordan block at $\lambda_i$, $\mathbf{v}_i$ is replaced by a generalized eigenvector and the mode gains a polynomial factor, of the form $P(t)(\mathbf{v}_i+t\mathbf{w}_i)e^{\rho_it}$, where $\mathbf{w}_i$ is the generalized eigenvector.

Since $P(t)$ is a periodic matrix, each mode differs from itself one period later only by the factor $\lambda_i$. According to the relation between the multiplier modulus and the unit circle, the six modes fall into three classes\cite{gomezDynamicsMissionDesign2001Vol1,meyerIntroductionHamiltonianDynamical2017}.

| Multiplier | Mode | Relative motion |
| --- | --- | --- |
| $\lvert\lambda_i\rvert>1$ | Unstable | Amplifies each period, diverges exponentially |
| $\lvert\lambda_i\rvert<1$ | Stable | Decays each period, converges exponentially |
| $\lvert\lambda_i\rvert=1$ | Center | Oscillates or is quasi-periodic when simple; grows linearly along the generalized-eigenvector direction |

A mode is a bounded oscillation or quasi-periodic only when the corresponding multiplier on the unit circle is simple and has no nontrivial Jordan block. A generalized eigenvector at multiplier $1$ gives a solution that grows linearly with time; the divergent solution removed in the 2:1 DRO belongs to this case. For details of the criterion, see [Floquet Multiplier](/en/glossary/dynamics/libration-point-orbits/floquet-multiplier/).

The modes of a periodic reference orbit have a one-to-one correspondence with the geometric forms of relative motion\cite{yangCloseRelativeMotion2023}.

- Phase direction. One eigenvector of the trivial multiplier $\lambda=1$ is tangent to the reference orbit, corresponding to spacecraft at different phases on the same orbit. This mode is still a periodic solution.
- Period direction. The periodic orbit families in the circular restricted three-body problem are one-dimensional, and neighboring orbits usually have different periods. A generalized eigenvector of the same multiplier $1$ corresponds to this change of period and yields a solution that grows with time after linearization. In the two-body HCW and TH equations, a semimajor-axis difference likewise produces an along-track drift term; bounded relative motion requires equal semimajor axes, and only then is the solution periodic. The three-body difference is that the period direction comes from the multiplier structure of the periodic orbit family, whereas in the two-body problem only the semimajor axis determines the period.
- Stable and unstable manifolds. Real multipliers outside and inside the circle give exponentially diverging and converging solutions, and their eigenvectors are the local tangents of the manifolds along the orbit.
- Center manifold. Nontrivial multipliers on the unit circle give bounded oscillations; the periodic part of the mode superimposed on the reference-orbit motion forms a quasi-periodic solution.

On the 2:1 DRO, the monodromy matrix has two pairs of unit-modulus complex conjugate multipliers and one pair of unit real multipliers. After removing the time-growing divergent solution, the five bounded solutions are grouped by periodic content into three modes: one planar periodic mode, one planar quasi-periodic mode, and one normal quasi-periodic mode. Any bounded relative motion is written as a linear combination of one periodic mode and two quasi-periodic modes\cite{yangCloseRelativeMotion2023,YangChiHangYuanJuChiNiXingGuiDaoShangDeJinJuChiZiRanJiShouKongBianDui2023}. Yang et al. introduce a parameterization for each mode, expanding the non-analytic periodic part into a truncated Fourier series so that the fundamental solution set takes a unified form. For the center mode, $\rho=\mathrm{i}\alpha/T$ (up to integer multiples of $2\pi\mathrm{i}/T$), $P(t)\mathbf{v}_i$ is $T$-periodic, and the mode is an oscillation at angular frequency $\alpha/T$ modulated by a $T$-periodic factor; its periodic part is likewise represented by a truncated Fourier series.

## Generalization to Quasi-Periodic Reference Orbits

A quasi-periodic reference orbit does not close, but its locally linearized matrix is almost periodic: there exists a quasi-period $T$ such that $A(t)\approx A(t+T)$. Burnett and Schaub take the nearest periodic part, sample the periodic part of $A(t)$ in Fourier space over one quasi-period, obtain the monodromy matrix from the state transition matrix, and then apply the Floquet transformation

$$
P(t)=\Phi(t,t_0)e^{-\Lambda(t-t_0)},
\qquad
\Lambda=\frac{1}{T}\ln\Phi(t_0+T,t_0)
$$

to transform the relative state to $\mathbf{z}=P^{-1}\boldsymbol{\xi}$. In $\mathbf{z}$ coordinates, the dynamics of the unperturbed system is a constant-coefficient linear system, with modes $\mathbf{z}_i=c_i\boldsymbol{\nu}_ie^{\eta_it}$, where $\boldsymbol{\nu}_i$ and $\eta_i$ are the eigenvectors and eigenvalues of $\Lambda$. The non-periodic part $\delta A(t)$ transforms to $\delta\Lambda(t)$ and is treated only as a small perturbation. Modes whose eigenvalues and eigenvectors change little from one quasi-period to the next are called persistent modes, and modes insensitive to $\delta\Lambda$ are called robust modes. Persistent and robust modes can be approximately followed over several quasi-periods, with deviations removed by small correction maneuvers. The paper demonstrates this route on the quasi-periodic terminator orbit of 162173 Ryugu\cite{burnettModalDecompositionSpacecraft2021}.

This route approximates the system as periodic over one quasi-period and does not explicitly write the reference orbit in terms of the two angle variables of an invariant torus. Parameterizing relative motion in torus angle variables is another route; see [Invariant Torus and Quasi-Periodic Orbits](/en/glossary/fundamentals/invariant-torus/) and [Expansion Maps](/en/glossary/dynamics/foundations/expansion-maps/). Both routes give modal descriptions of relative motion, with different applicability conditions and computational procedures.

## Relation to Neighboring Concepts

Relation to the fundamental solution set. The fundamental solution set is the result of modal decomposition: the decomposition gives the basis, and the fundamental solution set is the explicit solution of this basis. The five bounded independent solutions of the 2:1 DRO are grouped into the one periodic mode and two quasi-periodic modes of the previous section, with an additional sixth divergent solution; see [Fundamental Solution Set](/en/glossary/dynamics/foundations/fundamental-solution-set/).

Relation to Floquet multipliers and the monodromy matrix. The inputs to modal decomposition are the monodromy matrix and its eigendecomposition, and the multipliers decide whether a mode is unstable, stable, or center. For the construction and numerical computation of the monodromy matrix see [Monodromy Matrix and Floquet Stability Analysis](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/), and for multiplier properties see [Floquet Multiplier](/en/glossary/dynamics/libration-point-orbits/floquet-multiplier/).

Relation to the Floquet modal method. Modal decomposition is an analysis tool, whereas the Floquet modal method is a control strategy that applies the decomposition result to orbit stationkeeping: deviations are projected onto the modal basis and only the exponentially growing unstable component is eliminated. The former answers which modes make up the relative motion; the latter answers which mode to control; see [Floquet Modal Method and Libration Point Orbit Stationkeeping](/en/glossary/dynamics/libration-point-orbits/floquet-modal-method/).

Relation to the center manifold and invariant torus. Center modes correspond to bounded motion on the center manifold of the reference orbit. Quasi-periodic modal trajectories fill an invariant torus densely in phase space; torus parameterization and modal decomposition are two languages for describing the same class of relative motion; see [Center Manifold & NHIM](/en/glossary/dynamics/libration-point-orbits/center-manifold/).

## Applications

Formation and rendezvous design starts from mode classification. First distinguish by multipliers which solutions are bounded and which diverge, then choose configurations on the bounded modes. The planar periodic mode of the 2:1 DRO lies on one side of the target spacecraft and is suitable as a rendezvous parking orbit. The two quasi-periodic modes give a bounded surrounding region, from which quasi-elliptic surrounding formations can be designed\cite{yangCloseRelativeMotion2023}.

Orbit stationkeeping applies control by mode. The unstable mode dominates long-term error divergence; eliminating only that component maintains the reference orbit at low cost, and the impulse interval is set by the time for the error to reaccumulate to the threshold. On libration point orbits this idea developed into the Floquet modal method.

In quasi-periodic or slowly varying environments, modal decomposition is used for guidance. A persistent and robust mode is chosen as the target motion; the spacecraft departs from the mode initial conditions and is updated by short correction maneuvers before the deviation exceeds the validity range of linearization, avoiding continuous feedback control\cite{burnettModalDecompositionSpacecraft2021}.

## Related Concepts

- [Fundamental Solution Set](/en/glossary/dynamics/foundations/fundamental-solution-set/)
- [Floquet Multiplier](/en/glossary/dynamics/libration-point-orbits/floquet-multiplier/)
- [Monodromy Matrix and Floquet Stability Analysis](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)
- [Floquet Modal Method and Libration Point Orbit Stationkeeping](/en/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [Center Manifold & NHIM](/en/glossary/dynamics/libration-point-orbits/center-manifold/)
- [Invariant Torus & Quasi-Periodic Tori](/en/glossary/fundamentals/invariant-torus/)
- [Arnold Tori](/en/glossary/dynamics/libration-point-orbits/arnold-tori/)
- [Expansion Maps](/en/glossary/dynamics/foundations/expansion-maps/)

## References

- Yang, C., Wang, M., Zhang, H. Close Relative Motion on Distant Retrograde Orbits. Chinese Journal of Aeronautics, 2023, 36(3): 335-356.
- Yang C, Fu H, Zhang H. Close-range natural and controlled formation flying on distant retrograde orbits. Journal of Astronautics, 2023, 44(5): 229-241.
- Burnett, E. R., Schaub, H. Modal Decomposition of Spacecraft Relative Motion in Quasi-Periodic Orbits. AAS/AIAA Astrodynamics Specialist Conference, AAS 20-506, 2021. An open copy is available at [paper PDF](https://www.hanspeterschaub.info/Papers/Burnett2020a.pdf).
