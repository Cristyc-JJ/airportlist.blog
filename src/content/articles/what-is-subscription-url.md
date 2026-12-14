---
title: "机场订阅链接是什么？订阅格式、自动更新与订阅转换全解"
description: "详解机场订阅链接的结构、Clash YAML 与 Base64 通用订阅差异、订阅转换注意事项与订阅链接安全保护。"
category: "线路与协议"
publishedAt: "2026-12-06"
updatedAt: "2026-12-14"
readingTime: "约 7 分钟"
answerFirst: "机场订阅链接是服务商提供的一条 HTTPS 专属 URL，用于在客户端内一键同步节点列表、端口、密码与分流规则。导入时请根据客户端类型选择对应格式（如 Clash/Mihomo 选 Clash 配置，Shadowrocket/v2rayNG 选通用订阅），并开启每 12-24 小时自动更新一次。"
keywords: ["机场订阅", "订阅导入", "订阅转换", "Clash订阅"]
faqs:
  - question: "机场订阅链接可以在浏览器直接打开吗？"
    answer: "可以，但不同机场会根据 User-Agent 返回不同格式的内容（比如浏览器打开可能返回 Base64 乱码或节点文本，Clash 打开返回 YAML 配置）。不要把自己的订阅 URL 截图发到网上。"
  - question: "一定要用第三方在线“订阅转换”吗？"
    answer: "2026-2027 年绝大多数机场面板都已原生输出 Mihomo/Clash 与 sing-box 订阅格式，无需经过第三方在线转换网站，直接复制官方原生订阅更安全。"
relatedHub:
  label: "Clash 客户端教程"
  href: "/clash-guide/"
---

## 一、订阅链接的常见格式

1. **Clash / Mihomo YAML 格式**：直接包含 `proxies`（节点）、`proxy-groups`（策略组）与 `rules`（分流规则），Clash Verge Rev、FlClash、Stash 可直接使用。
2. **Base64 通用格式**：将每个节点的连接 URI 编码为一行 Base64 文本，适用于 v2rayN、v2rayNG、Shadowrocket。
3. **sing-box JSON 格式**：专为 sing-box 与 Hiddify 等新一代全协议客户端设计。

## 二、什么时候才需要订阅转换？

只有当你手里的机场只提供旧版 V2Ray/SS Base64 订阅，而你想使用 Clash 的自定义分流规则时，才需要做订阅转换。若使用第三方转换 API，请尽量选择可信的开源自建后端，避免把包含个人密钥的订阅 URL 提交给来历不明的公共转换站。

## 三、订阅安全与定期维护建议

- 定期清理不再使用的旧设备订阅。
- 如果订阅链接不慎发给了他人或出现在公开日志中，立刻登录机场官网后台点击 **“重置订阅链接”**（Reset Subscription），旧链接会随即失效。
