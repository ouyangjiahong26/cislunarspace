---
title: Electric Propulsion (EP)
description: A propulsion technology that uses electrical energy to accelerate propellant to produce thrust. Its specific impulse is much higher than that of chemical propulsion; the thrust magnitude is small but the efficiency is high, and it is the core propulsion scheme for long-duration cislunar transfers and deep-space exploration. Covers electric propulsion classification, the thrust acceleration equation, specific impulse and the rocket equation, comparison with impulsive thrust, cislunar electric propulsion transfer strategies, and their engineering parameters.
keywords: electric propulsion, Electric Propulsion, EP, low-thrust propulsion, Low-Thrust Propulsion, continuous low thrust, Continuous Low Thrust, solar electric propulsion, SEP, specific impulse, Specific Impulse, thrust acceleration, rocket equation, Earth-Moon transfer, combined chemical-electric transfer, low-thrust periodic orbit, LTPO
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-27
wechatShare:
  title: Electric Propulsion
  desc: 'A systematic explanation of cislunar continuous low-thrust propulsion technology: specific impulse, thrust magnitude, electric propulsion classification, and engineering parameters.'
  image: /logo.png
og:
  title: Electric Propulsion (Electric/Low-Thrust Propulsion) Explained | Term Definition
  description: A propulsion technology that uses electrical energy to accelerate propellant to produce thrust. Its specific impulse is much higher than that of chemical propulsion; the thrust magnitude is small but the efficiency is high, and it is the core propulsion scheme for long-duration cislunar transfers and deep-space exploration. Covers electric propulsion classification, the thrust acceleration equation, specific impulse and the rocket equation, comparison with impulsive thrust, cislunar electric propulsion transfer strategies, and their engineering parameters.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Electric Propulsion (Electric/Low-Thrust Propulsion) Explained | Term Definition
  description: A propulsion technology that uses electrical energy to accelerate propellant to produce thrust. Its specific impulse is much higher than that of chemical propulsion; the thrust magnitude is small but the efficiency is high, and it is the core propulsion scheme for long-duration cislunar transfers and deep-space exploration. Covers electric propulsion classification, the thrust acceleration equation, specific impulse and the rocket equation, comparison with impulsive thrust, cislunar electric propulsion transfer strategies, and their engineering parameters.
  image: /logo.png
permalink: /en/glossary/fundamentals/ep/
aliases:
  - SEP
  - Solar Electric Propulsion
  - 太阳能电推进
related:
  - ref: fundamentals/tsiolkovsky-rocket-equation
    relation: related
---

# Electric Propulsion (EP)

## Definition

Electric propulsion (EP) is a propulsion technology that uses electrical energy (usually from solar arrays or nuclear power sources) to ionize and accelerate propellant out of the spacecraft to produce thrust. Unlike chemical propulsion, which relies on chemical reactions to release energy, electric propulsion separates the energy source (power supply) and the working medium (propellant), so the specific impulse is not limited by the chemical bond energy of the propellant and can reach 2000--10000 s, much higher than the 100--400 s of chemical rockets\cite{vepaSpaceVehicleManeuvering2024}.

The cost is extremely small thrust. Typical electric propulsion engine thrust is on the order of millinewtons: NASA's Deep Space 1 mission used ion propulsion with a thrust of only 92 mN but a specific impulse of 2200 s\cite{faheyDesignStrategiesLow2024}. Chemical rocket thrust can reach hundreds of kilonewtons, but the specific impulse is only 300--400 s. This contrast reflects the fundamental trade-off between thrust and efficiency.

In the cislunar context, the two major values of electric propulsion are: (1) greatly reducing propellant consumption, so that a spacecraft of the same mass can allocate more mass to payload. (2) Although the thrust is small, it can be sustained for months, suitable for the slow energy accumulation of low-energy transfer orbits.

## Rocket Equation and Key Parameters

Regardless of propulsion type, the basic constraint of spacecraft maneuvering is given by the Tsiolkovsky rocket equation:

$$
\Delta v = c_e \ln\frac{m_0}{m_f} = I_{sp}\, g_0 \ln\frac{m_0}{m_f}
$$

where $\Delta v$ is the delta-v, $c_e$ is the effective exhaust velocity, $m_0$ and $m_f$ are the spacecraft masses before and after the maneuver, respectively, and $g_0 = 9.80665\ \mathrm{m/s^2}$ is the standard gravitational acceleration\cite{vepaSpaceVehicleManeuvering2024,valladoFundamentalsAstrodynamicsApplications2022}.

The specific impulse $I_{sp}$ is the core performance index of a propulsion system, defined as the ratio of the thrust $F$ to the propellant weight flow rate $\dot{m} g_0$:

$$
I_{sp} = \frac{F}{\dot{m} g_0} = \frac{c_e}{g_0}
$$

The unit is seconds. Typical $I_{sp}$ ranges for electric propulsion: ion thrusters 2000--10000 s, Hall-effect thrusters 1000--8000 s, field-emission electric propulsion 7000--11000 s\cite{faheyDesignStrategiesLow2024}. For comparison: chemical rockets 100--400 s.

The thrust acceleration $a_T$ is the direct input of electric propulsion orbit design:

$$
a_T = \frac{F}{m} = \frac{I_{sp}\, g_0 \, \dot{m}}{m}
$$

For a 500 kg spacecraft with 92 mN thrust, a Deep Space 1-class electric propulsion system, $a_T \approx 1.84 \times 10^{-4}\ \mathrm{m/s^2}$\cite{faheyDesignStrategiesLow2024}. This value is 3--4 orders of magnitude smaller than chemical propulsion, meaning orbit transfers take weeks to months.

Thrust magnitude and thrust bounds: practical electric propulsion engines have a maximum thrust limit $F \leq F_{\max}$, and some engines also have a minimum stable thrust $F_{\min}$; the two constitute the thrust bound. In optimal control problems, the thrust magnitude is the control variable subject to this bound, which is precisely the source of bang-bang control: the optimal solution pushes the thrust magnitude to the upper or lower bounds of the allowed range rather than to intermediate values.

## Classification of Electric Propulsion

By the physical mechanism of accelerating the propellant, electric propulsion is divided into three categories\cite{vepaSpaceVehicleManeuvering2024}:

| Type | Thrust range | $I_{sp}$ (s) | Technology status | Representative model |
|------|---------|:-----:|:-----:|------|
| Electrostatic (ion thruster) | 25--300 mN | 2000--10000 | Flight validated | NSTAR (Deep Space 1) |
| Electromagnetic (Hall effect) | 40--600 mN | 1000--8000 | Flight validated | SPT-100 (SMART-1) |
| Electrothermal (resistive heating/arc) | 100--1000 mN | 300--700 | Flight validated | MR-502 |

Solar electric propulsion (SEP) is not an independent propulsion mechanism, but refers to an electric propulsion system powered by solar arrays. SEP is suitable for inner solar system missions, with a thrust acceleration on the order of $10^{-5}g_0$. ESA's SMART-1 lunar probe (2003) and NASA's Deep Space 1 (1998) both used SEP to verify the feasibility of electric propulsion for deep-space navigation.

## Impulsive Thrust vs. Continuous Thrust

Chemical propulsion and electric propulsion correspond to two different mathematical modeling approaches in orbit design:

- Impulsive thrust: assumes thrust $F \to \infty$, burn time $\Delta t \to 0$, and impulse $F\Delta t$ finite; the orbital velocity undergoes an instantaneous step change. Suitable for chemical rockets, because the thrust is far greater than the spacecraft weight and the burn time is negligible compared with the orbital period.

- Continuous thrust: thrust is finite and applied continuously over a period; orbital changes accumulate through the time integral of the thrust acceleration. Suitable for electric propulsion, where the control is a continuous time function $u(t)$.

The equations of motion of the continuous thrust model in the two-body problem are:

$$
\ddot{\mathbf{r}} + \frac{\mu}{r^3}\mathbf{r} = \mathbf{a}_T(t)
$$

where $\Omega$ is the CR3BP effective potential. Under the CR3BP+LT model, low thrust shifts the position of the libration points (called artificial libration points) and can produce low-thrust periodic orbits (Low-Thrust Periodic Orbit, LTPO)\cite{faheyDesignStrategiesLow2024}.

$$
\ddot{x} - 2\dot{y} = \frac{\partial \Omega}{\partial x} + a_{Tx},\quad \ddot{y} + 2\dot{x} = \frac{\partial \Omega}{\partial y} + a_{Ty},\quad \ddot{z} = \frac{\partial \Omega}{\partial z} + a_{Tz}
$$

where $\Omega$ is the CR3BP effective potential. Under the CR3BP+LT model, low thrust shifts the position of the libration points (called artificial libration points) and can produce low-thrust periodic orbits (Low-Thrust Periodic Orbit, LTPO).

## Numerical Parameterization of the Continuous Thrust Model

In orbit optimization, the continuous thrust control acceleration $\mathbf{a}_T(t)$ is an infinite-dimensional time function and must be parameterized into finite-dimensional variables for numerical solution. Common parameterization methods:

- B-spline: represents the thrust profile with control coefficients at a set of knots, and interpolates via basis functions to obtain the thrust value at any time.

