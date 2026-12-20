---
title: Invariant Manifold Tube
description: The tube-shaped surface formed in phase space by the stable and unstable manifolds of periodic orbits around libration points in the circular restricted three-body problem. Trajectories inside the tube cross the libration-point neck, while trajectories outside turn back. Covers the definition, the monodromy matrix and tube-wall generation, the neck-transit criterion, planar and spatial forms, low-energy transfers and inter-system patching, and distinctions from tube structure, the Conley-McGehee tube, and the transportation tube wall.
keywords: Invariant Manifold Tube, Flow Tube, manifold tube, stable manifold tube, unstable manifold tube, libration-point neck, transit orbit, non-transit orbit, tube wall, low-energy transfer, ballistic capture, circular restricted three-body problem
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-07
wechatShare:
  title: Invariant Manifold Tube
  desc: Tube-shaped channels formed by the invariant manifolds of libration-point periodic orbits and the neck-transit mechanism.
  image: /logo.png
og:
  title: Invariant Manifold Tube Explained | Libration-Point Low-Energy Transfer Channels
  description: The tube-shaped structure formed by the stable and unstable manifolds in the circular restricted three-body problem, where trajectories inside cross the neck and trajectories outside turn back, providing the geometric basis for low-energy transfer and ballistic capture.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Invariant Manifold Tube Explained | Libration-Point Low-Energy Transfer Channels
  description: Tube-shaped channels formed by the invariant manifolds of libration-point periodic orbits and the neck-transit mechanism.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/flow-tube/
aliases:
  - Invariant Manifold Tube
  - Flow Tube
  - invariant manifold tube
  - flow tube
related:
  - ref: dynamics/libration-point-orbits/invariant-manifold
    relation: broader
  - ref: dynamics/libration-point-orbits/low-energy-transfer
    relation: related
  - ref: dynamics/libration-point-orbits/conley-mcgehee-tube
    relation: related
  - ref: dynamics/libration-point-orbits/tube-topology
    relation: related
  - ref: orbits/lyapunov-orbit
    relation: related
  - ref: orbits/halo-orbit
    relation: related
  - ref: dynamics/libration-point-orbits/cr3bp
    relation: related
  - ref: dynamics/libration-point-orbits/poincare-section
    relation: related
---

# Invariant Manifold Tube

## Definition

The invariant manifold tube, also called a flow tube, is the tube-shaped surface formed in phase space by the stable or unstable manifold of a periodic orbit around a libration point in the circular restricted three-body problem. Let the periodic orbit be $\Gamma$ and the flow map be $\phi^t$. Then the stable and unstable manifolds are

$$W^s(\Gamma)=\{x:\lim_{t\to+\infty}\mathrm{dist}(\phi^t(x),\Gamma)=0\},$$

$$W^u(\Gamma)=\{x:\lim_{t\to-\infty}\mathrm{dist}(\phi^t(x),\Gamma)=0\}.$$

Trajectories on the stable manifold approach $\Gamma$ asymptotically in forward time, and trajectories on the unstable manifold approach $\Gamma$ asymptotically in backward time. Lyapunov orbits and halo orbits near collinear libration points usually have only one stable eigen-direction and one unstable eigen-direction. Each phase of the periodic orbit corresponds to one local asymptotic trajectory; these trajectories are arranged along the phase direction, and their union appears as a tube in phase space, whose wall is the manifold itself\cite{koonLowEnergyTransfer2001,koonHeteroclinicConnectionsPeriodic2000,rossDynamicalSystemsThreebody2022}.

In the planar circular restricted three-body problem, the energy surface is three-dimensional, and the two-dimensional tube wall locally divides it into the tube interior and exterior. Trajectories inside the tube evolve along the tube and can cross the libration-point neck. Trajectories outside the tube are blocked by the zero-velocity surface near the neck and turn back in forward time\cite{conleyLowEnergyTransit1968}.

## Generation of the Tube Wall

