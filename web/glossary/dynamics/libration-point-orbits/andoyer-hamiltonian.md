---
title: Andoyer 哈密顿量（Andoyer Hamiltonian）
description: 单自由度共振哈密顿量族，将未受摄哈密顿量在共振附近展开到作用量二阶，并保留扰动函数的第 k 阶谐波项。覆盖标准形式、与第二基本共振模型的关系、k=1 到 k=4 的相空间结构、外共振二次谐波应用与原始文献。
keywords: Andoyer Hamiltonian, Andoyer Hamiltonian model, Andoyer 哈密顿量, 共振哈密顿量, 第二基本共振模型, SFMR, 平均运动共振, 一阶平均运动共振, 高阶共振, 谐波展开, 二次谐波, 非对称天平动, 相空间, 地月空间
aliases:
  - Andoyer Hamiltonian
  - Andoyer Hamiltonian model
  - Andoyer Hamiltonians
  - Andoyer 哈密顿量
author: 天疆说
date: 2026-12-21
lastUpdated: 2026-12-21
wechatShare:
  title: Andoyer 哈密顿量（Andoyer Hamiltonian）
  desc: 将未受摄项按作用量展开到二阶并保留第 k 阶共振谐波的单自由度哈密顿量族。
  image: /logo.png
og:
  title: Andoyer 哈密顿量（Andoyer Hamiltonian）详解 | 术语定义
  description: 单自由度共振哈密顿量族，将未受摄哈密顿量在共振附近展开到作用量二阶，并保留扰动函数的第 k 阶谐波项。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Andoyer 哈密顿量（Andoyer Hamiltonian）详解 | 术语定义
  description: 将未受摄项按作用量展开到二阶并保留第 k 阶共振谐波的单自由度哈密顿量族。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/andoyer-hamiltonian/
related:
  - ref: dynamics/libration-point-orbits/second-fundamental-model-for-resonance
    relation: related
  - ref: dynamics/libration-point-orbits/asymmetric-libration
    relation: related
  - ref: dynamics/libration-point-orbits/orbital-resonance
    relation: broader
  - ref: dynamics/libration-point-orbits/separatrix
    relation: related
  - ref: dynamics/foundations/hamiltonian
    relation: related
---

# Andoyer 哈密顿量（Andoyer Hamiltonian）

> 术语来源：Canonical Perturbation Theories: Degenerate Systems and Resonance (Ferraz-Mello, 2007)

## 定义

Andoyer 哈密顿量（Andoyer Hamiltonian）是一类单自由度共振哈密顿量，标准形式为

$$H_k = aJ + bJ^2 + \varepsilon\tau (2J)^{k/2}\cos(k\sigma), \quad k=1,2,3,4,$$

其中 $\sigma$ 与 $J$ 是一对正则共轭变量，$a$、$b$、$\tau$ 为常数，$\varepsilon$ 是小参数。通常取 $J$ 非负，必要时用 $|J|$ 与 $|2J|$ 写成适用于 $J \le 0$ 的形式\cite{ferrazMelloCanonicalPerturbationTheories2007}。$aJ+bJ^2$ 是未受摄哈密顿量在共振附近对作用量的二阶展开，$\varepsilon\tau(2J)^{k/2}\cos(k\sigma)$ 是扰动函数的第 $k$ 阶共振谐波项，$\tau$ 为该谐波项的振幅系数。在平面低偏心率问题中，$J$ 与 $e^2$ 同阶，$(2J)^{k/2}$ 与 $e^k$ 同阶，因此 $k$ 对应平均运动共振的阶数。该模型来自对近共振系统的平均化，并作为 Hori 核用于构造共振问题的摄动解\cite{ferrazMelloCanonicalPerturbationTheories2007}。

这里的 $\sigma$ 与 $J$ 不是 Andoyer 哈密顿量本身的角-作用变量，而是 $\varepsilon=0$ 时未受摄微分转子 $H_0=aJ+bJ^2$ 的角-作用变量\cite{ferrazMelloCanonicalPerturbationTheories2007}。由于 $J=0$ 处存在奇异性，分析相空间时常用 Poincaré 非奇异变量 $x=\sqrt{2|J|}\cos\sigma$ 与 $y=\sqrt{2|J|}\sin\sigma$，或改用角度 $\theta=k\sigma$ 与变量 $X=\sqrt{2|J|}\cos k\sigma$、$Y=\sqrt{2|J|}\sin k\sigma$。

这类模型最早由 Andoyer 于 1903 年研究平均运动约为木星两倍的近 2:1 共振时给出\cite{andoyerContributionTheoriePetites1903}。$k=1$ 情形就是 Henrard 与 Lemaitre 1983 年提出的第二基本共振模型\cite{henrardSecondFundamentalModel1983}，保留二阶谐波的情形用于描述外共振中的非对称天平动\cite{beauge1994asymmetric}，多谐波扩展见 Lei 与 Li 2020 的工作\cite{leiMultiharmonicHamiltonianModels2020}。

## 构造与模型含义

