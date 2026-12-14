---
title: "sing-box 客户端基础教程：新一代全平台通用代理内核指南"
description: "介绍新一代高性能通用代理平台 sing-box 的核心特点、与 Mihomo 的差异、以及 Hiddify/SFA/SFI 等图形客户端使用方法。"
category: "客户端教程"
publishedAt: "2026-12-06"
updatedAt: "2026-12-14"
readingTime: "约 7 分钟"
isHowTo: true
answerFirst: "sing-box 是采用 Go 语言编写的新一代通用代理内核，内存占用更低、连接并发性能优异，原生支持 VLESS、REALITY、Hysteria2、TUIC、Trojan 与 Shadowsocks。普通用户无需手写 JSON，可直接使用官方 SFI（iOS）、SFA（Android）、SFM（macOS）或第三方壳客户端 Hiddify 导入机场订阅。"
keywords: ["sing-box", "Hiddify", "VLESS", "Hysteria2"]
faqs:
  - question: "机场没有提供 sing-box 订阅链接怎么办？"
    answer: "如果机场仅提供 Clash 或通用 Base64 订阅，可以使用支持自动解析多格式订阅的 Hiddify 客户端直接导入，无需手动转换 JSON。"
relatedHub:
  label: "Clash 客户端教程"
  href: "/clash-guide/"
---

## 一、为什么越来越多机场开始支持 sing-box？

随着 **VLESS + REALITY** 与 **Hysteria2** 协议普及（例如 [光年梯](/brands/guangnianti/) 全面支持 Hysteria2 与 VLESS），用户需要更轻量、跨平台且能完整发挥 QUIC 与多路复用性能的客户端内核。sing-box 正是在这一背景下成为与 Mihomo 并驾齐驱的主流内核。

## 二、常见 sing-box 图形客户端选择

- **Hiddify（全平台推荐）**：支持 Windows、macOS、Linux、iOS、Android，界面简洁，可直接吞吐 Clash 与 Base64 订阅。
- **SFA / SFI / SFM**：sing-box 官方客户端（分别对应 Android、iOS、macOS），原生读取 sing-box JSON 配置文件。

## 三、导入与运行要点

1. 打开 Hiddify 或官方客户端，点击「新建配置文件」→「从剪贴板导入」或「添加订阅 URL」。
2. 若机场支持直接输出 sing-box 订阅格式，优先复制 sing-box 专用链接。
3. 开启系统代理或 TUN 模式（移动端为 VPN 模式），确认地区分流规则已设为 `China` 或 `Rule` 模式即可。
