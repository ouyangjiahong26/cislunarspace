---
title: Long Short-Term Memory (LSTM)
description: A recurrent neural network with input gates, forget gates, output gates, and memory cells. The gates control the writing, retention, and output of information, allowing errors to propagate directly along the memory cell and alleviating the vanishing gradient problem in long-sequence training; in cislunar space it is used for tasks such as variable-length angles-only classification of libration-point orbit families.
keywords: LSTM, long short-term memory, LSTM neural network, recurrent neural network, gated recurrent unit, vanishing gradient, memory cell, input gate, forget gate, output gate, libration-point orbit family classification, initial orbit determination
author: 天疆说
date: 2026-12-19
lastUpdated: 2026-12-19
wechatShare:
  title: Long Short-Term Memory (LSTM)
  desc: A recurrent neural network with gates and memory cells, covering update formulas, the vanishing gradient mechanism, comparison with recurrent neural networks and gated recurrent units, and libration-point orbit family classification applications.
  image: /logo.png
og:
  title: Long Short-Term Memory Explained | Term Definition
  description: A recurrent neural network with input gates, forget gates, output gates, and memory cells, covering gated update formulas, the vanishing gradient mechanism, and cislunar orbit family classification applications.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Long Short-Term Memory Explained | Term Definition
  description: A recurrent neural network with gates and memory cells, covering update formulas, the vanishing gradient mechanism, and libration-point orbit family classification applications.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/long-short-term-memory/
aliases:
  - LSTM
  - long short-term memory
  - long short-term memory (LSTM)
  - Long Short-Term Memory
  - LSTM network
  - long short-term memory network
related:
  - ref: dynamics/foundations/single-hidden-layer-neural-network
    relation: related
  - ref: dynamics/foundations/piml
    relation: related
---

# Long Short-Term Memory (LSTM)

> Term sources: Long Short-Term Memory (Hochreiter and Schmidhuber, 1997), Learning to Forget: Continual Prediction with LSTM (Gers, Schmidhuber, and Cummins, 2000), Libration Point Orbit Family Classification Using Long Short-Term Memory Neural Network (Zhou et al., 2026)

## Definition

Long Short-Term Memory (LSTM) is a recurrent neural network with a gating mechanism, proposed by Hochreiter and Schmidhuber\cite{hochreiterLongShortTermMemory1997}. At each time step it maintains a hidden state $\mathbf{h}_t$ and a memory cell state $\mathbf{c}_t$, and uses input, forget, and output gates to control the proportions of new information written into the memory cell, old information retained, and memory content read out. The memory cell passes information between adjacent time steps along an almost identity path, so that errors propagating backward through time do not have to repeatedly multiply by the same Jacobian matrix, thereby alleviating the vanishing gradient of standard recurrent neural networks on long sequences\cite{hochreiterLongShortTermMemory1997}.

Let the input at time step $t$ be $\mathbf{x}_t$, the hidden state at the previous step be $\mathbf{h}_{t-1}$, and the memory cell be $\mathbf{c}_{t-1}$. The input gate $\mathbf{i}_t$, forget gate $\mathbf{f}_t$, output gate $\mathbf{o}_t$, and candidate memory $\tilde{\mathbf{c}}_t$ are defined as

$$
\begin{aligned}
\mathbf{f}_t &= \sigma(\mathbf{W}_f\mathbf{x}_t+\mathbf{U}_f\mathbf{h}_{t-1}+\mathbf{b}_f),\\
\mathbf{i}_t &= \sigma(\mathbf{W}_i\mathbf{x}_t+\mathbf{U}_i\mathbf{h}_{t-1}+\mathbf{b}_i),\\
\mathbf{o}_t &= \sigma(\mathbf{W}_o\mathbf{x}_t+\mathbf{U}_o\mathbf{h}_{t-1}+\mathbf{b}_o),\\
\tilde{\mathbf{c}}_t &= \tanh(\mathbf{W}_c\mathbf{x}_t+\mathbf{U}_c\mathbf{h}_{t-1}+\mathbf{b}_c),
\end{aligned}
$$

The memory cell and hidden state are updated as

$$
\mathbf{c}_t=\mathbf{f}_t\odot\mathbf{c}_{t-1}+\mathbf{i}_t\odot\tilde{\mathbf{c}}_t,\qquad
\mathbf{h}_t=\mathbf{o}_t\odot\tanh(\mathbf{c}_t)
$$

where $\sigma$ is the Sigmoid function and $\odot$ denotes elementwise multiplication. When the forget gate $\mathbf{f}_t$ is close to 1 old memory is retained, and when it is close to 0 it is cleared. The input gate $\mathbf{i}_t$ controls how much of the current candidate memory is written. The output gate $\mathbf{o}_t$ controls how much of the current memory cell content enters the hidden state. The original 1997 structure contained only the input and output gates; the forget gate was added by Gers, Schmidhuber, and Cummins in 2000 to let the network learn when to reset its own state in a continuous input stream\cite{gersLearningForgetContinual2000}.

