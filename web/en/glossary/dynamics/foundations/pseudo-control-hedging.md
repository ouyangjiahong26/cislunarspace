---
title: Pseudo-Control Hedging
description: When the actuator is limited, the difference between the actually achievable pseudo-control and the commanded pseudo-control corrects the reference model signal, so that the adaptive law does not treat the saturation discrepancy as an inversion error.
keywords: pseudo-control hedging, Pseudo-Control Hedging, PCH, pseudo-control protection, actuator saturation, anti-windup, adaptive control, nonlinear dynamic inversion, reference model, cislunar space
author: 天疆说
date: 2026-11-04
lastUpdated: 2026-11-05
wechatShare:
  title: Pseudo-Control Hedging
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Pseudo-Control Hedging Explained | Term Definition
  description: When the actuator is limited, the difference between the actually achievable pseudo-control and the commanded pseudo-control corrects the reference model signal, so that the adaptive law does not treat the saturation discrepancy as an inversion error.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Pseudo-Control Hedging Explained | Term Definition
  description: When the actuator is limited, the difference between the actually achievable pseudo-control and the commanded pseudo-control corrects the reference model signal, so that the adaptive law does not treat the saturation discrepancy as an inversion error.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/pseudo-control-hedging/
aliases:
  - Pseudo-Control Hedging
  - Pseudo Control Hedging
  - PCH
  - Pseudo-control Protection
related:
  - ref: dynamics/foundations/feedback-linearization
    relation: related
  - ref: dynamics/optimal-control/bang-bang-control
    relation: related
  - ref: navigation/lyapunov-optimal-feedback-guidance
    relation: related
  - ref: dynamics/foundations/single-hidden-layer-neural-network
    relation: related
---

# Pseudo-Control Hedging

## Definition

Pseudo-Control Hedging (PCH) is an actuator-limit compensation method in model reference adaptive control. It takes the difference between the pseudo-control requested by the controller and the pseudo-control the actuator can actually achieve as a hedging signal and feeds it back into the reference model, so that the reference model's response evolves according to the actual capability of the actuator. In this way the tracking error no longer contains the discrepancy caused by actuator saturation, and the adaptive element learns only the true model uncertainty instead of treating the saturation discrepancy as an inversion error to be compensated\cite{johnsonPseudoControlHedging2000,johnsonLimitedAuthorityAdaptive2003}.

Pseudo-control refers to the desired highest-order derivative given by the controller, such as the desired acceleration or desired angular acceleration in a nonlinear dynamic inversion structure. It is not the actuator command itself; the actuator command is obtained by mapping the pseudo-control through the model inverse. PCH handles the discrepancy in the pseudo-control channel, not the discrepancy in the actuator command channel.

The method was proposed by Johnson and Calise in 2000, originally for adaptive flight control of aircraft\cite{johnsonPseudoControlHedging2000}.

## Signal Flow

A conventional adaptive dynamic inversion structure has three layers. The reference model gives the desired response, the adaptive element (neural network, PID adaptive law, etc.) compensates the inversion error, and the model inverse maps the pseudo-control to an actuator command:

$$u_c = \hat{g}^{-1}(\mathbf{x},\nu)$$

where $\nu$ is the pseudo-control synthesized by the reference model and the adaptive element, and $u_c$ is the actuator command.

When the actuator is subject to amplitude or rate limits, the actual output $u_{act}$ is not equal to $u_c$. Substituting $u_{act}$ into the input dynamics model gives the actually achievable pseudo-control:

$$\nu_{act} = \hat{g}(\mathbf{x}, u_{act})$$

The hedging signal is the difference between the two:

$$\nu_h = \nu - \nu_{act}$$

A common implementation changes the reference model command from $y_c^{(r)}$ to $y_c^{(r)} - \nu_h$, and the reference model state is adjusted accordingly. When the actuator is not saturated and the input dynamics model is accurate, $\nu_{act}$ equals $\nu$ and $\nu_h$ is zero, so the structure reduces to ordinary model reference adaptive control.

The hedging signal only indicates how much of the command the actuator cannot achieve; it does not indicate how far the system is from the controllability boundary. Nor does it restore maneuvering capability lost to saturation; the system output is still limited by actuator capability.

