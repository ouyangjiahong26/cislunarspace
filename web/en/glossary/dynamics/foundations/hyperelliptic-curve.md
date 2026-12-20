---
title: Hyperelliptic Curve
description: A nonsingular algebraic curve of genus greater than 1, used in low-thrust optimal orbit control and Hamiltonian system averaging integrals to accurately represent costate evolution.
keywords: hyperelliptic curve, Hyperelliptic Curve, dynamics, optimal control, averaging method
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Hyperelliptic Curve
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/hyperelliptic-curve/
---

# Hyperelliptic Curve

## Definition

A hyperelliptic curve is a class of nonsingular algebraic curves in algebraic geometry of the form $y^2 = f(x)$, where $f(x)$ is a polynomial of degree greater than 4 with no repeated roots. Its genus satisfies $g = \lfloor(n-1)/2\rfloor \ge 2$ ($n$ is the degree of the polynomial), and it is a strict generalization of elliptic curves to higher-dimensional integral cases\cite{arnoldMathematicalMethodsClassical1989}.

## Physical Mechanism and Engineering Value

In the analysis of Hamiltonian dynamics for low-thrust optimal orbit transfers of spacecraft, the costate equations and energy integrals derived from Pontryagin's Maximum Principle, after secular averaging, often require analytical integration of fast variables along the unperturbed orbit\cite{Caillau2012}.

When the target orbit is circular or has a specific non-zero inclination, the momentum integral in the polar angle direction degenerates from or rises to a genus-2 hyperelliptic curve integral from the classical elliptic integral (Genus 1). The algebraic structure of the hyperelliptic curve determines the multi-frequency characteristics of periodic oscillations of the optimal control costates along the orbit and the distribution of extremal singular points.

In engineering applications, analytically identifying the branch points and Riemann surface structure of hyperelliptic curves provides a rigorous analytical expansion basis for low-thrust cislunar transfer trajectory optimization and long-term orbital perturbation evolution, avoiding numerical divergence and step-accumulation errors over long integration histories.

## Related Concepts

- [Averaging Method](/en/glossary/dynamics/foundations/averaging-method/)
- [Hamiltonian System](/en/glossary/dynamics/foundations/conservative-system/)
- [Optimal Control](/en/glossary/fundamentals/mact/)
- [State Jacobian Matrix](/en/glossary/dynamics/libration-point-orbits/state-jacobian-matrix/)
