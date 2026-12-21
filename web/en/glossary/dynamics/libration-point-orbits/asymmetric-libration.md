---
title: Asymmetric Libration
description: 'A resonant libration in which the stationary value of the critical angle θ=qλ−pλ₁−(q−p)ϖ is neither 0 nor π. In the planar circular restricted three-body problem, exterior 1:2 and 1:3 resonances exhibit stable asymmetric librations while 2:3 and 3:4 resonances have only axial symmetric librations.'
keywords: asymmetric libration, Asymmetric Libration, mean-motion resonance, exterior resonance, critical angle, resonant libration, Andoyer Hamiltonian, Second Fundamental Model for Resonance, SFMR, second harmonic, off-axis fixed point, 1:2 resonance, 1:3 resonance, cislunar space
aliases:
  - Asymmetric Libration
  - asymmetric libration
  - Asymmetric Librations
  - asymmetric librations
  - 非对称天平动
  - 不对称天平动
author: 天疆说
date: 2026-12-21
lastUpdated: 2026-12-21
wechatShare:
  title: Asymmetric Libration
  desc: 'Stable resonant librations whose critical angle is centred away from 0 and π in exterior mean-motion resonances.'
  image: /logo.png
og:
  title: Asymmetric Libration Explained | Term Definition
  description: 'A resonant libration in which the stationary value of the critical angle is neither 0 nor π, covering the off-axis fixed point condition, the Andoyer Hamiltonian, and the phase-space structure of 1:2, 1:3, 2:3, and 3:4 exterior resonances.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Asymmetric Libration Explained | Term Definition
  description: 'Stable resonant librations whose critical angle is centred away from 0 and π in exterior mean-motion resonances.'
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/asymmetric-libration/
related:
  - ref: dynamics/libration-point-orbits/orbital-resonance
    relation: broader
  - ref: dynamics/libration-point-orbits/resonance-transition
    relation: related
  - ref: orbits/resonant-orbit-family
    relation: related
  - ref: orbits/tadpole-orbit
    relation: related
  - ref: orbits/horseshoe-orbit
    relation: related
  - ref: dynamics/libration-point-orbits/second-fundamental-model-for-resonance
    relation: related
  - ref: dynamics/libration-point-orbits/andoyer-hamiltonian
    relation: related
---

# Asymmetric Libration

> Source: Asymmetric librations in exterior resonances (Beaugé, 1994)

## Definition

An asymmetric libration is a resonant libration in which the stationary value of the critical angle is neither $0$ nor $\pi$\cite{beauge1994asymmetric}. For an exterior mean-motion resonance, the mean-motion ratio of the perturbed particle to the perturber satisfies $n/n_1=p/q<1$, where $p$ and $q$ are positive integers with $p<q$. Define the critical angle

$$\theta = q\lambda - p\lambda_1 - (q-p)\varpi,$$

where $\lambda$ and $\varpi$ are the mean longitude and longitude of pericentre of the perturbed particle, and $\lambda_1$ is the mean longitude of the perturber. The stationary condition $\dot\theta=0$ gives $qn-pn_1=0$, that is $n/n_1=p/q$. For example, the 1/2 exterior resonance has $p=1$, $q=2$; the 1/3 exterior resonance has $p=1$, $q=3$; the 2/3 exterior resonance has $p=2$, $q=3$; and the 3/4 exterior resonance has $p=3$, $q=4$. A libration of the critical angle $\theta$ around $0$ or $\pi$ is a symmetric libration, with its stable equilibrium point on the apsidal axis. When the stable equilibrium point lies off the apsidal axis and the stationary value of $\theta$ is neither $0$ nor $\pi$, the motion is an asymmetric libration. With the resonant angle $\sigma=\theta/(q-p)$ and regular canonical variables $(K,H)=\sqrt{2J}(\cos\sigma,\sin\sigma)$, symmetric fixed points of the 1/2 exterior resonance lie on the $H=0$ axis, symmetric fixed points of the 1/3 exterior resonance lie on both the $K=0$ and $H=0$ axes, and asymmetric librations correspond to off-axis fixed points with $K \ne 0$ and $H \ne 0$\cite{beauge1994asymmetric}.

## Low-Eccentricity Model and Criterion

In the planar circular restricted three-body problem for an exterior mean-motion resonance, averaging over the synodic period and setting the perturber eccentricity to zero reduces the system to a one-degree-of-freedom averaged Hamiltonian $F(N,J,\sigma)$. Expanding the disturbing function to the lowest harmonics at low eccentricity and truncating in the regular variables $(K,H)=\sqrt{2J}(\cos\sigma,\sin\sigma)$ gives a second-harmonic Andoyer Hamiltonian. For the first-order 1:2 exterior resonance the expansion is carried to $e^2$ and retains the $\cos\sigma$ and $\cos 2\sigma$ terms, giving

