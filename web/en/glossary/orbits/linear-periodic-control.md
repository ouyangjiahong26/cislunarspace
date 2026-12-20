---
title: Linear Periodic Control
description: 'A control method that designs a periodic time-varying state feedback law K(k) for a linear periodic time-varying system (whose coefficient matrix satisfies A(t+T)=A(t)) so that the closed-loop system has the desired characteristic multipliers. The core idea exploits the periodicity of the system to transform the time-varying system into a time-invariant system via a constant transformation, then designs the feedback gain with classical pole placement. The paper applies this method to Halo orbit stationkeeping: because a Halo orbit is periodic, the first-order approximation of the error dynamics is linear periodic...'
keywords: linear periodic control, Linear Periodic Control, transfer orbit, periodic orbit, halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Linear Periodic Control
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Linear Periodic Control Explained | Term Definition
  description: 'A control method that designs a periodic time-varying state feedback law K(k) for a linear periodic time-varying system (whose coefficient matrix satisfies A(t+T)=A(t)) so that the closed-loop system has the desired characteristic multipliers. The core idea exploits the periodicity of the system to transform the time-varying system into a time-invariant system via a constant transformation, then designs the feedback gain with classical pole placement. The paper applies this method to Halo orbit stationkeeping: because a Halo orbit is periodic, the first-order approximation of the error dynamics is linear periodic...'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Linear Periodic Control Explained | Term Definition
  description: 'A control method that designs a periodic time-varying state feedback law K(k) for a linear periodic time-varying system (whose coefficient matrix satisfies A(t+T)=A(t)) so that the closed-loop system has the desired characteristic multipliers. The core idea exploits the periodicity of the system to transform the time-varying system into a time-invariant system via a constant transformation, then designs the feedback gain with classical pole placement. The paper applies this method to Halo orbit stationkeeping: because a Halo orbit is periodic, the first-order approximation of the error dynamics is linear periodic...'
  image: /logo.png
permalink: /en/glossary/orbits/linear-periodic-control/
---

# Linear Periodic Control

> Term source: Xu Ming and Xu Shijie - 2008 - Linear Periodic Control Strategy for Halo Orbit Stationkeeping

## Definition

For a linear periodic time-varying system (coefficient matrix satisfying A(t+T)=A(t)), a periodic time-varying state feedback law K(k) is designed so that the closed-loop system has the desired characteristic multipliers. The core idea is to exploit the periodicity of the system: transform the time-varying system into a time-invariant system through a constant transformation, and then design the feedback gain using classical pole placement. The paper applies this method to Halo orbit stationkeeping: since a Halo orbit is periodic, the first-order approximation of the error dynamics is a linear periodic system; taking the interval between stationkeeping maneuvers as the discrete step, pole placement achieves orbit stabilization \cite{XuMingHaloGuiDaoWeiChiDeXianXingZhouQiKongZhiCeLue2008}.

## Application Value

Linear periodic control is used to achieve precise tracking and regulation of a spacecraft's orbit or attitude. In cislunar missions, the design of the linear periodic control law must balance control accuracy and propellant consumption, using feedback to suppress the influence of various disturbances on orbital deviations.

## Related Concepts

- [Low-Energy Lunar Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Inner and Outer Transfer](/en/glossary/orbits/low-energy-transfer/)
- Phasing Trajectory
- Periapsis Distance
