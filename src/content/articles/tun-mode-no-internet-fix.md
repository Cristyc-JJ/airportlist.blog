---
title: "TUN 模式开启后无法连接网络怎么办？服务模式与网卡冲突修复"
description: "解决 Clash Verge Rev / FlClash 开启 TUN 虚拟网卡模式后整个系统断网、提示 Service Mode 未安装或与公司 VPN/游戏加速器冲突的问题。"
category: "故障排查"
cluster: "F"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
verifiedAt: "2026-12-14"
readingTime: "约 7 分钟"
answerFirst: "开启 TUN 模式后出现断网或无法启用，核心原因通常是：Windows 未安装“服务模式（Service Mode）”、同时运行了游戏加速器/企业 VPN 导致虚拟网卡路由冲突、或订阅配置文件中缺少有效的 `dns` 与 `tun` 配置段。"
keywords: ["TUN模式无法连接", "TUN断网", "Service Mode", "虚拟网卡冲突"]
faqs:
  - question: "打开 TUN 模式开关后立刻自动弹回关闭状态怎么办？"
    answer: "在 Windows 上这是因为没有安装或启动服务模式（Service Mode）。点击「设置 → 服务模式」右侧的小盾牌/安装按钮并授予管理员权限，重启客户端后再开 TUN。"
relatedHub:
  label: "网络与订阅故障排查"
  href: "/troubleshooting/"
---

## 一、TUN 模式断网/失效的 4 步修复法

1. **安装并激活服务模式**：Windows 端打开 Clash Verge Rev「设置 → 服务模式」，确认状态为运行中（绿色）；macOS 端首次开启 TUN 需输入开机密码授权系统扩展/核心提权。
2. **排查虚拟网卡路由冲突**：如果电脑上同时开着 UU/雷神等游戏加速器、Tailscale、ZeroTier 或公司 SSL VPN，它们创建的虚拟网卡会与 Clash 的 `Meta` 网卡争夺默认路由，**使用 TUN 前务必先退出其他 VPN 或加速器**。
3. **检查配置文件 DNS 段**：部分极简订阅文件未开启内置 DNS，会导致 TUN 模式下无法解析域名。在 Clash Verge Rev 中开启默认内置的「DNS 覆写」即可。
4. **重置系统代理残留**：开启 TUN 模式时，建议先关闭「系统代理」开关测试，排除本地端口环回异常。
