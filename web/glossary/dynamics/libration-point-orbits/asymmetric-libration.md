---
title: 非对称天平动（Asymmetric Libration）
description: 平均运动共振中临界角 θ=qλ−pλ₁−(q−p)ϖ 的驻定值既不等于 0 也不等于 π 的共振天平动。在平面圆型限制性三体问题的外共振中，1/2 与 1/3 共振存在稳定的非对称天平动，而 2/3 与 3/4 共振只有轴向对称天平动。
keywords: asymmetric libration, Asymmetric Libration, 非对称天平动, 不对称天平动, 平均运动共振, 外共振, 临界角, 共振天平动, Andoyer 哈密顿量, 二次基本共振模型, SFMR, 二次谐波, 非轴向不动点, 1:2 共振, 1:3 共振, 地月空间
aliases:
  - Asymmetric Libration
  - asymmetric libration
  - Asymmetric Librations
  - asymmetric librations
  - 非对称天平动
  - 不对称天平动
author: 天疆说
date: 2026-12-21
lastUpdated: 2026-12-21
wechatShare:
  title: 非对称天平动（Asymmetric Libration）
  desc: 外平均运动共振中临界角驻定值偏离 0 与 π 的稳定共振天平动。
  image: /logo.png
og:
  title: 非对称天平动（Asymmetric Libration）详解 | 术语定义
  description: 平均运动共振中临界角驻定值既不等于 0 也不等于 π 的共振天平动，覆盖非轴向平衡点判据、Andoyer 哈密顿量与 1/2、1/3、2/3、3/4 外共振的相空间结构。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 非对称天平动（Asymmetric Libration）详解 | 术语定义
  description: 外平均运动共振中临界角驻定值偏离 0 与 π 的稳定共振天平动。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/asymmetric-libration/
related:
  - ref: dynamics/libration-point-orbits/orbital-resonance
    relation: broader
  - ref: dynamics/libration-point-orbits/resonance-transition
    relation: related
  - ref: orbits/resonant-orbit-family
    relation: related
  - ref: orbits/tadpole-orbit
    relation: related
  - ref: orbits/horseshoe-orbit
    relation: related
  - ref: dynamics/libration-point-orbits/second-fundamental-model-for-resonance
    relation: related
  - ref: dynamics/libration-point-orbits/andoyer-hamiltonian
    relation: related
---

# 非对称天平动（Asymmetric Libration）

> 术语来源：Asymmetric librations in exterior resonances (Beaugé, 1994)

## 定义

非对称天平动（asymmetric libration，又称不对称天平动）指平均运动共振中临界角的驻定值既不等于 $0$ 也不等于 $\pi$ 的共振天平动\cite{beauge1994asymmetric}。考虑外平均运动共振，受摄天体与摄动天体的平均运动比满足 $n/n_1=p/q<1$，其中 $p$、$q$ 为正整数且 $p<q$。取临界角

$$\theta = q\lambda - p\lambda_1 - (q-p)\varpi,$$

其中 $\lambda$ 与 $\varpi$ 是受摄小天体的平黄经与近心点黄经，$\lambda_1$ 是摄动天体的平黄经。由驻定条件 $\dot\theta=0$ 得 $qn-pn_1=0$，即 $n/n_1=p/q$。例如 1/2 外共振取 $p=1$、$q=2$，1/3 外共振取 $p=1$、$q=3$，2/3 外共振取 $p=2$、$q=3$，3/4 外共振取 $p=3$、$q=4$。临界角 $\theta$ 在 $0$ 或 $\pi$ 附近的天平动称为对称天平动，其稳定平衡点位于近拱线轴上。稳定平衡点偏离近拱线轴、$\theta$ 的驻定值不等于 $0$ 或 $\pi$ 时，称为非对称天平动。取共振角 $\sigma=\theta/(q-p)$，在正则变量 $(K,H)=\sqrt{2J}(\cos\sigma,\sin\sigma)$ 的相平面上，1/2 外共振的对称不动点位于 $H=0$ 轴，1/3 外共振的对称不动点位于 $K=0$ 与 $H=0$ 两轴，非对称天平动对应 $K \ne 0$ 且 $H \ne 0$ 的非轴向不动点\cite{beauge1994asymmetric}。

## 低偏心率模型与判据

在平面圆型限制性三体问题的外平均运动共振中，对同步周期平均并令摄动天体偏心率为零后，系统约化为一个自由度的平均哈密顿量 $F(N,J,\sigma)$。低偏心率下把扰动函数展开到最低阶谐波并在正则变量 $(K,H)=\sqrt{2J}(\cos\sigma,\sin\sigma)$ 中截断，得到二次谐波 Andoyer 哈密顿量。对一阶的 1/2 外共振，展开取到 $e^2$，扰动函数保留 $\cos\sigma$ 与 $\cos 2\sigma$ 项，哈密顿量为

