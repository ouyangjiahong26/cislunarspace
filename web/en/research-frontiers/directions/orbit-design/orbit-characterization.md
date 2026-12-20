---
title: Cislunar Orbit Parameter Characterization Research Direction
description: Representative results in cislunar libration-point orbit parameter characterization, target cataloging, and dynamical surrogate models
keywords: cislunar orbit parameter characterization, libration-point orbit, target cataloging, dynamical surrogate model, Hamiltonian analysis
author: 天疆说
date: 2026-03-07
lastUpdated: 2026-10-01
permalink: /en/research-frontiers/directions/orbit-design/orbit-characterization/
wechatShare:
  title: Cislunar Orbit Parameter Characterization Research Direction
  desc: Quickly understand representative results in cislunar orbit parameter characterization.
  image: /logo.png
og:
  title: Cislunar Orbit Parameter Characterization Research Direction | Representative Results Index
  description: Representative results in cislunar libration-point orbit parameter characterization, target cataloging, and dynamical surrogate models
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Cislunar Orbit Parameter Characterization Research Direction | Representative Results Index
  description: Representative results in cislunar libration-point orbit parameter characterization, target cataloging, and dynamical surrogate models
  image: /logo.png
---

# Cislunar Orbit Parameter Characterization

## Research Background

Parameter characterization of cislunar libration-point orbits is a foundational problem for space situational awareness and orbit cataloging\cite{ChenYanLingDiYueKongJianBianMuXiTongGuanCeTiZhiYanJiu2025,YangLeiKongJianMuBiaoBianMuDingGuiLiLunYuJiShuJinZhan2023}. Unlike near-Earth orbit, libration-point orbits are governed by three-body dynamics, so traditional Keplerian orbital elements no longer apply and new parameterization methods must be developed\cite{qiaoOrbitalParameterCharacterization2025}.

Existing research faces two core challenges: first, how to establish a standardized description of orbits in the circular restricted three-body problem (CRTBP) framework; second, how to extend CRTBP results to a real ephemeris model such as DE430 to support actual observation data processing, where the impact of lunar ephemeris errors on collinear libration-point periodic orbits cannot be avoided\cite{FangLiuDiYueLiBiaoWuChaiDuiGongXianPingDongDianZhouQiGuiDaoDeWuChaiYingXiangFenXi2024}.

## Key Technologies

### Orbit Parameterization Based on Canonical Transformations

For orbits near collinear libration points L1, L2, and L3, canonical transformation methods convert the CRTBP equations of motion into an integrable form. By solving for the generating function, the original 6-dimensional phase-space coordinates are transformed into action-angle variables $(q_1, p_1, I_2, \theta_2, I_3, \theta_3)$:

- $(q_1, p_1)$ describe large motion along the collinear direction, such as the vertical component of a halo orbit
- $(I_2, \theta_2)$ describe in-plane quasi-periodic motion
- $(I_3, \theta_3)$ describe vertical quasi-periodic motion

These 6 characteristic parameters constitute the orbit's fingerprint and can uniquely identify an orbit family. Poincare section distribution maps visually show how different orbit families are distributed in parameter space, providing a basis for target cataloging\cite{qiaoOrbitalParameterCharacterization2025,YangLePingYiZhongDiYueGongXianPingDongDianGuiDaoCanShuBiaoZhengFangFa}.

### Dynamical Surrogate Model

Ephemeris models of the real Earth-Moon system, such as DE430, include complex factors such as solar and planetary perturbations and cannot be handled analytically directly. The goal of a dynamical surrogate model is to build an equivalent simplified model on the basis of CRTBP through Hamiltonian analysis, retaining the key dynamical features of the real system.

Specific methods include:

1. Hamiltonian modeling: write the ephemeris model's equations of motion in Hamiltonian form
2. Canonical transformation separation: separate motion into forced motion caused by large bodies such as the Sun and free motion intrinsic to the orbit
3. Frequency analysis iteration: use iterative frequency analysis to extract the system's characteristic frequencies and construct analytical expressions

This method has been successfully applied to dynamical surrogate calculations for all 5 libration points over a 360-year time span, providing an efficient computational tool for long-term orbit prediction and catalog maintenance\cite{qiaoCalculationDynamicalSubstitute2025}.

### Orbit Cataloging and Identification

Based on the parameterization methods above, an orbit cataloging and identification workflow has been established:

1. Distribution map construction: plot characteristic parameter distributions of different orbit families on Poincare sections to form an orbit map
2. Orbit identification: given observation data, use Bayesian optimization to search parameter space for the best-matching orbit family
3. Robustness verification: sensitivity analysis shows the method is robust to initial position errors of about 100 km and velocity errors of about 1 m/s\cite{qiaoOrbitalParameterCharacterization2025}.

## Main Contributions

1. Proposed a canonical-transformation-based parameterization method for collinear libration-point orbits, using 6 characteristic parameters for standardized orbit family description
2. Developed a Hamiltonian-analysis-based dynamical surrogate model calculation method applicable to all 5 libration points
3. Established an orbit cataloging and identification framework based on Poincare sections and Bayesian optimization
4. Verified the method's robustness to observation errors, laying a foundation for practical applications

## Related Literature

The original literature for the parameter characterization and dynamical surrogate method system is\cite{qiaoCalculationDynamicalSubstitute2025,qiaoOrbitalParameterCharacterization2025}; the corresponding cislunar collinear libration-point orbit parameter characterization method has also been patented\cite{YangLePingYiZhongDiYueGongXianPingDongDianGuiDaoCanShuBiaoZhengFangFa}.

---

Related Links

- [Orbit Design and Optimization](./README.md): return to the direction home page
- [Low-Energy Transfer Orbits](./low-energy-transfer.md): related sub-direction
