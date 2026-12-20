---
title: Sextant
description: A portable optical instrument for measuring the angle between the lines of sight to two targets, consisting of a graduated arc, a moving mirror, a fixed mirror, and a telescope. Maritime and aviation sextants measure the altitude of a celestial body above the horizon, while space missions use the angle between two celestial bodies or between a celestial body and a planetary limb to determine spacecraft position. The name comes from the graduated arc being one sixth of a circle.
keywords: sextant, Sextant, space sextant, celestial navigation, optical navigation, autonomous navigation, angle measurement, cislunar navigation
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Sextant
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Sextant Explained | Term Definition
  description: A portable optical instrument for measuring the angle between the lines of sight to two targets, used for celestial navigation and autonomous positioning.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Sextant Explained | Term Definition
  description: A portable optical instrument for measuring the angle between the lines of sight to two targets, used for celestial navigation and autonomous positioning.
  image: /logo.png
permalink: /en/glossary/navigation/sextant/
aliases:
  - Sextant
  - space sextant
  - 空间六分仪
  - 航海六分仪
related:
  - ref: navigation/starlight-angle
    relation: related
  - ref: navigation/angles-only-orbit-determination
    relation: related
  - ref: navigation/aod
    relation: related
---

# Sextant

## Definition

A sextant is a portable optical instrument for measuring the angle between the lines of sight to two targets, consisting of a graduated arc, a moving mirror, a fixed mirror, and a telescope. During measurement, the moving mirror is rotated so that the image of one target coincides with the image of the other in the field of view, and the angle is read from the graduated arc. The graduated arc is one sixth of a circle, and the scale is calibrated at twice the mirror rotation angle, so it can measure up to about 120°. The name comes from this 60° arc length. Maritime and aviation sextants measure the altitude of a celestial body above the horizon, while space missions use the angle between two celestial bodies or between a celestial body and a planetary limb to determine spacecraft position\cite{rossPulsarbasedOrbitDetermination2025}.

## Measurement Principle

The core of the sextant is double mirror reflection. The moving mirror rotates with the index arm, and the fixed mirror folds the line of sight to the other target into the telescope. When the moving mirror rotates through $\alpha$, the angle between the two lines of sight changes by $2\alpha$, so the scale is graduated at twice the rotation angle. Let the unit line-of-sight vectors from the spacecraft to two celestial bodies or limbs be $\boldsymbol{u}_1$ and $\boldsymbol{u}_2$; the measured angle satisfies

$$\cos\theta = \boldsymbol{u}_1 \cdot \boldsymbol{u}_2 .$$

Celestial body directions are provided by star catalogs and ephemerides; what changes with spacecraft position is the geometric relationship between the line-of-sight vectors, so angular observations implicitly contain position information. At sea, the fixed mirror is aimed directly at the visible sea horizon. In aerial measurements or in high-latitude sea areas where the horizon is not visible, an artificial horizon is provided by a bubble level or a gyro horizon. In space, the horizon is replaced by the limb of the Moon, Earth, or a planet; limb detection accuracy, illumination conditions, and ephemeris errors directly limit measurement accuracy\cite{topolcsikEfficientOpticalNavigation2025}.

## Use in Space Missions

The Apollo command module carried a sextant, and astronauts measured the angle between stars and the lunar limb or lunar landmarks in flight, feeding the results to the guidance computer to correct inertial navigation drift. The approach succeeded on Apollo, but full autonomous navigation was not achieved due to the onboard computer storage and manual workload limitations of the time\cite{rossPulsarbasedOrbitDetermination2025}.

Modern space missions use star trackers and optical cameras to achieve similar observations: star pattern recognition determines attitude, and angles between celestial bodies or their limbs determine position. Cislunar space is far from GNSS main-lobe coverage, and deep-space tracking and control resources are limited, so horizon-based optical navigation and angular measurements between celestial bodies have become the main candidates for autonomous navigation\cite{topolcsikEfficientOpticalNavigation2025,qiAnalysisAutonomousOrbit2023}. On cislunar transfers and libration-point orbits, measuring the angle between the Earth and lunar limbs, or between multiple visible celestial bodies, can update position and velocity in the filter\cite{ceccarelliSpacecraftLocalizationAngle2007,raymondkarimiInterplanetaryAutonomousNavigation2015,zhaoAutonomousCelestialNavigation2013}.

## Limitations and Distinctions

A sextant provides angles, and at a single epoch it constrains only the two directions perpendicular to the line of sight; range along the line of sight is weakly observable. Orbit determination from angular observations alone requires multiple celestial bodies, long arcs, or dynamical constraints; see angles-only orbit determination. Horizon references are also affected by limb irregularity, albedo variations, exposure, and attitude errors; even a small angular error at cislunar distances can be amplified into a considerable position error\cite{topolcsikEfficientOpticalNavigation2025}.

A sextant differs from a star tracker. A star tracker measures star directions in the star tracker coordinate system and is mainly used for attitude determination. A sextant measures the angle between two targets and serves positioning. A sextant is also distinct from NASA's SEXTANT mission. The latter stands for Station Explorer for X-ray Timing and Navigation Technology, an X-ray pulsar timing navigation demonstration installed on the NICER payload on the International Space Station, unrelated to optical angle measurement\cite{winternitzHighfidelityPerformanceSensitivity}.

## Related Concepts

- [Starlight Angle](/en/glossary/navigation/starlight-angle/)
- [Angles-Only Orbit Determination](/en/glossary/navigation/angles-only-orbit-determination/)
- [Autonomous Orbit Determination](/en/glossary/navigation/aod/)
