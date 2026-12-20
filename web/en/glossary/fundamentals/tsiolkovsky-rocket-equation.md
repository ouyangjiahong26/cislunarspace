---
title: Tsiolkovsky Rocket Equation
description: The logarithmic relation between spacecraft delta-v and the initial-to-final mass ratio and exhaust velocity in the absence of external forces, forming the basis of propellant mass budgeting and launch capability assessment. Covers the derivation for a variable-mass system, conversion with specific impulse and effective exhaust velocity, the exponential sensitivity of mass ratio, staging combinations for multistage rockets, and the differences from the ideal assumptions due to gravity and drag losses.
keywords: Tsiolkovsky rocket equation, Tsiolkovsky Rocket Equation, rocket equation, ideal rocket equation, mass ratio, exhaust velocity, effective exhaust velocity, specific impulse, delta-v, propellant mass fraction, staged rocket, variable-mass system, Earth-Moon transfer
aliases:
  - Tsiolkovsky rocket equation
  - rocket equation
  - Tsiolkovsky formula
  - ideal rocket equation
author: 天疆说
date: 2026-11-22
lastUpdated: 2026-11-22
wechatShare:
  title: Tsiolkovsky Rocket Equation
  desc: The logarithmic relation between delta-v and mass ratio, the basis of propellant mass budgeting.
  image: /logo.png
og:
  title: Tsiolkovsky Rocket Equation Explained | Term Definition
  description: The logarithmic relation between delta-v and the initial-to-final mass ratio and exhaust velocity without external forces, covering the derivation, specific impulse conversion, staged rockets, and deviations from the ideal assumptions.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Tsiolkovsky Rocket Equation Explained | Term Definition
  description: The logarithmic relation between delta-v and the initial-to-final mass ratio and exhaust velocity without external forces, covering the derivation, specific impulse conversion, and staged rockets.
  image: /logo.png
permalink: /en/glossary/fundamentals/tsiolkovsky-rocket-equation/
related:
  - ref: fundamentals/delta-v
    relation: related
  - ref: fundamentals/delta-v-budget
    relation: related
  - ref: fundamentals/ep
    relation: related
  - ref: fundamentals/vsi
    relation: related
  - ref: dynamics/foundations/mass-consumption-rate
    relation: related
  - ref: dynamics/optimal-control/fuel-optimal
    relation: related
---

# Tsiolkovsky Rocket Equation

## Definition

The Tsiolkovsky rocket equation gives the relation between delta-v and the initial-to-final mass ratio for a spacecraft expelling propellant at constant exhaust velocity with no external forces:

$$
\Delta v = c_e \ln\frac{m_0}{m_f} = I_{sp}\, g_0 \ln\frac{m_0}{m_f}
$$

where $\Delta v$ is the delta-v, $c_e$ is the effective exhaust velocity, $I_{sp}$ is the specific impulse, $g_0 = 9.80665\ \mathrm{m/s^2}$ is the standard gravitational acceleration, and $m_0$ and $m_f$ are the spacecraft masses before and after the maneuver, respectively\cite{valladoFundamentalsAstrodynamicsApplications2022}. The equation is derived from momentum conservation of a variable-mass system. Named after Tsiolkovsky, it is the common basis for propellant mass budgeting, launch capability assessment, and propulsion scheme comparison\cite{curtisOrbitalMechanicsEngineering2008}.

## Derivation

In the one-dimensional case, take the spacecraft and the expelled propellant as the system. Let the spacecraft mass be $m$ and its velocity be $v$, with exhaust velocity $c_e$ relative to the spacecraft in the direction opposite to the motion. During time $dt$, the spacecraft mass changes by $dm<0$, and the expelled propellant mass is $-dm$. Neglecting external forces, momentum conservation gives

$$
m\,dv = -c_e\,dm.
$$

Separating variables and integrating from initial mass $m_0$ and initial velocity $v_0$ to final mass $m_f$ and final velocity $v_f$:

