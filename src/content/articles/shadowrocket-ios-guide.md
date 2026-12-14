---
title: "Shadowrocket（小火箭）iOS 安装与机场订阅使用教程"
description: "详述 iPhone 与 iPad 端 Shadowrocket（小火箭）的下载准备、订阅导入、规则分流配置与连通性测试。"
category: "客户端教程"
publishedAt: "2026-12-06"
updatedAt: "2026-12-14"
readingTime: "约 7 分钟"
isHowTo: true
answerFirst: "Shadowrocket（俗称小火箭）是 iOS / iPadOS 上最成熟轻量的代理客户端。使用步骤为：通过非大陆区 Apple ID 在 App Store 下载安装 → 复制机场订阅链接并打开小火箭自动识别导入（或手动右上角 + 号添加 Subscribe）→ 全局路由选“配置” → 选中节点后开启顶部连接开关。"
keywords: ["Shadowrocket", "小火箭教程", "iPhone机场", "iOS梯子"]
faqs:
  - question: "为什么中国大陆区 App Store 搜不到 Shadowrocket？"
    answer: "该应用未在中国大陆区 App Store 上架。你需要准备一个美区、港区或日区等非大陆区 Apple ID，仅在 App Store 内切换登录下载即可（切勿在手机系统设置 iCloud 处登录他人账号）。"
  - question: "小火箭“全局路由”应该选“配置”还是“代理”？"
    answer: "日常使用务必选择“配置（Config）”，这样才会按规则分流，国内 App 走直连、海外服务走节点；选“代理（Proxy）”会让所有流量都走境外节点。"
relatedHub:
  label: "Clash 客户端教程"
  href: "/clash-guide/"
---

## 一、下载与账号安全提醒

Shadowrocket 为付费买断制应用（美区通常为 $2.99）。请务必使用**自己注册或完全可控的非大陆区 Apple ID** 在 **App Store** 中登录下载，切勿在系统「设置 → Apple ID（iCloud）」中登录来源不明的共享账号，以免造成设备被远程锁定的风险。

## 二、4 步完成小火箭订阅导入

1. **复制订阅链接**：登录你购买的机场官网（例如 [边缘节点](/brands/edgenova/) 或速界、可信云等），在仪表盘找到「复制订阅链接」或「一键导入 Shadowrocket」。
2. **添加订阅**：打开 Shadowrocket，点击右上角 `+` 号 → 类型选择 `Subscribe` → 在 `URL` 栏粘贴订阅链接，备注填写品牌名称后点击右上角「完成」。
3. **设置全局路由**：回到首页，点击 **全局路由（Global Routing）**，选择 **配置（Config）**，这样系统会自动加载国内外分流规则。
4. **连接测试**：在节点列表中选择一个延迟较低的节点（圆点变绿或显示毫秒数），打开顶部连接开关，首次连接系统会提示添加 VPN 配置，输入锁屏密码允许即可。

## 三、进阶设置建议

建议进入小火箭底部的 **设置 → 订阅**，开启 **打开时更新** 与 **自动后台更新**，这样每次机场维护更新节点 IP 时都能自动同步，无需手动重新导入。
