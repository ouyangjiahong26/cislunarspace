---
title: 单隐层神经网络（Single-Hidden-Layer Neural Network）
description: 只含一个隐藏层的前馈神经网络。隐藏层对输入的仿射组合施加非线性激活，输出层做线性组合。它是通用逼近定理的典型结构，也常用于自适应控制中以 Lyapunov 律在线调整权值。
keywords: 单隐层神经网络, SHLNN, single-hidden-layer neural network, 前馈神经网络, 通用逼近定理, 自适应控制, 深空编队飞行
author: 天疆说
date: 2026-11-05
lastUpdated: 2026-12-19
wechatShare:
  title: 单隐层神经网络（Single-Hidden-Layer Neural Network）
  desc: 单隐层前馈网络的结构、通用逼近定理、Lyapunov 在线权值更新、深空编队控制用法。
  image: /logo.png
og:
  title: 单隐层神经网络详解 | 术语定义
  description: 只含一个隐藏层的前馈网络，含结构、通用逼近定理、在线权值更新、深空编队控制中的用法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 单隐层神经网络详解 | 术语定义
  description: 只含一个隐藏层的前馈网络，含结构、通用逼近定理、在线权值更新、深空编队控制中的用法。
  image: /logo.png
permalink: /glossary/dynamics/foundations/single-hidden-layer-neural-network/
aliases:
  - SHLNN
  - single-hidden-layer neural network
  - single-hidden-layer neural network (SHLNN)
  - Single-Hidden-Layer Neural Network
  - single hidden layer neural network
  - 单隐层神经网络
  - 单隐层前馈神经网络
  - 单隐层网络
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

# 单隐层神经网络（Single-Hidden-Layer Neural Network）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

单隐层神经网络（single-hidden-layer neural network，SHLNN）是只含一个隐藏层的前馈神经网络\cite{yangAnalysisNeuralnetworkbasedAdaptive2021}。输入层只承接输入向量，不做计算，隐藏层对输入的仿射组合施加逐元素非线性激活，输出层对隐藏层输出再做一次线性组合。层数按带权重的层计算，因此 SHLNN 有两个权重矩阵，分别连接输入与隐藏层、隐藏层与输出层。

设输入 $\mathbf{x}\in\mathbb{R}^n$，隐藏层有 $p$ 个神经元，输出 $\mathbf{y}\in\mathbb{R}^m$，则

$$
\mathbf{y}=\mathbf{W}_2\,\sigma\!\left(\mathbf{W}_1\mathbf{x}+\mathbf{b}_1\right)+\mathbf{b}_2,
$$

其中 $\mathbf{W}_1\in\mathbb{R}^{p\times n}$、$\mathbf{b}_1\in\mathbb{R}^{p}$ 是输入到隐藏层的权值与偏置，$\mathbf{W}_2\in\mathbb{R}^{m\times p}$、$\mathbf{b}_2\in\mathbb{R}^{m}$ 是隐藏层到输出层的权值与偏置，$\sigma$ 是逐元素作用的激活函数，常用 Sigmoid、双曲正切、ReLU。可训练参数共 $pn+p+mp+m$ 个。

隐藏层宽度 $p$ 是这类网络的主要容量参数。$p$ 越大，网络能表示的函数越复杂，但参数数量随 $p$ 线性增长，权值估计的方差与计算量也随之增加。

## 与通用前馈网络的关系

前馈神经网络（feedforward neural network）泛指信息沿输入到输出单向传播、不含反馈连接的网络，隐藏层数不限。SHLNN 是其中隐藏层数等于 1 的最简形式，也叫浅层网络。含两个及以上隐藏层的前馈网络通常称为多层网络或深度网络。

层数不改变前馈结构的基本组成，改变的是表示方式。SHLNN 的复合次数少，单层隐藏单元直接构成一组基函数，输出是这组基函数的线性组合。多层网络逐层组合低层特征，同样的函数可能用更少的参数表示。这种表示效率的差别不改变逼近能力的上限，只影响达到给定精度所需的宽度与样本量。

## 通用逼近定理

通用逼近定理给出 SHLNN 的逼近能力。设 $f$ 是紧集 $K\subset\mathbb{R}^n$ 上的连续函数，$\sigma$ 是非恒定、有界、连续的 Sigmoid 型激活函数，则对任意 $\varepsilon>0$，存在有限宽度的单隐层网络使

