---
title: "Clash Verge Rev 安装与订阅导入教程（Windows / macOS 通用）"
description: "2026-2027 桌面端主力客户端 Clash Verge Rev 完整图文步骤：安装、导入机场订阅、开启系统代理与 TUN 模式。"
category: "客户端教程"
publishedAt: "2026-12-06"
updatedAt: "2026-12-14"
readingTime: "约 8 分钟"
isHowTo: true
answerFirst: "Clash Verge Rev 是基于 Mihomo（Clash Meta）内核的开源桌面客户端，支持 Windows、macOS 与 Linux，原生兼容 Shadowsocks、Trojan、VLESS 与 Hysteria2。基本流程为：下载安装并启动 → 进入「订阅」页粘贴机场订阅链接 → 选中配置文件 → 在「代理」页选择规则模式 → 在「设置」开启系统代理或 TUN 模式。"
keywords: ["Clash Verge Rev", "Clash教程", "Windows机场教程", "Mihomo"]
faqs:
  - question: "Clash Verge Rev 开启“系统代理”和“TUN 模式”有什么区别？"
    answer: "系统代理仅接管浏览器和遵循系统代理变量的软件；TUN 模式会创建虚拟网卡，接管终端命令行（git/curl/npm）、游戏与桌面软件的所有流量。日常浏览用系统代理即可，开发或全流量接管再开 TUN。"
  - question: "macOS 打开 Clash Verge Rev 提示已损坏怎么办？"
    answer: "请确保从官方 GitHub Release 下载与芯片架构（Apple Silicon 选 arm64，Intel 选 x64）匹配的安装包，若触发 Gatekeeper 拦截，可在系统设置「隐私与安全性」中点击仍要打开。"
relatedHub:
  label: "Clash 客户端教程"
  href: "/clash-guide/"
---

## 一、安装前准备

1. 确认已拥有一条可用的机场订阅链接（例如 [边缘节点](/brands/edgenova/)、光年梯或极连云官网后台的 Clash 订阅地址）。
2. 若电脑上还装有旧版 Clash for Windows 或其他代理软件，请先彻底退出并关闭其系统代理开关，避免端口冲突。

## 二、5 步完成 Clash Verge Rev 配置

### 步骤 1：安装并切换中文界面
从 Clash Verge Rev 官方仓库下载对应系统的安装包并完成安装。首次打开后，可在左侧 **Settings（设置）** 中将语言切换为 **简体中文**。

### 步骤 2：导入机场订阅链接
1. 点击左侧菜单栏的 **订阅（Profiles）**。
2. 在顶部输入框中粘贴你的机场订阅链接，点击右侧 **导入（Import）**。
3. 导入成功后，点击该订阅卡片使其变为高亮激活状态。建议右键该订阅选择「设置」，将更新间隔设为 `720` 分钟（12 小时自动更新一次）。

### 步骤 3：核对代理模式与节点选择
1. 进入左侧 **代理（Proxies）** 页面。
2. 顶部模式务必选择 **规则（Rule）**（不要长期选全局 Global，否则国内网站也会绕路）。
3. 在策略组列表中选择适合的节点（如香港、日本、新加坡；使用 ChatGPT/Claude 请选美/日/新节点）。

### 步骤 4：开启系统代理或 TUN 模式
进入左侧 **设置（Settings）**：
- **普通办公/浏览网页**：打开 **系统代理（System Proxy）** 开关即可。
- **需要终端命令行（Git/Docker/AI CLI）或 UWP 应用走代理**：先点击 **服务模式（Service Mode）** 右侧安装服务，再开启 **TUN 模式**。

### 步骤 5：验证连通性
打开浏览器访问海外常用站点或运行测试命令，确认页面秒开、国内网站依然走本地直连，即配置完成。若遇到订阅拉取失败，可参考 [Clash 订阅更新失败解决方法](/articles/clash-subscription-update-failed/)。
