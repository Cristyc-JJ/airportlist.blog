---
title: "Stash 客户端配置指南：iOS 与 macOS 通用 Clash 规则工具"
description: "介绍 Apple 生态下原生兼容 Clash/Mihomo 配置的 Stash 客户端，包含订阅导入、策略组切换与复写规则用法。"
category: "客户端教程"
publishedAt: "2026-12-06"
updatedAt: "2026-12-14"
readingTime: "约 6 分钟"
isHowTo: true
answerFirst: "Stash 是专为 iOS、iPadOS 与 macOS 设计的代理客户端，最大优势在于原生完整支持 Clash / Mihomo YAML 配置文件与分流策略组，界面现代化且支持 iCloud 跨设备同步配置。"
keywords: ["Stash", "iOS Clash", "macOS代理", "Clash客户端"]
faqs:
  - question: "Shadowrocket 和 Stash 该选哪一个？"
    answer: "如果你追求轻量简单、偶尔开关，Shadowrocket 足够好用且价格更低；如果你习惯 Clash 的完整 YAML 策略组（如按流媒体/AI/地区自动分组），并且希望 iPhone 和 Mac 共用同一套配置，Stash 会更顺手。"
relatedHub:
  label: "Clash 客户端教程"
  href: "/clash-guide/"
---

## 一、Stash 的核心优势

相比 Shadowrocket 的传统列表界面，Stash 直接以 Clash 配置文件为核心驱动：
- 机场下发的 Clash 策略组（如 `Auto - 自动选择`、`AI 专用`、`流媒体解锁`）在 Stash 中可以原汁原味呈现；
- 支持 **HTTP/HTTPS 抓包重写**与脚本扩展；
- 原生支持 Shadowsocks、Trojan、VLESS 与 Hysteria2 等现代协议。

## 二、快速上手步骤

1. 在非大陆区 App Store 下载并安装 Stash。
2. 打开 Stash，进入首页的 **配置文件（Profiles）**，点击 **从 URL 下载**，粘贴机场提供的 Clash 订阅链接。
3. 选中该配置文件，点击底部的 **启动（Start）** 按钮并允许系统添加 VPN 配置文件。
4. 在 **策略组** 页面中即可查看各分组当前命中的节点，建议将出站模式保持在 **规则模式（Rule）**。
