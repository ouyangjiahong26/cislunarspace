---
title: 长短期记忆网络（Long Short-Term Memory）
description: 带输入门、遗忘门、输出门与记忆单元的循环神经网络。门控控制信息的写入、保留与输出，使误差沿记忆单元直接传递，缓解长序列训练中的梯度消失，在地月空间用于变长度仅测角平动点轨道族分类等任务。
keywords: LSTM, long short-term memory, LSTM neural network, recurrent neural network, gated recurrent unit, 长短期记忆网络, 长短期记忆, 循环神经网络, 门控循环单元, 梯度消失, 记忆单元, 输入门, 遗忘门, 输出门, 平动点轨道族分类, 初轨确定
author: 天疆说
date: 2026-12-19
lastUpdated: 2026-12-19
wechatShare:
  title: 长短期记忆网络（Long Short-Term Memory）
  desc: 带门控与记忆单元的循环神经网络，含更新公式、梯度消失机制、与循环神经网络和门控循环单元的对比及平动点轨道族分类应用。
  image: /logo.png
og:
  title: 长短期记忆网络详解 | 术语定义
  description: 带输入门、遗忘门、输出门与记忆单元的循环神经网络，覆盖门控更新公式、梯度消失机制与地月空间轨道族分类应用。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 长短期记忆网络详解 | 术语定义
  description: 带门控与记忆单元的循环神经网络，覆盖更新公式、梯度消失机制与平动点轨道族分类应用。
  image: /logo.png
permalink: /glossary/dynamics/foundations/long-short-term-memory/
aliases:
  - LSTM
  - long short-term memory
  - long short-term memory (LSTM)
  - Long Short-Term Memory
  - LSTM network
  - long short-term memory network
  - 长短期记忆网络
  - 长短期记忆
  - 长短时记忆网络
related:
  - ref: dynamics/foundations/single-hidden-layer-neural-network
    relation: related
  - ref: dynamics/foundations/piml
    relation: related
---

# 长短期记忆网络（Long Short-Term Memory）

> 本文作者：天疆说
>
> 术语来源：Long Short-Term Memory (Hochreiter 和 Schmidhuber, 1997)，Learning to Forget: Continual Prediction with LSTM (Gers、Schmidhuber 和 Cummins, 2000)，Libration Point Orbit Family Classification Using Long Short-Term Memory Neural Network (Zhou 等, 2026)
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

长短期记忆网络（long short-term memory，LSTM）是一种带门控机制的循环神经网络，由 Hochreiter 和 Schmidhuber 提出\cite{hochreiterLongShortTermMemory1997}。它在每个时间步维护隐藏状态 $\mathbf{h}_t$ 与记忆单元状态 $\mathbf{c}_t$，用输入门、遗忘门与输出门控制新信息写入记忆单元、旧信息保留以及记忆内容读出的比例。记忆单元在相邻时间步之间以近恒等的路径传递信息，使误差沿时间反向传播时不必反复乘以同一雅可比矩阵，从而缓解标准循环神经网络在长序列上的梯度消失\cite{hochreiterLongShortTermMemory1997}。

设时间步 $t$ 的输入为 $\mathbf{x}_t$，上一时刻隐藏状态为 $\mathbf{h}_{t-1}$，记忆单元为 $\mathbf{c}_{t-1}$。输入门 $\mathbf{i}_t$、遗忘门 $\mathbf{f}_t$、输出门 $\mathbf{o}_t$ 与候选记忆 $\tilde{\mathbf{c}}_t$ 定义为

$$
\begin{aligned}
\mathbf{f}_t &= \sigma(\mathbf{W}_f\mathbf{x}_t+\mathbf{U}_f\mathbf{h}_{t-1}+\mathbf{b}_f),\\
\mathbf{i}_t &= \sigma(\mathbf{W}_i\mathbf{x}_t+\mathbf{U}_i\mathbf{h}_{t-1}+\mathbf{b}_i),\\
\mathbf{o}_t &= \sigma(\mathbf{W}_o\mathbf{x}_t+\mathbf{U}_o\mathbf{h}_{t-1}+\mathbf{b}_o),\\
\tilde{\mathbf{c}}_t &= \tanh(\mathbf{W}_c\mathbf{x}_t+\mathbf{U}_c\mathbf{h}_{t-1}+\mathbf{b}_c),
\end{aligned}
$$

记忆单元与隐藏状态按

$$
\mathbf{c}_t=\mathbf{f}_t\odot\mathbf{c}_{t-1}+\mathbf{i}_t\odot\tilde{\mathbf{c}}_t,\qquad
\mathbf{h}_t=\mathbf{o}_t\odot\tanh(\mathbf{c}_t)
$$

更新，其中 $\sigma$ 是 Sigmoid 函数，$\odot$ 表示逐元素相乘。遗忘门 $\mathbf{f}_t$ 接近 1 时旧记忆保留，接近 0 时被清空。输入门 $\mathbf{i}_t$ 控制当前候选记忆写入多少。输出门 $\mathbf{o}_t$ 控制记忆单元当前内容有多少进入隐藏状态。1997 年的原始结构只含输入门与输出门，遗忘门由 Gers、Schmidhuber 与 Cummins 在 2000 年补入，用来让网络在持续输入流中学习何时重置自身状态\cite{gersLearningForgetContinual2000}。

