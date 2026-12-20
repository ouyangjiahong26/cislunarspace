---
title: Lunar-Based Low-Frequency Radio Astronomy
description: An observation approach that deploys low-frequency radio receiving equipment on the lunar surface or in lunar orbit to observe cosmic radio radiation below Earth's ionospheric cutoff frequency. Earth's ionosphere blocks radio waves below 15 MHz from reaching the ground, the lunar far side also shields artificial radio interference from Earth's direction, and the lunar surface has no atmosphere or ionosphere; together these form a low-frequency observation window. The costs are long lunar nights, limited power and thermal control, formation deployment for multi-station interferometry, and relay dependence for data return.
keywords: lunar-based low-frequency radio astronomy, Lunar-Based Low-Frequency Radio Astronomy, low-frequency radio, ultra-long wave, lunar far side, radio astronomy, lunar-based observation
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-11-13
wechatShare:
  title: Lunar-Based Low-Frequency Radio Astronomy Explained
  desc: Ionospheric cutoff, lunar far-side shielding, and the engineering constraints of low-frequency radio observation.
  image: /logo.png
og:
  title: Lunar-Based Low-Frequency Radio Astronomy Explained | Term Definition
  description: Deploying low-frequency radio receiving equipment on the lunar surface or in lunar orbit to observe cosmic radio radiation below Earth's ionospheric cutoff frequency, and distinguishing it from ground-based radio observation and space low-frequency interferometry.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lunar-Based Low-Frequency Radio Astronomy Explained | Term Definition
  description: Deploying low-frequency radio receiving equipment on the lunar surface or in lunar orbit to observe cosmic radio radiation below Earth's ionospheric cutoff frequency, and distinguishing it from ground-based radio observation and space low-frequency interferometry.
  image: /logo.png
permalink: /en/glossary/observation/lunar-based-low-frequency-radio-astronomy/
aliases:
  - Lunar-Based Low-Frequency Radio Astronomical Observation
  - 月基低频射电观测
  - 月基射电天文观测
related:
  - ref: observation/observation-constellation
    relation: related
  - ref: observation/cislunar-libration-point-constellation
    relation: related
  - ref: observation/kordylewski-clouds
    relation: related
---

# Lunar-Based Low-Frequency Radio Astronomy

## Definition

Lunar-based low-frequency radio astronomy is an observation approach that deploys low-frequency radio receiving equipment on the lunar surface or in lunar orbit to observe cosmic radio radiation below Earth's ionospheric cutoff frequency. Ground-based radio astronomy is blocked by the ionosphere: radio waves below 15 MHz cannot penetrate the ionosphere to reach the ground, so this part of the spectrum can only be observed from space, and the lunar base is one such platform\cite{macdowallSolarImagingRadio2005}. When receiving equipment is placed on the lunar far side, the Moon itself shields artificial radio interference from Earth's direction, providing a near-interference-free environment for low-frequency observation\cite{LongJiangYiHao2026}.

## Observation Mechanism

Whether low-frequency radio observation can be carried out depends on the electromagnetic environment at the observation site. The availability of lunar-based observation comes from the superposition of three conditions.

- Ionospheric cutoff. Earth's ionosphere reflects and absorbs low-frequency radio waves, with stronger effects at lower frequencies. The Solar Imaging Radio Array (SIRA) mission gives a cutoff frequency of 15 MHz; observations below this frequency must be conducted away from the ground\cite{macdowallSolarImagingRadio2005}.
- Lunar far-side shielding. The Moon itself blocks radio signals from Earth's direction, suppressing interference on the side facing away from Earth; this is the core condition for low-frequency observation on the lunar far side\cite{LongJiangYiHao2026}.
- No atmosphere or ionosphere on the lunar surface. The lunar surface has no atmospheric absorption, ionospheric refraction, or weather attenuation, so receiving equipment can operate under near-free-space conditions.

Observation methods fall into two categories: single-station and multi-station. Single-station systems use low-frequency radio spectrometers to measure continuum spectra and radio bursts. Multi-station systems use formations or distributed station deployment for interferometry; angular resolution is determined by the ratio of baseline to wavelength. To obtain meaningful angular resolution at low frequencies, baselines must reach the kilometer scale. The SIRA concept uses 12 to 16 microsatellites to deploy kilometer-scale baselines\cite{macdowallSolarImagingRadio2005}.

## Engineering Constraints

- Lunar night and energy. The lunar day-night cycle is about 29.5 Earth days, and lunar night lasts about 14 consecutive Earth days; solar power and thermal control must be designed for the long night.
- Data return. There is no direct link between the lunar far side and Earth; observation data must be relayed via a relay satellite. The Chang'e-4 mission used a relay satellite in a Halo orbit around the Earth-Moon L2 point for this function\cite{WuWeiRenChangE4HaoYueQiuBeiMianRuanZhaoLuRenWuSheJi2017}.
- Interference suppression. The lunar far side is not absolutely quiet; the Longjiang-2 mission calibrated and suppressed complex electromagnetic interference\cite{WeiMingChuanShouKeZiZhuDiYueZhuanYiWeiWeiXingLongJiangErHao2020}.
- Station deployment and formation flying. Multi-station lunar-surface interferometry is constrained by terrain and landing sites, while lunar-orbit formations must maintain baseline configurations; both impose requirements on orbit and attitude control.

## Mission Practice

Chang'e-4 included low-frequency radio astronomy as a scientific exploration objective on the lunar far side and used a relay satellite to solve far-side communications\cite{WuWeiRenChangE4HaoYueQiuBeiMianRuanZhaoLuRenWuSheJi2017}. Longjiang-1 and Longjiang-2 formed a two-satellite formation carrying low-frequency radio detection payloads from 1 MHz to 30 MHz, with a plan to verify ultra-long-wave interferometry at separations of 1 km to 10 km\cite{LongJiangYiHao2026}. Longjiang-1 experienced a control anomaly during the Earth-Moon transfer phase and failed to enter lunar orbit, so the two-satellite formation interferometry verification was not carried out, and low-frequency radio detection was completed by Longjiang-2 alone. Longjiang-2 entered lunar orbit and conducted detection with a low-frequency radio detector; key mission technologies included calibration and suppression of complex electromagnetic interference and wide-field three-dimensional baseline interferometry\cite{WeiMingChuanShouKeZiZhuDiYueZhuanYiWeiWeiXingLongJiangErHao2020}.

## Distinction from Neighboring Concepts

Ground-based radio astronomy is limited by the ionospheric cutoff and artificial interference and cannot cover frequencies below 15 MHz. Space low-frequency interferometry deploys stations in free space and is not constrained by the lunar surface environment, but it lacks shielding by the Moon itself. Lunar-based observation places the platform on the lunar surface or in lunar orbit, trading the lunar surface environment constraints and reliance on relay links for the electromagnetic environment of the low-frequency band provided by lunar shielding.

## Related Concepts

- [Observation Constellation](/en/glossary/observation/observation-constellation/)
- [Cislunar Libration Point Constellation](/en/glossary/observation/cislunar-libration-point-constellation/)
- [Kordylewski Clouds](/en/glossary/observation/kordylewski-clouds/)
