---
title: Lyapunov Stability
description: A property describing whether an equilibrium or closed orbit remains in a neighborhood under perturbations, distinguishing stability, asymptotic stability, and exponential stability. Gives quantifier definitions for four classes of stability, the positive definiteness, derivative sign, and sufficiency of Lyapunov functions and the second method, three eigenvalue cases of the linearization criterion with a zero-real-part counterexample, explains why equilibria of Hamiltonian systems cannot be asymptotically stable, and covers applications to collinear and triangular libration points, Floquet stability of periodic orbits, the Jacobi integral, and controlled systems.
keywords: Lyapunov stability, Lyapunov function, second method of Lyapunov, first method of Lyapunov, asymptotic stability, exponential stability, linearization criterion, equilibrium stability, Hamiltonian systems, stability
author: 天疆说
date: 2026-10-26
lastUpdated: 2026-11-06
wechatShare:
  title: Lyapunov Stability
  desc: One-stop learning of cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Lyapunov Stability Explained | Term Definition
  description: Criteria for whether equilibria and closed orbits remain in a neighborhood and converge under perturbations, including the second method, linearization criteria, boundaries of Hamiltonian systems, and cislunar applications.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lyapunov Stability Explained | Term Definition
  description: Criteria for whether equilibria and closed orbits remain in a neighborhood and converge under perturbations, including the second method, linearization criteria, boundaries of Hamiltonian systems, and cislunar applications.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/lyapunov-stability/
aliases:
  - Lyapunov stability
  - Lyapunov Stability
  - Liapunov stability
  - Lyapunov stable
related:
  - ref: dynamics/libration-point-orbits/lyapunov-exponent
    relation: related
  - ref: dynamics/libration-point-orbits/lagrange-stability
    relation: related
  - ref: dynamics/libration-point-orbits/kam-theory
    relation: related
  - ref: dynamics/libration-point-orbits/stability-index
    relation: related
  - ref: dynamics/libration-point-orbits/monodromy-matrix
    relation: related
  - ref: dynamics/libration-point-orbits/center-manifold
    relation: related
  - ref: dynamics/libration-point-orbits/jacobi-integral
    relation: related
  - ref: orbits/lyapunov-orbit
    relation: related
  - ref: dynamics/foundations/single-hidden-layer-neural-network
    relation: related
  - ref: dynamics/libration-point-orbits/lbmpc
    relation: related
---

# Lyapunov Stability

## Definition

Lyapunov stability is a property in the qualitative theory of ordinary differential equations concerning whether an equilibrium or closed orbit remains within a neighborhood under perturbations. Consider the autonomous system

$$
\dot{\mathbf x}=\mathbf f(\mathbf x),
$$

where $\mathbf f$ is continuously differentiable in a neighborhood of the origin. Let $\mathbf x_e$ be an equilibrium, that is, $\mathbf f(\mathbf x_e)=\mathbf 0$; by the translation $\mathbf x-\mathbf x_e$ we may assume without loss of generality that $\mathbf x_e=\mathbf 0$. Stability is always relative to some solution or invariant set and is therefore a local property; the definition involves only behavior in a neighborhood of the equilibrium and not the distribution of solutions in the global phase space \cite{LuTongXingFeiXianXingWuLiGaiLunDi2Ban2010,seydelPracticalBifurcationStability2010}.

Stable (Lyapunov stable): for every $\varepsilon>0$ there exists $\delta=\delta(\varepsilon,t_0)>0$ such that if $\|\mathbf x(t_0)\|<\delta$, then $\|\mathbf x(t)\|<\varepsilon$ for all $t\ge t_0$. The admissible initial deviation depends only on $\varepsilon$ and the initial time; this definition confines the entire perturbed trajectory to the $\varepsilon$-neighborhood of the equilibrium. For an autonomous system the vector field does not depend explicitly on time, so $\delta$ can be chosen independent of $t_0$; the equilibrium is then called uniformly stable.

Asymptotically stable: the equilibrium is stable, and there exists $\delta>0$ such that if $\|\mathbf x(t_0)\|<\delta$, then $\mathbf x(t)$ converges to the origin as $t$ tends to infinity. Stability requires only that the trajectory not leave the neighborhood; asymptotic stability further requires the trajectory eventually to return to the equilibrium. When the convergence rate is uniform in $t_0$, the equilibrium is uniformly asymptotically stable.

Exponentially stable: there exist constants $\alpha>0$, $\lambda>0$, and $\delta>0$ such that if $\|\mathbf x(t_0)\|<\delta$, then for all $t\ge t_0$

