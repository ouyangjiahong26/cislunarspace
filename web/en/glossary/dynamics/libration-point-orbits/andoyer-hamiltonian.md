---
title: Andoyer Hamiltonian
description: One-degree-of-freedom resonant Hamiltonian family obtained by expanding the unperturbed term to second order in the action and retaining the k-th harmonic of the disturbing function. Covers the standard form for k=1 to k=4, relation to the Second Fundamental Model for Resonance, the second-harmonic application to asymmetric librations in exterior resonances, and the original literature.
keywords: Andoyer Hamiltonian, Andoyer Hamiltonian model, Andoyer Hamiltonians, Andoyer 哈密顿量, resonant Hamiltonian, second fundamental model for resonance, SFMR, mean motion resonance, first-order mean motion resonance, higher-order resonance, harmonic expansion, second harmonic, asymmetric libration, phase space, cislunar space
aliases:
  - Andoyer Hamiltonian
  - Andoyer Hamiltonian model
  - Andoyer Hamiltonians
  - Andoyer 哈密顿量
author: 天疆说
date: 2026-12-21
lastUpdated: 2026-12-21
wechatShare:
  title: Andoyer Hamiltonian
  desc: A one-degree-of-freedom resonant Hamiltonian family that expands the unperturbed term to second order in the action and retains the k-th harmonic.
  image: /logo.png
og:
  title: Andoyer Hamiltonian Explained | Term Definition
  description: One-degree-of-freedom resonant Hamiltonian family obtained by expanding the unperturbed term to second order in the action and retaining the k-th harmonic of the disturbing function.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Andoyer Hamiltonian Explained | Term Definition
  description: A one-degree-of-freedom resonant Hamiltonian family with a second-order action term and a k-th resonant harmonic.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/andoyer-hamiltonian/
related:
  - ref: dynamics/libration-point-orbits/second-fundamental-model-for-resonance
    relation: related
  - ref: dynamics/libration-point-orbits/asymmetric-libration
    relation: related
  - ref: dynamics/libration-point-orbits/orbital-resonance
    relation: broader
  - ref: dynamics/libration-point-orbits/separatrix
    relation: related
  - ref: dynamics/foundations/hamiltonian
    relation: related
---

# Andoyer Hamiltonian

> Term source: Canonical Perturbation Theories: Degenerate Systems and Resonance (Ferraz-Mello, 2007)

## Definition

An Andoyer Hamiltonian is a one-degree-of-freedom resonant Hamiltonian of the form

$$H_k = aJ + bJ^2 + \varepsilon\tau (2J)^{k/2}\cos(k\sigma), \quad k=1,2,3,4,$$

where $\sigma$ and $J$ are canonically conjugate variables, $a$, $b$, and $\tau$ are constants, and $\varepsilon$ is a small parameter. The action $J$ is usually taken non-negative, with $|J|$ and $|2J|$ giving the form valid for $J \le 0$\cite{ferrazMelloCanonicalPerturbationTheories2007}. The term $aJ+bJ^2$ is the expansion of the unperturbed Hamiltonian to second order in the action near resonance, and the cosine term is the $k$-th resonant harmonic of the disturbing function with amplitude coefficient $\tau$. In the planar low-eccentricity problem, $J$ is of order $e^2$ and $(2J)^{k/2}$ is of order $e^k$, so $k$ corresponds to the order of the mean motion resonance. The model arises from averaging a near-resonant system and serves as a Hori kernel in the construction of resonant perturbation theories\cite{ferrazMelloCanonicalPerturbationTheories2007}.

Here $\sigma$ and $J$ are not the action-angle variables of the Andoyer Hamiltonian itself but those of the unperturbed differential rotator $H_0=aJ+bJ^2$ obtained at $\varepsilon=0$\cite{ferrazMelloCanonicalPerturbationTheories2007}. Because of the singularity at $J=0$, the phase space is often analyzed in the non-singular Poincaré variables $x=\sqrt{2|J|}\cos\sigma$ and $y=\sqrt{2|J|}\sin\sigma$, or in the angle $\theta=k\sigma$ with variables $X=\sqrt{2|J|}\cos k\sigma$ and $Y=\sqrt{2|J|}\sin k\sigma$.

Such models were first given by Andoyer in 1903 for small planets in a near 2:1 resonance with Jupiter\cite{andoyerContributionTheoriePetites1903}. The $k=1$ case is the Second Fundamental Model for Resonance introduced by Henrard and Lemaitre in 1983\cite{henrardSecondFundamentalModel1983}, the second-harmonic case describes asymmetric librations in exterior resonances\cite{beauge1994asymmetric}, and multiharmonic extensions are given by Lei and Li (2020)\cite{leiMultiharmonicHamiltonianModels2020}.

## Construction and Model Content

