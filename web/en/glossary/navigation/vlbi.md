---
title: Very Long Baseline Interferometry (VLBI)
description: A measurement technique in which multiple widely separated antennas simultaneously receive signals from the same radio source or spacecraft, correlation processing extracts time differences of arrival, and the baseline vector is used to solve for the signal direction. Longer baselines give higher angular resolution; in cislunar space it is used for joint angle measurement by deep space stations, precision spacecraft orbit determination, and realization of the inertial reference frame with extragalactic radio sources.
keywords: Very Long Baseline Interferometry, VLBI, interferometry, time delay, delay rate, angle measurement, deep space TT&C, orbit determination, navigation
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Very Long Baseline Interferometry (VLBI)
  desc: A measurement technique that solves for signal direction from time differences of arrival across widely separated antenna arrays.
  image: /logo.png
og:
  title: Very Long Baseline Interferometry (VLBI) Explained | Term Definition
  description: The delay measurement principle, error sources, and cislunar orbit determination applications of very long baseline interferometry.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Very Long Baseline Interferometry (VLBI) Explained | Term Definition
  description: The delay measurement principle, error sources, and cislunar orbit determination applications of very long baseline interferometry.
  image: /logo.png
permalink: /en/glossary/navigation/vlbi/
aliases:
  - 甚长基线干涉测量
  - Very Long Baseline Interferometry
  - VLBI
related:
  - ref: communication/deep-space-network
    relation: related
  - ref: navigation/doppler-velocity-measurement
    relation: related
  - ref: navigation/ekf
    relation: related
  - ref: navigation/laod
    relation: related
  - ref: navigation/lgnss
    relation: related
  - ref: navigation/navigation-constellation
    relation: related
  - ref: fundamentals/inertial-reference-frames
    relation: related
  - ref: dynamics/libration-point-orbits/periodic-orbit-family-at-triangular-libration-point
    relation: related
---

# Very Long Baseline Interferometry (VLBI)

## Definition

Very Long Baseline Interferometry (VLBI) is a measurement technique in which several widely separated antennas simultaneously receive signals from the same radio source or spacecraft, correlation processing extracts the delays of arrival of the same wavefront at each station, and the baseline vector is then used to solve for the signal direction. Unlike single-station angle measurement, its angular resolution is determined by the ratio of observation wavelength to baseline length and does not depend on the aperture of a single antenna. Baselines can span continents, and can also be formed by combining ground-based and space-based telescopes \cite{LiZhiHuiYongYuDiYueKongJianVLBIDeJiaQuanQuanPinPuXinHaoHeChengJiShu2023}.

## Measurement Principle

Let the baseline vector formed by two antennas be $\mathbf{B}$ and the unit vector of the signal arrival direction be $\mathbf{s}$. Ignoring propagation media and relativistic corrections, the geometric delay is

$$\tau = -\frac{\mathbf{B}\cdot\mathbf{s}}{c},$$

where $c$ is the speed of light. Signals from the two stations are cross-correlated in frequency during correlation processing; the frequency slope of the correlation phase gives the delay, and the time derivative of the delay gives the delay rate. The baseline vector is given precisely by station coordinates, and measuring multiple delays suffices to solve for the signal direction.

The angular resolution is approximately $\theta \approx \lambda/B$, where $\lambda$ is the observation wavelength and $B$ is the baseline length. Radio wavelengths are on the order of centimeters, and intercontinental baselines of thousands of kilometers can resolve structures at the milliarcsecond level, which is the value of VLBI in astrometry and geodesy.

Spacecraft signals are not stable radio sources, so deep space TT&C uses a differential scheme. Differential One-way Ranging (DOR) alternately observes the spacecraft and a nearby radio source, using the known position of the radio source to calibrate station clock offsets and equipment delays, thereby obtaining the angular position of the spacecraft relative to the radio source. Delta DOR then uses observations of two radio sources to cancel residual systematic differences. The lunar surface positioning of Chang'e-5 combined unified X-band ranging with VLBI data, and compared the roles of data-transmission and side-tone DOR signals \cite{GuoLiChangEWuHaoTanCeQiYueMianDingWeiYuJingDuFenXi2023}.

## Error Sources

VLBI errors fall into geometric, temporal, and propagation categories. Geometric errors include station coordinate errors and baseline vector solution errors. Temporal errors include inter-station clock offsets, frequency reference stability, and equipment delay calibration errors. Propagation errors include tropospheric and ionospheric delays; the former varies with water vapor, the latter inversely with the square of frequency. Radio source structure and position errors enter the results through differential observations \cite{KongJingShenKongWangGanSheCeLiangShuJuDuiChangEWuHaoDingGuiNengLiFenXi2022}.

Calibration of systematic biases relies on radio source observations. In the Chang'e-4 mission, the Jiamusi and Kashi deep space stations had to support TT&C simultaneously and could not alternately observe radio sources, so a long-interval calibration method was adopted, observing radio sources before spacecraft observation and after the dual-station observation ended \cite{WangMeiShenKongCeKongWangGanSheCeLiangXiTongZaiQueQiaoRenWuZhongDeYingYongFenXi2018}. Whether systematic biases are calibrated directly changes orbit determination results \cite{KongJingShenKongWangGanSheCeLiangShuJuDuiChangEWuHaoDingGuiNengLiFenXi2022}.