$$F_2 = E_1(K^2+H^2)^2 + E_2(K^2+H^2) + E_3 K + E_4 K^2,$$

where the second-harmonic coefficient $E_4$ comes from the $\cos 2\sigma$ term. The equilibrium points satisfy $\partial F_2/\partial K = \partial F_2/\partial H = 0$. The equation in the $H$ direction,

$$\frac{\partial F_2}{\partial H} = 2H\left[2E_1(K^2+H^2)+E_2\right] = 0,$$

yields two branches. The branch $H=0$ corresponds to symmetric fixed points at $\sigma=0$ or $\pi$. The branch $2E_1(K^2+H^2)+E_2=0$ corresponds to off-axis fixed points, namely asymmetric libration centres. The [Second Fundamental Model for Resonance](/en/glossary/dynamics/libration-point-orbits/second-fundamental-model-for-resonance/) retains only the first harmonic, so its fixed points remain on the apsidal axis and it cannot reproduce asymmetric librations. For the second-order 1:3 exterior resonance the expansion is carried to $e^4$ and the Hamiltonian becomes

$$F_2 = E_1(K^2+H^2)^2 + E_2(K^2+H^2) + E_3(K^2-H^2) + E_4(K^2-H^2)^2,$$

whose equilibria include symmetric fixed points on the $K=0$ and $H=0$ axes and asymmetric fixed points with $K \ne 0$ and $H \ne 0$. Retaining the second-harmonic term is the key to the off-axis equilibria and the resulting topological differences in exterior resonances\cite{beauge1994asymmetric}.

## Existence Conditions, Structure Laws, and Distribution

The second-harmonic model gives the location law and minimum eccentricity of asymmetric libration centres\cite{beauge1994asymmetric}:

- In the 1:2 exterior resonance, asymmetric libration centres satisfy $e\cos\sigma = -A_2/(2A_3) = \text{const}$ and lie along a line segment parallel to the $h$ axis in the $(k,h)=(e\cos\sigma,e\sin\sigma)$ plane, with a minimum eccentricity of about 0.029 for asymmetric librations.
- In the 1:3 exterior resonance, asymmetric libration centres satisfy $e^2\cos 2\sigma = -A_3/(2A_4) = \text{const}$. The model gives a minimum eccentricity of about 0.111, while the exact model gives about 0.122. These off-axis equilibria are linearly stable in the model.

Beaugé (1994) mapped the phase space with an exact averaged Hamiltonian that evaluates the disturbing function numerically without expansion, and compared the results with the second-harmonic Andoyer model, finding two classes of exterior-resonance structure\cite{beauge1994asymmetric}:

- Exterior 1:2 and 1:3 resonances have stable asymmetric libration regions while the symmetric equilibrium points on the apsidal axis are unstable. The asymmetric librations of the 1:2 resonance were found by the numerical search of Message (1958), and the exact averaged model and the Andoyer model give similar eccentricity thresholds and phase-space structure at low eccentricity.
- Exterior 2:3 and 3:4 resonances have only stable axial libration points and no asymmetric librations; their phase-space topology is analogous to that of interior resonances of equal order.

Table I of the paper also lists minimum-eccentricity predictions of the second-harmonic model for resonances closer to the perturber, including 2:3 and 3:4, but those resonances lie near the convergence boundary of the classical expansion of the disturbing function and the exact model shows no asymmetric librations. The convergence of the classical expansion determines whether the low-order Andoyer truncation is applicable. For 1:2 and 1:3 resonances the minimum eccentricity for asymmetric librations lies inside the convergence domain, and the second-harmonic model preserves the topology of the exact model. For the 2:3 resonance and resonances closer to the perturber, that minimum eccentricity approaches or crosses the convergence boundary, and the second-harmonic model produces asymmetric solutions that are absent from the exact model\cite{beauge1994asymmetric}.

The phase-space structure of an exterior mean-motion resonance is therefore not determined by the resonance order alone, and exterior resonances of the same order can have different topologies.

## Related Concepts

- [Orbital Resonance](/en/glossary/dynamics/libration-point-orbits/orbital-resonance/)
- [Resonance Transition](/en/glossary/dynamics/libration-point-orbits/resonance-transition/)
- [Resonant Orbit Family](/en/glossary/orbits/resonant-orbit-family/)
- [Tadpole Orbit](/en/glossary/orbits/tadpole-orbit/)
- [Horseshoe Orbit](/en/glossary/orbits/horseshoe-orbit/)
- [Andoyer Hamiltonian](/en/glossary/dynamics/libration-point-orbits/andoyer-hamiltonian/)

## References

- Beaugé, C., 1994, *Asymmetric librations in exterior resonances*, Celestial Mechanics and Dynamical Astronomy, 60(2): 225--248, DOI 10.1007/BF00693323
