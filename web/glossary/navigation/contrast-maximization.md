---
title: 对比度最大化（Contrast Maximization, CMax）
description: 把事件流按候选运动参数扭曲并聚合成图像、以图像锐度为目标函数估计运动参数的事件相机框架，用于自运动与光流估计，月面着陆自运动估计竞赛的冠军方案采用该框架。
keywords: 对比度最大化, Contrast Maximization, CMax, contrast maximization, 事件相机, 自运动估计, 光流, 扭曲事件图像, IWE, 月面着陆, 频域
aliases:
  - Contrast Maximization
  - CMax
  - contrast maximization
  - 对比度最大化
author: 天疆说
date: 2026-12-08
lastUpdated: 2026-12-08
wechatShare:
  title: 对比度最大化（Contrast Maximization, CMax）
  desc: 按候选运动参数扭曲事件聚合成图像，以锐度为目标估计运动。
  image: /logo.png
og:
  title: 对比度最大化（Contrast Maximization, CMax）详解 | 术语定义
  description: 把事件流按候选运动参数扭曲并聚合成图像、以图像锐度为目标函数估计运动参数的事件相机框架，用于自运动与光流估计。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 对比度最大化（Contrast Maximization, CMax）详解 | 术语定义
  description: 按候选运动参数扭曲事件聚合成图像，以锐度为目标估计运动。
  image: /logo.png
permalink: /glossary/navigation/contrast-maximization/
related:
  - ref: navigation/event-camera
    relation: related
  - ref: navigation/image-of-warped-events
    relation: related
---

# 对比度最大化（Contrast Maximization, CMax）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

对比度最大化（Contrast Maximization, CMax）是事件相机的运动估计框架：把事件流按候选运动参数经扭曲模型映射到参考时刻并聚合成[扭曲事件图像（IWE）](/glossary/navigation/image-of-warped-events/)，运动参数正确时同一点的事件对齐，图像最锐化，因此速度估计等价于最大化扭曲图像的锐度。Gallego、Rebecq 与 Scaramuzza 提出的统一框架把它应用于运动、深度与光流估计\cite{gallegoUnifyingContrast2018,fantiEventBasedLunar2026}。

事件相机的自运动估计（ego-motion estimation）技术路线中，对比度最大化是当前最先进的算法之一，与时空配准、基于熵的方法并列\cite{fantiEventBasedLunar2026}。

## 频域目标函数变体

常用的目标函数只在空间域计算，在精细纹理上病态。欧洲空间局 ELOPE 月面着陆自运动估计竞赛中夺冠的 SOMIS-LAB 方案转向频域：先对扭曲事件图像用 Sobel 算子取梯度幅值，得到差分扭曲事件图像（Differentiated IWE, DIWE），再经快速傅里叶变换取频谱，用高斯高通滤波器提取高频分量，目标函数取高频能量占比。该方案自适应截断事件窗口，避免了固定时间分箱，在竞赛中以最高精度获得第一名\cite{fantiEventBasedLunar2026}。

## 竞赛验证

ELOPE 竞赛面向月球南极着陆的自运动估计，用单个事件相机的公开数据集评测，44 支队伍参赛、21 支进入最终榜单，仅前三名的成绩超过了基于帧的基线。事件驱动的对比度最大化方案夺得第一，其后是单应性方法与稠密光流方案\cite{fantiEventBasedLunar2026}。

## 相关概念

- [事件相机（Event Camera）](/glossary/navigation/event-camera/)
- [扭曲事件图像（Image of Warped Events, IWE）](/glossary/navigation/image-of-warped-events/)
