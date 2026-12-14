---
title: "DNS 异常与网络连接问题：为什么连上机场却打不开网页或国内 App 变慢"
description: "排查机场使用过程中常见的 DNS 污染、Fake-IP 缓存残留与关闭客户端后断网问题，附系统网络重置方法。"
category: "故障排查"
publishedAt: "2026-12-06"
updatedAt: "2026-12-14"
readingTime: "约 7 分钟"
answerFirst: "连上机场后网页打不开、或关闭客户端后浏览器彻底断网，大多源于 DNS 缓存污染或系统代理未正确清理。解决方法包括：关闭客户端时务必先关“系统代理”再退出软件、在浏览器关闭“安全 DNS（DoH）”避免与 Clash Fake-IP 冲突、以及刷新本地 DNS 缓存。"
keywords: ["DNS异常", "关闭Clash断网", "Fake-IP", "网络排障"]
faqs:
  - question: "为什么我直接把 Clash 进程关掉后，浏览器就完全打不开任何网页了？"
    answer: "因为你没有先关闭“系统代理”开关就强制退出了软件，导致 Windows/macOS 系统代理依然指向 `127.0.0.1:7897` 这个已经停止监听的端口。只需手动去系统网络设置里关闭代理，或重新打开客户端再正常关闭即可。"
relatedHub:
  label: "网络与订阅故障排查"
  href: "/troubleshooting/"
---

## 一、三大高频 DNS 与代理异常现象

### 现象 1：节点测速正常，但浏览器一直转圈或提示 DNS_PROBE_FINISHED
**原因**：Chrome / Edge 浏览器开启了自带的“使用安全 DNS（DoH）”，绕过了 Clash 的本地 DNS 劫持与 Fake-IP 映射。
**解决**：进入浏览器「设置 → 隐私与安全 → 安全」，关闭 **使用安全 DNS**，让域名解析交由机场客户端统一处理。

### 现象 2：退出客户端后整个电脑断网
**原因**：系统代理残留指向 `127.0.0.1`。
**解决**：Windows 11 打开「设置 → 网络和 Internet → 代理」，把“使用代理服务器”手动拨回关闭；macOS 打开「系统设置 → 网络 → Wi-Fi → 详细信息 → 代理」，取消勾选网页代理与安全网页代理。

### 现象 3：本地残留旧的污染 DNS 缓存
在 Windows PowerShell 或命令提示符中执行以下命令清理缓存：
```powershell
ipconfig /flushdns
```
macOS 终端可执行：
```bash
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
```

## 二、长期保持 DNS 健康的习惯

日常保持客户端运行在 **Rule（规则模式）**，使用机场下发的可信 DNS 配置，不要随意混用多个品牌的自定义 DNS 覆写脚本。
