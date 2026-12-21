---
title: Second Fundamental Model for Resonance
description: A one-degree-of-freedom reduced Andoyer Hamiltonian model for first-order mean motion resonances that retains only the first harmonic of the disturbing function, with a cosine amplitude proportional to the square root of the action. Covers the Hamiltonian form, resonance parameter, phase-space topology, distinction from the first fundamental model, extensions to higher-order resonances, and the limitation that the single-harmonic approximation cannot produce asymmetric libration centers in exterior resonances.
keywords: Second Fundamental Model for Resonance (SFMR), Second Fundamental Model for Resonance, Second Fundamental Model of Resonance, Second Fundamental Model of Resonance (SFMR), SFMR, 第二基本共振模型, resonance second fundamental model, Andoyer Hamiltonian, first-order mean motion resonance, resonance parameter, resonance capture, phase space, libration, asymmetric libration, separatrix
author: 天疆说
date: 2026-12-21
lastUpdated: 2026-12-21
wechatShare:
  title: Second Fundamental Model for Resonance
  desc: The single-harmonic reduced Andoyer Hamiltonian model for first-order mean motion resonances, its phase-space structure, and its range of validity.
  image: /logo.png
og:
  title: Second Fundamental Model for Resonance Explained | Term Definition
  description: A one-degree-of-freedom reduced Andoyer Hamiltonian model for first-order mean motion resonances that retains only the first harmonic of the disturbing function, with a cosine amplitude proportional to the square root of the action.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Second Fundamental Model for Resonance Explained | Term Definition
  description: The single-harmonic reduced Andoyer Hamiltonian model for first-order mean motion resonances, its phase-space structure, and its range of validity.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/second-fundamental-model-for-resonance/
aliases:
  - Second Fundamental Model for Resonance
  - Second Fundamental Model for Resonance (SFMR)
  - Second Fundamental Model of Resonance
  - Second Fundamental Model of Resonance (SFMR)
  - SFMR
  - 第二基本共振模型
  - 共振第二基本模型
related:
  - ref: dynamics/libration-point-orbits/orbital-resonance
    relation: related
  - ref: dynamics/libration-point-orbits/separatrix
    relation: related
  - ref: dynamics/libration-point-orbits/resonance-transition
    relation: related
  - ref: dynamics/libration-point-orbits/andoyer-hamiltonian
    relation: related
---

# Second Fundamental Model for Resonance

> Term source: A second fundamental model for resonance (Henrard and Lemaitre, 1983)

## Definition

The Second Fundamental Model for Resonance (SFMR) is a one-degree-of-freedom reduced Andoyer Hamiltonian model for first-order mean motion resonances, introduced by Henrard and Lemaitre (1983)\cite{henrardSecondFundamentalModel1983}. Starting from the averaged restricted three-body problem, it retains only the first harmonic of the disturbing function in the resonant critical angle and expands the Keplerian term to second order in the action near resonance, yielding a completely integrable analytical model.

In suitable normalized units and canonical variables $(R,\sigma)$, where $\sigma$ is the resonant critical angle and $R$ is its conjugate momentum, with $R$ of order $e^2$ at small eccentricity, the Hamiltonian takes the form

$$H = R^2 - 3(\delta + 1)R - 2\sqrt{2R}\cos\sigma,$$

where $\delta$ is a free parameter measuring the departure from exact resonance\cite{leiMultiharmonicHamiltonianModels2020}. The equilibria of the standard SFMR lie only on the symmetry axis $\sigma = 0$ or $\sigma = \pi$, so the single-harmonic approximation cannot reproduce asymmetric libration centers in exterior resonances\cite{beauge1994asymmetric}.

## Distinction from the First Fundamental Model

The first fundamental model of resonance reduces the ideal resonance problem to a pendulum equation with a constant cosine amplitude. In the SFMR the cosine amplitude is $2\sqrt{2R}$, which varies with the square root of the action and is proportional to eccentricity or inclination in the low-eccentricity or small-inclination limit. It therefore describes how the resonance width grows with eccentricity and gives the full picture of how the libration structure changes with the resonance parameter at low eccentricity\cite{henrardSecondFundamentalModel1983,leiMultiharmonicHamiltonianModels2020}.

