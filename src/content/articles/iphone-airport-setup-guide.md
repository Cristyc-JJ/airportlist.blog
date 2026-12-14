---
title: "iPhone 机场订阅导入教程：iOS 端小火箭与 Stash 完整配置"
description: "针对 iPhone 与 iPad 用户的机场订阅使用教程，包含外区 App Store 准备、一键导入步骤与省电/后台断连优化。"
category: "客户端教程"
publishedAt: "2026-12-06"
updatedAt: "2026-12-14"
readingTime: "约 7 分钟"
isHowTo: true
answerFirst: "iPhone 使用机场订阅的标准流程是：先用非大陆区 Apple ID 在 App Store 下载 Shadowrocket 或 Stash → 在 Safari 浏览器登录机场官网点击“一键导入”或复制订阅链接 → 在 App 内允许添加 VPN 配置并保持全局路由为“配置/规则”模式。"
keywords: ["iPhone机场教程", "iPhone机场怎么使用", "手机梯子", "Shadowrocket"]
faqs:
  - question: "为什么 iPhone 锁屏几分钟后节点就断了？"
    answer: "iOS 在锁屏省电状态下会暂停部分后台网络连接，属于正常省电机制。可以在 Shadowrocket 设置中开启“按需连接”，唤醒屏幕时会自动秒连。"
relatedHub:
  label: "Clash 客户端教程"
  href: "/clash-guide/"
---

## 一、iOS 端准备工作

1. **准备客户端**：在非大陆区 App Store 下载 **Shadowrocket**（小火箭）或 **Stash**。
2. **选择支持 iOS 客户端的机场**：本站收录的 12 家品牌（如 [边缘节点](/brands/edgenova/)、极连云、光年梯、神行加速等）均全面兼容 Shadowrocket 与 Stash。

## 二、两种导入方式（推荐方式 A）

- **方式 A（面板一键导入）**：用 iPhone 自带 **Safari** 浏览器登录机场官网，点击「一键导入 Shadowrocket / Stash」，系统会弹出确认框，点击「打开」即可自动完成配置。
- **方式 B（手动粘贴 URL）**：复制订阅链接 → 打开 Shadowrocket 点右上角 `+` → 类型选 `Subscribe` → 粘贴 URL 并保存。

## 三、移动网络切换优化提示

如果你经常在室外 5G 蜂窝网络与室内 Wi-Fi 之间切换，切换瞬间可能会有 2-3 秒重连缓冲；可在节点选择上优先使用抗切换能力强的专线品牌（例如主打移动切换优化的 [神行加速](/brands/shenxing/) 或全线 IPLC 的 [边缘节点](/brands/edgenova/)）。
