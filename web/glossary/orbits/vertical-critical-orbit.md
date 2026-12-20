---
title: 垂直临界轨道（Vertical Critical Orbit）
description: 平面周期轨道族上面外稳定性走到边界的成员，Hénon 垂直稳定性参数等于正负一，三维周期族自此分岔。含判据、与稳定性指数两种写法的换算，以及作为晕轨道族起点的族谱位置。
keywords: 垂直临界轨道, Vertical Critical Orbit, VCO, 垂直稳定性, 垂直稳定性参数, 平面周期轨道, 三维周期轨道, 分岔, 晕轨道, CR3BP
author: 天疆说
date: 2026-11-10
lastUpdated: 2026-11-10
wechatShare:
  title: 垂直临界轨道（Vertical Critical Orbit）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 垂直临界轨道（Vertical Critical Orbit）详解 | 术语定义
  description: 平面周期轨道族上面外稳定性走到边界的成员，Hénon 垂直稳定性参数等于正负一，三维周期族自此分岔。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 垂直临界轨道（Vertical Critical Orbit）详解 | 术语定义
  description: 平面周期轨道族上面外稳定性走到边界的成员，Hénon 垂直稳定性参数等于正负一，三维周期族自此分岔。
  image: /logo.png
permalink: /glossary/orbits/vertical-critical-orbit/
aliases:
  - Vertical Critical Orbit
  - vertical critical orbit
  - 垂直临界轨道
  - 垂直临界周期轨道
  - VCO
related:
  - ref: orbits/lyapunov-orbit
    relation: related
  - ref: orbits/bifurcation
    relation: related
  - ref: orbits/vertical-orbit
    relation: related
  - ref: orbits/halo-orbit
    relation: related
  - ref: dynamics/libration-point-orbits/stability-index
    relation: related
  - ref: dynamics/libration-point-orbits/floquet-multiplier
    relation: related
---

# 垂直临界轨道（Vertical Critical Orbit）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

垂直临界轨道是平面周期轨道族上垂直稳定性走到边界的成员。平面轨道本身没有面外分量，它的面外扰动在未扰轨道附近满足一个周期系数的线性方程，面外单值矩阵的迹的一半给出垂直稳定性参数 $a_v$。$|a_v|<1$ 时面外扰动振荡，轨道垂直稳定。$|a_v|=1$ 是垂直稳定与垂直不稳定的分界，该成员称垂直临界轨道。$|a_v|>1$ 时面外扰动按指数增长，轨道垂直不稳定。三维周期族在这类临界成员处从平面族分岔，因此垂直临界轨道既是稳定性分类的边界，也是族谱延拓的分支节点 \cite{henonVerticalStabilityPeriodic1973,campbellBifurcationsFamiliesPeriodic1999}。

## 判据

取会合坐标系与归一化单位，平面周期轨道为 $(x(t),y(t),0)$，周期为 $T$。线性化后，面外坐标 $z$ 的方程与面内扰动解耦：

$$\ddot z=\Omega_{zz}(x(t),y(t),0)\,z=-\left[\frac{1-\mu}{r_1(t)^3}+\frac{\mu}{r_2(t)^3}\right]z,$$

即

$$\ddot z+q(t)z=0,\qquad q(t)=\frac{1-\mu}{r_1(t)^3}+\frac{\mu}{r_2(t)^3}>0.$$

这是一个周期系数的希尔方程。取两个基本解 $z_1$、$z_2$，初值分别为 $(z_1(0),\dot z_1(0))=(1,0)$ 与 $(z_2(0),\dot z_2(0))=(0,1)$，面外单值矩阵为

$$M_v=\begin{pmatrix}z_1(T)&z_2(T)\\\dot z_1(T)&\dot z_2(T)\end{pmatrix},\qquad \det M_v=1.$$

Hénon 的垂直稳定性参数取迹的一半：

$$a_v=\frac12\operatorname{tr}M_v=\frac12\left[z_1(T)+\dot z_2(T)\right].$$

面外 Floquet 乘子 $\lambda_v$ 与 $1/\lambda_v$ 满足 $\lambda_v+1/\lambda_v=2a_v$。据此分三类：

- $|a_v|<1$：乘子为共轭复对且落在单位圆上，面外扰动有界振荡，轨道垂直稳定。
- $|a_v|>1$：乘子为互反实对，面外扰动指数增长或衰减，轨道垂直不稳定。
- $|a_v|=1$：两个乘子合并到 $+1$ 或 $-1$，轨道垂直临界。

判据只用到面外单值矩阵，与面内稳定性无关。同一条平面轨道的面内与面外稳定性可以分别落在不同类别 \cite{henonVerticalStabilityPeriodic1973,seydelPracticalBifurcationStability2010}。

