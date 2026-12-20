---
title: Single-Hidden-Layer Neural Network
description: A feedforward neural network with only one hidden layer. The hidden layer applies a nonlinear activation to an affine combination of the inputs, and the output layer performs a linear combination. It is a typical structure of the universal approximation theorem and is also commonly used in adaptive control to adjust weights online under a Lyapunov law.
keywords: single-hidden-layer neural network, SHLNN, feedforward neural network, universal approximation theorem, adaptive control, deep-space formation flying
author: 天疆说
date: 2026-11-05
lastUpdated: 2026-12-19
wechatShare:
  title: Single-Hidden-Layer Neural Network
  desc: Structure of a single-hidden-layer feedforward network, the universal approximation theorem, Lyapunov online weight update, and deep-space formation control usage.
  image: /logo.png
og:
  title: Single-Hidden-Layer Neural Network Explained | Term Definition
  description: A feedforward network with only one hidden layer, covering its structure, the universal approximation theorem, online weight update, and usage in deep-space formation control.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Single-Hidden-Layer Neural Network Explained | Term Definition
  description: A feedforward network with only one hidden layer, covering its structure, the universal approximation theorem, online weight update, and usage in deep-space formation control.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/single-hidden-layer-neural-network/
aliases:
  - SHLNN
  - single-hidden-layer neural network
  - single-hidden-layer neural network (SHLNN)
  - Single-Hidden-Layer Neural Network
  - single hidden layer neural network
  - Single-Hidden-Layer Feedforward Neural Network
  - Single-Hidden-Layer Network
related:
  - ref: dynamics/foundations/piml
    relation: related
  - ref: dynamics/foundations/pseudo-control-hedging
    relation: related
  - ref: dynamics/libration-point-orbits/lyapunov-stability
    relation: related
  - ref: dynamics/foundations/long-short-term-memory
    relation: related
---

# Single-Hidden-Layer Neural Network

## Definition

A single-hidden-layer neural network (SHLNN) is a feedforward neural network with only one hidden layer\cite{yangAnalysisNeuralnetworkbasedAdaptive2021}. The input layer only receives the input vector and performs no computation; the hidden layer applies an element-wise nonlinear activation to an affine combination of the inputs; the output layer performs one more linear combination of the hidden-layer outputs. Layers are counted as weighted layers, so an SHLNN has two weight matrices, connecting the input to the hidden layer and the hidden layer to the output layer respectively.

Let the input be $\mathbf{x}\in\mathbb{R}^n$, the hidden layer have $p$ neurons, and the output be $\mathbf{y}\in\mathbb{R}^m$. Then

$$
\mathbf{y}=\mathbf{W}_2\,\sigma\!\left(\mathbf{W}_1\mathbf{x}+\mathbf{b}_1\right)+\mathbf{b}_2,
$$

where $\mathbf{W}_1\in\mathbb{R}^{p\times n}$ and $\mathbf{b}_1\in\mathbb{R}^{p}$ are the weights and biases from input to hidden layer, $\mathbf{W}_2\in\mathbb{R}^{m\times p}$ and $\mathbf{b}_2\in\mathbb{R}^{m}$ are the weights and biases from hidden layer to output layer, and $\sigma$ is an element-wise activation function, commonly Sigmoid, hyperbolic tangent, or ReLU. There are $pn+p+mp+m$ trainable parameters in total.

The hidden-layer width $p$ is the main capacity parameter of this class of networks. A larger $p$ allows the network to represent more complex functions, but the number of parameters grows linearly with $p$, and the variance of weight estimation and the computational cost increase accordingly.

## Relationship to General Feedforward Networks

A feedforward neural network refers to a network in which information propagates in one direction from input to output without feedback connections, with any number of hidden layers. An SHLNN is the simplest form with a hidden-layer count equal to 1, also called a shallow network. Feedforward networks with two or more hidden layers are usually called multilayer networks or deep networks.

The number of layers does not change the basic components of the feedforward structure; what changes is the representation. An SHLNN has few compositions, and its single hidden-layer units directly form a set of basis functions whose output is a linear combination of these basis functions. Multilayer networks combine low-level features layer by layer, and the same function may be represented with fewer parameters. This difference in representation efficiency does not change the upper limit of approximation capability; it only affects the width and sample size needed to reach a given accuracy.

## Universal Approximation Theorem

The universal approximation theorem gives the approximation capability of SHLNNs. Let $f$ be a continuous function on a compact set $K\subset\mathbb{R}^n$ and $\sigma$ a nonconstant, bounded, continuous sigmoidal activation function. Then for any $\varepsilon>0$, there exists a finite-width single-hidden-layer network such that

