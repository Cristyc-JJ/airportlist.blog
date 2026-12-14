---
title: "FlClash 客户端安装与配置教程：跨平台 Mihomo 新一代界面"
description: "FlClash 全平台代理客户端使用教程：覆盖 Windows、macOS 与 Android 安装、订阅导入、规则模式与 TUN 设置。"
category: "客户端教程"
cluster: "D"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
verifiedAt: "2026-12-14"
readingTime: "约 7 分钟"
isHowTo: true
answerFirst: "FlClash 是一款基于 Flutter 与 Mihomo（Clash Meta）内核开发的跨平台开源客户端，界面简洁且在 Windows、macOS、Linux 与 Android 上保持高度一致的操作逻辑。只需在「配置」页点击 + 号通过 URL 导入机场订阅，返回「仪表盘」开启代理开关并保持「规则（Rule）」模式即可使用。"
keywords: ["FlClash", "FlClash教程", "Mihomo", "跨平台代理客户端"]
faqs:
  - question: "FlClash 和 Clash Verge Rev 有什么区别？"
    answer: "两者底层均使用 Mihomo 内核。FlClash 界面更轻量统一、移动端 Android 体验好；Clash Verge Rev 在桌面端的脚本覆写与高级调试功能更丰富。"
relatedHub:
  label: "Clash 客户端使用指南"
  href: "/clash-guide/"
---

## 一、软件定位与支持系统
- **软件定位**：现代化多端统一 UI 的 Mihomo 客户端，适合同时使用 Windows/macOS 电脑与 Android 手机的用户。
- **支持系统**：Windows、macOS、Linux、Android。

## 二、快速配置步骤

1. 下载并安装对应平台的 FlClash 发布包。
2. 打开软件，点击左侧导航 **配置（Profiles）** → 右下角 **+** 号 → 选择 **URL**。
3. 粘贴机场 Clash 订阅链接（如 [边缘节点](/brands/edgenova/)、光年梯、快狸等均原生支持）并提交导入。
4. 切换到 **代理（Proxies）**，确认顶部出站模式为 **规则（Rule）**，在策略组中选择延迟较低的节点。
5. 回到 **仪表盘（Dashboard）**，打开 **系统代理**（Android 端直接点击右下角运行按钮授予 VPN 权限），如需接管命令行终端可在桌面端开启 **TUN 模式**。

## 三、注意事项
- Android 端使用建议加入系统电池白名单；
- 订阅链接请从官方仪表盘复制，勿随意分享给他人。
