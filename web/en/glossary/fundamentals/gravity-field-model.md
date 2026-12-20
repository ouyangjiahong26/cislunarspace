---
title: Gravity Field Model
description: A computable model that approximates a celestial body's non-spherical gravitational potential with spherical harmonic expansions. Covers the mathematical construction of the model, the sources and typical truncations of common Earth models (EGM2008, GGM05C, WGS84) and lunar models (GRGM660PRIM, GL0660B, LP150Q, LP165P, LP100K), and the principles for selecting degree and order in mission design.
keywords: gravity field model, gravity field model, Gravity Field Model, spherical harmonic model, Earth gravity field model, lunar gravity field model, EGM2008, GGM05C, GRGM660PRIM, GL0660B, LP150Q, LP165P, LP100K, truncation degree, perturbation model
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Gravity Field Model
  desc: A computable model that approximates a celestial body's non-spherical gravitational potential with spherical harmonic expansions.
  image: /logo.png
og:
  title: Gravity Field Model Explained | Term Definition
  description: A computable model that approximates a celestial body's non-spherical gravitational potential with spherical harmonic expansions. Covers the sources and typical truncations of common Earth and lunar models and the principles for selecting degree and order in mission design.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Gravity Field Model Explained | Term Definition
  description: A computable model that approximates a celestial body's non-spherical gravitational potential with spherical harmonic expansions. Covers the sources and typical truncations of common Earth and lunar models and the principles for selecting degree and order in mission design.
  image: /logo.png
permalink: /en/glossary/fundamentals/gravity-field-model/
---

# Gravity Field Model

## Definition

A gravity field model is a computable model that approximates a celestial body's gravitational potential with a set of numerical parameters, most commonly a finite-degree truncation of the spherical harmonic expansion:

$$U(r,\phi,\lambda) = \frac{\mu}{r} \left[ 1 + \sum_{\ell=2}^{N} \sum_{m=0}^{\ell} \left(\frac{R}{r}\right)^{\!\ell} \bar{P}_{\ell m}(\sin\phi) \bigl( \bar{C}_{\ell m} \cos m\lambda + \bar{S}_{\ell m} \sin m\lambda \bigr) \right]$$

where $N$ is the truncation degree, $\bar{C}_{\ell m}$ and $\bar{S}_{\ell m}$ are a set of Stokes coefficients published with the model, and $R$ is the reference radius. The coefficients are usually inverted from satellite tracking data, GNSS, satellite altimetry, lunar/satellite laser ranging, or dedicated gravity satellite missions (GRACE, GOCE, GRAIL)\cite{YinZhiDiQiuKeXueHeShenKongTanCeDeYinLiChangJianMoLiLunYanJiuJinZhan2024}. Once a model is published, users only need to read the coefficients to recover the corresponding gravitational acceleration in an orbit integrator.

A gravity field model can be viewed as the discrete engineering implementation of the mathematical object that is the gravitational potential. The same body has multiple model versions, differing mainly in observation data, solution strategy, and truncation degree.

## Common Earth Gravity Field Models

| Model | Data Source | Typical Degree | Main Use |
| :--- | :--- | :--- | :--- |
| EGM2008 | Terrestrial gravity, satellite altimetry, GRACE | Full version to degree 2190; missions commonly use 50×50 or 70×70 truncation | Global static high-resolution Earth gravity field, precise orbit determination, geoid |
| GGM05C | Joint GRACE and GOCE solution | Degree 180 (missions commonly truncated to 20×20) | Medium and low Earth orbit prediction |
| WGS84 EGM96/EGM2008 companion models | GPS tracking and gravity data | Missions commonly use 8×8, 36×36, etc. | Navigation, general orbital mechanics missions |

EGM2008 is one of the most commonly used static Earth gravity field models at present, with the full version containing spherical harmonic coefficients to degree 2190. Engineering missions rarely use the full degree: for midcourse and near-Earth segments of Earth-Moon transfers, if only orbit perturbations on the order of 10⁻³ m/s² are of interest, a 50×50 or 70×70 truncation is usually taken. Higher degrees are used only for low-orbit precise orbit determination.