$$
\sup_{\mathbf{x}\in K}\left\|f(\mathbf{x})-\mathbf{y}(\mathbf{x})\right\|<\varepsilon.
$$

Sigmoid 型激活函数下的单隐层结论由 Cybenko 给出\cite{cybenkoApproximationSuperpositionsSigmoidal1989}，更一般的前馈网络逼近结果见 Hornik 等\cite{hornikMultilayerFeedforwardNetworks1989}。这条定理说明深度不是逼近连续函数的必要条件。一个隐藏层只要足够宽，就能以任意精度一致逼近紧集上的连续函数。

定理是存在性结论，读文献时要分清它保证什么、不保证什么。

- 它保证存在一组权值使误差任意小，不给宽度 $p$ 的上界，也不说明需要多少样本。实际可接受的宽度取决于函数的光滑性与精度要求。
- 它不保证梯度下降或任一训练算法能到达这组权值。非凸优化、局部极小、初始化都会影响结果。
- 它只约束紧集上的逼近误差。输入落在训练分布之外时，网络输出没有保证，外推能力要单独评估。

## 在线权值更新与 Lyapunov 论证

SHLNN 在自适应控制中的典型用法，是把网络作为控制器中的补偿项。标称控制器负责跟踪标称轨迹，网络负责逼近模型中的未知非线性或未建模扰动，控制律写成标称项加网络输出。权值不经过离线训练，而是在闭环运行中由自适应律调整。这样做的原因是深空任务的先验数据有限，离线训练出的网络在真实扰动下未必稳定\cite{polycarpouStableAdaptiveNeural1996,yangAnalysisNeuralnetworkbasedAdaptive2021}。

一种常见设计固定第一层权值 $\mathbf{W}_1$，只在线调整输出权值。此时网络输出对可调参数是线性的。设隐藏层回归向量 $\boldsymbol{\phi}(\mathbf{x})=\sigma(\mathbf{W}_1\mathbf{x}+\mathbf{b}_1)$，输出权值 $\mathbf{W}_2^\top$ 的估计记为 $\hat{\mathbf{W}}\in\mathbb{R}^{p\times m}$，网络补偿写成 $\hat{\mathbf{W}}^\top\boldsymbol{\phi}(\mathbf{x})$。令真实权值为 $\mathbf{W}^*=\mathbf{W}_2^\top$，权值误差为 $\tilde{\mathbf{W}}=\mathbf{W}^*-\hat{\mathbf{W}}$，跟踪误差 $\mathbf{e}$ 的闭环动态可写成

$$
\dot{\mathbf{e}}=\mathbf{A}\mathbf{e}+\mathbf{B}\left[\tilde{\mathbf{W}}^\top\boldsymbol{\phi}(\mathbf{x})+\mathbf{d}\right],
$$

其中 $\mathbf{A}$ 是标称闭环系统矩阵，$\mathbf{B}$ 是输入矩阵，$\mathbf{d}$ 是网络逼近残差与外部扰动之和。$\mathbf{A}$ 满足 Lyapunov 方程 $\mathbf{A}^\top\mathbf{P}+\mathbf{P}\mathbf{A}=-\mathbf{Q}$，$\mathbf{P}$ 与 $\mathbf{Q}$ 正定。取更新律

$$
\dot{\hat{\mathbf{W}}}=\boldsymbol{\Gamma}\,\boldsymbol{\phi}(\mathbf{x})\,\mathbf{e}^\top\mathbf{P}\mathbf{B},
$$

其中 $\boldsymbol{\Gamma}$ 是正定学习率矩阵。取 Lyapunov 函数

$$
V=\mathbf{e}^\top\mathbf{P}\mathbf{e}+\operatorname{tr}\!\left(\tilde{\mathbf{W}}^\top\boldsymbol{\Gamma}^{-1}\tilde{\mathbf{W}}\right),
$$

沿闭环轨迹求导，权值误差项与跟踪误差项中的交叉项相互抵消，得到

$$
\dot V=-\mathbf{e}^\top\mathbf{Q}\mathbf{e}+2\mathbf{e}^\top\mathbf{P}\mathbf{B}\mathbf{d}.
$$