## Cislunar Applications

Deep space station interferometry is a common means of angle measurement for cislunar spacecraft orbit determination. The Chang'e-4 relay satellite is located in the Earth-Moon L2 region; the Jiamusi and Kashi deep space stations carried out interferometry on Queqiao, and the delay and delay rate results were used directly in post-fit joint orbit determination, with deep space network delay observation accuracy of about 3 ns \cite{WangMeiShenKongCeKongWangGanSheCeLiangXiTongZaiQueQiaoRenWuZhongDeYingYongFenXi2018}. The orbit determination assessment for this mission gave S-band VLBI delay and delay rate residual root-mean-squares of about 1.16 ns and 0.67 ps/s, respectively, which entered batch least-squares orbit determination together with ranging and Doppler \cite{qinOrbitTrackingData2019}.

VLBI contributes differently to different orbit segments. Analysis of Chang'e-5 measured data shows that using deep space network measurements alone in the transfer segment yields orbit accuracy better than 1 km, improving to better than 500 m after calibrating VLBI systematic biases, and VLBI data can reduce formal error in the transfer segment by nearly an order of magnitude. The improvement in the lunar orbit segment is less than 10\%, and without systematic bias calibration accuracy can even worsen \cite{KongJingShenKongWangGanSheCeLiangShuJuDuiChangEWuHaoDingGuiNengLiFenXi2022}. Simulations of distant retrograde orbits show a similar trend: with ranging-only 2-day short-arc orbit determination, position and velocity accuracy are on the order of kilometers and better than 3 cm/s, respectively, reaching the order of hundreds of meters and better than 0.4 cm/s after adding VLBI data \cite{huangAnalysisCislunarDRO2024}.

Space-based VLBI places one end of the baseline in lunar orbit, overcoming the Earth-size limit on baselines. The relay satellite of the Chang'e-7 mission is planned to carry a 4.2 m aperture X-band telescope, forming an Earth-space baseline of about 400000 km with ground-based telescopes and using weighted full-spectrum synthesis to improve baseline sensitivity \cite{LiZhiHuiYongYuDiYueKongJianVLBIDeJiaQuanQuanPinPuXinHaoHeChengJiShu2023}. Space-based VLBI requires highly synchronized time and frequency across nodes; inter-satellite link time transfer can achieve stability better than 14.3 ps within 1000 s, supporting the frequency reference for such experiments \cite{liuAccuracyStabilityStudy2025}. Periodic orbits at Earth-Moon L4 and L5 are long-term stable and inexpensive to maintain, and are envisioned as sites for deploying space-based VLBI baseline nodes, see [Periodic Orbit Family at Triangular Libration Points](/en/glossary/dynamics/libration-point-orbits/periodic-orbit-family-at-triangular-libration-point/).

Another fundamental role of VLBI is realizing the celestial reference frame. The second realization of the International Celestial Reference Frame, ICRF2, is realized by 3414 extragalactic radio sources observed by VLBI, and the Geocentric Celestial Reference Frame (GCRF) is the geocentric copy of ICRF, see [Inertial Reference Frames](/en/glossary/fundamentals/inertial-reference-frames/) \cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Conceptual Distinctions

VLBI and two-station long-baseline interferometry of the deep space network are the same class of observation. The difference lies in system ownership and purpose: the deep space network uses it as an angle measurement means of the TT&C network, while the term VLBI emphasizes baseline length and the observation scheme itself. The long-baseline interferometry section of the deep space network entry describes that means' place in the network, whereas this entry describes the technical principle and errors.

VLBI differs from connected-element interferometry in baseline scale and signal recording. Both have baselines much larger than element apertures, and angular resolution grows with baseline in both. VLBI baselines reach intercontinental or even Earth-Moon distances, each station records signals with an independent time reference, and correlation is performed afterward. Connected-element interferometry baselines are limited by cable or waveguide length, and signals are combined in real time at the receiving end.

VLBI differs from ranging and ranging-rate measurement in observable type. Ranging gives slant range and ranging-rate measurement gives range rate, both along the line of sight. VLBI gives signal direction, i.e., transverse angle. Cislunar orbit determination processes the three observation types jointly, using transverse angles to constrain the orbital plane in the transfer segment and ranging/ranging-rate to constrain position and velocity along the line of sight.

## Related Concepts

- [Deep Space Network](/en/glossary/communication/deep-space-network/)
- [Doppler Velocity Measurement](/en/glossary/navigation/doppler-velocity-measurement/)
- [Extended Kalman Filter (EKF)](/en/glossary/navigation/ekf/)
- [Joint Autonomous Orbit Determination](/en/glossary/navigation/laod/)
- [Lunar Global Navigation Satellite System](/en/glossary/navigation/lgnss/)
- [Navigation Constellation](/en/glossary/navigation/navigation-constellation/)
- [Inertial Reference Frames](/en/glossary/fundamentals/inertial-reference-frames/)
- [Periodic Orbit Family at Triangular Libration Points](/en/glossary/dynamics/libration-point-orbits/periodic-orbit-family-at-triangular-libration-point/)
