---
title: Propulsion Error
description: The deviation of actual thrust output from commanded thrust. Causes include thruster manufacturing tolerances, nozzle wear, and propellant supply fluctuations. In Monte Carlo simulations of orbit maintenance, propulsion error is usually modeled as a normal distribution with a magnitude of two percent of the commanded thrust. Propulsion error, together with navigation error and engine constraints, forms the practical constraints of orbit maintenance and significantly affects the maintenance success rate of near-rectilinear halo orbits.
keywords: propulsion error, Propulsion Error, navigation, positioning, tracking and control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-13
wechatShare:
  title: Propulsion Error
  desc: A one-stop resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Propulsion Error Explained | Term Definition
  description: The deviation of actual thrust output from commanded thrust. Causes include thruster manufacturing tolerances, nozzle wear, and propellant supply fluctuations. In Monte Carlo simulations of orbit maintenance, propulsion error is usually modeled as a normal distribution with a magnitude of two percent of the commanded thrust. Propulsion error, together with navigation error and engine constraints, forms the practical constraints of orbit maintenance and significantly affects the maintenance success rate of near-rectilinear halo orbits.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Propulsion Error Explained | Term Definition
  description: The deviation of actual thrust output from commanded thrust. Causes include thruster manufacturing tolerances, nozzle wear, and propellant supply fluctuations. In Monte Carlo simulations of orbit maintenance, propulsion error is usually modeled as a normal distribution with a magnitude of two percent of the commanded thrust. Propulsion error, together with navigation error and engine constraints, forms the practical constraints of orbit maintenance and significantly affects the maintenance success rate of near-rectilinear halo orbits.
  image: /logo.png
permalink: /en/glossary/navigation/propulsion-error/
---

# Propulsion Error

## Definition

The deviation of actual thrust output from commanded thrust. Causes include thruster manufacturing tolerances, nozzle wear, and propellant supply fluctuations. In Monte Carlo simulations of orbit maintenance, propulsion error is usually modeled as a normal distribution with a magnitude of two percent of the commanded thrust. Propulsion error, together with navigation error and engine constraints, forms the practical constraints of orbit maintenance and significantly affects the maintenance success rate of near-rectilinear halo orbits\cite{zhangContinuousthrustStationkeepingCislunar2022}.

## Application Value

Propulsion error provides cislunar spacecraft with autonomous positioning capability; by processing sensor measurement data it achieves precise state estimation of the target or itself, and is a key technology for rendezvous and docking and orbit maintenance.
In actual navigation systems, propulsion error directly affects positioning accuracy and convergence speed, and appropriate algorithm parameters and filtering strategies must be selected according to mission requirements.
In actual missions, propulsion error must be analyzed and verified by combining numerical simulation and analytical methods to ensure the design scheme meets mission constraints and performance specifications.

## Related Concepts

- Delayed Measurement Fusion
- Proximity Navigation
- Velocity-to-be-Gained Guidance
