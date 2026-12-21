---
title: 概率密度函数变换法则（PDF Transformation Rule）
description: 已知随机向量间的连续一对一变换时，通过雅可比行列式将一个变量的概率密度函数变换为另一个变量概率密度函数的规则。
keywords: 概率密度函数变换法则, PDF Transformation Rule
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 概率密度函数变换法则（PDF Transformation Rule）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 概率密度函数变换法则详解 | 术语定义
  description: 已知随机向量间的连续一对一变换时，通过雅可比行列式将一个变量的概率密度函数变换为另一个变量概率密度函数的规则。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 概率密度函数变换法则详解 | 术语定义
  description: 已知随机向量间的连续一对一变换时，通过雅可比行列式将一个变量的概率密度函数变换为另一个变量概率密度函数的规则。
  image: /logo.png
permalink: /glossary/fundamentals/pdf-transformation-rule/
---

# 概率密度函数变换法则（PDF Transformation Rule）

## 定义

概率密度函数变换法则给出当随机向量之间存在连续、可微且一一对应的变换时，如何由一个随机向量的概率密度函数得到另一个的概率密度函数：新密度等于原密度在逆变换处的值乘以逆变换雅可比行列式的绝对值。它是求解不确定 Lambert 问题等概率轨道分析问题的基础 \cite{hallHigherorderSensitivityMatrix2020}。

## 物理机制与工程价值

这个法则的本质是概率质量守恒：随机点落在原空间无穷小体积元内的概率等于它落在变换后对应体积元内的概率，而两个体积元之比正是雅可比行列式的绝对值，所以密度必须按这一比值缩放才能保持总概率为一。线性高斯情形下法则退化为协方差矩阵的合同变换。对非线性变换，雅可比逐点变化，密度在行列式缩小的地方被放大，在行列式趋于零的折点处出现奇异性。在地月空间的轨道分析中，这个变换把初始状态或初始速度方向的误差分布映射为到达状态、近月点参数或轨道根数的分布：不确定 Lambert 问题把初始位置误差经 Lambert 解算器映射到到达端，高阶灵敏度矩阵给出映射的雅可比及其非线性修正 \cite{hallHigherorderSensitivityMatrix2020}，可达集与碰撞概率计算也依赖同一法则 \cite{schumacherUncertainLambertProblem2015}。使用时要求变换可逆且可微，多值映射要按分支分别计算再叠加，并要识别雅可比接近奇异的区域。

## 相关概念

- [控制正则化（Control Regularization）](/glossary/fundamentals/control-regularization/)
- Cholesky因子分解（Cholesky Factorization）
- [SPICE 星历工具包（Spacecraft Planet Instrument C-matrix Events）](/glossary/other/spice/)
- 抛物线轨道（Parabolic Orbit）
- [误差演化（Uncertainty Propagation）](/glossary/fundamentals/uncertainty-propagation/)
- [偏导数阵（Jacobian Matrix）](/glossary/fundamentals/jacobian-matrix/)
- [兰伯特问题（Lambert's Problem）](/glossary/fundamentals/lamberts-problem/)
- [自适应多项式混沌展开（Adaptive Polynomial Chaos Expansion）](/glossary/dynamics/libration-point-orbits/apce/)
