---
title: Earth-Moon Transfer Orbit
description: The collective name for transfer arcs along which a spacecraft flies from near Earth to a target orbit near the Moon. The departure end is trans-lunar injection from a low Earth parking orbit; the arrival end is lunar orbit insertion, direct insertion, or ballistic capture. Direct transfers take about 3 to 6 days, while low-energy transfers can take months.
keywords: Earth-Moon transfer orbit, Earth-Moon Transfer Orbit, LTO, Lunar transfer orbit, Lunar Transfer Orbit, trans-lunar injection, TLI, direct transfer, low-energy transfer, ballistic lunar transfer, free-return trajectory
author: 天疆说
date: 2026-11-21
lastUpdated: 2026-11-21
wechatShare:
  title: Earth-Moon Transfer Orbit
  desc: Transfer arcs along which a spacecraft flies from near Earth to a target orbit near the Moon; direct transfers take about 3 to 6 days, while low-energy transfers can take months.
  image: /logo.png
og:
  title: Earth-Moon Transfer Orbit Explained | Term Definition
  description: Definition, flight profile, parameter trade-offs, and comparison with adjacent concepts of the Earth-Moon transfer orbit.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Earth-Moon Transfer Orbit Explained | Term Definition
  description: Definition, flight profile, parameter trade-offs, and comparison with adjacent concepts of the Earth-Moon transfer orbit.
  image: /logo.png
permalink: /en/glossary/orbits/earth-moon-transfer-orbit/
aliases:
  - 地月转移轨道
  - Earth-Moon Transfer Orbit
  - Earth-Moon Transfer Orbit (LTO)
  - LTO (Earth-Moon Transfer Orbit)
  - Lunar Transfer Orbit
  - 月球转移轨道
  - LTO
related:
  - ref: orbits/trans-lunar-injection
    relation: related
  - ref: orbits/geocentric-segment
    relation: related
  - ref: orbits/selenocentric-segment
    relation: related
  - ref: orbits/low-energy-transfer
    relation: related
  - ref: orbits/direct-transfer
    relation: related
  - ref: orbits/ballistic-lunar-transfer
    relation: related
  - ref: orbits/free-return-trajectory
    relation: related
  - ref: orbits/tcm
    relation: related
  - ref: dynamics/foundations/cislunar-transfer-design-elements
    relation: related
---

# Earth-Moon Transfer Orbit

## Definition

The Earth-Moon Transfer Orbit (LTO) is the transfer arc along which a spacecraft flies from near Earth to a target orbit near the Moon. The departure end is usually a low Earth parking orbit, from which the spacecraft applies [trans-lunar injection (TLI)](/en/glossary/orbits/trans-lunar-injection/) near perigee to enter this orbit. The arrival end is near the Moon, ending with lunar orbit insertion, direct insertion into the target orbit, or ballistic capture \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}.

LTO is the first segment of a mission profile. In crewed lunar landing missions, the crew spacecraft and lander can be injected together directly into LTO and then use lunar gravity to enter a target orbit such as a distant retrograde orbit \cite{zhangDeepSpaceExploration2021}. The target orbit, arrival mode, and launch window are all determined under the constraints of this segment, so LTO design is often treated as the starting point for the overall cislunar mission scheme.

## Flight Profile

The core of the departure segment is trans-lunar injection. TLI applies a single impulse near perigee to raise the orbit apogee to near the Moon; the impulse magnitude is determined by the departure energy requirement. Departure energy, injection time, and injection direction jointly determine the energy and flight time of the transfer orbit, as well as the perilune distance and orbital plane geometry upon arrival at the Moon \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}. The launch window and tracking, telemetry, and command support are determined under this constraint \cite{BaiYuZhuZaiRenDengYueGuiDaoSheJiXiangGuanWenTiYanJiu2010}.

The transfer segment is divided into two parts according to the gravitationally dominant body. The part dominated by Earth's gravity is called the [geocentric segment](/en/glossary/orbits/geocentric-segment/), which joins the Moon-gravity-dominated [selenocentric segment](/en/glossary/orbits/selenocentric-segment/) near the EML1 libration point \cite{yoonMinimumfuelLowthrustTrajectories2023}. Under the two-body approximation both segments are Keplerian arcs; actual design is carried out in a multi-body model or a patched-conic model, with departure conditions, arrival conditions, and patch-point conditions all entering the design constraints simultaneously \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}. Actual flights also require scheduling [trajectory correction maneuvers](/en/glossary/orbits/tcm/).