$$
\|\mathbf x(t)\|\le \alpha\|\mathbf x(t_0)\|e^{-\lambda(t-t_0)}.
$$

Exponential stability provides an explicit decay rate $\lambda$ and amplification factor $\alpha$; it implies asymptotic stability and hence stability.

Unstable: the above definition of stability fails, that is, there exists $\varepsilon>0$ such that for every $\delta>0$ one can find an initial condition with $\|\mathbf x(t_0)\|<\delta$ whose trajectory leaves the $\varepsilon$-neighborhood at some time $t\ge t_0$.

The stability of a closed orbit can be reduced via the Poincaré map to the stability of a fixed point of that map, or defined by whether the distance between a perturbed trajectory and the closed orbit remains bounded and tends to zero as time tends to infinity. The two formulations agree for hyperbolic closed orbits; for details see [Monodromy Matrix and Floquet Stability Analysis](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/) \cite{seydelPracticalBifurcationStability2010,meyerIntroductionHamiltonianDynamical2017}.

Stability, asymptotic stability, and exponential stability are three distinct levels of conclusion; state which one is used when writing. Both asymptotic stability and exponential stability require convergence, whereas stability requires only that the trajectory not leave the neighborhood, so the three are not interchangeable. Stability is a local conclusion and does not imply that all solutions of the system are bounded for all time \cite{LuTongXingFeiXianXingWuLiGaiLunDi2Ban2010}.

## Lyapunov Functions and the Second Method

The second method of Lyapunov, also called the direct method, judges stability by the sign of the derivative along trajectories of a scalar function, without solving the equations of motion. Let $D$ be a neighborhood of the origin and $V:D\to\mathbb R$ continuously differentiable with $V(\mathbf 0)=0$ and $V(\mathbf x)>0$ for $\mathbf x\ne\mathbf 0$; then $V$ is called positive definite on $D$. Positive definiteness means $V$ attains a strict minimum at the equilibrium, and it can be read as a generalized energy or a distance measure from the equilibrium \cite{LuTongXingFeiXianXingWuLiGaiLunDi2Ban2010}.

The time derivative of $V$ along system trajectories is given by the chain rule

$$
\dot V(\mathbf x)=\nabla V(\mathbf x)\cdot\mathbf f(\mathbf x),
$$

which uses only the vector field and requires no analytic expression for the trajectories. The criterion has three levels \cite{LuTongXingFeiXianXingWuLiGaiLunDi2Ban2010,seydelPracticalBifurcationStability2010}.

- If $\dot V\le 0$ on $D$, then the origin is stable. $V$ does not increase along trajectories, so trajectories are confined to the sublevel set $\{V\le V(\mathbf x(t_0))\}$ through the initial point; choosing the initial deviation sufficiently small squeezes this set into the $\varepsilon$-neighborhood.
- If $\dot V$ is negative definite on $D\setminus\{\mathbf 0\}$, that is, $\dot V<0$, then the origin is asymptotically stable. $V$ decreases strictly, so a trajectory cannot rest on any level set except at the origin.
- If there also exist $c_1,c_2,c_3>0$ such that $c_1\|\mathbf x\|^2\le V(\mathbf x)\le c_2\|\mathbf x\|^2$ and $\dot V\le -c_3\|\mathbf x\|^2$, then the origin is exponentially stable, with decay rate estimated by $c_3/(2c_2)$.

When $\dot V\le 0$ but $\dot V$ vanishes only in some directions, LaSalle's invariance principle can strengthen the conclusion. If the set $\{\dot V=0\}$ contains no entire trajectory other than the origin, then the origin is asymptotically stable. This principle treats non-increasing derivative and the inability of trajectories to rest in the zero-derivative set separately, and applies when the derivative is negative semidefinite rather than negative definite \cite{LuTongXingFeiXianXingWuLiGaiLunDi2Ban2010}.

The second method is a sufficient condition, not a necessary one. Failure to construct a Lyapunov function does not imply that the system is unstable. Conversely, converse theorems guarantee that an asymptotically stable equilibrium admits a Lyapunov function, but such theorems usually establish only existence, and an explicit construction still depends on the structure of the problem \cite{LuTongXingFeiXianXingWuLiGaiLunDi2Ban2010,seydelPracticalBifurcationStability2010}.

