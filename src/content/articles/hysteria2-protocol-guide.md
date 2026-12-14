---
title: "Hysteria2 协议是什么？技术特点、优缺点与适用条件解析"
description: "科普新一代基于 QUIC 的代理协议 Hysteria2：解析其暴力拥塞控制原理、高丢包弱网提速优势、UDP QoS 限制与客户端要求。"
category: "线路与协议"
cluster: "E"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
verifiedAt: "2026-12-14"
readingTime: "约 7 分钟"
answerFirst: "Hysteria2 是基于 UDP/QUIC 协议开发的新一代高速代理协议，专为存在较高丢包率的弱网或长距离跨境链路设计。它通过自定义的拥塞控制算法与 HTTP/3 伪装，在轻度丢包环境下依然能跑出高吞吐；但需要注意部分地区运营商在晚高峰可能对大流量 UDP 进行 QoS 限速，且需要 Mihomo 或 sing-box 内核的新版客户端才能支持。"
keywords: ["Hysteria2", "QUIC协议", "代理协议", "光年梯"]
faqs:
  - question: "为什么开启 Hysteria2 节点后，有时候反而比 Trojan 慢？"
    answer: "如果用户本地宽带或公司路由器对 UDP 流量做了严格限速或直接阻断，基于 UDP 的 Hysteria2 就会受影响。此时切换回基于 TCP 的 Trojan 或 VLESS 节点即可恢复。"
relatedHub:
  label: "机场知识百科"
  href: "/airport-knowledge/"
---

## 一、Hysteria2 的核心技术原理

传统基于 TCP 的代理协议一旦在跨国链路上出现 2%–5% 的丢包，TCP 的保守拥塞控制算法（如 CUBIC）就会大幅降低发送窗口，导致速度暴跌。**Hysteria2** 运行在 **UDP + QUIC** 之上，用更积极的带宽探测与发包节奏替代传统 TCP 退避机制，因此在有丢包的线路上依然能维持较高传输速率。

## 二、优缺点与使用条件

- **优点**：弱网与高延迟跨境段提速明显；支持端口跳跃（Port Hopping）抗阻断；伪装为标准 HTTP/3 流量。
- **使用条件**：必须使用支持 Hysteria2 的现代客户端（如 Clash Verge Rev、FlClash、sing-box、Hiddify、新版 Shadowrocket/Stash）。
- **代表品牌**：在 12 家核验品牌中，[光年梯（Lightyear）](/brands/guangnianti/) 原生部署了 VLESS、Trojan 与 Hysteria2 组合。
