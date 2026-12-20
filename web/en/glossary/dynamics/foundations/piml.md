---
title: Physics-Informed Machine Learning
description: 'A general term for methods that embed physical knowledge such as governing equations and conservation laws into machine learning training and inference. Presents soft and hard constraint approaches, the residual loss form of physics-informed neural networks (PINNs) and the two task types of forward and inverse problems, distinguishes PIML from surrogate models, purely data-driven learning, and numerical integration, and reviews three cislunar applications: short-arc angles-only initial orbit determination, uncertainty propagation, and optimal orbit transfer.'
keywords: physics-informed machine learning, PIML, physics-informed neural network, PINN, scientific machine learning, physics constraints, residual loss, soft constraint, hard constraint, surrogate model, initial orbit determination, uncertainty propagation
author: 天疆说
date: 2026-10-27
lastUpdated: 2026-12-19
wechatShare:
  title: Physics-Informed Machine Learning
  desc: A one-stop learning resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Physics-Informed Machine Learning Explained | Term Definition
  description: A paradigm that embeds physical knowledge into machine learning, including PINN residual loss forms, distinctions from surrogate models, and cislunar applications.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Physics-Informed Machine Learning Explained | Term Definition
  description: A paradigm that embeds physical knowledge into machine learning, including PINN residual loss forms, distinctions from surrogate models, and cislunar applications.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/piml/
aliases:
  - PIML
  - Physics-Informed Machine Learning
  - physics-informed machine learning
  - 物理信息学习
related:
  - ref: dynamics/optimal-control/hddp
    relation: related
  - ref: dynamics/foundations/goodings-method
    relation: related
  - ref: dynamics/foundations/single-hidden-layer-neural-network
    relation: related
  - ref: dynamics/foundations/long-short-term-memory
    relation: related
---

# Physics-Informed Machine Learning

## Definition

Physics-informed machine learning (PIML) is a general term for methods that embed physical knowledge into the training and inference of machine learning models so that the learning results satisfy known physical laws. The embedded physical knowledge can be governing equations, conservation laws, symmetries, boundary conditions, or prior constraints specific to the problem. Compared with purely data-driven learning, PIML supplements data information with physical constraints in situations with sparse observations, strong noise, or the need for extrapolation, yielding learners that do not violate basic laws. The broader umbrella term is scientific machine learning, of which PIML is a core component\cite{karniadakisPhysicsinformedMachineLearning2021}.

PIML covers two types of tasks. Forward problems speed up or replace expensive physical model solutions, for example approximating high-fidelity numerical integration with a learner. Inverse problems identify unknown parameters or unknown states of the model from observations, with equation residuals acting as a regularizer during training. The same framework can usually handle both task types, which is a characteristic of PIML relative to pure surrogate modeling\cite{karniadakisPhysicsinformedMachineLearning2021}.

According to how physical constraints enter the learner, there are two common approaches. Soft constraints add equation residuals to the loss function as penalty terms, so constraints are satisfied only approximately in the optimization sense. Hard constraints satisfy constraints exactly in the construction of the learner's solution space, for example by embedding boundary conditions into the expression of the approximate solution, so optimization proceeds only over the set that satisfies the constraints. The trade-off between the two is a trade-off between constraint satisfaction accuracy and optimization difficulty\cite{raissiPhysicsinformedNeuralNetworks2019,schiassiPhysicsinformedExtremeTheory2021}.

## Representative Implementation: Physics-Informed Neural Networks

The physics-informed neural network (PINN) is the most famous implementation of PIML\cite{raissiPhysicsinformedNeuralNetworks2019}. Let the unknown function to be found be $u(t)$, approximated by a neural network $u_\theta(t)$; the equation residual at collocation point $t_i$ is defined as

$$
r_\theta(t_i)=\left.\frac{\mathrm d u_\theta}{\mathrm dt}\right|_{t_i}-f\big(u_\theta(t_i),t_i\big),
$$

where $f$ is the known right-hand side of the dynamics. The loss function consists of a data term and a physics term

$$
\mathcal L(\theta)=\frac{1}{N_d}\sum_{j}\big\|u_\theta(t_j)-\tilde u_j\big\|^2+\lambda\,\frac{1}{N_c}\sum_{i}\big\|r_\theta(t_i)\big\|^2,
$$

where $\tilde u_j$ are the few observations, $t_j$ are the observation times, $t_i$ are the sampled collocation points, and $\lambda$ is a weight. Derivatives are computed by automatic differentiation, without constructing a discretization scheme in advance. Training does not require dense state labels; a few observation points plus residual constraints suffice to determine the network parameters. Setting unknowns in the dynamics (such as thrust, solar radiation pressure coefficients, or maneuver epochs) as trainable variables lets the same framework directly provide the solution of the inverse problem\cite{raissiPhysicsinformedNeuralNetworks2019}.

