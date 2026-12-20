---
title: Uncertainty Propagation
description: The mapping and deformation evolution of the statistical distribution of initial orbit state and dynamical parameter uncertainties over time under nonlinear orbital motion.
keywords: uncertainty propagation, Uncertainty Propagation, covariance propagation, nonlinear diffusion, orbital safety
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Uncertainty Propagation
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/fundamentals/uncertainty-propagation/
---

# Uncertainty Propagation

## Definition

Uncertainty propagation refers to the forward time integration and geometric deformation history of the statistical probability density function (PDF) formed by spacecraft initial state measurement errors, orbit maneuver execution deviations, and dynamical model parameter uncertainties under deterministic or stochastic dynamical systems.

## Physical Mechanism and Engineering Value

In the nonlinear multi-body gravitational dynamics of cislunar space, local hyperbolic saddle characteristics and Coriolis coupling in phase space cause an initially compact Gaussian ellipsoidal covariance to undergo severe nonlinear stretching, bending, and folding diffusion within a short time.

1. Sensitivity and safety modeling: in close formation flying on distant retrograde orbits (DROs) and libration point orbit station-keeping, differential geometry analysis using differential algebra (DA) or higher-order state transition tensors (STT) can accurately reveal the dominant divergent directions of error diffusion at different orbital phases \cite{AoHaiYueYuanJuChiNiXingGuiDaoDeJinJuChiBianDuiGuiDaoBaoChiCeLue2024}.
2. Capturing non-Gaussian distortion: combining the unscented transform (UT) with Gaussian mixture models (GMM) quantitatively tracks the non-Gaussian deformation features of the error envelope along-track, radially, and normal to the orbit, and accurately computes multi-satellite collision probabilities and safety envelopes \cite{AoHaiYueYuanJuChiNiXingGuiDaoDeJinJuChiBianDuiGuiDaoBaoChiCeLue2024}.
3. Guiding orbit maintenance and navigation strategies: by understanding how errors contract and expand over different coast arcs, one can optimally select orbit control maneuver epochs (for example, applying corrections before the inflection point of error diffusion), thereby ensuring long-term formation configuration stability with minimum control frequency and cost.

This theory is a core foundation for cislunar space situational awareness, rendezvous and docking safety corridor construction, and the demonstration of autonomous formation-keeping schemes.

## Related Concepts

- [Unscented Kalman Filter (UKF)](/en/glossary/fundamentals/ukf/)
- [Unscented Transform](/en/glossary/navigation/ut/)
- [State Transition Matrix](/en/glossary/dynamics/libration-point-orbits/state-jacobian-matrix/)
- [Station-Keeping](/en/glossary/dynamics/relative-guidance-control/station-keeping/)

## References

- Ao Haiyue, Li Mingtao, Baoyin Hexi. Relative Motion Uncertainty Propagation and Station-Keeping Control for Cislunar Distant Retrograde Orbit Formation Flying. Journal of Astronautics, 2024, 45(6): 889-901.
- Junkins, J. L., Akella, M. R., & Alfriend, K. T. Non-Gaussian error propagation in orbital mechanics. Journal of the Astronautical Sciences, 1996, 44(4): 541-563.
