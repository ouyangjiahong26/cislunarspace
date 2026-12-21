---
title: Near Resonance Theorem
description: A theory that extends Liouville's theorem and Hartman's theorem to the near-resonance case, proving the existence of center manifolds and their interaction with stable and unstable manifolds.
keywords: near resonance theorem, Near Resonance Theorem, orbital dynamics, three-body problem, libration points
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Near Resonance Theorem
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Near Resonance Theorem Explained | Term Definition
  description: A theory that extends Liouville's theorem and Hartman's theorem to the near-resonance case, proving the existence of center manifolds and their interaction with stable and unstable manifolds.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Near Resonance Theorem Explained | Term Definition
  description: A theory that extends Liouville's theorem and Hartman's theorem to the near-resonance case, proving the existence of center manifolds and their interaction with stable and unstable manifolds.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/near-resonance-theorem/
---

# Near Resonance Theorem

## Definition

The near resonance theorem extends Liouville's theorem and Hartman's theorem to the near-resonance case. It proves that the center manifold still exists when the frequencies are nearly commensurable and that the interaction between the center manifold and the stable and unstable manifolds can still be characterized \cite{marchalThreebodyProblem1990}.

## Physical Mechanism and Engineering Value

Classical center manifold reduction and normalization usually require a non-resonance condition: the characteristic frequencies must not be integer multiples of one another. Near a libration point the in-plane and vertical frequencies of the linearized system vary with the Jacobi constant, and at particular energies their ratio passes through a rational value. For example, the halo family branches off the planar Lyapunov family at the 1:1 resonance, exactly where the classical arguments fail. The near resonance theorem relaxes the non-resonance condition and shows that the invariant manifold structure does not disappear abruptly when frequencies are close to commensurability. The resonant terms simply have to be retained in the normal form \cite{jorbaDynamicsCenterManifold1999}.

In engineering this justifies using center manifold reduction, Floquet modal analysis, and manifold patching near resonant energies: orbit families such as halo and axial orbits that extend from the bifurcation can still be handled with manifold-based tools for transfer design. In the resonant region, however, homoclinic or heteroclinic connections between manifolds may appear, orbits are more sensitive to initial conditions, and numerics must rely on continuation rather than local linearization.

## Related Concepts

- Asymptotic Solution
- [Perilune Database](/en/glossary/dynamics/foundations/perilune-database/)
- [Libration Point Orbit Cataloging](/en/glossary/orbits/libration-point-periodic-orbit/)
- [Floquet Modal Method](/en/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [Center Manifold & NHIM](/en/glossary/dynamics/libration-point-orbits/center-manifold/)
- [Orbital Resonance](/en/glossary/dynamics/libration-point-orbits/orbital-resonance/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Integral Invariant](/en/glossary/dynamics/numerical-methods/integral-invariant/)
