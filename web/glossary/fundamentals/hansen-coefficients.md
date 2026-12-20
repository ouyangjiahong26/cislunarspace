---
title: 汉森系数（Hansen Coefficients）
description: 椭圆运动展开中，半径幂与真近点角复指数的乘积按平近点角展成傅里叶级数所得的一族系数，只依赖偏心率。内容覆盖定义与积分式、对称关系与零偏心率极限、数值计算方法、在摄动函数展开与平均化中的位置、地月空间轨道分析中的用法，以及与平均化方法、Hansen 摄动法、拉普拉斯系数的辨析。
keywords: 汉森系数, Hansen coefficients, Hansen coefficient, 椭圆运动展开, 偏心率函数, 摄动函数, 平均化, 平近点角, 傅里叶级数, 第三体摄动, 重力场摄动
aliases:
  - Hansen coefficients
  - Hansen Coefficients
  - Hansen's coefficients
  - Hansen coefficient
  - 汉森系数
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-11-13
wechatShare:
  title: 汉森系数（Hansen Coefficients）
  desc: 椭圆运动展开的一族傅里叶系数，只依赖偏心率，是摄动函数展开与平均化的基础构件。
  image: /logo.png
og:
  title: 汉森系数（Hansen Coefficients）详解 | 术语定义
  description: 椭圆运动中半径幂与真近点角复指数的乘积按平近点角展开所得的一族系数。给出定义与积分式、对称关系与极限、计算方法、在摄动分析与地月空间轨道演化中的用法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 汉森系数详解 | 术语定义
  description: 椭圆运动展开的一族傅里叶系数，只依赖偏心率，是摄动函数展开与平均化的基础。
  image: /logo.png
permalink: /glossary/fundamentals/hansen-coefficients/
related:
  - ref: fundamentals/orbital-perturbations
    relation: related
  - ref: dynamics/foundations/averaging-method
    relation: related
  - ref: fundamentals/small-denominator
    relation: related
  - ref: fundamentals/osculating-orbital-elements
    relation: related
---

# 汉森系数（Hansen Coefficients）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

椭圆运动中，半径的幂与真近点角复指数的乘积可以按平近点角展开为傅里叶级数，级数系数称为汉森系数（Hansen coefficients）\cite{correiaTidalEvolutionRheological2022}：

$$
\left(\frac{r}{a}\right)^{\ell} e^{\mathrm{i}m\nu} = \sum_{k=-\infty}^{+\infty} X_k^{\ell,m}(e)\, e^{\mathrm{i}kM}.
$$

其中 $a$ 为半长轴，$r$ 为瞬时距离，$\nu$ 为真近点角，$e$ 为偏心率，$M$ 为平近点角。$\ell$ 是半径幂次，可取负整数，$m$ 是真近点角谐波阶数，$k$ 是平近点角谐波阶数，三者都是整数。汉森系数只依赖偏心率与这些指标，不依赖半长轴、倾角、升交点经度与其他根数。等价的积分式为

$$
X_k^{\ell,m}(e) = \frac{1}{2\pi}\int_{-\pi}^{\pi}\left(\frac{r}{a}\right)^{\ell} e^{\mathrm{i}(m\nu-kM)}\,\mathrm{d}M.
$$

## 机制与性质

偏心率进入系数的路径是开普勒方程。椭圆轨道上 $r=a(1-e\cos E)$，真近点角与偏近点角 $E$ 由半角关系联系，$M=E-e\sin E$ 给出平近点角。把 $r$ 与 $\nu$ 都写成 $E$ 的函数，再换成以 $M$ 为自变量，就得到只含 $e$ 的系数族。

系数是实数。被积函数中 $(r/a)^{\ell}$ 是 $M$ 的偶函数，$\nu$ 是 $M$ 的奇函数，$\sin(m\nu-kM)$ 为奇函数，积分后虚部为零。由此得到对称关系

$$
X_{-k}^{\ell,-m}(e) = X_k^{\ell,m}(e).
$$

