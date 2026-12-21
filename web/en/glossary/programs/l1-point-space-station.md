---
title: L1 Point Space Station
description: A crewed space facility operating near the Earth-Moon L1 libration point. The L1 point lies between the Earth and Moon, fixed relative to the Moon in the rotating frame, with a lunar landing window available at all times. Ground deep space stations and relay satellites can maintain uninterrupted TT&C communication. The velocity increment to LLO is small (about 875 m/s), but the transfer from LEO to L1 requires a larger velocity increment (about 4,046 m/s).
keywords: L1 Point Space Station, relay satellite, space station, space mission
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: L1 Point Space Station
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: L1 Point Space Station Explained | Terminology Definition
  description: A crewed space facility operating near the Earth-Moon L1 libration point. The L1 point lies between the Earth and Moon, fixed relative to the Moon in the rotating frame, with a lunar landing window available at all times. Ground deep space stations and relay satellites can maintain uninterrupted TT&C communication. The velocity increment to LLO is small (about 875 m/s), but the transfer from LEO to L1 requires a larger velocity increment (about 4,046 m/s).
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: L1 Point Space Station Explained | Terminology Definition
  description: A crewed space facility operating near the Earth-Moon L1 libration point. The L1 point lies between the Earth and Moon, fixed relative to the Moon in the rotating frame, with a lunar landing window available at all times. Ground deep space stations and relay satellites can maintain uninterrupted TT&C communication. The velocity increment to LLO is small (about 875 m/s), but the transfer from LEO to L1 requires a larger velocity increment (about 4,046 m/s).
  image: /logo.png
permalink: /en/glossary/programs/l1-point-space-station/
---

# L1 Point Space Station

## Definition

An L1 point space station is a crewed space facility operating near the Earth-Moon L1 libration point. L1 lies between Earth and Moon, is fixed relative to the Moon in the rotating frame, and offers a lunar landing window at all times. Ground deep space stations and relay satellites can maintain uninterrupted tracking and communication. The velocity increment from L1 to low lunar orbit is small (about 875 m/s), but the transfer from low Earth orbit to L1 requires a larger one (about 4,046 m/s) \cite{PengKunLiYongDiYueJianKongJianZhanDeZaiRenDengYueFeiXingMoShiFenXi2018}.

## Physical Mechanism and Engineering Value

L1 sits between Earth and Moon on the line joining them, on the side nearer the Moon, where Earth's gravity, the Moon's gravity, and the centrifugal force of the rotating frame balance. Its value for lunar landing is geometric: the station stays between Earth and Moon in the rotating frame, the Moon keeps a fixed direction and distance from it, so descent can start without waiting for a lunar phase and needs little velocity increment. Toward Earth the station stays on the near side, so ground tracking is never blocked by the Moon as on the far side, and relay satellites only need to cover the few interruption periods such as solar conjunction.

The cost comes from two sides. First, L1 is an unstable equilibrium, so the station can only fly a halo or Lyapunov orbit around it and rely on station-keeping to cancel the exponential drift, while attitude control must keep Earth and Moon pointing in the multi-body environment \cite{YuMoYaoPingDongDianKongJianZhanZiTaiDongLiXueYuKongZhiFangFaYanJiu2021a}. A halo orbit needs enough amplitude to keep clear of the interference on the space-Earth link when the Sun lies near the Earth direction, which adds station-keeping burden. Second, delivering the station and its supplies from low Earth orbit to L1 costs far more velocity increment than the L1-to-surface leg, so economics depend on reuse. Analyses of crewed lunar flight modes using an Earth-Moon space station treat an L1 station as one candidate transit node. Its landing-window and communication conveniences must be weighed against the high arrival cost \cite{PengKunLiYongDiYueJianKongJianZhanDeZaiRenDengYueFeiXingMoShiFenXi2018}.

## Related Concepts

- SpiderFab
- Minimum Velocity Deviation Point
- Space Nutation Rate
- Sigma Point Kalman Filter
- [Cislunar Space Station](/en/glossary/programs/cislunar-space-station/)
- [Lunar Orbital Space Station](/en/glossary/programs/lunar-orbital-space-station/)
- [Lunar Landing Window](/en/glossary/programs/lunar-landing-window/)
- [Low Lunar Orbit (LLO)](/en/glossary/orbits/llo/)
