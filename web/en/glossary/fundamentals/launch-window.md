---
title: Launch Window
description: The set of continuous dates on which launch is allowed and mission constraints are satisfied. For a cislunar rendezvous mission, the window is jointly determined by phase geometry and engineering constraints such as illumination and TT&C; rendezvous-point selection, parking-phase adjustment, and delay strategies can all widen or shift the window.
keywords: launch window, Launch Window, launch windows, launch opportunity, mission design, rendezvous, phase angle
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Launch Window
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Launch Window Explained | Term Definition
  description: The set of continuous dates on which launch is allowed and mission constraints are satisfied. For a cislunar rendezvous mission, the window is jointly determined by phase geometry and engineering constraints such as illumination and TT&C; rendezvous-point selection, parking-phase adjustment, and delay strategies can all widen or shift the window.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Launch Window Explained | Term Definition
  description: The set of continuous dates on which launch is allowed and mission constraints are satisfied. For a cislunar rendezvous mission, the window is jointly determined by phase geometry and engineering constraints such as illumination and TT&C; rendezvous-point selection, parking-phase adjustment, and delay strategies can all widen or shift the window.
  image: /logo.png
permalink: /en/glossary/fundamentals/launch-window/
aliases:
  - Launch Window
  - launch window
  - launch windows
  - 发射窗口
  - 发射机会
related:
  - ref: programs/lunar-landing-window
    relation: related
  - ref: dynamics/foundations/offset
    relation: related
  - ref: navigation/phasing-maneuver
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: fundamentals/synodic-period
    relation: related
---

# Launch Window

## Definition

A launch window is the set of continuous dates on which launch is allowed and mission constraints are satisfied. Constraints come from two aspects. The first is phase geometry, including the solar phase angle, the geometry of the near-Moon gravity-assist leg, and the target spacecraft phase angle. The second is engineering constraints, including illumination, TT&C visibility, and energy. The departure conditions permitted by the launch vehicle and transfer scheme also fall into this category; they determine which dates can launch in engineering terms. In DRO rendezvous missions, the window is the continuous series of days on which launch is possible; Murakami and Yamanaka's original wording is "Here, the term 'launch window' is used to refer to these continuous days." \cite{murakamiTrajectoryDesignRendezvous2015}.

The way a window is formulated varies with mission level. For long-term DROs, the window is written as the feasible set of initial conditions. Given the DRO lifetime T, what determines long-term boundedness is the initial solar phase angle ψ_S; its feasible set is the launch window, and the longer the lifetime, the narrower the window \cite{minghuTransferLongTerm2014}. The mission-level [Lunar Landing Window](/en/glossary/programs/lunar-landing-window/) takes this as a premise and additionally includes transfer orbit constraints and circumlunar rendezvous conditions beyond the launch date.

## Factors Determining the Window

The window of a cislunar rendezvous mission is jointly determined by phase geometry and engineering constraints. Phase geometry includes the solar phase angle, the geometry of the near-Moon gravity-assist leg, and the phase angle of the target spacecraft. The solar phase angle determines the direction of the Earth–Moon system relative to the Sun, which affects the illumination conditions and the orientation of the gravity-assist leg relative to the incoming flow. The phase angle of the target spacecraft determines where the target is when the visiting spacecraft arrives, and hence determines the rendezvous point. Engineering constraints include illumination, TT&C visibility, and energy; they trim away part of the geometrically feasible dates.

A dual-launch lunar orbit rendezvous mission formulates its window solution as constrained temporal geometry. Once the flight scheme is given, the feasible intervals of each constraint on the time axis are solved layer by layer to obtain the nominal launch window \cite{dongLaunchWindowDesign2026}. The window distribution for a dual-satellite single-launch deployment mission is instead tabulated directly by the solar phase angle at departure: one synodic month is divided into 30 subintervals, and the number of feasible solutions is examined for each \cite{WangYangXinYiJianShuangXingXieTongGuiDaoYouHuaDROLLODiNengZhuanYiSheJi2025}.

## Broadening and Shifting the Window

Low-Earth-orbit rendezvous relies on phasing to increase the available launch dates. The spacecraft enters a lower parking orbit, waits until the target phase is suitable, and then raises its orbit; see [Phasing Maneuver](/en/glossary/navigation/phasing-maneuver/). Cislunar rendezvous follows the same idea: the visiting spacecraft waits in a parking orbit, which can change the phase at arrival at the target, at the cost of parking time and propellant.

Near a DRO the gravitational field is too shallow for the low-Earth-orbit phasing approach to work. Murakami and Yamanaka give two ways to broaden the window: one is to change the rendezvous point on the DRO, and the other is to select trajectories with the same destination but different flight times \cite{murakamiTrajectoryDesignRendezvous2015}. A change in rendezvous point changes both the rendezvous epoch and the flight time, so the same arrival geometry can cover multiple departure dates.

