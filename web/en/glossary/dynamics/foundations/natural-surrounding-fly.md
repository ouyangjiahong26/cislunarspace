---
title: Natural Surrounding Fly
description: A relative-motion mode in a DRO formation in which the surrounding spacecraft performs no orbit maneuvers and circles the target spacecraft relying only on natural dynamics. The relative distance and speed vary periodically, with the same period as the DRO's lunar orbit.
keywords: Natural surrounding fly, Natural surrounding fly
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Natural Surrounding Fly
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Natural Surrounding Fly Explained | Term Definition
  description: A relative-motion mode in a DRO formation in which the surrounding spacecraft performs no orbit maneuvers and circles the target spacecraft relying only on natural dynamics. The relative distance and speed vary periodically, with the same period as the DRO's lunar orbit.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Natural Surrounding Fly Explained | Term Definition
  description: A relative-motion mode in a DRO formation in which the surrounding spacecraft performs no orbit maneuvers and circles the target spacecraft relying only on natural dynamics. The relative distance and speed vary periodically, with the same period as the DRO's lunar orbit.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/natural-surrounding-fly/
---

# Natural Surrounding Fly

## Definition

A natural surrounding fly is a relative-motion mode in a distant retrograde orbit formation in which the surrounding spacecraft performs no maneuvers and circles the target spacecraft under natural dynamics alone. The relative distance and relative speed vary periodically with the same period as the DRO around the Moon \cite{ZhangRuYueDiYueKongJianDROJinJuChiBianDuiXingJianCeLiangXiangDuiDingGui2025}.

## Physical Mechanism and Engineering Value

The relative equations of motion linearized along a periodic DRO form a linear system with periodic coefficients, and Floquet theory decomposes its solutions into modes. The DRO is stable over long spans in the Earth-Moon system, so the characteristic multipliers of its monodromy matrix lie near the unit circle and relative trajectories remain bounded. The natural periodic mode, whose period equals the DRO period, closes on itself after one revolution and traces a closed relative path around the target spacecraft. The remaining modes carry other frequencies, and their superposition produces quasi-periodic surrounding motion.

Because it needs no thrust, the natural surrounding fly is the most propellant-efficient relative configuration in a DRO formation, suited to long-term escort, distributed observation, and inter-satellite measurement experiments. The periodic change of relative distance alters the observation geometry of inter-satellite ranging and optical angles, which improves the observability of relative orbit determination and is the observation condition exploited by DRO close-formation relative orbit determination schemes. The scale of the fly is fixed by the initial relative state. Designers choose initial conditions with the analytical bounded relative-motion solution and then correct them in a high-fidelity model.

## Related Concepts

- Cluster Aggregation
- [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Reparameterized Bounded Solution](/en/glossary/dynamics/foundations/reparameterized-bounded-solution/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Spacecraft Formation Flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