Integrating along the periodic orbit $\Gamma$ for one period $T$ gives the monodromy matrix $M=\Phi(T,0)$. Periodic orbits near collinear libration points usually have a pair of real eigenvalues $\lambda_s<1$ and $\lambda_u=1/\lambda_s>1$, with corresponding eigenvectors $v_s$ and $v_u$, while the remaining eigenvalues lie on the unit circle\cite{szebehelyTheoryOrbitRestricted1967}. Let $x_p(\tau)$ be the state at phase $\tau$ on the orbit, and take the manifold initial condition

$$x(0)=x_p(\tau)\pm\varepsilon\Phi(\tau,0)v_{s/u},\quad 0<\varepsilon\ll1,$$

Applying a small perturbation along the stable eigen-direction and integrating backward gives a trajectory on the stable manifold tube. Applying a small perturbation along the unstable eigen-direction and integrating forward gives a trajectory on the unstable manifold tube. The sign $\pm$ gives the two branches of the tube wall\cite{howellRepresentationsInvariantManifolds2005,pontaniPolyhedralRepresentationInvariant2016}.

Repeating the above computation for discrete phases of the periodic orbit gives the complete tube wall. In practical missions, tube-wall trajectories are often used to build an interpolation database indexed by orbit phase and integration time, so transfer searches can query it quickly without integrating trajectory by trajectory\cite{pontaniPolyhedralRepresentationInvariant2016}.

## Neck Transit and the Inside/Outside Division

At a collinear libration point $L_i$, when the Jacobi constant $C$ is below the critical value $C_i$, the zero-velocity surface opens a neck near $L_i$. The Lyapunov orbit around $L_i$ is the periodic orbit forming the boundary of the neck, and its stable and unstable manifolds form the tube wall passing through the neck. On a section transverse to the flow, the intersection of the tube wall encloses a transit region. Trajectories whose initial states fall inside this region can cross from one side of the neck to the other and are called transit trajectories. Trajectories falling outside the region turn back and are called non-transit trajectories. The tube wall is therefore the separating surface between the two classes of trajectories\cite{conleyLowEnergyTransit1968,koonHeteroclinicConnectionsPeriodic2000}.

As $C$ approaches $C_i$, the neck contracts, and the cross-sectional size of the Lyapunov orbit and the tube decreases accordingly; at $C=C_i$, both the tube and the neck collapse to a point. As $C$ decreases, the neck opens, and the range of transit initial conditions expands. The stable manifold of a large-amplitude Lyapunov orbit no longer maintains a closed tube shape but unfolds into a single branch, and the division between tube interior and exterior disappears\cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}.

## Form in Planar and Spatial Problems

In the planar circular restricted three-body problem, phase space is four-dimensional and the energy surface is three-dimensional, so the stable manifold tube is a two-dimensional surface in the energy surface. The projection of the tube wall onto configuration space outlines the low-energy transfer channel, and the interior and exterior of the tube correspond to the two classes of initial conditions that can or cannot cross the neck.

In the spatial circular restricted three-body problem, phase space is six-dimensional and the energy surface is five-dimensional. There is still only one pair of hyperbolic directions; the stable and unstable manifold tubes are spanned by the phase direction of the periodic orbit and the hyperbolic eigen-directions. They are still tubes topologically, but the projection of the tube wall onto three-dimensional configuration space bends into a more complex surface. The manifold tube of a spatial halo orbit is the geometric basis for constructing inter-system transfers between the Earth-Moon system and the Sun-Earth system\cite{gomezInvariantmanifoldsSpatial3body2001,howellTransfersEarthMoon2006}.

## Engineering Applications

### Low-Energy Transfer

The core of low-energy transfer is to leave the current region along the unstable manifold tube of the departure orbit, then enter the target region along the stable manifold tube of the target orbit. The overlap of the two tube segments on a Poincaré section gives the patching point, and only a small velocity correction is needed to connect them\cite{koonLowEnergyTransfer2001,howellTransfersEarthMoon2006}.