## Difference from Anti-windup

Both address actuator saturation, but their targets differ.

| Item | Anti-windup | Pseudo-control hedging |
| :--- | :--- | :--- |
| Target | Integral state inside the controller | Command signal of the reference model |
| Problem addressed | Integrator keeps accumulating during saturation | Saturation discrepancy is misidentified as model error by the adaptive law |
| Constraints covered | Mainly amplitude saturation | Amplitude limits, rate limits, and input dynamics |
| Effect on adaptive law | Does not change the input error of the adaptive law | Changes the error reference so the adaptive law sees only true uncertainty |
| Information required | Whether the actuator is saturated | Actuator input dynamics model |
| Applicable structures | Mostly fixed-gain PID or linear controllers | Model reference adaptive control, dynamic inversion, L1 adaptive control, etc. |

Common anti-windup practices include back-calculation, clamping, and conditional integration; the goal is to prevent the integrator from accumulating during saturation a quantity that takes a long time to decay when recovery occurs. It does not change the reference signal, and the saturation discrepancy in the error channel still enters the controller.

PCH changes the error reference. The saturation discrepancy enters the reference model through the hedging signal, the reference model state moves accordingly, and the definition of the tracking error is adjusted accordingly. The error seen by the adaptive element still corresponds to the true model inversion error, so the weights do not drift due to saturation. The cost is the need for an actuator input dynamics model; when the model is inaccurate, the hedging quantity deviates.

A common misconception is treating PCH as a means to keep the actuator from saturating. Actuator saturation is a physical constraint; PCH does not eliminate it, but changes how the controller interprets saturation.

## Position in the Adaptive Control Structure

PCH lies between the reference model and the model inverse, spanning three links: the reference model, the adaptive element, and the actuator. The reference model determines the desired response, the adaptive element compensates the inversion error, and PCH keeps the evolution of the reference model consistent with the actuator's reachable set.

In nonlinear dynamic inversion, the pseudo-control is the desired acceleration. In orbit keeping and formation control, it is the desired control acceleration, mapped through the model inverse to a thrust command. Thrusters have minimum and maximum thrust, and the thrust adjustment rate is also limited; these limits all fall within the scope of PCH. For the linearization basis of dynamic inversion, see [feedback linearization](/en/glossary/dynamics/foundations/feedback-linearization/).

PCH modifies only the reference model side and does not enter the actuator. The deviation of the actuator model $\hat{g}$ from the actual input dynamics directly becomes a hedging error, so engineering implementations usually consider actuator dynamic identification and PCH design together.

## Position in Deep-Space Formation Flying

High-precision position control in deep-space formation flying relies on adaptive controllers to compensate unknown disturbances. Yang et al. analyzed this problem using a neural-network adaptive controller as a benchmark and presented a PID adaptive controller with fewer parameters; in simulation the adaptive capabilities of the two were close\cite{yangAnalysisNeuralnetworkbasedAdaptive2021}. The behavior of such controllers when thrust is limited depends on whether the error channel mixes in the discrepancy caused by actuator saturation, and PCH is a common means of separating the two\cite{johnsonLimitedAuthorityAdaptive2003}.

## Limitations

The hedging effect depends on the accuracy of the actuator input dynamics model. When the model underestimates saturation, hedging is insufficient; when it overestimates, the reference model is over-corrected.

PCH does not handle constraints outside the actuator, such as sensor delay, communication outages, and state estimation errors. These errors still enter the tracking error in the original way.

Once the hedging signal enters the reference model, it changes the closed-loop dynamics, so stability analysis must consider the reference model and the hedging loop together. Stability criteria that ignore the hedging loop cannot be applied directly.

## Related Concepts

- [Feedback Linearization](/en/glossary/dynamics/foundations/feedback-linearization/)
- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/)
- [Lyapunov Optimal Feedback Guidance](/en/glossary/navigation/lyapunov-optimal-feedback-guidance/)
- [Single-Hidden-Layer Neural Network](/en/glossary/dynamics/foundations/single-hidden-layer-neural-network/)
