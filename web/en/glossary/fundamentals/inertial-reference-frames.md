---
title: Inertial Reference Frames
description: 'Definitions and genealogy of the various inertial reference frames in celestial mechanics and orbital dynamics: geocentric ECI/EME2000/GCRF, Earth-fixed ITRF/ECEF/WGS84, selenocentric MCI/LME2000 and lunar body-fixed frames, and the Earth-Moon barycentric frame, covering the J2000 epoch convention, the ICRS/ICRF background, and principles for choosing frames in engineering.'
keywords: inertial reference frame, ECI, EME2000, GCRF, MCI, LME2000, ITRF, ECEF, Earth-fixed frame, selenocentric inertial frame, lunar orbital plane, barycentric frame, inertial reference frame, geocentric, selenocentric
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Inertial Reference Frames (ECI/EME2000/GCRF/MCI/LME2000)
  desc: A genealogy of geocentric, selenocentric, and Earth-fixed reference frames.
  image: /logo.png
og:
  title: Inertial Reference Frames Explained | Term Definition
  description: 'Definitions and genealogy of the various inertial reference frames in celestial mechanics and orbital dynamics: geocentric ECI/EME2000/GCRF, Earth-fixed ITRF/ECEF/WGS84, selenocentric MCI/LME2000 and lunar body-fixed frames, and the Earth-Moon barycentric frame.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Inertial Reference Frames Explained | Term Definition
  description: Definitions and genealogy of the various inertial reference frames in celestial mechanics and orbital dynamics.
  image: /logo.png
permalink: /en/glossary/fundamentals/inertial-reference-frames/
related:
  - ref: navigation/vlbi
    relation: related
---

# Inertial Reference Frames

## Definition

An inertial reference frame is a frame whose origin is at the center of mass of some celestial body and whose coordinate axes are approximately fixed in direction relative to the distant stars, without rotating. It is the legitimate framework for writing Newton's second law (and hence the equations of motion). Strictly speaking, no ideal acceleration-free inertial frame exists in the universe; celestial mechanics uses pseudo-inertial frames: for Earth-orbiting satellites, the geocentric equatorial frame is sufficient. For interplanetary spacecraft, the heliocentric frame is the common background (Vallado 2022)\cite{valladoFundamentalsAstrodynamicsApplications2022}. Opposite to inertial frames are body-fixed frames, attached to a celestial body's surface and rotating with it, and synodic frames, rotating with the line joining the two primaries (see [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)). In engineering, the so-called inertial coordinate system is actually a family of conventions: the origin (geocentric/ selenocentric/ heliocentric/ barycentric) and the principal direction (equinox/equatorial plane/orbital plane) differ, so before reading the literature one must first confirm which one is meant.

## Three Constituent Elements of a Reference Frame

Any reference frame is completely determined by three elements (Vallado 2022)\cite{valladoFundamentalsAstrodynamicsApplications2022}:

1. Origin: geocenter, lunar center, heliocenter, or the barycenter of two or more bodies.
2. Fundamental plane: Earth equatorial plane, lunar equatorial plane, ecliptic plane, lunar orbital plane, etc.
3. Principal direction: usually the equinox direction, the Greenwich meridian, or some characteristic vector (such as the line joining the primaries).

Different choices of the three elements constitute different frames. Differences between names in the same family, such as ECI, EME2000, and GCRF, often lie in the epoch or realization of only one or two elements.

## Geocentric Frames

### ECI and the J2000 Convention

ECI (Earth-Centered Inertial) is a general term for geocentric inertial frames, not a single specific frame. Because the equatorial plane and the equinox move slowly with time (precession and nutation), both directions must be frozen at some epoch to obtain an approximately inertial frame. Historically the IAU-76/FK5 system was used for a long time; its equator and equinox are based on the FK5 star catalog, with J2000.0 (12:00 TT on January 1, 2000) as the epoch, and the IAU-1976 precession model and IAU-1980 nutation theory are used to transform inertial frames at other times into this system (Vallado 2022)\cite{valladoFundamentalsAstrodynamicsApplications2022}. The J2000 system is therefore often used interchangeably with ECI.