Multiple-launch missions also have to handle delays. A dual-launch lunar orbit rendezvous scheme first gives a nominal launch window from the mission geometry, then introduces a delay strategy to combine the nominal windows of the two launches into an integrated launch window \cite{dongLaunchWindowDesign2026}. The delay strategy extends the window from the geometric constraints of a single launch to the temporal relation between the two launches, so it can cover delay cases outside the single-launch window.

## Typical Missions

### Long-Term DRO

The window of a long-term DRO lies on the feasible set of the initial solar phase angle. In engineering, the window boundary is inferred within a given lifetime from the deviation of the perturbed DRO from the ideal DRO, namely the [Offset](/en/glossary/dynamics/foundations/offset/) \cite{minghuTransferLongTerm2014}.

### DRO Rendezvous

The window of a DRO rendezvous is the set of dates on which launch can occur continuously. The position of the rendezvous point on the DRO is measured by the target spacecraft phase angle; a larger phase angle gives lower total delta-v and longer flight time. For candidate trajectories with delta-v below a given threshold, the dispersion of flight time grows with increasing phase angle and narrows again after exceeding 270° \cite{murakamiTrajectoryDesignRendezvous2015}.

In the cited example the window is 15 consecutive days, with at least one launch opportunity per day, and the window length depends on the total delta-v constraint of the mission. Within the window, earlier launches correspond to longer flight times and later launches to shorter ones. The early part of the window is suboptimal, with the rendezvous point near target spacecraft phase angle 270°; the trajectory stays far from Earth and the Moon, and the total flight time is also long. Rendezvous points on the near-Earth side are more favorable for TT&C \cite{murakamiTrajectoryDesignRendezvous2015}. Combining rendezvous-point and trajectory selection can further broaden the window under the total delta-v constraint.

### Dual-Launch Lunar Orbit Rendezvous

The crewed dual-launch lunar orbit rendezvous mission launches twice and assembles in lunar orbit before landing on the Moon. The scheme first determines the nominal launch window from the mission geometry, then superimposes a delay strategy to obtain an integrated launch window covering dates on which rendezvous can still be completed after one launch is delayed \cite{dongLaunchWindowDesign2026}. Window design therefore has two layers: the nominal window handles geometric feasibility, and the integrated window handles mission robustness.

### Dual-Satellite Single-Launch Deployment

A dual-satellite single-launch mission sends a DRO satellite and an LLO satellite into different target orbits, and their transfer orbits are coupled at the separation point. After solving and tabulating in the planar bicircular restricted four-body model, a feasible dual-satellite launch window exists on every day of a synodic month. The window density varies with the solar phase angle; the relatively sparse intervals are 24° to 48° and 216° to 240°, and the relatively dense intervals are 120° to 144° and 300° to 324° \cite{WangYangXinYiJianShuangXingXieTongGuiDaoYouHuaDROLLODiNengZhuanYiSheJi2025}. The launch window is not a few discrete dates but spreads continuously over the whole synodic month, with only the number of feasible solutions per day varying.

### Airline-Style Round-Trip Transport

Airline-style round-trip transport requires continuous traffic between cislunar space stations, creating broad demand for time windows. The mission schedules round trips for multiple spacecraft within a given time window and must plan the parking-time window sequences on both the LEO and DRO sides simultaneously, using local optimization to determine each spacecraft's departure and return times. In the optimization results such windows exist: a spacecraft that departs later can arrive at the DRO service station earlier, with lower overall mission fuel consumption \cite{BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}. Here the window is not merely a feasibility condition but also an optimization variable.

## Related Concepts

- [Lunar Landing Window](/en/glossary/programs/lunar-landing-window/)
- [Offset](/en/glossary/dynamics/foundations/offset/)
- [Phasing Maneuver](/en/glossary/navigation/phasing-maneuver/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Synodic Period](/en/glossary/fundamentals/synodic-period/)

## References

- Murakami, N., Yamanaka, K. Trajectory design for rendezvous in lunar distant retrograde orbit. 2015 IEEE Aerospace Conference, 2015.
- Minghu, T., Ke, Z., Meibo, L., Chao, X. Transfer to Long Term Distant Retrograde Orbits around the Moon. Acta Astronautica, 2014, 98: 50-63.
- Dong, T., Ma, X., Zhou, W., Lu, L. Launch window design for crewed lunar mission with lunar orbit rendezvous and two launches. Acta Astronautica, 2026, 242: 58-73.
- Wang, Y., Zhang, C., Zhang, H. Cooperative orbit optimization for dual-satellite single launch: low-energy transfer design for DRO/LLO. Journal of Beijing University of Aeronautics and Astronautics, 2025, online first.
- Baoyin, H., Zhang, N., Wu, D. Multi-impulse trajectory optimization for airline-style round-trip transfers to DROs in cislunar space. Flight Control & Detection, 2025, online first.
