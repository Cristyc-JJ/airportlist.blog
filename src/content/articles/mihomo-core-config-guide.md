---
title: "Mihomo（Clash Meta）内核与配置文件核心参数说明"
description: "解析 Clash Verge Rev、FlClash 等客户端底层的 Mihomo 内核特性、Rule 规则分流原理与常见 YAML 配置字段。"
category: "客户端教程"
publishedAt: "2026-12-06"
updatedAt: "2026-12-14"
readingTime: "约 7 分钟"
answerFirst: "Mihomo（原名 Clash Meta）是目前桌面与移动端 Clash 生态的核心开源代理内核，全面补齐了对 VLESS、REALITY、Hysteria2 等现代协议的支持，并提供 Fake-IP DNS 加速与精细化的进程/GeoSite 分流能力。"
keywords: ["Mihomo", "Clash Meta", "Clash配置文件", "规则分流"]
faqs:
  - question: "为什么老版 Clash 客户端无法导入光年梯或可信云的节点？"
    answer: "原版 Clash 内核早已停止维护，不支持 VLESS、REALITY 与 Hysteria2 协议。只要换用基于 Mihomo 内核的 Clash Verge Rev 或 FlClash 即可完整解析。"
  - question: "什么是 Fake-IP 模式？"
    answer: "Fake-IP 是一种 DNS 映射机制，客户端收到域名查询时先返回一个保留段虚拟 IP，省去本地等待真实 DNS 解析的时间，能显著加快网页首屏打开速度。"
relatedHub:
  label: "Clash 客户端教程"
  href: "/clash-guide/"
---

## 一、Mihomo 内核的核心演进

在原版 Clash 内核停更后，**Mihomo（原 Clash Meta）** 成为了整个生态的事实标准。相比旧内核，Mihomo 具备三大关键升级：
1. **现代协议全覆盖**：原生支持 `VLESS`（含 `XTLS-Vision` 与 `REALITY`）、`Hysteria2`、`TUIC`、`Trojan` 与 `Shadowsocks`。
2. **更强的分流规则引擎**：支持 `GEOSITE`、`GEOIP`、`PROCESS-NAME`（按进程名分流）以及 `RULE-SET` 远程规则集。
3. **内置 Sniffer 域名嗅探**：在 TUN 模式下即使应用直接发起 IP 连接，也能嗅探 TLS SNI 域名进行准确分流。

## 二、配置文件中你最需要看懂的四个区块

- `mixed-port: 7897`：本地 HTTP 与 SOCKS5 混合代理监听端口（Clash Verge Rev 默认常为 7897）。
- `dns:`：控制域名如何解析，包含 `enhanced-mode: fake-ip` 或 `redir-host`。
- `proxy-groups:`：策略组定义，例如 `select`（手动选择）、`url-test`（自动测速选最低延迟）、`fallback`（故障转移）。
- `rules:`：自上而下逐行匹配的分流规则，末行通常为 `MATCH,PROXY` 兜底。

对于大多数用户，直接使用机场下发的托管配置文件即可，无需手改 YAML；如需自定义某几个域名直连，建议使用客户端自带的“覆写（Merge/Script）”功能。
