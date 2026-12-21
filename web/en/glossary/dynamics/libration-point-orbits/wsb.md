---
title: Weak Stability and Weak Stability Boundary (WSB)
description: 'The weak stability boundary (Weak Stability Boundary, WSB) is the ballistic capture region in the Earth-Moon system caused by solar gravitational perturbation: when the orbital energy of a spacecraft is near this boundary, the Sun''s periodic gravitational perturbation is sufficient to change the orbit shape without consuming propellant. Covers the original definition and algorithm of Belbruno and Miller 1993, the checking procedure for "decay of stable motion", the Hiten mission flight example, the three types of phenomena in the weak stability region (WSR) (collinear corridor, practical stability region at the triangular points, weakly stable orbit), and a comparison with invariant manifold patching theory.'
keywords: weak stability boundary, Weak Stability Boundary, WSB, ballistic capture, ballistic capture, weak stability region, WSR, weak instability, low-energy transfer, Hiten, Belbruno
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-07
wechatShare:
  title: Weak Stability and Weak Stability Boundary (WSB)
  desc: A complete exposition of the Earth-Moon ballistic capture region under solar gravitational perturbation and weak stability phenomena.
  image: /logo.png
og:
  title: Weak Stability and Weak Stability Boundary (WSB) Explained | Term Definition
  description: The weak stability boundary (Weak Stability Boundary, WSB) is the Earth-Moon ballistic capture region caused by solar gravitational perturbation. Covers Belbruno's original definition, Hiten mission validation, three types of weak stability phenomena such as WSR/weak instability/practical stability region, and a comparison with invariant manifold patching theory.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Weak Stability and Weak Stability Boundary (WSB) Explained | Term Definition
  description: 'Earth-Moon ballistic capture region under solar gravitational perturbation: from Belbruno''s definition and Hiten validation to three types of weak stability phenomena and a comparison with invariant manifolds.'
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/wsb/
related:
  - ref: dynamics/foundations/weak-capture
    relation: related
  - ref: dynamics/foundations/ballistic-escape
    relation: related
---

# Weak Stability and Weak Stability Boundary (WSB)

## Definition

The Weak Stability Boundary (WSB) is a concept proposed by Belbruno & Miller\cite{belbrunoSunperturbedEarthtomoonTransfers1993}: in the Earth-Moon-Sun four-body gravitational environment, each central body has a fuzzy transition boundary around it; when a spacecraft lies near this boundary, its stable orbiting motion (cycling) suddenly decays, and after a few revolutions it departs from the central body. The WSB lies in the balance region of gravitational perturbations: there, the gravity of the central body, the perturbation of other bodies (Earth and the Sun for the Moon), and the motion direction of the spacecraft all interact, making trajectories highly sensitive: a tiny velocity change can produce a huge orbital difference.

Specifically, the decay distance $r^*$ of stable motion for the lunar WSB ($\text{WSB}_M$) is about 0.08–2.95 times the Earth-Moon distance in different directions (about 30 thousand to 1.1 million km, depending on the motion direction and the Sun-Earth-Moon phase), while the Earth WSB ($\text{WSB}_E$) extends to about four times the Earth-Moon distance (about 1.5 million km). The definition of the WSB is procedural rather than geometric: it is constructed point by point by numerically checking the critical point at which a launch from a given radial distance and motion direction yields cycling-stable motion\cite{belbrunoCantorSetStructure2024}.

## Algorithmic Definition

Taking the lunar WSB ($\text{WSB}_M$) as an example, the consistency definition of stable motion is:

1. Select the motion direction $(\theta, \varphi, \alpha)$ (radial angle, polar angle, direction of velocity within the transverse plane) and the eccentricity $e$.
2. Launch a test particle from a given distance $r$ on the Moon-centered radial line, with an initial velocity direction orthogonal to the radial direction of position (within the half-plane $P$ perpendicular to $l$).
3. Numerically integrate the four-body equations of motion (Sun-Earth-Moon-spacecraft), and check whether the particle can complete at least two full revolutions around the Moon such that its position again crosses the reference half-plane (or if the number of revolutions is less than the minimum requirement, stable motion is judged to have failed).
4. Increase $r$ step by step and repeat the previous step. The critical distance $r^*$ is defined as the minimum distance at which stable motion decays: below $r^*$ the motion is stable cycling; above $r^*$ it departs due to solar perturbation.

Repeating this process along different $(\theta, \varphi, \alpha)$ directions yields the functional surface of $r^*$, namely the three-dimensional envelope of the WSB. Belbruno's 1993 results give $r^*$ ranges of 0.08–2.95 times the Earth-Moon distance (about 30000–1100000 km) for the lunar WSB in various directions; this region is far larger than the traditional lunar sphere of influence (about 66000 km).

## Ballistic Capture and the Hiten Mission

The application value of the WSB lies in achieving ballistic capture: when the spacecraft arrives near the Moon, it can naturally enter an elliptical lunar orbit without a large deceleration impulse. The classical method (capture $\Delta V$ determined by hyperbolic excess velocity $V_\infty$) requires a capture maneuver of several hundred m/s. WSB ballistic capture requires none of this maneuver (converting to a weakly unstable elliptical state), and only needs subsequent stabilization with a very small impulse.

In 1991, Japan's Hiten spacecraft became the world's first probe to reach the Moon using WSB ballistic capture technology. Hiten was launched in January 1990; in the original mission design its propellant was insufficient to support reaching the Moon via classical transfer. Belbruno proposed an alternative:

1. Depart from Earth orbit, fly by the Moon, and gain energy to reach the Earth WSB (about $1.5 \times 10^6$ km).
2. Perform a tiny $\Delta V$ (about 14 m/s) at the Earth WSB so that the orbit matches the ballistic capture trajectory near the lunar WSB.
3. Naturally return to the Moon along the WSB(M) trajectory, entering an elliptical lunar orbit without any additional capture maneuver.

The WSB transfer saves about 18% of the total $\Delta V$ compared with a Hohmann transfer, but the flight time is longer (about 3–4 months instead of 3 days). Hiten began its WSB transfer in April 1991 and successfully orbited the Moon on October 2, 1991, validating the feasibility of the technique\cite{parker2014low}.

## Three Types of Weak Stability Phenomena

In the cislunar literature, three types of phenomena at different scales are directly related to weak stability; they should be distinguished in order to understand them:

### 1. Collinear Weak Stability Region (WSR): Corridor Type

In Chinese literature, the weak stability region (WSR) usually refers to a corridor along the Earth-Moon line passing through the three collinear libration points $L_1, L_2, L_3$, in which a spacecraft can operate on a closed orbit with only a tiny thrust. It intersects Belbruno's WSB but is not fully equivalent: the WSR emphasizes the weak gravitational environment in the neighborhood of libration points within the CR3BP framework, while the WSB emphasizes four-body evolution under solar perturbation. Both express the common theme of weak stability: the gravitational balance experienced by the spacecraft makes motion highly sensitive to environmental changes, so that large orbital changes can be achieved with small impulses.

### 2. Practical Stability Region at the Triangular Points

The triangular libration points ($L_4, L_5$) are center-type stable in CR3BP linear analysis: all eigenvalues are purely imaginary. However, in the actual Earth-Moon system, solar gravitational perturbation introduces non-integrable perturbations, causing motion near the triangular points to exhibit weak instability: orbits are not dispersed instantaneously, but slowly drift away over long timescales (years to decades). This bounded stable region is called the practical stability region; initial offsets can reach tens of thousands of kilometers while remaining without escape for decades\cite{LiuLinDiYueXiZhongTanCeQiDingDianZaiSanJiaoPingDongDianFuJinDeWeiZhiPiaoYiJiQiKongZhiWenTi2008}, but solar perturbation in the real mechanical model severely shrinks the effective range of this region.

This contrasts with the strong exponential instability of the collinear libration points (Floquet multiplier $\lambda_u > 1$, divergence rate $\delta \approx 0.5\ \text{day}^{-1}$): the latter requires continuous active control to maintain, whereas the weak instability of the triangular points requires only a tiny correction once every few months.

### 3. Weakly Stable Orbit

A weakly stable orbit in the broad sense refers to an orbit in a dynamical system with at least one positive Lyapunov characteristic exponent: initial errors grow exponentially with time, but the growth rate is relatively small (compared with clearly diverging orbits). Typical weakly stable orbits include Halo orbits and quasi-periodic orbits near collinear libration points; Qian Yingjing et al. 2013 performed numerical analysis of these\cite{QianYingJingDiYuePingDongDianNiZhouQiGuiDaoTanCeQiZiZhuDaoHangFangFaYanJiu2013}. These orbits share the point that error divergence is unavoidable but slow (relative to the unstable mode cascade of periodic orbits), so the frequency and total cost of orbit maintenance are lower than expected.

## Comparison with Invariant Manifold Theory

The WSB theorem and invariant manifold theory are two complementary frameworks for viewing low-energy transfers. Invariant manifolds (stable/unstable manifolds), proceeding from dynamical systems theory, characterize the exact manifold structure in the neighborhood of specific periodic orbits and design transfers with patching strategies. The WSB, by contrast, proceeds from a four-body numerical game and characterizes the global region shaped by solar gravitational perturbation, without relying on the manifolds of specific periodic orbits. The two intersect: Belbruno et al.\cite{belbrunoWeakStabilityBoundary2010} pointed out that capture trajectories on the lunar WSB spatially overlap with the stable manifolds of Earth-Moon $L_1$/$L_2$ Lyapunov orbits, and the WSB can be viewed as a generalization of invariant manifolds in the four-body environment.

In engineering, the advantage of the WSB method is that it models ephemeris perturbations (lunar eccentricity, solar gravity) directly without introducing CR3BP approximations and then correcting them, making it closer to the actual operational environment.

## Key Application Points

- Ballistic capture design: WSB transfers are suitable for propellant-constrained lunar orbiters (such as the lunar capture phase of asteroid sample return). The flight time cost (months rather than days) is the main trade-off factor\cite{topputoOptimalTwoimpulseEarth2013a}.

- Exploiting weak instability: weak instability near the triangular points means long-term on-orbit operation at extremely low cost (below a few meters per second per year), suitable as a deployment region for low-cost relay communication or navigation satellites\cite{foltaSurveyEarthMoon2004}.

- Corridor crossing: the low-thrust character of the collinear WSR corridor makes it a potential corridor for small satellites to operate using natural dynamics without large-impulse orbit maintenance.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [KAM Theory and Long-Term Stability](/en/glossary/dynamics/libration-point-orbits/kam-theory/)

- [Monodromy Matrix and Floquet Stability Analysis](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)

- [Stable Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Poincaré Map](/en/glossary/dynamics/libration-point-orbits/poincare-map/)

- [Floquet Modal Method and Orbit Maintenance](/en/glossary/dynamics/libration-point-orbits/floquet-modal-method/)

- [Weak Capture](/en/glossary/dynamics/foundations/weak-capture/)

- [Ballistic Escape](/en/glossary/dynamics/foundations/ballistic-escape/)