- Fourier series: expands thrust components into sine/cosine series, suitable for periodic orbit transfers.

- Shape method: presets the geometric shape of the trajectory (such as exponential sinusoids), back-calculates the required thrust profile, and transforms the optimal control problem into a parameter optimization problem.

These parameterization techniques transform the originally infinite-dimensional optimal control problem into a finite-dimensional nonlinear programming (NLP) problem, which is the core of direct methods (Betts 1998; Conway 2010).

## Cislunar Transfer Strategies for Electric Propulsion

Typical application modes of electric propulsion in cislunar transfers:

### Continuous Thrust Throughout

The engine stays on throughout, and the thrust direction is solved by optimal control. The advantage is that no complex on/off switching logic is required. The disadvantage is that the thrust efficiency is lower than the impulsive type, because the thrust direction in some arcs is not the most favorable for changing orbital energy.

### Thrust-Coast-Thrust (TCT)

The transfer is divided into three segments: the Earth escape segment (continuous thrust spiral climb), the coast segment (unpowered free flight crossing cislunar space), and the lunar capture segment (continuous thrust spiral descent). The coast segment uses the propellant saved to greatly reduce total consumption (Kluever and Pierson 1995).

### Combined Chemical-Electric Propulsion

First, a chemical propulsion rocket performs a high-thrust impulsive Earth-Moon injection into a ballistic coast segment, and then electric propulsion completes lunar capture and orbit circularization. The chemical segment solves the fast escape problem, and the electric propulsion segment solves the efficient braking problem, with the overall transfer time about one fifth of that of a pure electric propulsion scheme\cite{kluever1997optimal}.

### Thrust Optimization

There are two mainstream methods for low-thrust trajectory optimization:

- Indirect method: derives the first-order necessary conditions for optimality based on the Pontryagin maximum principle and transforms trajectory optimization into a two-point boundary value problem in costate variables. It guarantees the optimality of the solution, but the convergence domain is narrow and the initial guess is difficult\cite{ZhuZhengFanKongJianXiaoTuiLiGuiDaoZuiYouBangBangKongZhiDeLiangLeiYanTuoJieFaZongShu2017}.

- Direct method: discretizes state and control variables on a time grid, directly transforms the problem into a large-scale sparse NLP problem, and solves it with mature NLP solvers (such as SNOPT, IPOPT). It has good convergence but optimality is difficult to guarantee strictly\cite{bettsVeryLowthrustTrajectory2000}.

For fuel-optimal problems, the optimal thrust magnitude takes the bang-bang form (see the [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/) entry in this glossary).

## Effect of Low Thrust on CR3BP Dynamical Structure

Applying a constant low thrust changes the equilibrium point positions and orbit family structure of the CR3BP:

- Artificial libration points: thrust changes the Jacobi integral, shifting the libration points along the thrust direction.

- Low-thrust forbidden region: similar to the zero-velocity surfaces of the CR3BP, for a given low-thrust Hamiltonian value the spacecraft motion is confined within the boundary of a specific region\cite{coxTransitCapturePlanar2021}.

- Low-thrust periodic orbits (LTPO): under the low-thrust CR3BP (CR3BP-LT) framework, families of periodic orbits exist near the libration points, whose linear stability consists of a superposition of the center subspace and the saddle subspace\cite{coxTransitCapturePlanar2021}.

## Related Concepts

- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/): optimal thrust magnitude switching law, the inevitable result of fuel-optimal electric propulsion problems

- [Thrust Direction and Control (Tangential Thrust)](/en/glossary/dynamics/relative-guidance-control/tangential-thrust-control/): simplified thrust direction strategy and orbit maintenance

- [Two-Impulse Rendezvous](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/): maneuver method of the chemical propulsion impulsive model

- [Pontryagin Maximum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)

- [Co-state Variables](/en/glossary/dynamics/optimal-control/co-state-variables/)

- [Primer Vector](/en/glossary/dynamics/foundations/primer-vector/): an optimization theory tool introduced by Lawden

- [CR3BP (Circular Restricted Three-Body Problem)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)

- [Tsiolkovsky Rocket Equation](/en/glossary/fundamentals/tsiolkovsky-rocket-equation/): the basis for converting specific impulse and delta-v to propellant mass ratio

## References

- Kluever and Pierson, 1995, Optimal Earth-Moon Trajectories Using Nuclear Electric Propulsion. Early work on the TCT sequence concept.

- McGuire et al., 2018, Low Thrust Cis-lunar Transfers Using a 40 kW-class Solar Electric Propulsion Spacecraft. Engineering analysis of high-power SEP cislunar transfers.