### EME2000

EME2000 (Earth Mean Equator and Equinox of J2000) is the geocentric mean-equator-and-equinox inertial frame at the J2000 epoch described above, and is the common reference for geocentric-segment orbit prediction and boundary condition specification in lunar missions. It takes the equator and equinox as their mean values at the J2000 epoch, which do not drift with precession and nutation, so it can be used as an approximately inertial frame (Vallado 2022; Yoon and Petukhov 2023)\cite{valladoFundamentalsAstrodynamicsApplications2022,yoonMinimumfuelLowthrustTrajectories2023}.

### GCRF and ICRS/ICRF

GCRF (Geocentric Celestial Reference Frame) is the current international standard inertial frame for Earth and is the geocentric realization of the International Celestial Reference Frame ICRF. ICRS has been adopted by the IAU as the fundamental reference system since January 1, 1998: its origin is at the solar system barycenter, the ICRF frame is realized by 3414 extragalactic radio sources observed by very long baseline interferometry (VLBI), and its principal direction follows the IAU-76/FK5 J2000 value (calibrated with the radio source 3C273); subsequent corrections such as ICRF1/ICRF2 introduce no relative rotation. GCRF is the geocentric copy of ICRF and has been adopted by IERS since January 1, 1997. Its axes are closely aligned with IAU-76/FK5 J2000 to ensure continuity, and the IAU-2000 resolution directly cites GCRF (Vallado 2022)\cite{valladoFundamentalsAstrodynamicsApplications2022}. Therefore the axes of GCRF and EME2000 differ only at the sub-arcsecond level, and most engineering missions can treat them as equivalent.

## Earth-Fixed Frames: ITRF / ECEF / WGS84

Coordinate systems fixed to the rotating Earth are called Earth-fixed (or body-fixed) frames. The standard realization is ITRF (International Terrestrial Reference Frame): its origin is at the geocenter and its axes are realized by the coordinates of global ground stations; because of plate motion (about cm/yr) it is periodically re-solved and labeled by year (ITRF-08, etc.), and successive realizations differ only by translation, scale, and tiny rotation (Vallado 2022)\cite{valladoFundamentalsAstrodynamicsApplications2022}. ECEF (Earth-Centered Earth-Fixed) is the general name for Earth-fixed frames: the z axis points along the Earth's rotation axis (north pole), the x axis lies in the equatorial plane pointing toward the Greenwich meridian, and the y axis completes a right-handed system. The US military WGS84 frame agrees with ITRF at the centimeter level, and positions broadcast by GPS are in this frame.

Uses of Earth-fixed frames: when processing ground observations (station latitude and longitude, azimuth and elevation) and computing the Earth's non-spherical gravitational potential (such as the J2 term), the state must first be transformed from the geocentric inertial frame to the Earth-fixed frame through the precession-nutation-Earth rotation-polar motion chain. Conversely, station coordinates must be transformed back to the inertial frame to participate in orbit determination (Deng Hui et al. 2017; Vallado 2022)\cite{DengHuiDiYueXiGongXianPingDongDianTanCeQiDeXingShangGuiDaoYuBaoWenTi2017,valladoFundamentalsAstrodynamicsApplications2022}. Note: transforming from the inertial frame to the Earth-fixed frame must strictly use a complete rotation chain such as GMST or ERA, not an approximation formula.

## Selenocentric and Lunar Body-Fixed Frames

### Moon-Centered Inertial Frames MCI / LME2000

The Moon-Centered Inertial (MCI) frame has its origin at the lunar center and axes fixed relative to inertial space; it is the customary frame for the equations of motion of lunar probes \cite{bettsOptimalLowThrust2003}. Two conventions are common: one directly translates the J2000 geocentric equatorial inertial axes to the lunar center. The other is LME2000: a selenocentric equatorial inertial frame whose fundamental plane is the J2000-epoch mean lunar equator (Yoon and Petukhov 2023)\cite{yoonMinimumfuelLowthrustTrajectories2023}; final conditions of the selenocentric segment are often computed in this frame. A third convention takes the lunar orbital plane as the fundamental plane and points the x axis along the initial Earth-Moon line direction (Journal of Surveying and Mapping 2013), and is used to describe the state of libration-point orbits in the selenocentric frame.