$$F_2 = E_1(K^2+H^2)^2 + E_2(K^2+H^2) + E_3 K + E_4 K^2,$$

其中二次谐波系数 $E_4$ 来自 $\cos 2\sigma$ 项。平衡点由 $\partial F_2/\partial K = \partial F_2/\partial H = 0$ 给出，$H$ 方向的方程

$$\frac{\partial F_2}{\partial H} = 2H\left[2E_1(K^2+H^2)+E_2\right] = 0$$

给出两类解。$H=0$ 对应 $\sigma=0$ 或 $\pi$ 的对称不动点。$2E_1(K^2+H^2)+E_2=0$ 对应非轴向不动点，也就是非对称天平动中心。[二次基本共振模型（Second Fundamental Model for Resonance）](/glossary/dynamics/libration-point-orbits/second-fundamental-model-for-resonance/)只保留一次谐波，其不动点固定在近拱线轴上，因此无法描述非对称天平动。二阶的 1/3 外共振展开到 $e^4$，哈密顿量改为

$$F_2 = E_1(K^2+H^2)^2 + E_2(K^2+H^2) + E_3(K^2-H^2) + E_4(K^2-H^2)^2,$$

其平衡点包括 $K=0$ 与 $H=0$ 轴上的对称不动点，以及 $K \ne 0$ 且 $H \ne 0$ 的非对称不动点。保留二次谐波项是外共振中出现非轴向平衡点与相空间拓扑差异的关键\cite{beauge1994asymmetric}。

## 存在条件、结构规律与分布

二次谐波模型给出非对称天平动中心的位置规律与最小偏心率\cite{beauge1994asymmetric}：

- 1/2 外共振中非对称天平动中心满足 $e\cos\sigma = -A_2/(2A_3) = \text{常数}$，在 $(k,h)=(e\cos\sigma,e\sin\sigma)$ 平面上沿平行 $h$ 轴的线段分布，出现非对称天平动的最小偏心率约为 0.029。
- 1/3 外共振中非对称天平动中心满足 $e^2\cos 2\sigma = -A_3/(2A_4) = \text{常数}$，模型给出最小偏心率约 0.111，精确模型给出约 0.122。这些非轴向平衡点在模型中为线性稳定。

Beaugé 1994 用不展开扰动函数的精确平均哈密顿量逐点计算相空间，再与二次谐波 Andoyer 模型比较，得到两类外共振结构\cite{beauge1994asymmetric}：

- 1/2 与 1/3 外共振存在稳定的非对称天平动区，同时近拱线轴上的对称平衡点不稳定。1/2 共振的非对称天平动已在 Message 1958 的数值搜索中发现，精确平均模型与 Andoyer 模型在低偏心率下给出相近的偏心率阈值与相空间结构。
- 2/3 与 3/4 外共振只有稳定的轴向天平动点，不出现非对称天平动，其相空间拓扑与同阶内共振一致。

表 I 对 2/3 与 3/4 等更靠近摄动体的共振也给出了二次谐波模型的最小偏心率预测，但两者已接近经典扰动函数展开的收敛边界，精确模型不出现非对称天平动。经典扰动函数展开的收敛性决定了低阶 Andoyer 截断是否适用。1/2 与 1/3 共振出现非对称天平动的最小偏心率位于展开收敛域内，二次谐波模型能保持与精确模型一致的拓扑。2/3 共振及更靠近摄动体的共振，这个最小偏心率接近或越过经典展开的收敛边界，二次谐波模型会给出精确模型中不存在的非对称解\cite{beauge1994asymmetric}。

由此，外平均运动共振的相空间结构并不只由共振阶数决定，同阶外共振也可能具有不同拓扑。

## 相关概念

- [轨道共振（Orbital Resonance）](/glossary/dynamics/libration-point-orbits/orbital-resonance/)
- [共振跃迁（Resonance Transition）](/glossary/dynamics/libration-point-orbits/resonance-transition/)
- [共振轨道族（Resonant Orbit Family）](/glossary/orbits/resonant-orbit-family/)
- [蝌蚪轨道（Tadpole Orbit）](/glossary/orbits/tadpole-orbit/)
- [马蹄轨道（Horseshoe Orbit）](/glossary/orbits/horseshoe-orbit/)
- [Andoyer 哈密顿量（Andoyer Hamiltonian）](/glossary/dynamics/libration-point-orbits/andoyer-hamiltonian/)

## 参考文献

- Beaugé, C., 1994, *Asymmetric librations in exterior resonances*, Celestial Mechanics and Dynamical Astronomy, 60(2): 225--248，DOI 10.1007/BF00693323