## 为什么缓解梯度消失

标准循环神经网络的状态更新为 $\mathbf{h}_t=\tanh(\mathbf{W}\mathbf{x}_t+\mathbf{U}\mathbf{h}_{t-1}+\mathbf{b})$，反向传播穿过 $k$ 个时间步时，梯度连乘 $k$ 个雅可比矩阵。权重范数或激活导数持续小于 1 时，乘积按指数衰减，网络难以学习跨越较长时间间隔的依赖，这就是梯度消失\cite{hochreiterLongShortTermMemory1997}。

LSTM 在记忆单元上提供了加性更新通路。对记忆单元的状态递推求导，来自前一时刻记忆单元的项按遗忘门 $\mathbf{f}_t$ 缩放，$\partial\mathbf{c}_t/\partial\mathbf{c}_{t-1}$ 的对角主导项为 $\mathbf{f}_t$，并不直接经过反复的权重矩阵连乘。遗忘门在训练中取接近 1 的值时，误差流沿记忆单元传播许多时间步仍不明显衰减，这就是原始论文所说的恒定误差流\cite{hochreiterLongShortTermMemory1997}。遗忘门取小值时，网络又能主动切断对旧信息的依赖，避免状态无限增长\cite{gersLearningForgetContinual2000}。门控由 Sigmoid 与双曲正切函数组成，取值有界，梯度爆炸也受到抑制，但门开度与初始化仍会影响实际训练表现\cite{greffLstmSearchSpaceOdyssey2017}。

Greff 等 2017 对 LSTM 的若干变体做了系统对照实验，考察激活函数、门偏置初始化等因素，发现各部件的影响并不相同，结构变体的收益依赖具体任务，标准结构仍是强基准\cite{greffLstmSearchSpaceOdyssey2017}。

## 与循环神经网络、门控循环单元的区别

标准循环神经网络在每个时间步用同一个仿射变换与双曲正切把输入和上一隐藏状态混合，结构中没有独立的记忆单元与门控，长时依赖只能靠隐藏状态反复传递\cite{hochreiterLongShortTermMemory1997}。LSTM 把记忆单元与隐藏状态分开，用三个门分别控制写入、保留与读出，记忆单元可以跨时间步保留信息，隐藏状态则承担当前时刻对外的输出。

门控循环单元（gated recurrent unit，GRU）由 Cho 等 2014 在序列到序列的编码器-解码器工作中提出，用更新门与重置门两个门控，并把记忆与隐藏状态合并为一个状态向量，参数比标准 LSTM 少\cite{choLearningPhraseRepresentations2014}。GRU 在不少序列建模任务上以更小的计算量达到接近 LSTM 的表现，两者的选择取决于任务规模、序列长度与调参代价，没有在所有任务上占优的结构。

## 与相邻概念的区别

- [单隐层神经网络（Single-Hidden-Layer Neural Network）](/glossary/dynamics/foundations/single-hidden-layer-neural-network/)是单隐藏层的前馈网络，信息只沿输入到输出单向传播，不含时间递推与门控。LSTM 描述的是循环结构与记忆机制，层数不是其划分维度。
- [物理信息机器学习（Physics-Informed Machine Learning）](/glossary/dynamics/foundations/piml/)是把物理知识嵌入训练或推断的一类范式，LSTM 是可以作为其学习器的网络结构，二者是正交的分类维度。

## 在地月空间轨道族分类中的应用

Zhou 等 2026 把 LSTM 用于平动点轨道（libration point orbit，LPO）的轨道族分类，输入是仅测角观测得到的时间序列，输出是轨道族类别\cite{zhouLibrationPointOrbitFamily2026}。轨道族分类是初轨确定的前置环节，分类准确有助于提高 LPO 初轨确定精度。该网络由一个 LSTM 模块与三个深度神经网络（deep neural network，DNN）模块组成，LSTM 模块负责处理变长度的时间序列测角数据，适用于量测不能连续、不能按固定步长获取的情形，DNN 模块分别做数据预处理与后处理。论文比较了惯性系与旋转系两种样本形式，旋转系样本的训练表现更好。仿真对比中，该方法的最大错误率低于 2.9%，标准 DNN 为 7.3%，且在多种观测噪声水平下保持更好的鲁棒性\cite{zhouLibrationPointOrbitFamily2026}。这个例子说明 LSTM 的门控记忆适合处理地月空间观测弧长不一、采样不规则的序列数据，它替代的是分类器环节，轨道动力学约束仍需在样本生成与问题建模中给出。

## 相关概念

- [单隐层神经网络（Single-Hidden-Layer Neural Network）](/glossary/dynamics/foundations/single-hidden-layer-neural-network/)
- [物理信息机器学习（Physics-Informed Machine Learning）](/glossary/dynamics/foundations/piml/)
