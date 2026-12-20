---
title: Non-Spherical Gravity Perturbation
description: The additional acceleration produced when a body's actual gravitational field deviates from a uniform sphere, described by the spherical harmonic series $\Phi = -\frac{\mu}{r}\sum_{\ell=0}^{\infty}\sum_{m=0}^{\ell}\left(\frac{R_e}{r}\right)^\ell P_{\ell m}(\sin\phi)[C_{\ell m}\cos m\lambda + S_{\ell m}\sin m\lambda]$. Covers the zonal/tesseral/sectoral classification, the dominant J2 term, differences between Earth and Moon gravity fields (mascon), and order-of-magnitude judgment and model-order selection for different orbital regions in cislunar space.
keywords: non-spherical gravity perturbation, non-spherical gravity, non-spherical gravity term, non-spherical lunar gravity, spherical harmonic expansion, spherical harmonic model, spherical harmonic gravity, Earth oblateness, Earth oblateness perturbation, Earth oblateness correction, J2, J2 term, J2 perturbation, mascon, mass concentration, zonal harmonics, tesseral harmonics, sectoral harmonics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-21
wechatShare:
  title: Non-Spherical Gravity Perturbation
  desc: 'Spherical harmonic expansion, the dominant J2 term, and Earth and Moon gravity fields: a complete analysis of non-spherical gravity perturbation.'
  image: /logo.png
og:
  title: Non-Spherical Gravity Perturbation Explained | Term Definition
  description: The additional acceleration produced when a body's actual gravitational field deviates from a uniform sphere, described by a spherical harmonic series. Covers the zonal/tesseral/sectoral classification, the dominant J2 term, differences between Earth and Moon gravity fields (mascon), and order-of-magnitude judgment and model-order selection for different orbital regions in cislunar space.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Non-Spherical Gravity Perturbation Explained | Term Definition
  description: The additional acceleration produced when a body's actual gravitational field deviates from a uniform sphere, described by a spherical harmonic series. Covers the zonal/tesseral/sectoral classification, the dominant J2 term, differences between Earth and Moon gravity fields (mascon), and order-of-magnitude judgment and model-order selection for different orbital regions in cislunar space.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/
related:
  - ref: orbits/llo
    relation: related
  - ref: orbits/lmo
    relation: related
---

# Non-Spherical Gravity Perturbation

## Definition

Non-spherical gravity perturbation (also called aspherical gravity perturbation) is the additional gravitational acceleration produced when a body's actual gravitational field deviates from an ideal uniform sphere. The gravity of a uniform sphere can be treated as point-mass gravity (the Newtonian two-body problem). Real bodies, however, rotate and have uneven internal mass distributions, so both their geometry and mass distribution deviate from spherical symmetry, and the resulting gravity difference is the non-spherical perturbation.

It is a conservative perturbation, expressible as the gradient of gravitation potential $U$, $\mathbf{a} = \nabla U$, and modeled through a spherical harmonic expansion, as in Section 8.6.1 of that work\cite{valladoFundamentalsAstrodynamicsApplications2022}:

$$
U(r, \phi, \lambda) = \frac{\mu}{r} \sum_{\ell=0}^{\infty} \sum_{m=0}^{\ell} \left(\frac{R_e}{r}\right)^{\ell} P_{\ell m}(\sin\phi) \left[ C_{\ell m} \cos m\lambda + S_{\ell m} \sin m\lambda \right]
$$

where $r$ is the distance to the body's center of mass, $\phi$ is geocentric latitude, $\lambda$ is longitude, $R_e$ is the reference equatorial radius, $P_{\ell m}$ is the associated Legendre polynomial, and $C_{\ell m}$ and $S_{\ell m}$ are dimensionless spherical harmonic coefficients. The $\ell = 0$ term is the two-body gravity. Terms with $\ell \geq 1$ form the non-spherical part (perturbation). By convention, the $\ell = 2, m = 0$ term is written as $J_2 = -C_{2,0}$, with a positive sign indicating oblateness.

## Classification of Spherical Harmonic Terms

By the combination of $(\ell, m)$, spherical harmonic terms fall into three categories:

- Zonal harmonics ($m = 0$): depend only on latitude and not on longitude, forming latitude bands on the sphere. $J_2$ is one of the zonal harmonics and reflects the equatorial bulge (oblateness). $J_3$ reflects north-south asymmetry (pear shape). $J_4, J_5, \dots$ describe higher-order latitudinal structure.

- Tesseral harmonics ($m \neq 0$ and $\ell \neq m$): form a checkerboard pattern on the sphere and depend on both longitude and latitude. High-order Earth tesseral harmonics reflect large-scale mass anomalies such as continents and oceans.

- Sectoral harmonics ($\ell = m$): depend only on longitude and form longitudinal sector patterns on the sphere.

## J2 Term: Dominant Oblateness Perturbation

$J_2$ (Earth oblateness, $J_2 \approx 1.0826 \times 10^{-3}$) is the largest term in the non-spherical gravity field and describes Earth's equatorial bulge (polar radius about 21 km shorter than equatorial radius). It produces two key secular effects on near-Earth orbits:

$$
\dot{\Omega} = -\frac{3}{2} J_2 \frac{R_e^2}{a^2(1-e^2)^2} n \cos i \quad \text{(RAAN precession, i.e. regression)}
$$