$$
\Delta v = v_f - v_0 = c_e \ln\frac{m_0}{m_f}.
$$

The derivation and the equivalent variable-mass system formulation can be found in the textbooks by Curtis and Vallado\cite{curtisOrbitalMechanicsEngineering2008,valladoFundamentalsAstrodynamicsApplications2022}.

## Parameter Meaning and Mass Ratio

Define the mass ratio $R = m_0/m_f$. Inverting the equation gives

$$
R = e^{\Delta v/c_e}.
$$

The mass ratio is exponentially sensitive to delta-v: for each additional exhaust velocity of $\Delta v$, the mass ratio is multiplied by $e$. Taking chemical propulsion with $I_{sp} = 300\ \mathrm{s}$ as an example, $c_e \approx 2.94\ \mathrm{km/s}$, and a delta-v of 3 km/s requires a mass ratio of about 2.77, meaning propellant accounts for 64% of the mass before the maneuver. If the same 3 km/s is delivered by electric propulsion with $I_{sp} = 3000\ \mathrm{s}$, then $c_e \approx 29.4\ \mathrm{km/s}$, and the mass ratio is only about 1.11\cite{vepaSpaceVehicleManeuvering2024}.

In terms of the propellant mass fraction $\zeta = 1 - m_f/m_0$, the equation is

$$
\Delta v = -c_e \ln(1-\zeta).
$$

This form shows that the propellant mass fraction increases monotonically with delta-v and approaches 1 asymptotically, while the increment in mass fraction per unit delta-v, $d\zeta/d\Delta v = (1-\zeta)/c_e$, decreases as $\zeta$ increases. The mass ratio $R = m_0/m_f$, on the other hand, grows as $e^{\Delta v/c_e}$. The remaining structural mass and payload mass form an incompressible lower bound on the final mass, so in engineering practice the structural coefficient and engine performance limits are encountered first.

## Conversion with Specific Impulse and Exhaust Velocity

The relation between effective exhaust velocity and specific impulse is $c_e = I_{sp}\, g_0$. When specific impulse is given in seconds, the conversion depends on the standard gravitational acceleration $g_0$; when exhaust velocity is given in meters per second, the corresponding specific impulse value is $c_e/g_0$\cite{vepaSpaceVehicleManeuvering2024}. Specific impulse is commonly used in engineering comparisons because it corresponds directly to the propellant combination and engine type, while the equation itself requires only $c_e$.

The exhaust velocity of a solid rocket varies with chamber pressure and ambient pressure, and liquid engines give different specific impulses in vacuum and at sea level; these differences are approximated by an equivalent constant $c_e$. Engines whose exhaust velocity varies with time cannot use the logarithmic form directly and require integration as $\Delta v = \int c_e\,(-dm/m)$, which reduces to the logarithmic form when specific impulse is constant, as is the case for variable-specific-impulse engines\cite{vepaSpaceVehicleManeuvering2024}.

## Applicability Conditions and Deviations

The equation rests on three assumptions: constant exhaust velocity, zero external force, and thrust aligned with the velocity direction\cite{curtisOrbitalMechanicsEngineering2008}. In real missions, gravity and aerodynamic drag act continuously during the thrusting phase, so the delta-v obtained from the same amount of propellant is less than the ideal value. The differences are called gravity loss and drag loss, respectively, and must be listed separately in the delta-v budget\cite{valladoFundamentalsAstrodynamicsApplications2022}.

Thrust magnitude and burn duration do not enter the ideal equation. The same delta-v can be achieved with high thrust over a short time or low thrust over a long time. The difference appears in the loss terms and transfer time; low-thrust transfers take weeks or months\cite{vepaSpaceVehicleManeuvering2024}.

## Staged Rockets

The mass ratio of a single stage is limited by the structural coefficient. In engineering, launch vehicles are divided into stages, with empty shells discarded stage by stage to reduce the initial mass of subsequent stages. Applying the rocket equation to stage $k$ separately, the total delta-v is the sum over stages:

