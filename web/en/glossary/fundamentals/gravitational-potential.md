---
title: Gravitational Potential
description: The scalar potential function of a celestial body's gravitational field, whose gradient gives the gravitational acceleration vector. Covers point-mass potential, spherical harmonic expansion (zonal/sectoral/tesseral trichotomy), normalization conventions, J sign convention, normal and disturbing potential, and typical magnitude comparisons between Earth's and the Moon's gravitational potentials.
keywords: gravitational potential, gravitational potential, Gravitational Potential, spherical harmonics, zonal terms, tesseral terms, sectoral terms, J2, disturbing potential, normal potential, normalized Legendre functions, Stokes coefficients, gravity field
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Gravitational Potential
  desc: The scalar potential function of a celestial body's gravitational field, whose gradient gives the gravitational acceleration.
  image: /logo.png
og:
  title: Gravitational Potential Explained | Term Definition
  description: The scalar potential function of a celestial body's gravitational field, whose gradient gives the gravitational acceleration vector. Covers point-mass potential, spherical harmonic expansion, zonal/tesseral/sectoral trichotomy, normalization conventions, J sign convention, normal and disturbing potential, and typical magnitude comparisons between Earth's and the Moon's gravitational potentials.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Gravitational Potential Explained | Term Definition
  description: The scalar potential function of a celestial body's gravitational field, whose gradient gives the gravitational acceleration vector. Covers point-mass potential, spherical harmonic expansion, zonal/tesseral/sectoral trichotomy, normalization conventions, J sign convention.
  image: /logo.png
permalink: /en/glossary/fundamentals/gravitational-potential/
---

# Gravitational Potential

## Definition

The gravitational potential (also called the gravity potential) is the scalar potential function $U(\mathbf{r})$ describing a celestial body's gravitational field, whose gradient gives the gravitational acceleration vector at that point:

$$\mathbf{g}(\mathbf{r}) = \nabla U(\mathbf{r})$$

The gravitational potential provides a more compact mathematical description than a vector field: a single scalar function carries all the information of the gravitational field\cite{valladoFundamentalsAstrodynamicsApplications2022}. The potential energy $V$ of a spacecraft in the gravitational field is related to the gravitational potential by $U = -V/m$, with the gravitational potential energy taken as zero at infinity.

Point-mass potential. When the central body is treated as a point mass or a homogeneous sphere, $U = \mu / r$, where $\mu = GM$ is the body's gravitational parameter and $r$ is the distance from the body's center of mass. This is the basis of the two-body problem: substituting into $\nabla U$ gives Newton's gravitational acceleration $-\mu \,\hat{\mathbf{r}} / r^2$.

## Spherical Harmonic Expansion of the Non-Spherical Potential

