---
title: "Clash Meta（Mihomo）订阅与规则配置指南：策略组与自定义分流"
description: "详述 Clash Meta（现已更名为 Mihomo）客户端的订阅管理、Rule 规则分流逻辑、覆写（Override）自定义域名直连与代理设置。"
category: "客户端教程"
cluster: "D"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
verifiedAt: "2026-12-14"
readingTime: "约 8 分钟"
isHowTo: true
answerFirst: "Clash Meta 已正式更名为 Mihomo，它是 Clash Verge Rev、FlClash 与 Clash Meta for Android 的底层内核。日常使用时，通过“订阅导入”获取机场的托管 YAML 配置即可，若需要将特定公司内网或工具域名强制直连或代理，可使用客户端的“覆写（Override / Merge）”功能追加几行规则，无需直接修改会随时被更新覆盖的原订阅文件。"
keywords: ["Clash Meta", "Mihomo", "Clash规则配置", "规则分流"]
faqs:
  - question: "为什么我手动改了订阅 YAML 文件里的规则，过两天又变回去了？"
    answer: "因为订阅自动更新会重新从机场服务器下载最新的 YAML 文件并覆盖本地文件。自定义规则必须写在客户端的「全局覆写」或「订阅局部覆写」中。"
relatedHub:
  label: "Clash 客户端使用指南"
  href: "/clash-guide/"
---

## 一、软件定位与支持系统
- **软件定位**：通用多协议规则分流代理内核（Mihomo），原生支持 VLESS、REALITY、Hysteria2、Trojan 与 Shadowsocks。
- **支持系统**：通过图形壳覆盖 Windows、macOS、Linux（Clash Verge Rev / FlClash）与 Android（Clash Meta for Android / FlClash）。

## 二、常见规则类型速查

```yaml
rules:
  - DOMAIN-SUFFIX,openai.com,AI节点
  - DOMAIN-KEYWORD,github,PROXY
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,PROXY
```

- `DOMAIN-SUFFIX`：按域名后缀匹配（最常用，性能好）。
- `GEOSITE,cn` / `GEOIP,CN`：匹配国内主流域名与国内 IP 段直连。
- `MATCH`：兜底规则，未命中前面任何规则的流量走默认出站。

## 三、安全与维护注意事项
- 定期在客户端「内核」设置中保持 Mihomo 为稳定发布版；
- 切勿从非官方渠道下载来历不明的魔改配置文件脚本（Script），避免执行恶意 JS 覆写。
