---
title: Engine Limitation
description: The restriction imposed by thruster physical performance on control commands, including minimum thrust (thruster ignition threshold) and maximum thrust (thruster output ceiling). When the commanded thrust is below the minimum thrust, the actual control input is zero. When the commanded thrust exceeds the maximum thrust, the actual control input is clipped to the maximum value. In cislunar space stationkeeping, typical values are a minimum thrust acceleration of 10^-7 m/s^2 and a maximum thrust acceleration of 5×10^-4 m/s^2.
keywords: Engine Limitation, minimum thrust, maximum thrust, thruster
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Engine Limitation
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Engine Limitation Explained | Term Definition
  description: The restriction imposed by thruster physical performance on control commands, including minimum thrust (thruster ignition threshold) and maximum thrust (thruster output ceiling). When the commanded thrust is below the minimum thrust, the actual control input is zero. When the commanded thrust exceeds the maximum thrust, the actual control input is clipped to the maximum value. In cislunar space stationkeeping, typical values are a minimum thrust acceleration of 10^-7 m/s^2 and a maximum thrust acceleration of 5×10^-4 m/s^2.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Engine Limitation Explained | Term Definition
  description: The restriction imposed by thruster physical performance on control commands, including minimum thrust (thruster ignition threshold) and maximum thrust (thruster output ceiling). When the commanded thrust is below the minimum thrust, the actual control input is zero. When the commanded thrust exceeds the maximum thrust, the actual control input is clipped to the maximum value. In cislunar space stationkeeping, typical values are a minimum thrust acceleration of 10^-7 m/s^2 and a maximum thrust acceleration of 5×10^-4 m/s^2.
  image: /logo.png
permalink: /en/glossary/navigation/engine-limitation/
---

# Engine Limitation

## Definition

The restriction imposed by thruster physical performance on control commands, including minimum thrust (thruster ignition threshold) and maximum thrust (thruster output ceiling). When the commanded thrust is below the minimum thrust, the actual control input is zero. When the commanded thrust exceeds the maximum thrust, the actual control input is clipped to the maximum value. In cislunar space stationkeeping, typical values are a minimum thrust acceleration of 10^-7 m/s^2 and a maximum thrust acceleration of 5×10^-4 m/s^2\cite{zhangContinuousthrustStationkeepingCislunar2022}.

## Application Value

In navigation system design and implementation, factors such as observation geometry, error propagation, and signal propagation delay must be considered. This concept supports positioning accuracy assessment, navigation filter design, and constellation optimization.

## Related Concepts

- Lunar Surface Receiver
- [Dilution of Precision (DOP)](/en/glossary/navigation/dilution-of-precision/)
- [Satellite-to-Satellite Tracking (SST)](/en/glossary/navigation/inter-satellite-ranging/)