## 与稳定性指数的换算

站内[稳定性指数](/glossary/dynamics/libration-point-orbits/stability-index/)有两种常用写法，垂直临界在两种写法下的读数不同。

有符号写法 $\nu_v=(\lambda_v+1/\lambda_v)/2$ 就是 $a_v$，稳定区为 $|\nu_v|<1$，临界为 $|\nu_v|=1$。用它画 $\nu_v$ 随族参数变化的曲线，穿越 $\pm1$ 的位置即垂直临界成员。

取模写法 $\nu_v=(|\lambda_v|+1/|\lambda_v|)/2$ 在稳定成员上恒为 $1$，在临界成员上同样为 $1$，两种情形不可区分。用这一写法做族筛选时不能靠 $\nu_v=1$ 判定临界，要看面外乘子是否到达单位圆，或改用有符号写法 \cite{brouckeStabilityPeriodicOrbits1969,henonVerticalStabilityPeriodic1973}。

另有文献把 $\lambda+1/\lambda$ 直接记作稳定性参数，判据相应写成 $|a|\le2$，引用数值前先对齐是否含 $1/2$ 因子 \cite{brouckeStabilityPeriodicOrbits1969}。

## 分岔与族谱

沿平面周期轨道族连续改变幅值或雅可比常数，$a_v$ 连续变化。成员穿越 $|a_v|=1$ 时，面外乘子到达单位圆，平面轨道的面外稳定性改变，三维周期族在该成员处分岔。以该成员为起点，给面外分量一个小幅值后沿新分支做数值延拓，即可得到三维族 \cite{henonVerticalStabilityPeriodic1973,campbellBifurcationsFamiliesPeriodic1999}。同一条平面族上可以出现多个垂直临界成员，分别对应不同的三维分支 \cite{campbellBifurcationsFamiliesPeriodic1999,howellFamiliesOrbitsVicinity2001}。三维族本身还能继续分岔，晕族上分岔出新的三维周期解就是一例 \cite{howellThreeDimensionalPeriodic1999}。

晕轨道族是最典型的例子。平面 Lyapunov 族的垂直临界成员分岔出晕轨道族，线性极限对应面内与面外频率的 1:1 共振。三维族在临界点附近的面外幅值从小增大，与平面族共用该临界成员 \cite{gomezDynamicsMissionDesign2001Vol1,belloInvariantManifoldsLagrangian2010}。

## 与相邻概念的区别

- 与垂直轨道：垂直轨道是三维族本身，轨道有非零面外幅值。垂直临界轨道是平面族上的成员，面外幅值为零，只标记三维族分支的起点。两者不能互换 \cite{henonVerticalStabilityPeriodic1973}。
- 与垂直 Lyapunov 轨道：后者是垂直轨道的另一叫法，仍是三维族。站内另有[垂直Lyapunov轨道族](/glossary/dynamics/libration-point-orbits/vertical-lyapunov-orbit/)条目，两者指向同一族，三维族的完整介绍见[垂直轨道](/glossary/orbits/vertical-orbit/)。
- 与一般分岔点：分岔是更宽的机制，可由面内乘子、面外乘子或复共轭对穿越单位圆触发。垂直临界只指面外乘子对在 $\pm1$ 处的穿越，是分岔在平面到三维这一特定方向上的入口 \cite{seydelPracticalBifurcationStability2010}。

## 工程用法

- 族谱扫描。延拓平面族时同步积分面外变分方程，记录 $a_v$ 的符号与穿越。找到穿越后再切换到三维分支，比在三维空间里盲搜初值省力 \cite{campbellBifurcationsFamiliesPeriodic1999}。
- 三维轨道初值。以垂直临界成员为种子，给面外位置或速度一个小扰动，再用微分修正闭合三维周期解。晕轨道从这一步开始，由晕族再分岔出的三维族则以晕族成员为种子 \cite{howellThreeDimensionalPeriodic1999,howellFamiliesOrbitsVicinity2001}。
- 面外流形。越过垂直临界后，平面 Lyapunov 成员带面外不稳定模态，其面外稳定与不稳定流形可用于改变轨道面。Oshima 2019 用这一结构构造 NRHO 到平面 DRO 的转移 \cite{oshimaUseVerticalInstability2019}。

## 相关概念

- [Lyapunov 轨道（Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- [分岔（Bifurcation）](/glossary/orbits/bifurcation/)
- [垂直轨道（Vertical Orbit）](/glossary/orbits/vertical-orbit/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [稳定性指数（Stability Index）](/glossary/dynamics/libration-point-orbits/stability-index/)
- [Floquet 乘子（Floquet Multiplier）](/glossary/dynamics/libration-point-orbits/floquet-multiplier/)
