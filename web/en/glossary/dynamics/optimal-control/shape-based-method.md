---
title: Shape-Based Method and Velocity Hodograph
description: The shape-based method uses preset analytic shape functions (exponential sinusoid, inverse polynomial, Fourier series, etc.) to approximate the geometry of low-thrust trajectories, derives the thrust profile from the shape, and reduces the infinite-dimensional optimal control problem to finite-dimensional parameter optimization. This entry systematically introduces Petropoulos's exponential sinusoid and its multi-revolution Lambert analogue (Izzo 2006), the Wall-Conway inverse polynomial, the velocity hodograph shape method, the CR3BP modified exponential sinusoid (Vellutini & Avanzini 2014), and amplitude-phase shape functions for libration-point periodic orbits; it gives the origin of the feasibility condition |k1·k2²|<1, the cost of the tangential thrust assumption, and the engineering role in global search and generating initial guesses for direct/indirect methods.
keywords: shape-based method, shape method, exponential sinusoid, inverse polynomial, velocity hodograph, Petropoulos, Wall-Conway, Vellutini, low-thrust trajectory design, low-thrust transfer, libration point orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-02
wechatShare:
  title: Shape-Based Method and Velocity Hodograph (Shape-Based Method)
  desc: Approximating low-thrust trajectories with analytic shape functions such as exponential sinusoids, inverse polynomials, and Fourier series, and deriving the thrust profile from the shape.
  image: /logo.png
og:
  title: Shape-Based Method and Velocity Hodograph Explained | Term Definition
  description: The shape-based method approximates low-thrust trajectories with analytic shape functions and derives the thrust profile from the shape. This entry covers the exponential sinusoid (Petropoulos, Izzo), inverse polynomials (Wall-Conway), the velocity hodograph, the CR3BP modified exponential sinusoid (Vellutini & Avanzini), feasibility conditions, and the tangential thrust assumption.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Shape-Based Method and Velocity Hodograph Explained | Term Definition
  description: The shape-based method approximates low-thrust trajectories with analytic shape functions and derives the thrust profile from the shape. This entry covers the exponential sinusoid (Petropoulos, Izzo), inverse polynomials (Wall-Conway), the velocity hodograph, the CR3BP modified exponential sinusoid (Vellutini & Avanzini), feasibility conditions, and the tangential thrust assumption.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/shape-based-method/
---

# Shape-Based Method and Velocity Hodograph

## Definition

The shape-based method is a class of approximate analytical design methods for low-thrust trajectories: it uses analytic functions containing a small number of undetermined parameters (shape functions) to describe the geometric shape of a transfer orbit, usually the polar radius $r(\theta)$ or the velocity vector $\boldsymbol{v}(t)$, and then uses inverse dynamics to compute the thrust acceleration $\boldsymbol{u}(t)$ and flight time from the shape. It does not solve the full optimal control problem and only reduces the infinite-dimensional trajectory optimization to finite-dimensional parameter optimization, so it is fast and convenient for global search, but the shape is limited by the chosen function family and the resulting solution is generally not truly optimal; for related discussion see Petropoulos and Longuski 2004\cite{conwaySpacecraftTrajectoryOptimization2010,vellutiniShapebasedDesignLowthrust2014,petropoulosShapeBasedAlgorithmAutomated2004}.

Engineering positioning: shape-based methods are used for initial guess generation and global pruning: quickly finding approximately feasible transfers among a large number of candidate solutions, then handing them to [direct collocation](/en/glossary/dynamics/numerical-methods/differential-correction/), [HDDP](/en/glossary/dynamics/optimal-control/hddp/) or [indirect methods](/en/glossary/dynamics/optimal-control/indirect-methods/) for accurate optimization.

## Petropoulos Exponential Sinusoid

Under the central gravity + tangential thrust assumption, Petropoulos and Longuski found in 2004 that the following exponential sinusoid

$$
r(\theta) = k_0\,\exp\!\big[k_1\sin(k_2\theta+\phi)\big]
$$

satisfies the two-dimensional equations of motion analytically when $\alpha=\gamma$ (thrust along the velocity direction). Substituting gives closed-form expressions for the angular rate and thrust acceleration

$$
\dot\theta^2 = \frac{\mu/r^3}{\tan^2\gamma + k_1 k_2^2 s + 1},\qquad a = \frac{\tan\gamma}{2\cos\gamma}\!\left[\frac{1}{\tan^2\gamma + k_1 k_2^2 s + 1} - \frac{k_2^2(1-2k_1 s)}{(\tan^2\gamma + k_1 k_2^2 s + 1)^2}\right]
$$

where $\tan\gamma=k_1 k_2\cos(k_2\theta+\phi)$ and $s=\sin(k_2\theta+\phi)$.

The feasibility condition is $|k_1 k_2^2|<1$. When $|k_1 k_2^2|\ge 1$, $\dot\theta^2$ becomes negative at some $\theta$ (the angular rate becomes imaginary), or $a$ diverges, and the shape is not flyable. This is the most important constraint of shape-based methods.

