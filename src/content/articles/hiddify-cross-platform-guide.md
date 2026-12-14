---
title: "Hiddify 跨平台客户端教程：基于 sing-box 的全系统极简配置"
description: "Hiddify 客户端安装与使用教程：覆盖 Windows、macOS、iOS 与 Android，支持 Clash 与通用订阅自动识别、地区分流与连接排查。"
category: "客户端教程"
cluster: "D"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
verifiedAt: "2026-12-14"
readingTime: "约 7 分钟"
isHowTo: true
answerFirst: "Hiddify 是基于 sing-box 内核打造的开源跨平台客户端，支持 Windows、macOS、Linux、iOS 与 Android。它的最大优势是开箱极简且能自动兼容 Clash、sing-box 与通用订阅格式：打开后点击「新的配置文件」→「从剪贴板添加」→ 在「配置选项」将地区设为 China 实现国内直连 → 点击首页大圆按钮连接。"
keywords: ["Hiddify", "Hiddify教程", "sing-box", "跨平台客户端"]
faqs:
  - question: "Hiddify 怎么设置国内网站直连？"
    answer: "在 Hiddify 左侧（或底部）进入「配置选项」→「地区（Region）」选择「China」，系统会自动加载中国大陆直连分流规则。"
relatedHub:
  label: "Clash 客户端使用指南"
  href: "/clash-guide/"
---

## 一、软件定位与支持系统
- **软件定位**：基于 `sing-box` 内核的开源全协议通用客户端，原生支持 VLESS、REALITY、Hysteria2、TUIC、Trojan 与 Shadowsocks。
- **支持系统**：Windows、macOS、Linux、iOS（非大陆区 App Store 搜索 Hiddify）、Android。

## 二、5 步极简上手教程

1. 安装并启动 Hiddify。
2. 先复制你的机场订阅链接到剪贴板，然后点击首页 **+ 新的配置文件** → **从剪贴板添加**。
3. 进入左侧 **配置选项（Config Options）**，将 **地区（Region）** 设为 **China（中国）**，确保国内流量走直连。
4. 在桌面端，可在「服务模式」中选择 **系统代理（System Proxy）** 或 **VPN（TUN 模式）**。
5. 回到首页点击中央 **点击连接** 按钮，连接后可在 **代理（Proxies）** 页面切换不同地区节点。

## 三、安全与故障提示
- 若出现无法连接，先确认系统时间准确并点击配置文件旁的刷新图标更新订阅；
- 仅从官方 GitHub 或官方 App Store 页面下载客户端。
