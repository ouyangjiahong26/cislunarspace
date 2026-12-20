---
title: Image of Warped Events (IWE)
description: An image formed by mapping the event stream to a reference time according to candidate motion parameters and aggregating it, with image sharpness serving as the objective function of the motion parameters; it is the core intermediate quantity of the contrast maximization framework.
keywords: Image of Warped Events, IWE, contrast maximization, CMax, DIWE, event camera, ego-motion estimation, optical flow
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
  title: Image of Warped Events (IWE)
  desc: An image aggregated by warping events with candidate motion parameters; its sharpness is the motion objective function.
  image: /logo.png
og:
  title: Image of Warped Events (IWE) Explained | Term Definition
  description: An image formed by mapping the event stream to a reference time according to candidate motion parameters and aggregating it, with image sharpness serving as the objective function of the motion parameters; it is the core intermediate quantity of the contrast maximization framework.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Image of Warped Events (IWE) Explained | Term Definition
  description: An image aggregated by warping events with candidate motion parameters; its sharpness is the motion objective function.
  image: /logo.png
permalink: /en/glossary/navigation/image-of-warped-events/
related:
  - ref: navigation/contrast-maximization
    relation: related
  - ref: navigation/event-camera
    relation: related
---

# Image of Warped Events (IWE)

## Definition

The Image of Warped Events (IWE) is the intermediate quantity of the [Contrast Maximization](/en/glossary/navigation/contrast-maximization/) (CMax) framework: a segment of the event set is taken, each event is mapped to the reference time $t_{\mathrm{ref}}$ according to candidate motion parameters $\mathbf{v}$ and a known warp model $\mathcal{W}_{\mathbf{v}}(\mathbf{e}_k,t_{\mathrm{ref}})$, and the result is aggregated into an image\cite{fantiEventBasedLunar2026}. The unified framework proposed by Gallego, Rebecq, and Scaramuzza uses this warping to estimate motion, depth, and optical flow\cite{gallegoUnifyingContrast2018}.

## Sharpness Objective Function

Velocity estimation is equivalent to maximizing the sharpness of the warped image: when the parameters are correct, events from the same scene point align and accumulate in the image, forming the sharpest image\cite{fantiEventBasedLunar2026}. Applying a Sobel operator to the IWE to take gradient magnitudes yields the Differentiated IWE (DIWE), an intermediate step of the frequency-domain objective function; see [Contrast Maximization](/en/glossary/navigation/contrast-maximization/) for derivation details\cite{fantiEventBasedLunar2026,gallegoUnifyingContrast2018}.

## Related Concepts

- [Contrast Maximization (CMax)](/en/glossary/navigation/contrast-maximization/)
- [Event Camera](/en/glossary/navigation/event-camera/)