In mechanical systems, the energy or effective potential often serves directly as a Lyapunov function. For a conservative system the total energy is conserved along trajectories, so $\dot V=0$, which yields only stability and not asymptotic stability. This agrees with the conclusion for Hamiltonian systems in the next section \cite{meyerIntroductionHamiltonianDynamical2017}.

## Linearization Criterion and the First Method

The first method of Lyapunov, also called the indirect method, determines the local stability of a nonlinear system from the spectrum of the linearized system at the equilibrium. Let

$$
A=\left.\frac{\partial\mathbf f}{\partial\mathbf x}\right|_{\mathbf x=\mathbf 0},
$$

with linearized system $\dot{\boldsymbol\xi}=A\boldsymbol\xi$. According to the real parts of the eigenvalues of $A$, the criterion has three cases \cite{LuTongXingFeiXianXingWuLiGaiLunDi2Ban2010,seydelPracticalBifurcationStability2010}.

- All eigenvalues have negative real parts: the origin is an asymptotically stable equilibrium of the linearized system, and the nonlinear system is likewise exponentially stable and hence asymptotically stable.
- At least one eigenvalue has positive real part: the linearized system has a growing mode, and the origin is an unstable equilibrium of the nonlinear system.
- All eigenvalues have non-positive real parts and at least one has zero real part: the criterion fails. Linearization can prove neither stability nor instability, and one must return to nonlinear analysis.

The third case is not a technical detail but a genuine boundary of the criterion. A one-dimensional example suffices. The linearization of $\dot x=-x^3$ at the origin is zero, so the linearization criterion gives no conclusion, but the equation integrates directly, and the solution $x(t)=x_0/\sqrt{1+2x_0^2t}$ converges to zero for every initial condition, so the origin is asymptotically stable. The linearization of $\dot x=x^3$ is likewise zero, yet solutions with $x_0>0$ diverge in finite time, so the origin is unstable. The two systems have identical linearizations but opposite stability, so with zero real parts one cannot draw a conclusion from linearization \cite{seydelPracticalBifurcationStability2010}.

When the criterion fails, one needs center manifold reduction, normal forms, Lyapunov functions, or numerical continuation. Dynamics in the center directions are described by [Center Manifold and Normally Hyperbolic Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/center-manifold/), with higher-order terms determining stability \cite{seydelPracticalBifurcationStability2010}.

The first and second methods are complementary. The first method performs a single linear algebra step, applies to hyperbolic equilibria, and fails with zero real parts. The second method does not require hyperbolicity but requires constructing a global or local Lyapunov function. Neither requires solving the full nonlinear equations of motion \cite{LuTongXingFeiXianXingWuLiGaiLunDi2Ban2010}.

## Hamiltonian Systems and Cislunar Space

### Equilibria of Hamiltonian Systems Cannot Be Asymptotically Stable

The phase flow of a Hamiltonian system preserves phase-space volume, a property known as Liouville's theorem. Take an initial neighborhood of an equilibrium; its image under the phase flow retains the same positive volume as the initial neighborhood at all times. Asymptotic stability requires this image eventually to fall into an arbitrarily small neighborhood of the origin, whose volume can be smaller than that of the initial neighborhood — a contradiction. Therefore equilibria of Hamiltonian systems cannot be asymptotically stable, still less exponentially stable; if stable, they can only be stable in the Lyapunov sense \cite{meyerIntroductionHamiltonianDynamical2017,cellettiStabilityChaosCelestial2010}.

This conclusion delimits the scope of the concepts. Asymptotic and exponential stability appear only in dissipative or controlled systems and are not found in conservative Hamiltonian models. When discussing natural dynamics in cislunar space, stability usually means Lyapunov stability or linear stability, not convergence to an equilibrium \cite{meyerIntroductionHamiltonianDynamical2017}.

### Collinear and Triangular Libration Points

For the circular restricted three-body problem, the linearized spectrum of the collinear libration points $L_1$, $L_2$, and $L_3$ in the synodic frame contains a pair of real eigenvalues of opposite sign, corresponding to an unstable direction, so the linearization criterion directly declares them unstable. This holds for all mass parameters $0<\mu<1$ \cite{szebehelyTheoryOrbitRestricted1967}.

The linear stability of the triangular libration points $L_4$ and $L_5$ depends on the mass parameter. When $\mu$ is below the Routh critical value $\mu_R\approx 0.03852$, all linearized eigenvalues are purely imaginary and the linearized system is stable. The Earth-Moon system has $\mu\approx 0.01215$, below the critical value, so $L_4$ and $L_5$ are linearly stable \cite{szebehelyTheoryOrbitRestricted1967}.