$$
\sup_{\mathbf{x}\in K}\left\|f(\mathbf{x})-\mathbf{y}(\mathbf{x})\right\|<\varepsilon.
$$

The single-hidden-layer result for sigmoidal activation functions was given by Cybenko\cite{cybenkoApproximationSuperpositionsSigmoidal1989}; more general feedforward network approximation results are given by Hornik et al.\cite{hornikMultilayerFeedforwardNetworks1989}. This theorem shows that depth is not a necessary condition for approximating continuous functions. One hidden layer, as long as it is wide enough, can uniformly approximate continuous functions on a compact set to arbitrary accuracy.

The theorem is an existence result; when reading the literature, distinguish what it guarantees from what it does not.

- It guarantees that there exists a set of weights making the error arbitrarily small; it does not give an upper bound on the width $p$, nor does it say how many samples are needed. The practically acceptable width depends on the smoothness of the function and the accuracy requirement.
- It does not guarantee that gradient descent or any training algorithm can reach that set of weights. Nonconvex optimization, local minima, and initialization all affect the result.
- It constrains only approximation error on a compact set. When inputs fall outside the training distribution, the network output has no guarantee, and extrapolation capability must be evaluated separately.

## Online Weight Update and Lyapunov Argument

A typical use of SHLNNs in adaptive control is as a compensation term in the controller. The nominal controller tracks the nominal trajectory, the network approximates unknown nonlinearities or unmodeled disturbances in the model, and the control law is written as the nominal term plus the network output. The weights are not trained offline; they are adjusted by an adaptive law during closed-loop operation. The reason is that deep-space missions have limited prior data, and networks trained offline are not necessarily stable under real disturbances\cite{polycarpouStableAdaptiveNeural1996,yangAnalysisNeuralnetworkbasedAdaptive2021}.

A common design fixes the first-layer weights $\mathbf{W}_1$ and adjusts only the output weights online. In this case the network output is linear in the tunable parameters. Let the hidden-layer regression vector be $\boldsymbol{\phi}(\mathbf{x})=\sigma(\mathbf{W}_1\mathbf{x}+\mathbf{b}_1)$, and denote the estimate of the output weights $\mathbf{W}_2^\top$ by $\hat{\mathbf{W}}\in\mathbb{R}^{p\times m}$; the network compensation is written as $\hat{\mathbf{W}}^\top\boldsymbol{\phi}(\mathbf{x})$. Let the true weights be $\mathbf{W}^*=\mathbf{W}_2^\top$ and the weight error be $\tilde{\mathbf{W}}=\mathbf{W}^*-\hat{\mathbf{W}}$; then the closed-loop dynamics of the tracking error $\mathbf{e}$ can be written as

$$
\dot{\mathbf{e}}=\mathbf{A}\mathbf{e}+\mathbf{B}\left[\tilde{\mathbf{W}}^\top\boldsymbol{\phi}(\mathbf{x})+\mathbf{d}\right],
$$

where $\mathbf{A}$ is the nominal closed-loop system matrix, $\mathbf{B}$ is the input matrix, and $\mathbf{d}$ is the sum of network approximation residual and external disturbances. $\mathbf{A}$ satisfies the Lyapunov equation $\mathbf{A}^\top\mathbf{P}+\mathbf{P}\mathbf{A}=-\mathbf{Q}$, with $\mathbf{P}$ and $\mathbf{Q}$ positive definite. Take the update law

$$
\dot{\hat{\mathbf{W}}}=\boldsymbol{\Gamma}\,\boldsymbol{\phi}(\mathbf{x})\,\mathbf{e}^\top\mathbf{P}\mathbf{B},
$$

where $\boldsymbol{\Gamma}$ is a positive definite learning-rate matrix. Take the Lyapunov function

$$
V=\mathbf{e}^\top\mathbf{P}\mathbf{e}+\operatorname{tr}\!\left(\tilde{\mathbf{W}}^\top\boldsymbol{\Gamma}^{-1}\tilde{\mathbf{W}}\right),
$$

Differentiating along the closed-loop trajectory, the cross terms between the weight error term and the tracking error term cancel, giving

$$
\dot V=-\mathbf{e}^\top\mathbf{Q}\mathbf{e}+2\mathbf{e}^\top\mathbf{P}\mathbf{B}\mathbf{d}.
$$

