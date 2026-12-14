---
title: "Clash Verge Rev 连接成功但无法上网怎么办？逐层定位与修复"
description: "排查 Clash Verge Rev 节点测速有绿字延迟、代理已开启但浏览器却无法打开任何网页的 5 个常见技术原因。"
category: "故障排查"
cluster: "F"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
verifiedAt: "2026-12-14"
readingTime: "约 7 分钟"
answerFirst: "Clash Verge Rev 显示节点延迟正常但浏览器仍无法上网，最常见的原因依次是：未开启“系统代理”或“TUN 模式”总开关、浏览器安装了冲突的代理扩展（如旧版 SwitchyOmega）、浏览器开启了安全 DNS（DoH）绕过 Fake-IP、或者当前出站模式误切到了无效的自定义空策略组。"
keywords: ["Clash无法上网", "Clash Verge Rev连接失败", "系统代理", "故障排查"]
faqs:
  - question: "为什么只有 Chrome 打不开，但微信和 Edge 正常？"
    answer: "这几乎肯定是 Chrome 里安装了某个代理插件接管了路由，或者 Chrome 开启了自带的安全 DNS（DoH）。禁用冲突扩展并关闭 Chrome 安全 DNS 即可恢复。"
relatedHub:
  label: "网络与订阅故障排查"
  href: "/troubleshooting/"
---

## 一、按实际定位顺序排查 5 个环节

### 1. 核对入口总开关是否真的打开
在 Clash Verge Rev 左侧 **设置** 中，确认 **系统代理（System Proxy）** 已变为开启状态；若使用终端工具，需确认 **服务模式** 为已安装且 **TUN 模式** 已开启。

### 2. 检查浏览器代理扩展冲突
打开 Chrome/Edge 扩展管理页，检查是否残留 SwitchyOmega、Proxy Helper 或其他第三方免费 VPN 插件。如有，暂时全部停用并刷新页面。

### 3. 检查 Clash 左侧「连接（Connections）」实时日志
点击左侧 **连接** 页面，在浏览器打开一个海外网页，观察日志列表：
- **完全没有新记录出现**：说明浏览器流量根本没进 Clash（回到第 1、2 步查系统代理与插件）。
- **有记录但显示 `DIRECT` 或报错**：说明规则未命中代理或所选节点服务端异常，切换到另一地区节点测试。

### 4. 关闭浏览器安全 DNS（DoH）
在浏览器「设置 → 隐私与安全 → 安全」中关闭「使用安全 DNS」，避免绕过 Clash 的 Fake-IP 解析。

### 5. 检查本地防火墙或安全软件拦截
部分第三方杀毒软件会拦截 `clash-verge` 或 `verge-mihomo.exe` 的本地回环端口（默认 7897），将其加入白名单即可。