The terminology hierarchy must be kept clear. PIML is the paradigm name, broadly referring to all methods that embed physical knowledge into learning, with implementations not limited to neural networks or to the residual-loss form alone. PINN is one specific branch consisting of neural networks plus residual loss. The two terms are often used interchangeably in the literature; when reading literature, one should look at how physics enters the learner rather than only at the wording in the title.

## Conceptual Distinctions

### From Surrogate Models

A surrogate model replaces an expensive physical model with a low-cost approximation, whose training objective is to fit the model's input-output relationship; physical laws enter the learner only indirectly through training data. PIML explicitly exploits physical structure, with residuals, conservation laws, or constraint construction appearing directly in the training objective or solution space. In cislunar literature the two types of methods are often collectively called machine learning applications; the way to tell them apart is to ask: did physics only provide training data, or did it enter the loss function or solution space? Surrogate models used as optimization tools (PCE, APCE, etc.) are discussed in [Differential Dynamic Programming and Sensitivity Matrix Methods](/en/glossary/dynamics/optimal-control/hddp/).

### From Purely Data-Driven Learning

When data are abundant and the distribution covers the range of use, purely data-driven learning can achieve accuracy, and the benefit of physical constraints is limited. Problems in cislunar space often have the opposite conditions: short observation arcs, a single measurement type, strongly nonlinear dynamics, scarce data, and a relatively clear physical model. This is the direct reason PIML receives attention in orbit determination problems\cite{karniadakisPhysicsinformedMachineLearning2021}.

### From Numerical Integration

PIML does not replace numerical integrators. Long-duration, high-precision trajectory prediction is still guaranteed by numerical methods; PIML's place is rapid approximation, parameter identification, and using physical quantities as geometric priors for learning tasks. Writing the two as a replacement relationship is a misreading of the method\cite{karniadakisPhysicsinformedMachineLearning2021}.

## Applications in Cislunar Space

### Short-Arc Angles-Only Initial Orbit Determination

Optical observations of cislunar targets often provide only short arcs and pure angle information, making initial orbit determination (IOD) an ill-posed problem. The admissible region restricts candidate initial states to the region allowed by observation geometry and dynamics, providing a physical prior for the ill-posed problem. The multi-hypothesis IOD pipeline proposed by Badura et al. 2026 uses machine learning and image processing to enhance steps such as admissible region analysis, deciding solution uniqueness from derived contours, and scheduling existing IOD algorithms according to solution uniqueness\cite{baduraMultihypothesisApproachAnglesonly2026}. The paper is written as machine learning and does not use the term PIML in its abstract or title, nor does the abstract explain whether physics enters the learner's loss function or solution space; the methodological classification does not go beyond what the abstract can prove. For a comparison with the classical deterministic numerical route, see [Gooding's Method and Orbit Boundary Value Problem Numerical Solvers](/en/glossary/dynamics/foundations/goodings-method/).

### Uncertainty Propagation

Orbit uncertainty propagation under n-body dynamics requires adaptive methods that balance accuracy and computational cost. Jones 2024 proposed physics-informed domain splitting, which uses local dynamical sensitivity to redefine the stochastic input space of polynomial chaos expansion, reducing the number of cells required for adaptive splitting; it was verified on near-rectilinear halo orbit and lunar flyby examples\cite{jonesPhysicsinformedDomainSplitting2024}. Here the role of physics information is to use dynamical structure to guide the allocation of computational resources, rather than directly learning trajectories.

### Optimal Orbit Transfer

Schiassi et al. 2021 applied the physics-informed extreme theory of functional connections (X-TFC) to optimal orbit transfer problems. The expression for the approximate solution is constructed via the theory of functional connections to satisfy boundary conditions and initial conditions exactly, which is a hard-constraint route that embeds constraints into the construction of the solution space. The dynamical equation residual is minimized by regression at collocation points, thereby determining the free parameters\cite{schiassiPhysicsinformedExtremeTheory2021}.

## Related Concepts

- [Differential Dynamic Programming and Sensitivity Matrix Methods](/en/glossary/dynamics/optimal-control/hddp/)
- [Gooding's Method and Orbit Boundary Value Problem Numerical Solvers](/en/glossary/dynamics/foundations/goodings-method/)
- [Single-Hidden-Layer Neural Network](/en/glossary/dynamics/foundations/single-hidden-layer-neural-network/)
- [Long Short-Term Memory](/en/glossary/dynamics/foundations/long-short-term-memory/)
