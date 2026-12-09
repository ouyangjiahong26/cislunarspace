---
title: 扭曲事件图像（Image of Warped Events, IWE）
description: 按候选运动参数把事件流映射到参考时刻并聚合而成的图像，图像锐度作为运动参数的目标函数，是对比度最大化框架的核心中间量。
keywords: 扭曲事件图像, Image of Warped Events, IWE, image of warped events, 对比度最大化, CMax, DIWE, 事件相机, 自运动估计, 光流
aliases:
  - Image of Warped Events
  - IWE
  - image of warped events
  - 扭曲事件图像
  - 扭曲事件图
author: 天疆说
date: 2026-12-09
lastUpdated: 2026-12-09
wechatShare:
  title: 扭曲事件图像（Image of Warped Events, IWE）
  desc: 按候选运动参数扭曲事件聚合而成的图像，锐度即运动目标函数。
  image: /logo.png
og:
  title: 扭曲事件图像（Image of Warped Events, IWE）详解 | 术语定义
  description: 按候选运动参数把事件流映射到参考时刻并聚合而成的图像，图像锐度作为运动参数的目标函数，是对比度最大化框架的核心中间量。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 扭曲事件图像（Image of Warped Events, IWE）详解 | 术语定义
  description: 按候选运动参数扭曲事件聚合而成的图像，锐度即运动目标函数。
  image: /logo.png
permalink: /glossary/navigation/image-of-warped-events/
related:
  - ref: navigation/contrast-maximization
    relation: related
  - ref: navigation/event-camera
    relation: related
---

# 扭曲事件图像（Image of Warped Events, IWE）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

扭曲事件图像（Image of Warped Events, IWE）是[对比度最大化](/glossary/navigation/contrast-maximization/)（Contrast Maximization, CMax）框架的中间量：取一段事件集合，按候选运动参数 $\mathbf{v}$ 与已知扭曲模型 $\mathcal{W}_{\mathbf{v}}(\mathbf{e}_k,t_{\mathrm{ref}})$ 把每个事件映射到参考时刻 $t_{\mathrm{ref}}$，再聚合为一张图像\cite{fantiEventBasedLunar2026}。Gallego、Rebecq 与 Scaramuzza 提出的统一框架以该扭曲估计运动、深度与光流\cite{gallegoUnifyingContrast2018}。

## 锐度目标函数

速度估计等价于最大化扭曲图像的锐度：参数正确时同一场景点的事件在图像中对齐累积，形成最锐化的图像\cite{fantiEventBasedLunar2026}。对 IWE 用 Sobel 算子取梯度幅值得到差分扭曲事件图像（Differentiated IWE, DIWE）是频域目标函数的中间步骤，展开细节见[对比度最大化](/glossary/navigation/contrast-maximization/)词条\cite{fantiEventBasedLunar2026,gallegoUnifyingContrast2018}。

## 相关概念

- [对比度最大化（Contrast Maximization, CMax）](/glossary/navigation/contrast-maximization/)
- [事件相机（Event Camera）](/glossary/navigation/event-camera/)