Izzo gave a multi-revolution Lambert analogue\cite{izzoLambertsProblemExponential2006}. Given $r_1, r_2, \Delta\theta$ and transfer time $t_f$, the multi-revolution Lambert problem is generalized to the exponential sinusoid: with $k_2$ fixed, a family of curves parameterized by $\gamma_1$ (initial flight path angle) passes through the two endpoints; feasibility gives a quadratic inequality in $\tan\gamma_1$, analytically bounding the feasible interval of $\gamma_1$. This is a low-thrust Lambert solver for low-thrust global optimization.

## Other Shape Function Families

Inverse polynomial (Wall & Conway). Wall and Conway proposed fifth- and sixth-order inverse polynomials $r(\theta)=1/\sum_{i} a_i\theta^i$ in 2010; with more parameters they can fit more general trajectories (including non-tangential thrust components), suitable for fixed-time problems such as rendezvous and interception, but the cost is the curse of dimensionality: grid search cost in parameter space grows with the order\cite{wallShapeBasedApproachLowThrust2009}.

Velocity hodograph method. Represents the velocity vector $\boldsymbol{v}(t)$ (rather than position) as a shape function of time or true anomaly, computes position from $\dot{\boldsymbol{r}}=\boldsymbol{v}$ and thrust from the equations of motion. Its advantages are direct velocity boundary conditions and ease of handling velocity-matching rendezvous problems; it has been used for Earth–Mars, Earth–Mercury, and asteroid/comet missions.

Forbes spiral, Lawden spiral, logarithmic spiral. Classic analytic spiral families with fewer parameters but limited expressiveness, mostly used for teaching and preliminary screening.

## CR3BP Modified Exponential Sinusoid

The classic exponential sinusoid holds only under single-central-body gravity, while lunar gravity cannot be neglected in Earth-Moon $L_1$ transfers. Vellutini & Avanzini add a term to the original exponential sinusoid that deforms along the primary-body line

$$
r(\theta) = k_0\,\exp\!\big[k_1\sin(k_2\theta+\phi) + k_3\theta\cos(k_4\theta+\phi)\big],
$$

where the amplitude of $k_3\theta\cos(k_4\theta+\phi)$ grows linearly with angular distance, causing the spiral to deform toward the Moon as it moves away from Earth. The thrust profile is re-derived under the CR3BP equations (still with the tangential thrust assumption); compared with the classic form, under the same boundary conditions the transfer time is shorter and $\Delta V$ is smaller. The method can be extended to Sun-Earth $L_1$ and $L_2$ transfers (replacing the mass ratio $\mu$ with $1-\mu$).

## Amplitude-Phase Shape Functions for Libration-Point Periodic Orbits

For low-thrust transfers between libration-point periodic orbits (Halo, Lissajous), Chinese literature constructs new shape functions in which amplitude and phase vary as polynomials, embedding the dynamical characteristics near collinear libration points (such as the [center manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/), [zero-velocity surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/) structure) into the shape parameterization; compared with general shape functions, they can express dynamically meaningful transfers with fewer parameters. The initial guesses produced by such shape methods are then refined with the [Gauss pseudospectral method](/en/glossary/dynamics/optimal-control/direct-methods/) or HDDP\cite{ZhouJingPingDongDianZhouQiGuiDaoJianXiaoTuiLiZhuanYiDeGaussWeiPuFa2020}.

## Application Points

- The tangential thrust assumption is the core simplification. Shape-based methods usually assume $\alpha=\gamma$ (thrust along the velocity direction), constraining the thrust direction in exchange for analytical solutions. When the true optimal solution contains significant radial components (such as plane changes or orbit lowering), the shape-method solution may be far from optimal.
- Feasibility checks must come first. $|k_1 k_2^2|<1$ is a necessary condition; when violated, the shape is not flyable. Similar feasibility conditions exist for other shape families.
- Most effective as an initial guess generator. Shape methods provide feasible initial guesses for direct/indirect methods after global search, which is their most useful role. Do not treat shape-method solutions as final engineering solutions.
- Grid $k_2$ for multi-revolution problems. $k_2$ controls the number of revolutions around the central body; in global optimization one often fixes $k_2$, scans the remaining parameters, then changes $k_2$ and repeats.
- Re-derive in CR3BP. Directly transferring two-body shapes to CR3BP causes distortion; one must add bicentral deformation terms as Vellutini did and re-derive the thrust profile.

## Related Concepts

- [Hodograph](/en/glossary/fundamentals/hodograph/)
- [Direct Collocation](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Differential Dynamic Programming (DDP/iLQR/HDDP)](/en/glossary/dynamics/optimal-control/hddp/)
- [Control Parametrization](/en/glossary/dynamics/foundations/control-parametrization/)
- [Gooding's Method and Lambert Solver](/en/glossary/dynamics/foundations/goodings-method/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [Invariant Manifold Tube](/en/glossary/dynamics/libration-point-orbits/flow-tube/)
