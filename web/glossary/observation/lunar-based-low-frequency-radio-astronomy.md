---
title: 月基低频射电天文观测（Lunar-Based Low-Frequency Radio Astronomy）
description: 在月球表面或月球轨道部署低频射电接收设备，观测地球电离层截止频率以下的宇宙射电辐射的观测方式。地球电离层把 15 MHz 以下的射电波挡在地面之外，月球背面又屏蔽地球方向的人工无线电干扰，月面没有大气与电离层，三者共同构成低频观测窗口。代价是月夜长、供电与热控受限，多站干涉需要编队布站，数据回传依赖中继。
keywords: 月基低频射电天文观测, Lunar-Based Low-Frequency Radio Astronomy, 低频射电, 超长波, 月球背面, 射电天文, 月基观测
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-11-13
wechatShare:
  title: 月基低频射电天文观测详解
  desc: 电离层截止、月球背面屏蔽与低频射电观测的工程约束。
  image: /logo.png
og:
  title: 月基低频射电天文观测详解 | 术语定义
  description: 在月球表面或月球轨道部署低频射电接收设备，观测地球电离层截止频率以下的宇宙射电辐射，辨析其与地基射电观测、空间低频干涉的边界。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 月基低频射电天文观测详解 | 术语定义
  description: 在月球表面或月球轨道部署低频射电接收设备，观测地球电离层截止频率以下的宇宙射电辐射，辨析其与地基射电观测、空间低频干涉的边界。
  image: /logo.png
permalink: /glossary/observation/lunar-based-low-frequency-radio-astronomy/
aliases:
  - Lunar-Based Low-Frequency Radio Astronomical Observation
  - 月基低频射电观测
  - 月基射电天文观测
related:
  - ref: observation/observation-constellation
    relation: related
  - ref: observation/cislunar-libration-point-constellation
    relation: related
  - ref: observation/kordylewski-clouds
    relation: related
---

# 月基低频射电天文观测（Lunar-Based Low-Frequency Radio Astronomy）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

月基低频射电天文观测是在月球表面或月球轨道部署低频射电接收设备，观测地球电离层截止频率以下的宇宙射电辐射的观测方式。地面射电天文受电离层阻挡，15 MHz 以下的射电波无法穿透电离层到达地面，这一段频谱只能从空间观测，月基是其中的一种平台\cite{macdowallSolarImagingRadio2005}。接收设备放在月球背面时，月球本体屏蔽地球方向的人工无线电干扰，为低频观测提供接近无干扰的环境\cite{LongJiangYiHao2026}。

## 观测机制

低频射电观测能否开展，取决于观测位置的电磁环境，月基观测的可用性来自三层条件的叠加。

- 电离层截止。地球电离层对低频射电波呈现反射与吸收，频率越低影响越强。太阳成像射电阵列（Solar Imaging Radio Array, SIRA）任务给出的截止频率为 15 MHz，低于该频率的观测必须离开地面\cite{macdowallSolarImagingRadio2005}。
- 月球背面屏蔽。月球本体挡住地球方向的无线电信号，背面朝向地球一侧的干扰被压低，这是月背开展低频观测的核心条件\cite{LongJiangYiHao2026}。
- 月面无大气与电离层。月面没有大气吸收、电离层折射、天气衰减，接收设备可以工作在接近自由空间的条件下。

观测手段分单站与多站两类。单站用低频射电频谱仪测量连续谱与射电爆发。多站用编队或分布式布站做干涉测量，角分辨率由基线与波长之比决定，低频段要获得有意义的角分辨率，基线需要做到公里量级，SIRA 方案用 12 到 16 颗微卫星布设公里级基线\cite{macdowallSolarImagingRadio2005}。

## 工程约束

- 月夜与能源。月面昼夜交替周期约 29.5 个地球日，月夜连续约 14 个地球日，太阳能供电与热控需按长夜设计。
- 数据回传。月球背面与地球之间没有直达链路，观测数据需经中继星转发，嫦娥四号任务用地月 L2 点 Halo 轨道的中继星承担这一职能\cite{WuWeiRenChangE4HaoYueQiuBeiMianRuanZhaoLuRenWuSheJi2017}。
- 干扰抑制。月球背面并非绝对静默，龙江二号任务对复杂电磁干扰做了标定与抑制\cite{WeiMingChuanShouKeZiZhuDiYueZhuanYiWeiWeiXingLongJiangErHao2020}。
- 布站与编队。月面多站干涉受地形与着陆点限制，环月编队需要保持基线构型，两者都对轨道与姿态控制提出要求。

## 任务实践

嫦娥四号把低频射电天文观测列为月球背面科学探测目标，并用中继星解决月背通信\cite{WuWeiRenChangE4HaoYueQiuBeiMianRuanZhaoLuRenWuSheJi2017}。龙江一号与龙江二号组成双星编队，搭载 1 MHz 到 30 MHz 低频射电探测载荷，计划以 1 km 到 10 km 的间距验证超长波干涉测量\cite{LongJiangYiHao2026}。龙江一号在地月转移段出现控制异常，未能进入月球轨道，双星编队干涉验证没有实施，低频射电探测由龙江二号单独完成。龙江二号进入环月轨道，用低频射电探测仪开展探测，任务关键技术包括复杂电磁干扰的标定与抑制、宽视场三维基线干涉测量\cite{WeiMingChuanShouKeZiZhuDiYueZhuanYiWeiWeiXingLongJiangErHao2020}。

## 与相邻概念的区别

地基射电天文受电离层截止与人工干扰限制，无法覆盖 15 MHz 以下的频段。空间低频干涉在自由空间布站，不受月面环境约束，但没有月球本体的屏蔽。月基观测把平台放在月面或环月轨道，以月球屏蔽换取低频段的电磁环境，代价是月面环境约束与中继链路依赖。

## 相关概念

- [观测星座（Observation Constellation）](/glossary/observation/observation-constellation/)
- [地月平动点星座（Cislunar Libration Point Constellation）](/glossary/observation/cislunar-libration-point-constellation/)
- [Kordylewski云（Kordylewski Clouds）](/glossary/observation/kordylewski-clouds/)
