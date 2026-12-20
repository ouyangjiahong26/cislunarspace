---
title: GMOS 算法（GMOS Algorithm）
description: Gómez、Mondelo、Olikara、Scheeres 发展的拟周期不变环面族数值计算方法：在庞加莱截面上以有限节点参数化不变曲线，解打靶型修正方程后沿单参数延拓整族，可推广到高维环面并派生环面流形。
keywords: GMOS 算法, GMOS Algorithm, GMOS method, 不变环面, 拟周期轨道, 不变曲线, 预测校正, 单参数延拓, 环面流形
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: GMOS 算法（GMOS Algorithm）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: GMOS 算法详解 | 术语定义
  description: Gómez、Mondelo、Olikara、Scheeres 发展的拟周期不变环面族数值计算方法：在庞加莱截面上以有限节点参数化不变曲线，解打靶型修正方程后沿单参数延拓整族，可推广到高维环面并派生环面流形。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: GMOS 算法详解 | 术语定义
  description: Gómez、Mondelo、Olikara、Scheeres 发展的拟周期不变环面族数值计算方法：在庞加莱截面上以有限节点参数化不变曲线，解打靶型修正方程后沿单参数延拓整族，可推广到高维环面并派生环面流形。
  image: /logo.png
permalink: /glossary/dynamics/foundations/gmos-algorithm/
aliases:
  - GMOS Algorithm
  - GMOS method
  - GMOS 算法
  - Gómez-Mondelo-Olikara-Scheeres 方法
related:
  - ref: fundamentals/invariant-torus
    relation: related
  - ref: orbits/multiple-shooting
    relation: related
  - ref: fundamentals/lindstedt-poincare-method
    relation: related
  - ref: dynamics/numerical-methods/continuation
    relation: related
  - ref: dynamics/libration-point-orbits/invariant-manifold
    relation: related
---

# GMOS 算法（GMOS Algorithm）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

GMOS 算法是计算拟周期不变环面族的一类数值方法，适用于自治系统与时间周期受迫的非自治系统，名字取自四位开发者 Gómez、Mondelo、Olikara 与 Scheeres 的姓氏首字母。方法由 Gómez 与 Mondelo 在 2001 年提出\cite{gomezDynamicsCollinearEquilibrium2001}，其后由 Olikara 与 Scheeres 系统增强，并推广到配点等更多表述\cite{olikaraComputationQuasiperiodicTori2017}。算法把环面求解降维为庞加莱截面上的不变曲线求解：用有限个节点参数化表示不变曲线，以节点状态与旋转数为未知量构造打靶型修正方程，解出不变曲线后由截面映射迭代重构整个环面，再用预测校正沿单参数延拓出整族环面\cite{mccarthyConstructionHeteroclinicConnections2023}。

## 方法结构

算法由三层嵌套的步骤组成。

截面降维。拟周期轨道永不闭合，不能像周期轨道那样以状态回归条件直接打靶。取一个与流横截的庞加莱截面，非自洽系统改用频闪映射，环面与截面相交得到一条闭合的不变曲线，环面求解化为曲线上的有限维问题。

参数化与修正。不变曲线用 $N$ 个节点离散，节点之间以样条插值连接。未知量取各节点状态加旋转数（截面映射下曲线每圈的平均角位移），约束条件为截面映射把每个节点送到插值曲线下一节点的位置，即不变性条件，再配以相位固定条件与族参数约束消除退化自由度。所得非线性方程组用牛顿迭代求解，本质上是针对不变性条件的微分校正，可以组织成单打靶、多重打靶或配点格式\cite{olikaraComputationQuasiperiodicTori2017}。

预测校正延拓。得到一个环面后，沿族参数（雅可比常数、振幅分量等）外推预测下一个成员的初值，再校正收敛，逐点延拓出整族解\cite{gomezDynamicsCollinearEquilibrium2001}。延拓的一般机制见 [延拓（Continuation）](/glossary/dynamics/numerical-methods/continuation/)。

两个方向的能力扩展使该方法超出二维环面。其一，纳入更多独立频率即可把方法推广到三维及更高维环面。其二，在不变曲线上沿轨道传播状态转移矩阵，由其特征分解得到环面的局部稳定与不稳定方向，逐节点积分可生成环面稳定流形与不稳定流形，作为拟周期轨道之间转移设计的基础\cite{mccarthyConstructionHeteroclinicConnections2023}。

## 在地月空间中的应用

McCarthy 与 Howell 用 GMOS 计算地月圆型限制性三体问题中共线平动点附近的拟周期轨道族及其不变流形，在截面上匹配不同族之间稳定流形与不稳定流形的交点，构造拟周期轨道间的异宿连接族，并把解过渡到星历模型验证几何构型的保持\cite{mccarthyConstructionHeteroclinicConnections2023}。这类连接刻画了三体系统中流动的全局结构，是拟周期任务轨道之间低能耗转移的设计基础。Olikara 的博士论文在同一框架下用配点技术统一处理环面与异宿连接的计算\cite{olikaraComputationQuasiperiodicTori2017}。

## 与相邻概念的关系

- 与不变环面：不变环面是被计算的动力系统对象，GMOS 是计算它的算法，[不变环面与准周期轨道](/glossary/fundamentals/invariant-torus/)词条讲对象本身的几何与任务意义。
- 与多重打靶法：GMOS 的修正方程可以组织成多重打靶格式，但[多重打靶法](/glossary/orbits/multiple-shooting/)是通用的边值问题求解框架，GMOS 特指针对不变曲线不变性条件与环面族延拓的这套构造。
- 与 Lindstedt-Poincaré 方法：[Lindstedt-Poincaré 方法](/glossary/fundamentals/lindstedt-poincare-method/)以半解析级数构造平动点附近的周期与拟周期解并为数值精化供初值，GMOS 不依赖解析展开，直接数值求解不变曲线，对不变曲线出现尖角、低阶 Fourier 展开难以逼近的成员仍可工作。
- 与不变流形：环面流形是 GMOS 输出的直接延伸，计算思路见[不变流形](/glossary/dynamics/libration-point-orbits/invariant-manifold/)词条。

## 相关概念

- [不变环面与准周期轨道（Invariant Torus & Quasi-Periodic Tori）](/glossary/fundamentals/invariant-torus/)
- [多重打靶法（Multiple Shooting Method）](/glossary/orbits/multiple-shooting/)
- [Lindstedt-Poincaré 方法（Lindstedt-Poincaré Method）](/glossary/fundamentals/lindstedt-poincare-method/)
- [延拓（Continuation）](/glossary/dynamics/numerical-methods/continuation/)
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [拟周期远距离逆行轨道（Quasi-Periodic Distant Retrograde Orbit, QPDRO）](/glossary/orbits/quasi-periodic-dro/)
