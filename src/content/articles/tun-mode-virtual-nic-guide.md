---
title: "TUN 模式是什么？Clash 虚拟网卡工作原理与适用场景"
description: "科普 Clash Verge Rev、FlClash 与 sing-box 中的 TUN 模式：虚拟网卡（Virtual NIC）如何接管终端命令行、游戏与 UWP 应用流量。"
category: "线路与协议"
cluster: "E"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
verifiedAt: "2026-12-14"
readingTime: "约 7 分钟"
answerFirst: "TUN 模式是一种在操作系统网络层创建虚拟网卡（如 Meta / sing-tun）的工作机制。开启后，操作系统会将本机所有 TCP/UDP/ICMP 流量先路由至虚拟网卡，再由 Mihomo 或 sing-box 内核按规则分流转发。它解决了“系统代理”无法接管终端命令行（git/curl/npm）、游戏客户端与部分桌面软件流量的痛点。"
keywords: ["TUN模式", "虚拟网卡", "Clash TUN", "系统代理区别"]
faqs:
  - question: "开启 TUN 模式后，还需要同时开“系统代理”吗？"
    answer: "通常不需要。TUN 模式已经接管了全系统三层流量，如果仅开 TUN 即可满足需求，关闭系统代理可以避免部分软件出现双重代理异常。"
relatedHub:
  label: "Clash 客户端使用指南"
  href: "/clash-guide/"
---

## 一、系统代理 vs TUN 模式的工作层级差异

- **系统代理（System Proxy）**：仅在操作系统里设置一个 `127.0.0.1:7897` 的 HTTP/SOCKS 环境变量。浏览器会主动读取它，但很多命令行工具、游戏客户端或系统服务会直接忽略系统代理，导致“浏览器能上外网，终端却超时”。
- **TUN 模式（虚拟网卡）**：在网络层注册一张最高优先级的虚拟网卡并接管默认路由，任何应用程序发出的 IP 数据包都会经过 Clash 内核处理。

## 二、什么时候需要开启 TUN 模式？

1. 需要在 Windows PowerShell / CMD / WSL 中执行 `git clone`、`npm`、`pip`、`docker pull` 或 AI CLI 工具；
2. 需要使用 Telegram 桌面端语音、Discord 语音或某些不遵循系统代理的桌面软件；
3. 需要接管 UWP 应用或游戏客户端流量。

注意：Windows 端在 Clash Verge Rev 中开启 TUN 前，需先点击「服务模式」安装系统服务并授予管理员权限。如开启后无法上网，可查看 [TUN 模式开启后无法连接网络怎么办](/articles/tun-mode-no-internet-fix/)。