When departing from an Earth parking orbit, the spacecraft first enters the entrance of the stable manifold tube of an Earth-Moon $L_1$ or $L_2$ Lyapunov orbit, approaches the libration point along the tube, and then leaves along the unstable manifold tube of the same orbit. Tube-wall trajectories usually do not pass directly through low Earth orbit or low lunar orbit; in practice, a small velocity increment is first used to enter the tube from the parking orbit, and at the arrival end a small maneuver or differential correction satisfies the perilune altitude and capture conditions\cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023,davisTransfersEarthMoon2013}. Koon et al. 2001 approximated the Sun-Earth-Moon spacecraft four-body system as two circular restricted three-body problems, the Sun-Earth and Earth-Moon problems, and used the invariant manifold structure of the libration points in the two systems to construct a low-energy transfer that departs from Earth and performs ballistic capture at the Moon, reproducing Hiten-class missions\cite{koonLowEnergyTransfer2001}. On the Earth-Moon side, the lunar capture segment aims at the interior region of the stable manifold tube of an Earth-Moon $L_2$ Lyapunov orbit; trajectories inside the tube can naturally enter the vicinity of the Moon without a large maneuver\cite{rossDynamicalSystemsThreebody2022,howellTransfersEarthMoon2006}.

### Inter-System Patching and the Interplanetary Superhighway

Libration-point periodic orbits in the Earth-Moon system and the Sun-Earth system each have their own manifold tubes. The overlap of the two sets of tubes on a common Poincaré section gives the patching point of an inter-system transfer. Howell and Kakoi 2006 used this to construct transfers between the Earth-Moon system and the Sun-Earth system and called such structures manifold tubes\cite{howellTransfersEarthMoon2006}. A large number of manifold tubes together with their heteroclinic and homoclinic connections constitute the interplanetary superhighway\cite{rossDynamicalSystemsThreebody2022}.

### Computation and Approximation

Numerical computation proceeds through the following steps.

1. Solve for the target periodic orbit using differential correction.
2. Numerically integrate the state transition matrix and compute the monodromy matrix and the stable and unstable eigenvectors.
3. Apply small perturbations along the eigen-directions at discrete phases of the orbit and integrate in the corresponding time direction to obtain tube-wall trajectories.
4. Use the tube-wall trajectories to build an interpolation database indexed by phase and integration time, for use in transfer searches\cite{pontaniPolyhedralRepresentationInvariant2016}.

Under a real ephemeris model, natural manifold tubes deform. In engineering practice, initial conditions are often selected near the tube wall and then differentially corrected to satisfy constraints such as perilune altitude and arrival time. The corrected trajectories take the ideal manifold as the source of initial conditions but are no longer strictly on the CR3BP manifold. Such trajectories are often called pseudo-manifolds or perturbed manifolds\cite{davisTransfersEarthMoon2013}.

## Distinction from Adjacent Concepts

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/): a broader mathematical concept referring to a set that remains invariant under the flow. The invariant manifold tube is the concrete geometric form in phase space of the stable or unstable manifold of a libration-point periodic orbit; the two are not synonyms.

- [Tube Structure](/en/glossary/dynamics/libration-point-orbits/tube-structure/): a descriptive term for tube-shaped geometry that emphasizes topological form. The invariant manifold tube emphasizes that the tube wall is formed by invariant manifolds and that tube interior and exterior correspond to transit and non-transit trajectories.

- [Conley-McGehee Tube](/en/glossary/dynamics/libration-point-orbits/conley-mcgehee-tube/): the tube proved by Conley and McGehee in the neck-transit problem, emphasizing that the tube wall separates transit from non-transit trajectories. It is the specific theorem-level form of the structure described here at the neck of a collinear libration point\cite{conleyLowEnergyTransit1968}.

- [Transportation Tube Wall](/en/glossary/dynamics/libration-point-orbits/transportation-tube-wall/): emphasizes the role of the tube wall as a two-dimensional barrier; it refers to the wall itself, not to the tube interior.

- Flow Tube: another name for this entry. Some literature uses it to refer to the flow inside the tube, while some uses it as a synonym for invariant manifold tube. This site uses invariant manifold tube as the formal title and keeps flow tube as an alias.

## Related Concepts

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Low-Energy Transfer](/en/glossary/dynamics/libration-point-orbits/low-energy-transfer/)

- [Conley-McGehee Tube](/en/glossary/dynamics/libration-point-orbits/conley-mcgehee-tube/)

- [Tube Topology](/en/glossary/dynamics/libration-point-orbits/tube-topology/)

- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)

- [Halo Orbit](/en/glossary/orbits/halo-orbit/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