The model has one degree of freedom, and its phase space is given by level curves of the Hamiltonian. Equilibria follow from $\partial H/\partial R = 0$ and $\partial H/\partial \sigma = 0$; the latter requires $\sin\sigma = 0$, so the equilibria of the standard SFMR lie on the symmetry axis $\sigma = 0$ or $\sigma = \pi$. Stable equilibria are libration centers, unstable equilibria are saddle points, and the level curve through a saddle point forms the separatrix that divides the phase space into libration and circulation regions\cite{henrardSecondFundamentalModel1983,leiMultiharmonicHamiltonianModels2020}.

## Parameter and Capture Problem

Changing $\delta$ sweeps the system through resonance. As $\delta$ varies, the location of the libration center, the width of the libration zone, and the shape of the separatrix change, and all can be read directly from the phase-space level curves. Because the model is completely integrable, the action and the libration-zone area have analytical expressions. Combined with the adiabatic invariant, they yield resonance capture probabilities, escape conditions, and orbital evolution during adiabatic migration, which is better suited to capture analysis than direct numerical integration of the unaveraged Hamiltonian\cite{henrardSecondFundamentalModel1983,beauge1994asymmetric}.

## Range of Validity and Extensions

Henrard and Lemaitre (1983) originally built the SFMR for first-order mean motion resonances, and Lemaitre (1984) extended the fundamental model to second-, third-, and fourth-order resonances. Breiter (2003) added a cubic term to the Hamiltonian and proposed the extended fundamental model of resonance to reproduce separatrix bifurcations and saddle connections that the standard SFMR cannot produce\cite{leiMultiharmonicHamiltonianModels2020}.

The standard SFMR retains only the first harmonic, so its equilibria always lie on the symmetry axis and it cannot produce asymmetric libration centers. Beauge (1994), studying exterior mean motion resonances, showed that exterior resonances such as 1/2 and 1/3 possess asymmetric libration centers away from $\sigma = 0$ and $\sigma = \pi$. The single-harmonic SFMR cannot reproduce these solutions by construction, and retaining the second harmonic of the disturbing function is required to obtain the correct phase-space topology\cite{beauge1994asymmetric}. The second-order Andoyer Hamiltonian reproduces the asymmetric libration centers at low to moderate eccentricity, while at larger eccentricity or when the resonance lies close to the perturber, higher-order expansion terms matter and the single-harmonic model describes only the leading topology without quantitative accuracy\cite{beauge1994asymmetric}.

## Relation to Adjacent Concepts

The SFMR describes the first-order mean motion resonance within [orbital resonance](/en/glossary/dynamics/libration-point-orbits/orbital-resonance/). The model itself is a reduced analytical approximation and does not correspond to a particular mission orbit. It provides the topology of the [separatrix](/en/glossary/dynamics/libration-point-orbits/separatrix/) and libration zones and can serve as a starting point for analyzing [resonance transition](/en/glossary/dynamics/libration-point-orbits/resonance-transition/) and resonance capture. Resonant structures observed in numerical phase spaces of the circular restricted three-body problem should be compared with the SFMR through models that include higher harmonics or numerical averaging\cite{beauge1994asymmetric,leiMultiharmonicHamiltonianModels2020}.

## Related Concepts

- [Orbital Resonance](/en/glossary/dynamics/libration-point-orbits/orbital-resonance/)
- [Separatrix](/en/glossary/dynamics/libration-point-orbits/separatrix/)
- [Resonance Transition / Resonance Hopping](/en/glossary/dynamics/libration-point-orbits/resonance-transition/)
- [Near Resonance Theorem](/en/glossary/dynamics/libration-point-orbits/near-resonance-theorem/)
- [Andoyer Hamiltonian](/en/glossary/dynamics/libration-point-orbits/andoyer-hamiltonian/)