零偏心率极限由定义直接读出。$e=0$ 时 $r=a$，$\nu=M$，展开式左边等于 $e^{\mathrm{i}mM}$，因此 $X_k^{\ell,m}(0)=\delta_{km}$。

$k=0$ 项是该项沿平近点角的平均值，$k\ne0$ 项对应一个轨道周期内的短周期振荡。对摄动方程做平近点角平均时，求和只剩 $k=0$ 项，长期项与短周期项的分离就落在这一层\cite{correiaTidalEvolutionRheological2022}。

计算上常用三条路线。低偏心率时把系数展成 $e$ 的幂级数，前几阶收敛很快。中高偏心率用递推关系，Murray 与 Dermott 给出了递推格式\cite{murraySolarSystemDynamics1999}。也可以直接对积分式做数值积分或快速傅里叶变换，Correia 与 Valente 用积分式计算出到 $e^6$ 的显式系数表\cite{correiaTidalEvolutionRheological2022}。

## 在摄动分析中的位置

摄动函数按轨道根数展开时，半径幂与真近点角三角函数的乘积正是汉森系数的定义形式，于是偏心率与平近点角的依赖可以整体收进汉森系数，倾角与升交点经度的依赖留在倾角函数里。第三体摄动与中心天体非球形引力摄动的位函数展开都用这层分离\cite{murraySolarSystemDynamics1999}。

平均化把快变量消去，得到的长期演化方程里，偏心率依赖仍然是汉森系数取 $k=0$ 的形式。处在平均运动共振中的轨道，共振条件把平近点角组合固定，参与共振的只有少数几个 $k$ 项，这些项的幅值由对应的汉森系数给出。频率接近通约时，共振项的分母趋近于零，形成[小分母](/glossary/fundamentals/small-denominator/)，项的量级由汉森系数与小分母共同决定。把[吻切轨道根数](/glossary/fundamentals/osculating-orbital-elements/)转换成平均根数时，同样先按平近点角展开再取平均，用的还是这族系数。

## 地月空间中的应用

环月轨道器受月球非球形引力、地球与太阳第三体引力、太阳光压等摄动，地月平动点轨道受地球、月球与太阳引力和太阳光压。分析长期演化与设计轨道保持时，先对平近点角平均，再把偏心率相关部分写成汉森系数，可以把量级不同、周期不同的摄动源放进同一套平均方程。

环月低轨道的偏心率通常很小，按 $e$ 的幂级数截断到低阶即可，椭圆转移轨道与高偏心率轨道段则需要递推或数值积分保证精度。存在平均运动共振的轨道，参与共振的项对应少数几个 $k$，汉森系数决定这些项的幅值随偏心率的变化，是判断共振强度与长期稳定性的入口。

## 与相邻概念的辨析

平均化方法是处理手段，汉森系数是展开后的系数族。平均化保留 $k=0$ 项，短周期修正来自 $k\ne0$ 项，两者不在同一层。

Hansen 摄动法是 Battin 书中与 Cowell 法、Encke 法并列的摄动数值积分方法，名字来自同一位作者，与汉森系数不是同一概念\cite{battinIntroductionMathematicsMethods1999}。

拉普拉斯系数处理半长轴比与会合角，用于展开互扰天体的距离倒数。汉森系数处理偏心率与平近点角，两者在位函数展开中配合使用，不能互相替代。

汉森系数也不是一般意义上的傅里叶系数。它专指椭圆运动展开中这一族系数，自变量是平近点角，系数只含偏心率。

## 相关概念

- [轨道摄动（Orbital Perturbations）](/glossary/fundamentals/orbital-perturbations/)
- [平均化方法（Averaging Method）](/glossary/dynamics/foundations/averaging-method/)
- [小分母（Small Denominator）](/glossary/fundamentals/small-denominator/)
- [吻切轨道根数（Osculating Orbital Elements）](/glossary/fundamentals/osculating-orbital-elements/)
