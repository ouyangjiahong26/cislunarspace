---
title: Gravitational Light Deflection
description: One of the effects of general relativity. When an electromagnetic signal passes near a massive body, the gravitational field bends its propagation path, making the actual transmission distance greater than the straight-line distance. In one-way ranging modeling in cislunar space, gravitational deflection corrections caused by the Sun, Earth, Moon, and other bodies must be considered.
keywords: gravitational light deflection, Gravitational Light Deflection, three-body problem, coordinate systems, integration
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Gravitational Light Deflection
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Gravitational Light Deflection Explained | Term Definition
  description: One of the effects of general relativity. When an electromagnetic signal passes near a massive body, the gravitational field bends its propagation path, making the actual transmission distance greater than the straight-line distance. In one-way ranging modeling in cislunar space, gravitational deflection corrections caused by the Sun, Earth, Moon, and other bodies must be considered.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Gravitational Light Deflection Explained | Term Definition
  description: One of the effects of general relativity. When an electromagnetic signal passes near a massive body, the gravitational field bends its propagation path, making the actual transmission distance greater than the straight-line distance. In one-way ranging modeling in cislunar space, gravitational deflection corrections caused by the Sun, Earth, Moon, and other bodies must be considered.
  image: /logo.png
permalink: /en/glossary/fundamentals/gravitational-light-deflection/
---

# Gravitational Light Deflection

## Definition

Gravitational light deflection is one of the effects of general relativity: when an electromagnetic signal passes near a massive body, the gravitational field bends its propagation path toward the body, so the actual path is longer than the straight line joining the transmitter and the receiver and the arrival direction is shifted as well. In one-way ranging modeling in cislunar space, gravitational deflection corrections caused by the Sun, Earth, Moon, and other bodies must be considered \cite{CaoJianFengDiYueKongJianDanChengCeLiangGuanCeJianMoYuSuanFaShiXian2025a}.

## Physical Mechanism and Engineering Value

In the weak-field approximation a light ray passing a body of mass M with impact parameter b is deflected by an angle proportional to (1+γ) GM/(c² b). In general relativity the deflection at the limb of the Sun is about 1.75 arcseconds. Geometrically the deflection has two consequences: the optical path exceeds the straight-line distance, which appears as a propagation delay, and the apparent direction of the signal at the receiver differs from the geometric direction from the transmitter, which affects angular observations. Earth and Moon deflect far less than the Sun, but the signal path passes much closer to them, each correction varies with the distance and angle between the path and the body, and the solar term grows rapidly when the path approaches the direction of the Sun. One-way ranging records only the receive epoch, so clock offsets and light times must come from the model, and the light-time iteration has to include the extra path caused by gravitational deflection. Otherwise the correction error enters the ranging residuals directly and is absorbed by orbit parameters. Implementations of one-way measurement modeling in cislunar space generally compute the deflection correction of each body separately in the spirit of the IERS conventions and add them to the geometric path. Space-time reference system theory gives the derivation of these corrections and their range of validity \cite{michaelsoffelShiKongCanKaoXi2015}.

## Related Concepts

- Orbital Mechanics
- Coordinate Frame
- Integration
- [Gravitational Delay](/en/glossary/observation/gravitational-delay/)
- [Post-Newtonian Parameter, gamma](/en/glossary/fundamentals/gamma/)
- [Inter-Satellite Ranging](/en/glossary/navigation/inter-satellite-ranging/)