Real celestial bodies are not homogeneous spheres; their non-uniform mass distribution and non-spherical shape make the actual gravity deviate from the point-mass model. For a point $P(r, \phi, \lambda)$ in exterior space ($r$ is the distance from the body's center of mass, $\phi$ is latitude, $\lambda$ is longitude), the gravitational potential can be expanded as a spherical harmonic series\cite{valladoFundamentalsAstrodynamicsApplications2022,YinZhiDiQiuKeXueHeShenKongTanCeDeYinLiChangJianMoLiLunYanJiuJinZhan2024}:

$$U(r,\phi,\lambda) = \frac{\mu}{r} \left[ 1 + \sum_{\ell=2}^{\infty} \sum_{m=0}^{\ell} \left(\frac{R}{r}\right)^{\!\ell} \bar{P}_{\ell m}(\sin\phi) \bigl( \bar{C}_{\ell m} \cos m\lambda + \bar{S}_{\ell m} \sin m\lambda \bigr) \right]$$

where $R$ is the body's reference radius (Earth uses the equatorial radius $a_e$), $\bar{P}_{\ell m}$ are normalized associated Legendre functions, and $\bar{C}_{\ell m}$ and $\bar{S}_{\ell m}$ are normalized spherical harmonic coefficients (Stokes coefficients). The coefficients carry all the information about the body's mass distribution: low-degree terms describe large-scale shape (oblateness, etc.), while high-degree terms capture local details. The expansion starts at $\ell = 2$ because the $\ell = 0$ term is the point-mass potential $\mu/r$, and the $\ell = 1$ term vanishes when the coordinate origin is at the body's center of mass.

### Three Classes of Spherical Harmonic Terms

According to the relation between order $m$ and degree $\ell$, spherical harmonic terms fall into three classes\cite{valladoFundamentalsAstrodynamicsApplications2022,YinZhiDiQiuKeXueHeShenKongTanCeDeYinLiChangJianMoLiLunYanJiuJinZhan2024}:

| Type | Condition | Geometric Characteristic | Physical Meaning |
| :--- | :--- | :--- | :--- |
| Zonal | $m = 0$ | Varies with latitude only, symmetric about the polar axis | Overall shape such as equatorial oblateness ($J_2$) and pear-shape ($J_3$) |
| Sectoral | $\ell = m$ | Varies with longitude only, orange-slice pattern | Mass concentration along longitude |
| Tesseral | $\ell \neq m \neq 0$ | Varies with both latitude and longitude, checkerboard pattern | Regional mass anomalies |

J sign convention. Zonal terms often use $J_\ell$ in place of $C_{\ell,0}$, with the convention $J_\ell = -C_{\ell,0}$\cite{valladoFundamentalsAstrodynamicsApplications2022}. Earth's $J_2 \approx 1.0826 \times 10^{-3}$ has the largest absolute value among all coefficients, about 1000 times larger than the next largest $J_3$, and accounts for the bulk of Earth's non-spherical gravitational perturbation (orbit-plane precession, apsidal rotation, etc.).

Normalization. The raw coefficients $C_{\ell m}$ and $S_{\ell m}$ become extremely small as $\ell$ and $m$ increase, introducing rounding errors, so published models use normalized coefficients $\bar{C}_{\ell m}$ and $\bar{S}_{\ell m}$:

$$\bar{C}_{\ell m} = \sqrt{\frac{(\ell+m)!}{(\ell-m)!\,k\,(2\ell+1)}} \; C_{\ell m}, \qquad k = \begin{cases} 1 & m=0 \\ 2 & m \neq 0 \end{cases}$$

The corresponding Legendre functions must also be inversely normalized so that the product $\bar{C}_{\ell m} \bar{P}_{\ell m} = C_{\ell m} P_{\ell m}$ remains unchanged\cite{valladoFundamentalsAstrodynamicsApplications2022}.

### Normal and Disturbing Potential

Geodesy decomposes the gravitational potential into a reference part and a deviation part\cite{valladoFundamentalsAstrodynamicsApplications2022}:

$$U = V + T$$

- Normal potential $V$: the gravitational potential generated by a rotationally symmetric ellipsoid (normal Earth), containing only even-degree zonal terms.

- Disturbing potential $T$: the difference between the true potential and the normal potential, $T = U - V$. The disturbing gravitational acceleration $\delta\mathbf{g} = \nabla T$ is on the order of $200\ \text{mgal}$ ($10^{-5}\ \text{m/s}^2$), which cannot be neglected in precise orbit determination and altitude measurement.

## Comparison of Earth and the Moon

| Property | Earth | Moon |
| :--- | :--- | :--- |
| $J_2$ magnitude | $\sim 1.08 \times 10^{-3}$ | $\sim 2.03 \times 10^{-4}$ |
| Irregularity of high-degree field | Relatively smooth | Significantly stronger: mass concentrations (mascons) on the near side, with high-degree coefficients decaying more slowly |
| Effect on low orbits | $J_2$-dominated perturbation | High-degree terms ($\ell$ up to tens) still significantly affect orbits below $<100\ \text{km}$ |
| Representative models | EGM2008 (degree 2190) | GRGM660PRIM (degree 660) |

The irregularity of the lunar gravity field is a key constraint in cislunar mission design: for low lunar orbits (LLO) below about 100 km altitude, gravitational irregularity makes it difficult to maintain a stable orbit with a single impulse\cite{trofimovTransfersNearrectilinearHalo2020a}.

## Related Concepts

- [Gravity Field Model](/en/glossary/fundamentals/gravity-field-model/)

- [Gravity Gradient Matrix](/en/glossary/fundamentals/gravity-gradient-matrix/)

- [J2 Perturbation](/en/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)

- [Third-Body Gravitational Perturbation](/en/glossary/dynamics/libration-point-orbits/third-body-perturbation/)

- [CR3BP](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

## References

- Chao, B. F. & Shih, S. A., 2021, Multimultipole expansion: Unifying formalism for Earth and planetary gravitational dynamics, *Surveys in Geophysics*, 42: 803–838. Complex spherical harmonic representation of the gravity field.