Linear stability is not nonlinear stability. A purely imaginary spectrum indicates only neutral oscillations in the linear approximation; higher-order terms may turn neutral directions into unstable ones, especially near resonances. Nonlinear stability must be proved by higher-order normal forms, KAM theory, or a direct Lyapunov function, and cannot be inferred from the linearization criterion \cite{meyerIntroductionHamiltonianDynamical2017,cellettiStabilityChaosCelestial2010}.

### Periodic Orbits and Floquet Stability

The linear stability of a periodic orbit is determined by the spectrum of the monodromy matrix $M=\Phi(T,0)$, whose eigenvalues are called Floquet multipliers. For a general periodic-coefficient linear system, the periodic orbit is linearly stable when all multipliers have modulus no greater than 1 and the multipliers on the unit circle correspond to simple eigenvalues. The symplectic structure of Hamiltonian systems makes multipliers appear in reciprocal and conjugate groups. Linear stability requires all multipliers to lie on the unit circle, all multipliers except the two trivial multipliers identically equal to 1 along the orbital phase and Jacobi integral directions to be simple, and the unit-circle multipliers to correspond to semisimple eigenvalues without nontrivial Jordan blocks \cite{brouckeStabilityPeriodicOrbits1969,henonVerticalStabilityPeriodic1973,meyerIntroductionHamiltonianDynamical2017}.

Multipliers give the amplification or decay factor of each mode per revolution; in engineering practice they are compressed into the [Stability Index](/en/glossary/dynamics/libration-point-orbits/stability-index/) to compare family members and identify bifurcations. The stability index is a scalarization of the linearization criterion on the Poincaré map and does not involve a Lyapunov function \cite{brouckeStabilityPeriodicOrbits1969}.

In spacecraft stationkeeping, one first identifies unstable Floquet modes from the monodromy matrix, then designs feedback or selects control times for those modes; this workflow connects linear stability analysis directly to control design. Coupled orbit-attitude periodic solutions of cislunar halo orbits are evaluated and stabilized by decomposition into Floquet modes \cite{colombiFloquetModesStability2021}.

### Bounded Motion Regions from the Jacobi Integral

The circular restricted three-body problem admits the Jacobi integral

$$
C=2\Omega(\mathbf r)-v^2,
$$

where $\Omega$ is the effective potential in the synodic frame and $v$ is the speed relative to the synodic frame. $C$ is conserved along orbits; given $C$ and position, the squared speed $v^2=2\Omega-C$ must be non-negative, yielding the [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/) and the Hill regions of allowed motion \cite{szebehelyTheoryOrbitRestricted1967}.

The Jacobi integral can be used as a Lyapunov-type function with $\dot V=0$; it gives boundedness of motion but neither asymptotic stability nor the stability of a specific periodic orbit. When the Hill region is bounded, trajectories are confined to a finite region, which shows only that trajectories are bounded and cannot determine the Lyapunov stability of an equilibrium or periodic orbit. Within the energy surface for a given $C$ there may be several periodic orbits with different stabilities, so $C$ alone cannot determine the stability of a particular orbit \cite{szebehelyTheoryOrbitRestricted1967}.

### Lyapunov Functions in Controlled Systems

In controlled orbit design, the second method changes from an analysis tool into a design tool. Given the error dynamics, choose a positive definite $V$ and then design a control law making the closed-loop $\dot V$ negative definite or negative semidefinite; closed-loop stability is then guaranteed by construction. This approach does not require the system itself to be dissipative; the control term supplies the descent direction needed by the Lyapunov function \cite{stepanyantsDirectLyapunovMethod2023,perezLyapunovbasedAdaptiveFeedback2014}.

Stepanyants 2023 uses solar radiation pressure as the control means in a linear model of the restricted three-body problem to make periodic motion near the collinear libration point $L_2$ asymptotically stable without expending propellant. The control surface area is estimated from spacecraft mass, and stability is guaranteed by the direct Lyapunov method \cite{stepanyantsDirectLyapunovMethod2023}. Pérez and Bevilacqua 2014 use the Lyapunov method to design adaptive feedback for planar relative maneuvering with differential drag as the actuator, deriving the control law from the descent condition of an error function \cite{perezLyapunovbasedAdaptiveFeedback2014}.

