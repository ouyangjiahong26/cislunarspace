---
title: North-South Control
description: A latitude-direction control strategy in satellite stationkeeping. Small thrust applied normal to the orbital plane corrects orbital inclination, thereby controlling the normal drift of the spacecraft relative to the orbital plane. In the cited work, the normal thrust for triangular libration point stationkeeping is taken as 4×10⁻⁹(i_Moon - i) .
keywords: North-South Control, orbit design, transfer orbit, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: North-South Control
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: North-South Control Explained | Term Definition
  description: A latitude-direction control strategy in satellite stationkeeping. Small thrust applied normal to the orbital plane corrects orbital inclination, thereby controlling the normal drift of the spacecraft relative to the orbital plane. In the cited work, the normal thrust for triangular libration point stationkeeping is taken as 4×10⁻⁹(i_Moon - i) .
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: North-South Control Explained | Term Definition
  description: A latitude-direction control strategy in satellite stationkeeping. Small thrust applied normal to the orbital plane corrects orbital inclination, thereby controlling the normal drift of the spacecraft relative to the orbital plane. In the cited work, the normal thrust for triangular libration point stationkeeping is taken as 4×10⁻⁹(i_Moon - i) .
  image: /logo.png
permalink: /en/glossary/orbits/north-south-control/
related:
  - ref: other/geo
    relation: related
---

# North-South Control

## Definition

North-south control is the latitude-direction station-keeping strategy for satellites: small thrust applied normal to the orbital plane corrects the inclination and right ascension of the ascending node, thereby controlling the spacecraft's normal drift relative to the nominal orbital plane. Near the triangular libration points of the Earth-Moon system the normal thrust for station-keeping can be taken as a small quantity proportional to the difference between the Moon's orbital inclination and that of the spacecraft \cite{LiuLinDiYueXiZhongTanCeQiDingDianZaiSanJiaoPingDongDianFuJinDeWeiZhiPiaoYiJiQiKongZhiWenTi2008}.

## Physical Mechanism and Engineering Value

In geostationary orbit the north-south drift comes from the torque that solar and lunar gravity exert on the orbital plane, which keeps turning the inclination vector. Without correction the satellite's offset from the equator grows year by year and its ground trace swings in a figure eight north and south of the equator. North-south control applies thrust along the orbit normal near the ascending or descending node to change the inclination vector and keep the latitude offset inside a given deadband. It is one of the main propellant items for geostationary satellites and directly sets lifetime. Collocation strategies schedule north-south together with east-west control to meet the separation requirements of co-located satellites \cite{LiHengNianDiQiuJingZhiGuiDaoGongWeiKongZhiCeLueYanJiu2009}.

Near the triangular libration points, drift relative to the Earth-Moon rotating frame is driven mainly by the perturbation from the Moon's orbital inclination. Liu and Liu showed that the normal drift is proportional to the difference between the Moon's inclination and the spacecraft's inclination, so a continuous small normal thrust that cancels the difference keeps the spacecraft near the point. The control law trades deadband size, maneuver frequency, and propellant: a smaller deadband gives higher accuracy but more frequent maneuvers.

## Related Concepts

- [Heteroclinic Orbit Transfer](/en/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/)
- Lunar Flyby
- Geosynchronous Orbit (GSO)
- Deployment Trajectory
- [Geostationary Orbit (GEO)](/en/glossary/other/geo/)
- [Stationkeeping](/en/glossary/orbits/stationkeeping/)
- [Station-Keeping / Orbit Maintenance](/en/glossary/dynamics/relative-guidance-control/station-keeping/)
