---
title: "Windows 机场订阅配置教程：系统代理、TUN 与开发终端代理设置"
description: "Windows 10/11 用户使用机场订阅的完整攻略，涵盖客户端选择、杀毒软件放行、系统代理与终端 Git/npm 代理配置。"
category: "客户端教程"
publishedAt: "2026-12-06"
updatedAt: "2026-12-14"
readingTime: "约 7 分钟"
isHowTo: true
answerFirst: "Windows 用户推荐使用开源免费的 Clash Verge Rev 或 FlClash。安装并导入机场订阅后，普通网页浏览只需开启「系统代理」；如果需要 PowerShell、Git、Docker、Python pip 或游戏客户端同时走代理，则建议安装服务模式并开启「TUN 模式」。"
keywords: ["Windows机场教程", "电脑梯子", "Clash Verge Rev", "TUN模式"]
faqs:
  - question: "为什么开了系统代理，浏览器能上外网但命令行 git clone 还是超时？"
    answer: "因为 Windows 命令行默认不一定读取系统 HTTP 代理，或者部分工具只走底层 TCP 连接。开启客户端的 TUN 模式即可一劳永逸接管终端流量。"
relatedHub:
  label: "Clash 客户端教程"
  href: "/clash-guide/"
---

## 一、Windows 客户端推荐组合

1. **Clash Verge Rev**（主力推荐，基于 Mihomo 内核，功能完整）。
2. **FlClash**（轻量现代 UI，同样基于 Mihomo 内核，上手极快）。
3. **v2rayN**（老牌轻量工具，适合习惯传统节点列表管理的用户）。

## 二、标准配置流程

1. 从开源官方仓库下载 Windows 64 位（`x64-setup.exe`）安装包并安装。
2. 登录机场官网（如 [边缘节点](/brands/edgenova/)、速界、大佬云等），复制 Clash 订阅链接。
3. 在客户端「订阅」页面粘贴并导入，选中订阅后切换到「代理 → 规则（Rule）」。
4. 打开「系统代理」开关。

## 三、Windows 常见细节排查

- **关闭浏览器自带的冲突扩展**：例如以前装过的 SwitchyOmega、或第三方免费浏览器 VPN 插件，避免双重代理冲突。
- **Windows Defender / 第三方安全软件弹窗**：首次开启 TUN 虚拟网卡驱动时，允许程序通过防火墙，否则可能导致本地回环流量被拦截。
- **系统时间同步**：确保 Windows 右下角时间与北京时间误差不超过 1 分钟，否则 Trojan/VMess/TLS 握手会直接失败。
