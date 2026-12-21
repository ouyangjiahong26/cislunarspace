---
title: 后牛顿参数（Post-Newtonian Parameter, gamma）
description: 后牛顿近似中表征空间弯曲程度的无量纲参数，广义相对论预测其值为1。出现在GCRS与BCRS坐标转换公式中，是确定引力场对坐标变换影响的关键参数。
keywords: 后牛顿参数, Post-Newtonian Parameter, gamma, gamma, fundamentals
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 后牛顿参数（Post-Newtonian Parameter, gamma）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 后牛顿参数详解 | 术语定义
  description: 后牛顿近似中表征空间弯曲程度的无量纲参数，广义相对论预测其值为1。出现在GCRS与BCRS坐标转换公式中，是确定引力场对坐标变换影响的关键参数。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 后牛顿参数详解 | 术语定义
  description: 后牛顿近似中表征空间弯曲程度的无量纲参数，广义相对论预测其值为1。出现在GCRS与BCRS坐标转换公式中，是确定引力场对坐标变换影响的关键参数。
  image: /logo.png
permalink: /glossary/fundamentals/gamma/
---

# 后牛顿参数（Post-Newtonian Parameter, gamma）

## 定义

后牛顿参数 γ 是参数化后牛顿（PPN）形式体系中表征单位质量源产生空间弯曲程度的无量纲参数，广义相对论预测其值为 1。它出现在地心天球参考系（GCRS）与太阳系质心天球参考系（BCRS）的度规空间部分以及两系坐标变换的高阶项中，是确定引力场对坐标变换、光传播和时间变换影响的关键参数 \cite{CaoJianFengShiKongCanKaoXiDuiDiYueGuanCeJianMoYuYingYongDeYingXiang2025a}。

## 物理机制与工程价值

PPN 形式体系把度规按牛顿势的幂次展开，用一组参数刻画各种引力理论的差异，γ 与 β 是其中最基本的一对：β 度量引力场自身产生的非线性，γ 度量空间曲率的大小。γ 直接进入光线偏折角和引力时延的公式，二者都正比于 (1+γ)，也进入 GCRS 与 BCRS 之间空间坐标尺度和时间变换的相对论项，因此在参考系之间转换观测方向、光行时和钟速时，γ 的取值决定修正项的系数。地月空间的高精度观测建模需要在 BCRS 中统一处理地球、月球和太阳的引力势，再变换到地心参考系用于定轨，激光测距、甚长基线干涉测量（VLBI）和星间测距的相对论改正都按这一框架计算，时间尺度与空间参考系之间的关系由标准的时空参考系理论给出 \cite{michaelsoffelShiKongCanKaoXi2015}。工程上一般直接取 γ 等于 1 写入观测模型。检验引力理论的实验则把 γ 作为全局待估参数与轨道参数联合解算。若观测模型与轨道模型所用的 γ 不一致，会在测距和测角数据中引入随太阳视角变化的系统差。

## 相关概念

- 变结构滑模控制（Variable Structure Sliding Mode Control）
- [庞特里亚金最小值原理（Pontryagin Minimum Principle）](/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- 误差函数（Error Function）
- [洛伦兹收缩（Lorentz Contraction）](/glossary/fundamentals/lorentz-contraction/)
- [引力光线偏折（Gravitational Light Deflection）](/glossary/fundamentals/gravitational-light-deflection/)
- [惯性参考系](/glossary/fundamentals/inertial-reference-frames/)
- [质心惯性坐标系（Barycentric Inertial Frame）](/glossary/navigation/barycentric-inertial-frame/)