When the residual $\mathbf{d}$ is zero, $\dot V\le 0$, errors and weights are bounded; this is the stability argument commonly used in adaptive neural network control\cite{polycarpouStableAdaptiveNeural1996}. When $\mathbf{d}$ is bounded, $\dot V$ is negative in the region where the error is sufficiently large, and the tracking error is ultimately bounded. The unmodified update law does not guarantee bounded weights; engineering implementations usually add projection, leakage, or $\sigma$-modification to limit parameter drift. Achieving weight convergence to the true values also requires the regression vector to satisfy the persistent excitation condition; the above Lyapunov function alone guarantees only bounded error.

If both layers of weights are adjusted, the network output is no longer linear in the parameters, and the stability argument must switch to adaptive laws with nonlinear parameterization, with higher design difficulty and conservatism.

## Usage in Deep-Space Formation Flying

Yang et al. use a single-hidden-layer neural network adaptive controller as a baseline for deep-space formation flying to study high-precision position control. The relative positions of a deep-space formation are affected by unknown disturbances, and the controller uses the network to compensate for these disturbances. The network weights of such controllers are usually updated online within a Lyapunov framework and do not rely on offline training\cite{polycarpouStableAdaptiveNeural1996,yangAnalysisNeuralnetworkbasedAdaptive2021}.

The paper further adapts the controller to the dynamical environment of deep-space formation flying and presents a proportional-integral-derivative adaptive controller. Compared with the neural network baseline, the PID adaptive controller has a simpler structure and fewer parameters, avoiding the long-standing parameter tuning difficulty of neural network adaptive controllers. In simulation the adaptive capabilities of the two controllers are close, suggesting that on such problems the main role of the network is not to provide complex function approximation capability but to provide compensable degrees of freedom that can be adjusted online\cite{yangAnalysisNeuralnetworkbasedAdaptive2021}.

The lesson of this result for choosing SHLNNs is that network capacity should match the uncertainty of the mission. Blindly adding hidden units increases the tuning burden, and the benefit does not necessarily show up in tracking accuracy. Under actuator saturation, the compensation term may also treat the saturation deficit as model error and needs to be used together with anti-windup means; see [Pseudo-Control Hedging](/en/glossary/dynamics/foundations/pseudo-control-hedging/).

## Distinction from Related Concepts

### Versus Physics-Informed Neural Networks

A physics-informed neural network (PINN) adds equation residuals to the loss function so that the network satisfies physical constraints during training; it is one implementation of physics-informed machine learning\cite{raissiPhysicsinformedNeuralNetworks2019}. SHLNN describes network structure, while PINN describes the training objective; the two are orthogonal classification dimensions. A PINN can be implemented with a single-hidden-layer network, and an SHLNN can also be trained on data alone. To judge which class a piece of work belongs to, look at whether it places physical information in the structure or the objective. For a broader paradigm, see [Physics-Informed Machine Learning](/en/glossary/dynamics/foundations/piml/).

### Versus Offline Supervised Learning

Offline supervised learning first collects input-output samples, fixes the weights after training, and performs only forward computation at deployment. An SHLNN in adaptive control is a dynamical system whose weights vary continuously with the closed-loop error, and the network participates in the stability analysis together with the controller. Conflating the two ignores the stability conditions and persistent excitation requirements introduced by the adaptive law.

### Versus Deep Networks

Deep networks trade multiple nonlinear transformations for representation efficiency and are suitable for extracting features from high-dimensional raw data. An SHLNN's hidden layer acts directly on manually selected input features and is suitable for control problems with low state dimension and physically clear quantities. Inputs such as relative states and control accelerations of deep-space formations are not high-dimensional; a single-hidden-layer structure is often sufficient, and the benefit of added depth is limited while onboard computation and parameter tuning burdens increase.

## Limitations

- Width determines capacity, but there is no closed-form formula for the optimal width. In engineering it is usually chosen empirically and then tested by simulation or Monte Carlo.
- The universal approximation theorem guarantees only existence on a compact set. When the real trajectory deviates from the training or operating region, the network output may rapidly become distorted.
- The stability of the online update law depends on assumptions such as bounded residual and bounded regression vector. Actuator saturation, measurement interruptions, and limited thrust violate these assumptions and must be handled separately.
- Bounded weights do not equal tracking error converging to zero. When persistent excitation is insufficient, weights may drift to non-true values even though the tracking error remains bounded.

## Related Concepts

- [Physics-Informed Machine Learning](/en/glossary/dynamics/foundations/piml/)
- [Pseudo-Control Hedging](/en/glossary/dynamics/foundations/pseudo-control-hedging/)
- [Lyapunov Stability](/en/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [Long Short-Term Memory](/en/glossary/dynamics/foundations/long-short-term-memory/)