Near a mean motion resonance, transforming the Hamiltonian to resonant canonical variables, averaging over the fast angle, and eliminating non-resonant terms leaves slow dynamics that reduces to an Andoyer Hamiltonian. The unperturbed part is kept to second order in the action, which describes the linear variation of the frequency with the action near resonance. The perturbation part keeps the $k$-th harmonic of the critical angle, with amplitude proportional to the $k$-th power of the square root of the action. The two parts form an integrable one-degree-of-freedom model whose phase space is given by the level curves of $H_k$, and the equilibrium equations together with the sign of the Hessian determine libration centers, saddle points, the separatrix, and the width of the libration zone.

For $k=1$, the cosine amplitude is proportional to $\sqrt{2J}$ and the model describes a first-order mean motion resonance. This case is known in the literature as the second fundamental model for resonance, analyzed in full by Henrard and Lemaitre (1983)\cite{henrardSecondFundamentalModel1983}, with a multiharmonic extension given by Lei and Li (2020)\cite{leiMultiharmonicHamiltonianModels2020}. For $k=2$, the second harmonic enters the Hamiltonian through a $\cos 2\sigma$ term, which changes the phase-space topology and allows equilibria away from $\sigma=0$ and $\sigma=\pi$. Studying 1/2 and 1/3 exterior mean motion resonances with a model containing both the first and the second harmonics, Beaugé (1994) showed that the single-harmonic second fundamental model cannot produce asymmetric libration centers and that retaining the second harmonic is required for the correct phase-space topology\cite{beauge1994asymmetric}. The cases $k=3$ and $k=4$ describe third- and fourth-order resonances, whose phase-space bifurcations and libration-zone widths vary with $k$\cite{ferrazMelloCanonicalPerturbationTheories2007}.

## Historical Context

The importance of these Hamiltonians was first recognized by Poincaré and Andoyer. Poincaré pointed out the existence of two stable solutions for $k=1$ but did not notice that one lies at $\sigma=0$ and the other at $\sigma=\pi$. In 1903 Andoyer gave the first complete analysis of the combined $k=1$ and $k=2$ Hamiltonian for small planets whose mean motion is nearly twice that of Jupiter, and showed that oscillations about $\sigma=0$ and $\sigma=\pi$ occur when the $\cos\sigma$ term dominates\cite{andoyerContributionTheoriePetites1903}. In the modern literature, Sessin (1981) introduced the $k=1$ case, Gerasimov (1982) considered the $k=1$ and $k=2$ combination, and Lemaitre (1984) extended the model to higher-order resonances\cite{ferrazMelloCanonicalPerturbationTheories2007}. Ferraz-Mello (2007) solved the $k=1$ case in full, including the phase-space bifurcations, equilibria, separatrix, libration-zone width, and elliptic-function solutions, and systematically compared the phase-space structures for $k=1$ to $k=4$\cite{ferrazMelloCanonicalPerturbationTheories2007}.

## Relation to Adjacent Concepts

The Andoyer Hamiltonian describes a low-order analytical approximation to a [mean motion resonance](/en/glossary/dynamics/libration-point-orbits/orbital-resonance/) near the resonance. The $k=1$ case is the [Second Fundamental Model for Resonance](/en/glossary/dynamics/libration-point-orbits/second-fundamental-model-for-resonance/), while the second-harmonic extension explains [asymmetric libration](/en/glossary/dynamics/libration-point-orbits/asymmetric-libration/). The model itself is an averaged approximation and does not correspond to a specific mission orbit. It provides an analytical picture of resonance capture, [resonance transition](/en/glossary/dynamics/libration-point-orbits/resonance-transition/), and phase-space topology to be compared with models that include higher harmonics or with numerical averaging.

## Related Concepts

- [Second Fundamental Model for Resonance](/en/glossary/dynamics/libration-point-orbits/second-fundamental-model-for-resonance/)
- [Asymmetric Libration](/en/glossary/dynamics/libration-point-orbits/asymmetric-libration/)
- [Orbital Resonance](/en/glossary/dynamics/libration-point-orbits/orbital-resonance/)
- [Separatrix](/en/glossary/dynamics/libration-point-orbits/separatrix/)
- [Hamiltonian](/en/glossary/dynamics/foundations/hamiltonian/)
- [Canonical Coordinates and Canonical Transformations](/en/glossary/dynamics/foundations/canonical-variables/)

## References

- Andoyer, H., 1903, Contribution à la théorie des petites planètes dont le moyen mouvement est sensiblement double de celui de Jupiter, Bulletin Astronomique, 20(1): 321--356
- Ferraz-Mello, S., 2007, Canonical Perturbation Theories: Degenerate Systems and Resonance, Astrophysics and Space Science Library 345, Springer, DOI 10.1007/978-0-387-38905-9
- Henrard, J., Lemaitre, A., 1983, A second fundamental model for resonance, Celestial Mechanics, 30(2): 197--218, DOI 10.1007/BF01234306
- Beaugé, C., 1994, Asymmetric librations in exterior resonances, Celestial Mechanics and Dynamical Astronomy, 60(2): 225--248, DOI 10.1007/BF00693323
- Lei, H., Li, J., 2020, Multiharmonic Hamiltonian models with applications to first-order resonances, Monthly Notices of the Royal Astronomical Society, 499(4): 4887--4904, DOI 10.1093/mnras/staa3115
