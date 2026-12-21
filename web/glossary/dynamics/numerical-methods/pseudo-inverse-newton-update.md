---
title: 伪逆牛顿更新（Pseudo-inverse Newton Update）
description: 多重打靶中雅可比矩阵不可逆时，用 Moore-Penrose 伪逆代替逆矩阵计算修正步的牛顿迭代。
keywords: 伪逆牛顿更新, Pseudo-inverse Newton Update, 轨道力学, 最优控制, 轨迹优化
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 伪逆牛顿更新（Pseudo-inverse Newton Update）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 伪逆牛顿更新详解 | 术语定义
  description: 多重打靶中雅可比矩阵不可逆时，用 Moore-Penrose 伪逆代替逆矩阵计算修正步的牛顿迭代。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 伪逆牛顿更新详解 | 术语定义
  description: 多重打靶中雅可比矩阵不可逆时，用 Moore-Penrose 伪逆代替逆矩阵计算修正步的牛顿迭代。
  image: /logo.png
permalink: /glossary/dynamics/numerical-methods/pseudo-inverse-newton-update/
---

## 定义

伪逆牛顿更新是多重打靶法中的一种修正步计算方法。标准牛顿迭代用雅可比矩阵的逆求解修正量 $\delta\mathbf{x}=-\mathbf{J}^{-1}\mathbf{F}$，当自由变量与约束数量不等或雅可比矩阵奇异时逆不存在，此时用 Moore-Penrose 伪逆 $\mathbf{J}^{+}$ 代替，修正量 $\delta\mathbf{x}=-\mathbf{J}^{+}\mathbf{F}$ 给出残差最小的最小范数解 \cite{kakoiAccessMarsEarth2014}。

## 物理机制与工程价值

伪逆通过奇异值分解计算，把小于阈值的奇异值置零，等价于在残差最陡下降方向上取步长，同时避免放大病态方向。在多脉冲转移设计中，约束数常多于自由变量数，伪逆给出最小二乘意义上的最优修正；在自由变量过多时，它选最小范数的修正，避免修正量无谓地分散到所有变量上。与阻尼牛顿法（Levenberg-Marquardt）相比，伪逆法不需要调节阻尼参数，但阈值选择仍会影响收敛。该方法是微分修正工具箱里处理病态与超定问题的常用备选。

## 相关概念

- [混合差分动态规划（Hybrid Differential Dynamic Programming）](/glossary/dynamics/optimal-control/hddp/)
- [形状法（Shape Method）](/glossary/dynamics/optimal-control/shape-based-method/)
- 差分动态规划（Differential Dynamic Programming, DDP）
- 二阶锥规划（Second-Order Cone Programming, SOCP）
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [牛顿拉夫森法（Newton-Raphson Method）](/glossary/dynamics/numerical-methods/newton-raphson-method/)
- [状态转移矩阵](/glossary/fundamentals/stm/)