## Why It Alleviates the Vanishing Gradient

The state update of a standard recurrent neural network is $\mathbf{h}_t=\tanh(\mathbf{W}\mathbf{x}_t+\mathbf{U}\mathbf{h}_{t-1}+\mathbf{b})$; when backpropagation crosses $k$ time steps, the gradient multiplies $k$ Jacobian matrices. When the weight norm or activation derivative remains less than 1, the product decays exponentially, and the network struggles to learn dependencies spanning long time intervals; this is the vanishing gradient\cite{hochreiterLongShortTermMemory1997}.

LSTM provides an additive update path on the memory cell. Differentiating the memory cell state recurrence, the term from the previous memory cell is scaled by the forget gate $\mathbf{f}_t$; the diagonally dominant term of $\partial\mathbf{c}_t/\partial\mathbf{c}_{t-1}$ is $\mathbf{f}_t$, and it does not directly go through repeated weight matrix products. When the forget gate takes values close to 1 during training, the error flow propagates many time steps along the memory cell without significant decay; this is the constant error flow described in the original paper\cite{hochreiterLongShortTermMemory1997}. When the forget gate takes small values, the network can actively cut off dependence on old information and avoid unbounded state growth\cite{gersLearningForgetContinual2000}. The gates consist of Sigmoid and hyperbolic tangent functions with bounded values, which also suppresses gradient explosion, but gate openings and initialization still affect actual training performance\cite{greffLstmSearchSpaceOdyssey2017}.

Greff et al. 2017 conducted systematic comparative experiments on several LSTM variants, examining activation functions, gate bias initialization, and other factors, and found that the effects of components differ; the benefit of architectural variants depends on the specific task, and the standard architecture remains a strong baseline\cite{greffLstmSearchSpaceOdyssey2017}.

## Differences from Recurrent Neural Networks and Gated Recurrent Units

A standard recurrent neural network at each time step uses the same affine transformation and hyperbolic tangent to mix the input and the previous hidden state; the structure has no separate memory cell or gates, and long-term dependencies can only be passed repeatedly through the hidden state\cite{hochreiterLongShortTermMemory1997}. LSTM separates the memory cell from the hidden state and uses three gates to control writing, retention, and readout respectively; the memory cell can retain information across time steps, while the hidden state carries the current external output.

The gated recurrent unit (GRU) was proposed by Cho et al. 2014 in sequence-to-sequence encoder-decoder work; it uses two gates, the update gate and reset gate, and merges memory and hidden state into a single state vector, with fewer parameters than standard LSTM\cite{choLearningPhraseRepresentations2014}. GRU achieves performance close to LSTM with less computation on many sequence modeling tasks; the choice between the two depends on task scale, sequence length, and tuning cost, and neither architecture dominates all tasks.

## Differences from Adjacent Concepts

- [Single-Hidden-Layer Neural Network](/en/glossary/dynamics/foundations/single-hidden-layer-neural-network/) is a single-hidden-layer feedforward network where information propagates only unidirectionally from input to output, without temporal recurrence or gates. LSTM describes a recurrent structure and memory mechanism; the number of layers is not its defining dimension.
- [Physics-Informed Machine Learning](/en/glossary/dynamics/foundations/piml/) is a paradigm that embeds physical knowledge into training or inference; LSTM is a network architecture that can serve as its learner, and the two are orthogonal classification dimensions.

## Application in Libration-Point Orbit Family Classification

Zhou et al. 2026 applied LSTM to the orbit family classification of libration point orbits (LPOs), with time series from angles-only observations as input and orbit family class as output\cite{zhouLibrationPointOrbitFamily2026}. Orbit family classification is a prerequisite for initial orbit determination, and classification accuracy helps improve LPO initial orbit determination accuracy. The network consists of one LSTM module and three deep neural network (DNN) modules: the LSTM module handles variable-length time-series angle data, suitable for cases where measurements cannot be continuous or obtained at fixed steps, while the DNN modules perform data preprocessing and postprocessing respectively. The paper compared inertial-frame and rotating-frame sample forms; rotating-frame samples performed better in training. In simulation comparisons, the maximum error rate of this method was below 2.9%, versus 7.3% for a standard DNN, and it maintained better robustness across various observation noise levels\cite{zhouLibrationPointOrbitFamily2026}. This example shows that LSTM's gated memory is suitable for cislunar observation data with varying arc lengths and irregular sampling; it replaces the classifier stage, while orbital dynamics constraints still need to be provided in sample generation and problem modeling.

## Related Concepts

- [Single-Hidden-Layer Neural Network](/en/glossary/dynamics/foundations/single-hidden-layer-neural-network/)
- [Physics-Informed Machine Learning](/en/glossary/dynamics/foundations/piml/)