## Common Lunar Gravity Field Models

| Model | Data Source | Typical Degree | Main Use |
| :--- | :--- | :--- | :--- |
| GRGM660PRIM | GRAIL primary mission data | Degree 660 | Currently highest-accuracy static lunar gravity model, high-fidelity orbital dynamics |
| GL0660B | GRAIL | Degree 660 | One of the GRAIL solution versions; lower truncation commonly used in engineering |
| LP150Q | Lunar Prospector | Degree 150 | Near-Moon orbit analysis and transfer design |
| LP165P | Lunar Prospector | Degree 165 | Lunar orbit computation |
| LP100K | Lunar Prospector | Degree 100 | Low lunar orbit segment orbit prediction |

The lunar gravity field is more irregular than Earth's: significant mass concentrations (mascons) on the lunar surface cause high-degree spherical harmonic coefficients to decay slowly\cite{zuberGravityFieldMoon2013}. Degree selection for lunar models is more sensitive than for Earth: for low lunar orbits (altitude 50–100 km), an overly low truncation degree underestimates long-term orbit-plane drift and orbit decay\cite{trofimovTransfersNearrectilinearHalo2020a}.

## Engineering Principles for Degree Selection

The truncation degree $N$ of a gravity field model is not the larger the better. Selection typically considers\cite{valladoFundamentalsAstrodynamicsApplications2022}:

1. Orbit altitude and perturbation scale. Near-surface or low lunar orbits are strongly affected by high-degree terms, so $N$ must be high. The farther from the central body, the faster $(R/r)^\ell$ decays, and a low-degree model suffices.
2. Mission accuracy requirements. Rough transfer design can use 8×8. Precise orbit determination and Earth-Moon low-energy transfer patching often use 50×50–150×150. Global geodesy uses degrees above 200.
3. Computational cost and real-time requirements. As degree increases, the cost of Legendre function evaluation per integration step grows as $O(N^2)$. Scenarios such as onboard autonomous navigation and Monte Carlo shooting require a trade-off between accuracy and efficiency.
4. Model consistency. Different phases of the same mission (e.g., geocentric segment, lunar capture segment, libration-point segment) may use models of different degrees or different bodies; on switching, reference frames, reference radii, and normalization conventions must be kept consistent.

## Relationship to Other Models

- Simple force model: retains only the central gravity $-\mu/r^2$ and, when necessary, $J_2$, for preliminary analytical analysis and fast search.

- Precise force model: besides the high-degree gravity field, superimposes third-body gravity, solar radiation pressure, atmospheric drag, and other perturbations.

- Polyhedron / point-mass (mascon) methods: when the target body's shape is highly irregular (asteroids, comets), spherical harmonic expansion may diverge near the surface, in which case a polyhedron model or mascon model is used instead\cite{YinZhiDiQiuKeXueHeShenKongTanCeDeYinLiChangJianMoLiLunYanJiuJinZhan2024}.

## Related Concepts

- [Gravitational Potential](/en/glossary/fundamentals/gravitational-potential/)

- [Gravity Gradient Matrix](/en/glossary/fundamentals/gravity-gradient-matrix/)

- [J2 Perturbation](/en/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)

- [Third-Body Gravitational Perturbation](/en/glossary/dynamics/libration-point-orbits/third-body-perturbation/)

- [Non-Spherical Gravitational Potential](/en/glossary/fundamentals/gravitational-potential/)

## References

- Pavlis, N. K. et al., 2012, The development and evaluation of the Earth Gravitational Model 2008 (EGM2008), *Journal of Geophysical Research: Solid Earth*, 117(B4). Source and accuracy of EGM2008.

- Konopliv, A. S. et al., 2013, The JPL lunar gravity field to spherical harmonic degree 660 from the GRAIL Primary Mission, *Journal of Geophysical Research: Planets*, 118(7): 1415–1434. Theoretical basis of GRGM660PRIM and GL0660B.