$$
\dot{\omega} = \frac{3}{2} J_2 \frac{R_e^2}{a^2(1-e^2)^2} n \left(2 - \frac{5}{2}\sin^2 i\right) \quad \text{(argument of perigee precession)}
$$

Engineering applications:

- Sun-Synchronous Orbit (SSO): choose an inclination (about 98°) such that $\dot{\Omega} \approx 0.9856^{\circ}/\text{day}$ (Earth's orbital angular rate), keeping a fixed angle between the orbital plane and the Sun direction.

- Critical Inclination Orbit: choose $i = 63.4^{\circ}$ or $116.6^{\circ}$ so that $\dot{\omega} = 0$, fixing the perigee in a given direction (the Molniya orbit uses this principle).

It should be noted that for cislunar libration-point orbits (halo, NRHO, DRO, etc.), the $J_2$ effect is relatively small: these orbits are dominated by three-body gravity, and the relative motion deviation caused by Earth's oblateness is usually only on the millimeter scale and can be neglected in most analyses\cite{foltaEarthMoonLibration2014}.

## Earth Non-Spherical Gravity Field

Earth gravity field models (EGM96, EGM2008, JGM-3, GGM series) are jointly solved from satellite altimetry, satellite laser ranging (SLR), and gravity measurements (GOCE, GRACE), expanded up to $\ell_{max} = 2190$. In orbital mechanics, 70×70 (high-accuracy LEO) or 5×5 (cislunar space) is usually sufficient; see Vallado 2022 Section 8.6.1 and the 2023 model framework paper\cite{witteModelFrameworkHighAccuracy2024}.

Reference ellipsoid parameters:

- WGS-84 equatorial radius $R_e = 6\,378\,137$ m.

- Inverse flattening $1/f = 298.257\,223\,563$.

- $J_2 = 1.082\,63 \times 10^{-3}$.

- First few zonal harmonic coefficients: $J_3 \approx -2.532 \times 10^{-6}$, $J_4 \approx -1.620 \times 10^{-6}$.

## Lunar Non-Spherical Gravity Field

The lunar gravity field differs significantly from Earth's and shows the following characteristics; for related modeling see Vallado 2022 Section 8.6.1, the 2010 work of Folta et al.\cite{foltaStationkeepingLissajousTrajectories2010}, and the LP-150Q model:

- Unknown far side: because of tidal locking, the Moon always presents one face to Earth, so the far-side gravity field could early on only be estimated indirectly from Apollo residuals. Only the GRAIL mission (2012) brought major improvement.

- Mascons (mass concentrations): large mass anomalies exist beneath large impact basins on the lunar surface (such as Mare Imbrium, Mare Serenitatis, Mare Crisium), causing low-orbit satellites to experience significant gravity anomalies in these regions. Post-GRAIL models (GRGM-1200A etc.) are expanded to degree 1200.

- Positive anomalies under impact basins plus negative anomalies at impact craters: positive mascons lie beneath basins, while small craters often show a central peak with a negative anomaly ring.

- More irregular overall shape: the Moon lacks the rounding mechanisms of atmosphere, oceans, and plate tectonics, so its gravity field is rougher.

Engineering impact: the orbital lifetime of low lunar orbit (LLO) satellites is significantly affected by mascons. Many LLO orbits decay within days due to mascon perturbation, which is one important reason for choosing DRO/NRHO as long-term orbits.

## Model Selection (Cislunar Space)

Choose the model order by orbital region, following Chapter 8 of Vallado 2022 and the 2023 model framework paper:

| Orbit | Earth gravity field degree/order | Lunar gravity field degree/order |
|------|---------------|---------------|
| High-accuracy LEO orbit determination | 70×70 or higher | Not needed |
| GEO / MEO | 8×8 ~ 20×20 | Not needed |
| Cislunar transfer (high fidelity) | 8×8 ~ 20×20 | 20×20 ~ 50×50 |
| Cislunar debris orbit determination | 5×5 | Optional (with point-mass approximation) |
| Low lunar orbit (LLO) | Not needed | 50×50 or higher |
| Cislunar libration point | 4×4 | 4×4 |

Spherical harmonic expansion converges poorly on the lunar far side and polar regions; for precision LLO orbit determination, a point-mass model is often used as a supplement\cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}.

## Related Concepts

- [Orbital Perturbations](/en/glossary/fundamentals/orbital-perturbations/)

- [Atmospheric Drag Perturbation](/en/glossary/dynamics/perturbation-models/atmospheric-drag/)

- [Solar Radiation Pressure Perturbation (SRP)](/en/glossary/dynamics/perturbation-models/srp/)

- [Earth Gravity Field Model](/en/glossary/fundamentals/gravity-field-model/)

- [Lunar Gravity Field Model](/en/glossary/fundamentals/gravity-field-model/)

- [Lunar Gravity Field](/en/glossary/fundamentals/gravity-field-model/)

- [Gravity Field Model](/en/glossary/fundamentals/gravity-field-model/)

- [Adams-Cowell Integrator](/en/glossary/dynamics/numerical-methods/adams-cowell-integrator/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Low Lunar Orbit (LLO)](/en/glossary/orbits/llo/)

- [Low Mars Orbit (LMO)](/en/glossary/orbits/lmo/)