Compared with the selenocentric rotating frame (which rotates with the Earth-Moon line, a selenocentric-origin variant of the synodic frame), in the MCI frame the Earth's position varies with time and the equations of motion depend explicitly on time. However, the same state vector can be used for both the two-body and three-body segments, facilitating continuous transitions between dynamical models (Oue et al. 2025).

### Lunar Body-Fixed Frame

The lunar body-fixed (selenodetic) frame is fixed to the lunar surface and rotates with the Moon's rotation: its origin is at the lunar center, its reference plane is the lunar equatorial plane, one axis lies along the intersection of the lunar equatorial plane and the prime meridian plane, and the other axis lies along the lunar rotation axis. Selenographic latitude and longitude are directly coordinate values in this frame, so the terminal constraints of soft landing, powered descent, and lunar surface mapping (landing site coordinates, zero velocity) are all established in this frame (Zhou Jingyang and Zhou Di 2007)\cite{ZhouJingYangYueQiuTanCeQiRuanZhaoLuJingQueJianMoJiZuiYouGuiDaoSheJi2007}. The lunar orbital plane (the plane of the Moon's orbit around Earth) makes an angle of about 6.7° with the lunar equatorial plane and about 5.145° with the ecliptic plane \cite{CaoPengFeiDiYueL2DianHaloGuiDaoZhiChiDeDengYueGuiDaoYouHuaSheJi2017}. Be careful not to conflate the lunar orbital plane with the lunar equatorial plane. The lunar orbital plane is an orbital geometry datum, not a lunar body-fixed datum.

## Earth-Moon Barycentric Frame and Common Planes

- Barycentric synodic frame: its origin is at the Earth-Moon barycenter and it rotates with the Earth-Moon line; this is the standard form of the [Synodic Frame](/en/glossary/fundamentals/synodic-frame/), the derivation framework of the CR3BP.

- Barycentric inertial frame: an inertial frame whose origin is at the Earth-Moon barycenter and whose axes are fixed without rotating (barycentric inertial). It writes the two-body/multi-body equations in relative-coordinate form; the equations of motion are independent of the inertial origin and depend only on relative positions and second derivatives (Vallado 2022)\cite{valladoFundamentalsAstrodynamicsApplications2022}. Do not confuse it with the barycentric synodic frame: the latter has an additional degree of freedom rotating with the line of the primaries.

- Selenocentric instantaneous Earth-Moon plane frame: a frame whose origin is at the lunar center and whose axes are parallel to the Earth-Moon barycentric synodic frame but do not rotate with the Moon (the axes rotate slowly relative to inertial space). It makes reachability descriptions time-invariant and is often used to reveal geometric features of transfer trajectory reachability (Lu et al. 2021)\cite{luDesignAnalysisDirect2021}.

## Engineering Frame Selection Principles

The customary segment stitching in orbit design: the geocentric segment uses ECI/EME2000 or GCRF, the Earth-fixed segment (observations, ground stations) uses ECEF/ITRF, the selenocentric segment uses MCI/LME2000, lunar surface landing uses the lunar body-fixed frame, and the three-body segment uses the synodic frame. The general principle for choosing frames is to make target constraints into coordinate values as much as possible and to keep the primary perturbing body fixed as much as possible. When numerical values are given for a state vector, the frame must be stated; otherwise the state cannot be reproduced (Vallado 2022)\cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Related Concepts

- [Synodic Frame / Rotating Frame](/en/glossary/fundamentals/synodic-frame/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Line of Nodes of the Lunar Orbit](/en/glossary/fundamentals/line-of-nodes-of-the-lunar-orbit/)

- [Very Long Baseline Interferometry](/en/glossary/navigation/vlbi/)