在平均运动共振附近，把原哈密顿量变换到共振正则变量，再对快变量平均并消去非共振项，留下的慢动力学可以约化为 Andoyer 哈密顿量。未受摄部分保留到作用量二阶，描述共振位置附近频率随作用量的线性变化。扰动部分保留与临界角对应的第 $k$ 阶谐波，振幅随作用量平方根的 $k$ 次幂变化。两项合在一起形成只有一个自由度的可积模型，相空间由 $H_k$ 的等值线给出，可以通过平衡点方程与 Hessian 符号判断平动中心、鞍点、分界线与平动区宽度。

$k=1$ 时余弦项振幅正比于 $\sqrt{2J}$，对应第一阶平均运动共振。该情形在文献中称为第二基本共振模型，Henrard 与 Lemaitre 于 1983 年给出完整分析\cite{henrardSecondFundamentalModel1983}，Lei 与 Li 于 2020 年给出多谐波推广\cite{leiMultiharmonicHamiltonianModels2020}。$k=2$ 时保留二阶谐波，哈密顿量中的 $\cos 2\sigma$ 项改变相空间拓扑，使平衡点可以出现在 $\sigma=0$ 与 $\sigma=\pi$ 之外。Beaugé 1994 在研究 1/2 与 1/3 外平均运动共振时，用包含一阶与二阶谐波的模型指出一阶谐波的第二基本共振模型无法产生非对称天平动中心，保留二阶谐波才能得到正确的相空间拓扑\cite{beauge1994asymmetric}。$k=3$ 与 $k=4$ 用于三阶与四阶共振，相空间分岔与平动区宽度随 $k$ 变化\cite{ferrazMelloCanonicalPerturbationTheories2007}。

## 历史与文献脉络

这类哈密顿量的重要性最早由 Poincaré 与 Andoyer 认识到。Poincaré 指出 $k=1$ 情形存在两个稳定解，但没有注意到它们分别位于 $\sigma=0$ 与 $\sigma=\pi$。Andoyer 于 1903 年首次完整分析了 $k=1$ 与 $k=2$ 组合的哈密顿量，研究平均运动约为木星两倍的小行星运动，并指出 $\cos\sigma$ 项主导时可以出现围绕 $\sigma=0$ 与 $\sigma=\pi$ 的振荡\cite{andoyerContributionTheoriePetites1903}。现代文献中，Sessin 1981 引入 $k=1$ 情形，Gerasimov 1982 讨论 $k=1$ 与 $k=2$ 的组合，Lemaitre 1984 将其推广到更高阶共振\cite{ferrazMelloCanonicalPerturbationTheories2007}。Ferraz-Mello 2007 给出 $k=1$ 情形的完整解析解，包括相空间分岔、平衡点、分界线、平动区宽度与椭圆函数形式的解，并系统比较了 $k=1$ 到 $k=4$ 的相空间结构\cite{ferrazMelloCanonicalPerturbationTheories2007}。

## 与相邻概念的关系

Andoyer 哈密顿量描述的是[轨道共振](/glossary/dynamics/libration-point-orbits/orbital-resonance/)中的平均运动共振在共振位置附近的低阶解析近似。$k=1$ 情形就是[第二基本共振模型（Second Fundamental Model for Resonance）](/glossary/dynamics/libration-point-orbits/second-fundamental-model-for-resonance/)，而保留二阶谐波的扩展用于解释[非对称天平动（Asymmetric Libration）](/glossary/dynamics/libration-point-orbits/asymmetric-libration/)。模型本身是平均化后的近似，不对应具体任务轨道。分析共振捕获、[共振跃迁](/glossary/dynamics/libration-point-orbits/resonance-transition/)与相空间拓扑时，可用它给出解析图像，再与包含更高阶谐波的模型或数值平均化结果对照。

## 相关概念

- [第二基本共振模型（Second Fundamental Model for Resonance）](/glossary/dynamics/libration-point-orbits/second-fundamental-model-for-resonance/)
- [非对称天平动（Asymmetric Libration）](/glossary/dynamics/libration-point-orbits/asymmetric-libration/)
- [轨道共振（Orbital Resonance）](/glossary/dynamics/libration-point-orbits/orbital-resonance/)
- [分界线（Separatrix）](/glossary/dynamics/libration-point-orbits/separatrix/)
- [哈密顿函数（Hamiltonian）](/glossary/dynamics/foundations/hamiltonian/)
- [正则坐标与正则变换（Canonical Variables）](/glossary/dynamics/foundations/canonical-variables/)

## 参考文献

- Andoyer, H., 1903, Contribution à la théorie des petites planètes dont le moyen mouvement est sensiblement double de celui de Jupiter, Bulletin Astronomique, 20(1): 321--356
- Ferraz-Mello, S., 2007, Canonical Perturbation Theories: Degenerate Systems and Resonance, Astrophysics and Space Science Library 345, Springer, DOI 10.1007/978-0-387-38905-9
- Henrard, J., Lemaitre, A., 1983, A second fundamental model for resonance, Celestial Mechanics, 30(2): 197--218, DOI 10.1007/BF01234306
- Beaugé, C., 1994, Asymmetric librations in exterior resonances, Celestial Mechanics and Dynamical Astronomy, 60(2): 225--248, DOI 10.1007/BF00693323
- Lei, H., Li, J., 2020, Multiharmonic Hamiltonian models with applications to first-order resonances, Monthly Notices of the Royal Astronomical Society, 499(4): 4887--4904, DOI 10.1093/mnras/staa3115