The arrival segment is determined by the target orbit and the arrival mode. Entering a low lunar circular orbit requires first using lunar orbit insertion to remove the hyperbolic excess speed relative to the Moon. Entering special orbits such as DRO and NRHO can be done by direct insertion, or by using a lunar flyby to change arrival conditions, or by using ballistic capture to reduce insertion cost \cite{welchMissionConsiderationsTransfers2015a,topputoOptimalTwoimpulseEarth2013a}. Arrival geometry is classified by flight time and perilune location into [short-reach arrival](/en/glossary/orbits/short-reach-arrival/) and long-reach arrival; short-reach arrival saves both energy and time \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}.

## Classification and Parameters

The main parameters for comparing LTO schemes are flight time, departure energy, arrival perilune distance, orbit insertion velocity increment, and accessible lunar surface region. These parameters constrain one another and cannot be optimized individually \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}. Scheme selection usually first determines the target orbit and arrival mode, then solves backward for departure conditions within the launch window.

By energy and flight time, LTO is divided into two categories:

- Direct transfer trades higher departure energy for shorter flight time. Earth-Moon direct transfers take about 3 to 6 days; schemes entering DRO trade off among flight time, departure energy, and orbit insertion velocity increment \cite{parker2014low,welchMissionConsiderationsTransfers2015a}.
- Low-energy transfer trades months of flight time for lower departure and insertion cost, typically 2.5 to 4 months \cite{parker2014low}. See [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/).

The transfer from Earth to NRHO is an example of this trade-off. An indirect transfer takes about 7 days and requires a velocity increment greater than 400 m/s, whereas a weak stability boundary transfer extends the time to more than 100 days while reducing the velocity increment to below 100 m/s \cite{kikuchiComparisonTransferTrajectory2024}.

By configuration, there are also two common special cases. [Ballistic lunar transfer](/en/glossary/orbits/ballistic-lunar-transfer/) uses solar perturbation and lunar gravity assist to construct a low-energy arrival, and a [free-return trajectory](/en/glossary/orbits/free-return-trajectory/) can return to Earth after lunar gravity assist without maneuvers. Both configurations are still LTO; the difference lies in how departure and arrival conditions are formulated, not in whether they are transfer orbits.

## Distinction from Adjacent Concepts

LTO and TLI are not synonyms. TLI is the injection maneuver that sends the spacecraft into LTO, and LTO is the orbit segment produced by that maneuver. Cislunar transfer studies often use TLI as an initial condition, for example transferring from TLI to a lunar frozen orbit \cite{genovaTransfersTLILunar2024}.

Low-energy transfer and direct transfer are classifications of LTO by energy and flight time, not synonyms for LTO. Ballistic lunar transfer and free-return trajectory are specific configurations of LTO. The abbreviation LTO in the literature is also written as Lunar Transfer Orbit; these variants point to the same entry when searching.

## Mission Applications

Crewed lunar missions since Apollo have used free-return trajectories as the safe configuration of LTO. If the service module engine fails, the crew can still return to Earth along that orbit, and this property determines the design constraints of the transfer orbit \cite{BaiYuZhuZaiRenDengYueGuiDaoSheJiXiangGuanWenTiYanJiu2010}.

The DRO space station concept injects the crew spacecraft and lander directly into LTO, then uses lunar gravity to enter DRO. The scheme applies velocity impulses of 3280 m/s, 170 m/s, and 130 m/s at perigee, the lunar turn, and DRO entry respectively, using lunar gravity to share the deceleration cost \cite{zhangDeepSpaceExploration2021}.

NASA's Commercial Lunar Payload Services and the Artemis program likewise use TLI to enter LTO and then transfer to lunar frozen orbits \cite{genovaTransfersTLILunar2024}.

## Related Concepts

- [Trans-Lunar Injection (TLI)](/en/glossary/orbits/trans-lunar-injection/)
- [Geocentric Segment](/en/glossary/orbits/geocentric-segment/)
- [Selenocentric Segment](/en/glossary/orbits/selenocentric-segment/)
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Direct Transfer](/en/glossary/orbits/direct-transfer/)
- [Ballistic Lunar Transfer](/en/glossary/orbits/ballistic-lunar-transfer/)
- [Free-Return Trajectory](/en/glossary/orbits/free-return-trajectory/)
- [Trajectory Correction Maneuver](/en/glossary/orbits/tcm/)
- [Cislunar Transfer Design Elements](/en/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
