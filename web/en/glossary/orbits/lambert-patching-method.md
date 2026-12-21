---
title: Lambert Patching Method
description: A hybrid low-energy transfer strategy that patches a Lambert transfer arc with a backward-integrated trajectory along the unstable direction of the primary body. An impulse applied at the patch point joins the two arcs; adjusting the ratio of the durations of the two arcs balances transfer time against propellant consumption.
keywords: Lambert patching method, Lambert patching, orbit, periodic orbit, Halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Lambert Patching Method
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Lambert Patching Method Explained | Term Definition
  description: A hybrid low-energy transfer strategy that patches a Lambert transfer arc with a backward-integrated trajectory along the unstable direction of the primary body. An impulse applied at the patch point joins the two arcs; adjusting the ratio of the durations of the two arcs balances transfer time against propellant consumption.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lambert Patching Method Explained | Term Definition
  description: A hybrid low-energy transfer strategy that patches a Lambert transfer arc with a backward-integrated trajectory along the unstable direction of the primary body. An impulse applied at the patch point joins the two arcs; adjusting the ratio of the durations of the two arcs balances transfer time against propellant consumption.
  image: /logo.png
permalink: /en/glossary/orbits/lambert-patching-method/
---

# Lambert Patching Method

## Definition

The Lambert patching method is a hybrid strategy for low-energy transfer that joins a Lambert transfer arc with a trajectory obtained by backward integration along the principal stretching direction of the target orbit at a patch point. One impulse at the patch point connects the two arcs, and adjusting the ratio of the two arc durations balances transfer time against propellant \cite{PengLeiJiYuSanTiWenTiDeDiYueKongJianZhongZhuanZhanGuiDaoSheJi2024}.

## Physical Mechanism and Engineering Value

The unstable manifold of a target orbit, such as a libration point periodic orbit or a staging orbit, stretches outward along the principal stretching direction. Backward integration follows the stable direction and yields a point on the manifold far from the target. A Lambert problem then solves a two-body arc from the departure orbit to that point. The two arcs have unequal velocities at the patch point, and the difference is the patch impulse. A patch point close to the target orbit gives a short manifold arc, a long Lambert arc, a larger impulse, and a shorter flight time. A distant patch point does the opposite. Sweeping the patch point and the duration ratio yields the trade-off curve between flight time and delta-v \cite{PengLeiJiYuSanTiWenTiDeDiYueKongJianZhongZhuanZhanGuiDaoSheJi2024}.

The engineering value is that a highly nonlinear three-body transfer problem becomes one Lambert problem plus one integration. The initial guess is easy to obtain and cheap to solve in bulk, which suits screening of staging-orbit options. The limit is that the Lambert arc rests on a two-body model and is inaccurate near libration points, so the patch point should sit where perturbations are weak. The patch impulse and both arcs are finally corrected together in a three-body or ephemeris model.

## Related Concepts

- [Heterospace-system Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Halo Orbit Family](/en/glossary/orbits/halo-orbit/)
- Integrated Transfer-Parking-Rendezvous Orbit Design
- [EL1 Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Perturbed Lambert Problem](/en/glossary/dynamics/perturbation-models/perturbed-lambert-problem/)
- [Lambert Problem](/en/glossary/orbits/lambert-problem/)
- [Manifold Connection](/en/glossary/orbits/manifold-connection/)