Holt et al. 2024 apply Lyapunov controllers to low-thrust cislunar transfers from geostationary transfer orbit to lunar polar orbit. The focus of that paper is trajectory design and guidance: the Lyapunov control law generates suboptimal transfers and reinforcement learning tunes the controller; it is not a proof of Lyapunov stability. It should be cited as an example of control-law construction and trajectory design \cite{holtReinforcedLyapunovControllers2024}.

## Conceptual Distinctions

### From the Lyapunov Exponent

The [Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/lyapunov-exponent/) is the quantitative rate at which nearby trajectories separate or converge, defined as a time average. The exponent answers how fast trajectories separate, not whether perturbations remain bounded. A positive maximum exponent indicates sensitive dependence and chaos. A negative exponent indicates convergence in the average sense, but a negative finite-time exponent does not imply Lyapunov stability, because growth within a finite window and nonlinear effects may still make trajectories leave the neighborhood. Relating the asymptotic exponent to stability requires extra structure such as uniform hyperbolicity, so the sign of the exponent cannot be used directly as a stability criterion \cite{guzzoTheoryApplicationsFast2023}. Stability criteria are Lyapunov functions or the linearized spectrum, and exponential growth rates do not appear in them \cite{seydelPracticalBifurcationStability2010}.

### From Lagrange Stability

[Lagrange Stability](/en/glossary/dynamics/libration-point-orbits/lagrange-stability/) asks whether solutions are bounded for all time, a global property. Lyapunov stability asks whether a neighborhood of an equilibrium or closed orbit is maintained under perturbations, a local property. The two are independent: a system can be locally asymptotically stable without being Lagrange stable. An example is $\dot x=-x+x^2$: the origin is asymptotically stable, but solutions with $x_0>1$ diverge in finite time, so the system is not Lagrange stable \cite{marchalThreebodyProblem1990,seydelPracticalBifurcationStability2010}. Conversely, bounded chaotic motion can be Lagrange stable without satisfying the definition of Lyapunov stability \cite{cellettiStabilityChaosCelestial2010}.

### From KAM Theory and Long-Term Stability

[KAM Theory and Long-Term Stability](/en/glossary/dynamics/libration-point-orbits/kam-theory/) treats nearly integrable Hamiltonian systems: the KAM theorem gives the persistence of non-resonant invariant tori under small perturbations, and the Nekhoroshev theorem gives bounded estimates of actions over exponentially long times. Both are long-term or global conclusions for Hamiltonian systems. Lyapunov stability is a local qualitative criterion for a single equilibrium or closed orbit, requiring perturbations to remain bounded for all time. The two operate at different levels and can complement each other: KAM tori provide structural explanation for stable regions, while Lyapunov functions and the linearized spectrum provide local criteria \cite{meyerIntroductionHamiltonianDynamical2017,cellettiStabilityChaosCelestial2010}.

### From the Stability Index

The [Stability Index](/en/glossary/dynamics/libration-point-orbits/stability-index/) is a scalarization of the linear stability of a periodic orbit, compressing each pair of nontrivial Floquet multipliers of the monodromy matrix into a single real number. It belongs to the application of the linearization criterion on the Poincaré map and addresses only the linear stability of periodic orbits; it does not cover Lyapunov function criteria for equilibria and gives no nonlinear stability \cite{brouckeStabilityPeriodicOrbits1969,henonVerticalStabilityPeriodic1973}.

### From the Lyapunov Orbit Family

[Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/) is named after Lyapunov's center theorem, which guarantees the existence of planar and vertical families of periodic solutions near collinear libration points. The orbit family and stability theory share a name but have different meanings; Lyapunov orbits themselves are usually unstable, and one should not treat them as stable orbits merely because the name contains "Lyapunov" \cite{alessiLeavingMoonMeans2009}.

## Related Concepts

- [Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/lyapunov-exponent/)
- [Lagrange Stability](/en/glossary/dynamics/libration-point-orbits/lagrange-stability/)
- [KAM Theory and Long-Term Stability](/en/glossary/dynamics/libration-point-orbits/kam-theory/)
- [Stability Index](/en/glossary/dynamics/libration-point-orbits/stability-index/)
- [Monodromy Matrix and Floquet Stability Analysis](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)
- [Center Manifold & NHIM](/en/glossary/dynamics/libration-point-orbits/center-manifold/)
- [Jacobi Integral / Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Single-Hidden-Layer Neural Network](/en/glossary/dynamics/foundations/single-hidden-layer-neural-network/)
- [Lyapunov-Based Model Predictive Control](/en/glossary/dynamics/libration-point-orbits/lbmpc/)