残差 $\mathbf{d}$ 为零时，$\dot V\le 0$，误差与权值有界，这是自适应神经网络控制中常用的稳定性论证\cite{polycarpouStableAdaptiveNeural1996}。$\mathbf{d}$ 有界时，$\dot V$ 在误差足够大的区域为负，跟踪误差最终有界。未加修改的更新律不保证权值有界，工程实现通常加投影、泄漏或 $\sigma$ 修正来限制参数漂移。要得到权值收敛到真值，还需要回归向量满足持续激励条件，仅靠上述 Lyapunov 函数只能保证误差有界。

若两层权值都调整，网络输出对参数不再线性，稳定性论证要改用非线性参数化的自适应律，设计难度与保守性都更高。

## 在深空编队飞行中的用法

Yang 等把单隐层神经网络自适应控制器作为深空编队飞行的基准，研究高精度位置控制问题。深空编队的相对位置受未知扰动影响，控制器用网络补偿这些扰动。这类控制器的网络权值通常在 Lyapunov 框架下在线更新，不依赖离线训练\cite{polycarpouStableAdaptiveNeural1996,yangAnalysisNeuralnetworkbasedAdaptive2021}。

该文进一步针对深空编队的动力学环境改造控制器，给出比例-积分-微分形式的自适应控制器。与神经网络基准相比，PID 自适应控制器的结构更简单、参数更少，避开了神经网络自适应控制器长期存在的参数整定难题。仿真中两种控制器的自适应能力接近，这提示，在这类问题上网络的主要作用不是提供复杂的函数逼近能力，而是提供可在线调整的补偿自由度\cite{yangAnalysisNeuralnetworkbasedAdaptive2021}。

这段结果对选用 SHLNN 的启示是，网络容量要与任务的不确定性匹配。盲目增加隐藏单元会加重整定负担，收益不一定体现在跟踪精度上。执行器饱和时，补偿项还可能把饱和差额当成模型误差，需要与抗饱和手段配合使用，见[伪控制补偿](/glossary/dynamics/foundations/pseudo-control-hedging/)。

## 与相关概念的辨析

### 与物理信息神经网络

物理信息神经网络（PINN）把方程残差加入损失函数，让网络在训练中满足物理约束，属于物理信息机器学习的一种实现\cite{raissiPhysicsinformedNeuralNetworks2019}。SHLNN 描述的是网络结构，PINN 描述的是训练目标，两者是正交的分类维度。PINN 可以用单隐层网络实现，SHLNN 也可以只用数据训练。判断一篇工作属于哪一类，看它把物理信息放在结构还是目标里。更宽的范式见[物理信息机器学习](/glossary/dynamics/foundations/piml/)。

### 与离线监督学习

离线监督学习先收集输入输出样本，训练完成后权值固定，部署时只做前向计算。SHLNN 在自适应控制中是权值随闭环误差持续变化的动态系统，网络与控制器一起参与稳定性分析。把两者混为一谈，会忽略自适应律带来的稳定性条件与持续激励要求。

### 与深度网络

深度网络用多层非线性变换换取表示效率，适合从高维原始数据中提取特征。SHLNN 的隐藏层直接作用于人工选取的输入特征，适合状态维数低、物理量明确的控制问题。深空编队的相对状态、控制加速度这类输入维数不高，单隐层结构往往已经够用，增加深度带来的收益有限，还会增加机载计算与参数整定的负担。

## 局限

- 宽度决定容量，但最优宽度没有解析公式。工程上通常按经验选取，再用仿真或蒙特卡洛检验。
- 通用逼近定理只保证紧集上的存在性。真实轨迹偏离训练或工作区域时，网络输出可能迅速失真。
- 在线更新律的稳定性依赖残差有界、回归向量有界等假设。执行器饱和、测量中断、推力受限会破坏这些假设，需要另行处理。
- 权值有界不等于跟踪误差收敛到零。持续激励不足时，权值可能漂移到非真值，虽然跟踪误差仍有界。

## 相关概念

- [物理信息机器学习（Physics-Informed Machine Learning）](/glossary/dynamics/foundations/piml/)
- [伪控制补偿（Pseudo-Control Hedging）](/glossary/dynamics/foundations/pseudo-control-hedging/)
- [李雅普诺夫稳定性（Lyapunov Stability）](/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [长短期记忆网络（Long Short-Term Memory）](/glossary/dynamics/foundations/long-short-term-memory/)