$$
\Delta v_{\text{total}} = \sum_{k} c_{e,k} \ln\frac{m_{0,k}}{m_{f,k}},
$$

where $m_{0,k}$ and $m_{f,k}$ are the masses of that stage at ignition and burnout, including all payloads above it. The mass of interstage structures and separation mechanisms is counted in the structural coefficient of the corresponding stage. Interstage jettison makes the initial mass of a subsequent stage lower than the burnout mass of the preceding stage\cite{curtisOrbitalMechanicsEngineering2008}.

## Use in Cislunar Missions

In mission design, the rocket equation converts the delta-v budget into propellant mass. Given the delta-v of each flight phase and the engine specific impulse, solving for the mass ratio phase by phase yields the takeoff mass, propellant loading, or deliverable payload\cite{valladoFundamentalsAstrodynamicsApplications2022}. The magnitude of cislunar transfer delta-v determines the choice of propulsion: chemical propulsion has specific impulse on the order of hundreds of seconds and a large mass ratio, suitable for high-thrust, short-duration near-Earth departure and lunar orbit insertion. Electric propulsion can reach specific impulses of thousands of seconds, with a very small propellant mass fraction for the same delta-v, at the cost of thrust in the millinewton to newton range and transfer times of several weeks to months\cite{vepaSpaceVehicleManeuvering2024}.

In optimal control problems, the rocket equation enters the equations of state in the form of a mass variation equation. The relation between mass consumption rate and specific impulse gives the propellant flow rate corresponding to the thrust magnitude, and fuel-optimal control solves for the thrust direction and switching sequence with terminal mass maximization as the objective\cite{conwaySpacecraftTrajectoryOptimization2010}.

Reusable launch and on-orbit refueling change the initial mass and the resuppliable propellant amount in the equation, not the equation itself. Gargioni et al. (2019) studied a mission concept departing from the Lunar Orbital Platform-Gateway and capturing multiple near-Earth asteroids with reusable spacecraft, treating reusable launch and on-orbit refueling as means to reduce mission cost\cite{gargioniMultipleAsteroidRetrieval2019}. The cost improvement of such concepts comes from vehicle reuse and propellant resupply; the conversion relation between delta-v and mass is unchanged.

## Related Concepts

- [Delta-v](/en/glossary/fundamentals/delta-v/): total maneuver requirement of each mission phase
- [Delta-V Budget](/en/glossary/fundamentals/delta-v-budget/): delta-v summarized by flight phase
- [Electric Propulsion](/en/glossary/fundamentals/ep/): high specific impulse, low thrust propulsion
- [Variable-specific-impulse engine](/en/glossary/fundamentals/vsi/): electric propulsion engine with adjustable exhaust velocity
- [Mass Consumption Rate](/en/glossary/dynamics/foundations/mass-consumption-rate/): propellant consumption coefficient in the mass variation equation
- [Fuel-optimal Control](/en/glossary/dynamics/optimal-control/fuel-optimal/): optimal control with terminal mass maximization as the objective

## References

- Conway B A. Spacecraft Trajectory Optimization. Cambridge: Cambridge University Press, 2010.
- Curtis H D. Orbital Mechanics for Engineering Students. Amsterdam: Elsevier Butterworth Heinemann, 2008.
- Gargioni G, Alexandre D, Peterson M, Schroeder K. Multiple Asteroid Retrieval Mission from Lunar Orbital Platform-Gateway Using Reusable Spacecrafts. 2019 IEEE Aerospace Conference, Big Sky, 2019.
- Vallado D A. Fundamentals of Astrodynamics and Applications. 5th ed. Torrance: Microcosm Press, 2022.
- Vepa R. Space Vehicle Maneuvering, Propulsion, Dynamics and Control: A Textbook for Engineers. Cham: Springer Nature, 2024.
