---
title: "DNS 解析原理与常见网络问题：Fake-IP、DNS 泄露与污染防范"
description: "科普机场客户端中 DNS 解析的工作机制，对比 Redir-Host 与 Fake-IP 模式差异，以及如何防止本地 DNS 污染与泄露。"
category: "线路与协议"
cluster: "E"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
verifiedAt: "2026-12-14"
readingTime: "约 7 分钟"
answerFirst: "在代理客户端中，DNS 解析直接决定网页首屏响应速度与分流准确性。现代 Mihomo/sing-box 客户端普遍采用 Fake-IP 模式：本机查询域名时立即返回一个保留段虚拟 IP（198.18.x.x），客户端在建立连接时再将真实域名直接发给远端节点解析，从而彻底避免本地 DNS 污染并减少一次本地查询等待。"
keywords: ["DNS解析原理", "Fake-IP", "DNS泄露", "DNS污染"]
faqs:
  - question: "为什么浏览器开启“安全 DNS（DoH）”会导致 Clash 分流失效？"
    answer: "浏览器自带的 DoH 会跳过操作系统的本地 DNS 查询，直接向远端加密 DNS 请求 IP，从而绕过 Clash 的域名分流与 Fake-IP 机制。建议在浏览器设置中关闭安全 DNS。"
relatedHub:
  label: "网络与订阅故障排查"
  href: "/troubleshooting/"
---

## 一、为什么传统 DNS 在跨境场景下容易出问题？

当你输入一个海外域名时，如果系统先用本地运营商 DNS 解析，往往会得到错误或被污染的 IP；而如果先向海外 DNS 查询，每次打开网页又会多出一次跨国往返延迟。

## 二、Fake-IP 如何同时解决“速度”与“分流”？

1. 应用程序向 Clash 内置 DNS（如 `198.18.0.1`）发起解析请求；
2. Clash 瞬间返回一个虚拟保留 IP（`198.18.x.x`），同时在内存建立 `虚拟 IP ↔ 真实域名` 映射表；
3. 若该域名命中 `DIRECT` 国内规则，Clash 才用国内可信 DNS（如 `223.5.5.5`）获取真实 IP 直连；
4. 若命中 `PROXY` 规则，Clash 直接把**域名字符串**通过专线交给境外落地服务器去解析，实现零本地泄露与最快首包响应。

如遇网页打不开问题，可参考 [DNS 异常与网络连接问题排查](/articles/dns-issues-and-network-fixes/)。
