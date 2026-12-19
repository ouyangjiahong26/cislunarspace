---
title: Dual-relay
description: A relay communications architecture composed of one low lunar circular orbit satellite and one cislunar halo orbit satellite.
keywords: Dual-relay, relay communication, halo orbit, far side communication
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Dual-relay Communication Architecture
  desc: A cislunar relay communications system composed of a circular-orbit satellite and a halo-orbit satellite.
  image: /logo.png
permalink: /en/glossary/communication/dual-relay/
---

# Dual-relay

## Definition

A two-node cislunar relay communications architecture composed of one low lunar circular orbit satellite and one Earth-Moon L2 libration-point halo orbit satellite.

## Physical Mechanism and Engineering Value

Far-side lunar probes are blocked by the Moon itself and cannot establish direct line-of-sight communication with Earth. Although a single libration-point halo relay satellite can maintain long-term visibility of the far side, blind zones still exist at certain orbital phases or for high-inclination landing areas \cite{grebowMultibodyOrbitArchitectures2008}. The dual-relay architecture adds a node in a low lunar circular orbit, combining the low-orbit satellite's frequent overhead passes with the halo satellite's wide-area line-of-sight relay to build a two-hop inter-satellite forwarding link. This design significantly reduces the transmit power requirements of lunar surface terminals and extends the communication coverage duration in the lunar south pole and shadowed craters on the far side.

## Related Concepts

- [Far Side Communication](/en/glossary/communication/far-side-communication/)
- [L2 Point Relay Communication](/en/glossary/communication/l2-point-relay-communication/)
- [Inter-Satellite Link](/en/glossary/communication/inter-satellite-visibility/)

## References

- Yuan et al., 2024, Configuration design and coverage characteristics analysis of cislunar relay communication systems.
