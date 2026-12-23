export interface BrandPlan {
  id: string;
  brandSlug: string;
  brandName: string;
  name: string;
  trafficLabel: string;
  trafficGb: number | null;
  monthlyPrice: number | null;
  quarterlyPrice: number | null;
  semiAnnualPrice: number | null;
  annualPrice: number | null;
  oneTimePrice: number | null;
  note: string;
}

export interface BrandFaq {
  question: string;
  answer: string;
}

export interface Brand {
  rank: number;
  code: string;
  slug: string;
  name: string;
  englishName: string;
  logo: string;
  registerUrl: string;
  registerUrls?: string[];
  isFeatured: boolean;
  tagline: string;
  positioning: string;
  couponCode: string | null;
  couponDesc: string | null;
  minMonthlyPrice: number;
  discountedMonthlyPrice: number | null;
  annualPromoLabel: string | null;
  oneTimePromoLabel: string | null;
  monthlyTrafficMinGb: number | null;
  trafficMultiplier: string;
  lineType: 'IPLC' | 'IEPL' | 'BGP+专线';
  lineLabel: string;
  nodeCountLabel: string;
  regions: string[];
  protocols: string[];
  clients: string[];
  devices: string[];
  deviceLimit: string;
  aiSupport: string;
  streamingSupport: string;
  refundPolicy: string;
  summary: string;
  highlights: string[];
  cautions: string[];
  scenarios: string[];
  overviewParagraphs: string[];
  architectureParagraphs: string[];
  billingParagraphs: string[];
  clientParagraphs: string[];
  preBuyChecklist: string[];
  faqs: BrandFaq[];
  keywords: string[];
  plans: BrandPlan[];
}

export const BRANDS: Brand[] = [
  {
    rank: 1,
    code: '01',
    slug: 'edgenova',
    name: '边缘节点',
    englishName: 'EdgeNova',
    logo: '/images/brands/edgenova.webp',
    registerUrl: '/go/edgenova/',
    registerUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    isFeatured: true,
    tagline: '全站唯一主推 · 全线 IPLC 专线 · 1x 透明倍率 · 不限同时在线设备',
    positioning: '全线 IPLC 专线主力型机场',
    couponCode: 'xk808',
    couponDesc: '8 折优惠码 xk808（极界标准月付折后约 ¥17.6/月）',
    minMonthlyPrice: 22,
    discountedMonthlyPrice: 17.6,
    annualPromoLabel: '限时年付 ¥89/年',
    oneTimePromoLabel: '不限时 200GB ¥168',
    monthlyTrafficMinGb: 120,
    trafficMultiplier: '1x（全节点统一 1x 倍率）',
    lineType: 'IPLC',
    lineLabel: '全线 IPLC 专线',
    nodeCountLabel: '200+ 全球节点',
    regions: ['香港', '日本', '新加坡', '美国', '欧洲及全球主流地区'],
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    devices: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '不限同时在线设备数',
    aiSupport: '支持访问 ChatGPT 等主流 AI 工具（使用 AI 建议避开香港节点，选择日本、新加坡或美国节点）',
    streamingSupport: '支持 Netflix、Disney+ 等主流 4K 流媒体平台',
    refundPolicy: '虚拟网络订阅商品无公开无理由退款承诺，建议首次先选购月付标准套餐实测本地宽带兼容性',
    summary:
      '边缘节点（EdgeNova）作为 airportlist.blog 全站唯一重点主推品牌，采用全线 IPLC 跨境专线传输架构，提供 200+ 全球节点与全节点 1x 透明流量倍率，不限制同时在线设备数。套餐同时覆盖 120GB 月付（¥22/月，优惠码 xk808 折后约 ¥17.6）、¥89/年限时年付以及 ¥168/200GB 不限时按量包。',
    highlights: [
      '全线采用 IPLC 跨境专线，避开公网国际出口拥堵，晚高峰连接稳定性与低抖动表现均衡。',
      '全节点统一 1x 流量倍率，120GB 月付配额即真实可用流量，不会在高峰期突然按 2x 或 3x 扣流。',
      '不限制同时在线设备数量，适合手机、电脑、平板多端并发或家庭共享使用。',
      '同时提供月付、¥89/年限时年付及 ¥168/200GB 不限时一次性流量包，兼顾主力与备用场景。',
    ],
    cautions: [
      '不提供免费试用，初次使用建议先选择月付档位验证本地电信/联通/移动宽带链路。',
      '使用 ChatGPT 等 AI 服务时请遵循分流规范，避开香港地区节点，优先切换美/日/新节点。',
      '限时年付套餐与不限时按量包适用规则不同，下单前请在官网结算页确认重置周期。',
    ],
    scenarios: [
      '需要晚高峰低丢包率与稳定长连接的远程办公、开发文档检索与 GitHub/Docker 访问。',
      '多设备并发（PC + Mac + iPhone + Android）且希望流量计费透明无暗箱倍率的用户。',
      '同时需要一条主力月付专线与一条 ¥168/200GB 不限时备用流量包的双链路用户。',
    ],
    overviewParagraphs: [
      '在 2026-2027 年的跨境网络工具生态中，用户挑选机场最容易遇到的痛点并非“平时速度不够快”，而是“晚高峰丢包、节点倍率虚高以及多设备并发受限”。边缘节点（EdgeNova）正是围绕这三个核心痛点构建产品结构：全线采用 IPLC 跨境专线，所有节点保持 1x 流量倍率，并在客户端并发策略上开放“不限同时在线设备数”。',
      '作为本站在 12 家核验品牌中唯一列为全站重点主推的机场品牌，边缘节点的优势在于产品结构清晰、没有复杂的隐藏加价档位。对于普通个人用户与技术开发者而言，极界·标准套餐每月 120GB 流量配合 1x 倍率，在日常代码拉取、AI 对话、4K 视频与海外学术资料查阅中基本不存在“流量莫名蒸发”的困扰。',
    ],
    architectureParagraphs: [
      '边缘节点全线部署 IPLC（International Private Leased Circuit）国际专线。与普通公网直连或单线中转不同，IPLC 通过国内入口服务器直接对接跨境内网通道，绕过了传统国际出口在晚间 20:00–23:30 的骨干网拥塞路段，因此延迟抖动与丢包率显著更可控。',
      '节点分布方面，边缘节点提供超过 200 个全球节点，重点覆盖香港、日本、新加坡、美国等高频地区。协议层支持 V2Ray、Trojan 与 Shadowsocks，能够无缝对接 Clash Verge Rev、Mihomo（Clash Meta）、FlClash、Shadowrocket 以及 v2rayN 等主流客户端。',
    ],
    billingParagraphs: [
      '边缘节点的收费梯度覆盖了三种典型消费习惯：第一类是按月订阅的「极界·标准套餐」（120GB/月，原价 ¥22/月，使用优惠码 xk808 享 8 折约 ¥17.6/月）；第二类是面向轻度长期用户的「限时年付套餐」（¥89/年，按年付标价计费，适合日常低频访问）；第三类是「不限时流量套餐」（¥168/200GB，一次性购买、不按月清零重置），非常适合作为主力机场之外的第二条冗余备用专线。',
      '在计算每 GB 成本时，按标准月付原价 ¥22 / 120GB 约合 ¥0.183/GB，叠加 8 折码 xk808 后约为 ¥0.147/GB；而 200GB 不限时包 ¥168 约合 ¥0.84/GB，但胜在永不过期（具体条款以官网购买页实时说明为准），适合半年甚至一年才消耗完 200GB 的轻度备用需求。',
    ],
    clientParagraphs: [
      '由于边缘节点支持标准的 Clash（Mihomo）与通用订阅格式，桌面端推荐使用 Clash Verge Rev 或 FlClash，开启 Rule 规则分流模式即可实现国内直连、海外代理的自动路由；iOS 端推荐使用 Shadowrocket（小火箭）或 Stash，Android 端可使用 FlClash 或 Clash Meta for Android。',
      '导入订阅时请使用官方面板生成的订阅链接，并开启“定期自动更新订阅”（建议间隔 12–24 小时），以便在专线入口 IP 维护轮换时自动同步最新节点列表。',
    ],
    preBuyChecklist: [
      '确认结算页面输入的优惠码为 xk808，并核对折后应付金额。',
      '明确区分「极界·标准套餐（月付）」与「限时年付套餐（¥89/年）」，勿混淆计费周期。',
      '购买「不限时流量套餐（¥168/200GB）」前确认账号内无未到期的月付周期冲突。',
      '首次注册建议先使用独立密码与常用可收信邮箱，避免与主力网站密码重复。',
    ],
    faqs: [
      {
        question: '边缘节点（EdgeNova）为什么是全站唯一主推？',
        answer: '边缘节点同时满足全线 IPLC 专线、全节点 1x 透明流量倍率、不限同时在线设备数，以及月付/限时年付/不限时按量三种完整计费方式，信息透明度与日常实用性均衡。',
      },
      {
        question: '边缘节点的优惠码 xk808 如何使用？',
        answer: '在边缘节点官网选择对应支持折扣的套餐进入结算页，在优惠码输入框填写 xk808 并点击验证，即可在结算金额上享受 8 折优惠（极界·标准月付折后约 ¥17.6/月）。',
      },
      {
        question: '边缘节点支持 ChatGPT 和 Claude 吗？',
        answer: '支持。由于 OpenAI 与 Anthropic 对香港 IP 存在地区风控，使用 AI 工具时请在客户端节点列表中切换至日本、新加坡或美国节点，勿使用香港节点访问。',
      },
      {
        question: '不限时 200GB 套餐会按月清零吗？',
        answer: '不会。¥168/200GB 属于一次性按量流量包，不按月重置，适合用量波动大或作为应急备用线路长期留存。',
      },
    ],
    keywords: ['边缘节点机场', '边缘节点怎么样', '边缘节点评测', '边缘节点价格', '边缘节点套餐', '边缘节点优惠码', '边缘节点线路', 'EdgeNova'],
    plans: [
      {
        id: 'edgenova-standard',
        brandSlug: 'edgenova',
        brandName: '边缘节点',
        name: '极界·标准套餐',
        trafficLabel: '120 GB / 月',
        trafficGb: 120,
        monthlyPrice: 22,
        quarterlyPrice: null,
        semiAnnualPrice: null,
        annualPrice: null,
        oneTimePrice: null,
        note: '全线 IPLC 1x 倍率，优惠码 xk808 享 8 折约 ¥17.6/月',
      },
      {
        id: 'edgenova-annual-promo',
        brandSlug: 'edgenova',
        brandName: '边缘节点',
        name: '限时年付套餐',
        trafficLabel: '以官网实时配额为准',
        trafficGb: null,
        monthlyPrice: null,
        quarterlyPrice: null,
        semiAnnualPrice: null,
        annualPrice: 89,
        oneTimePrice: null,
        note: '限时年付档位（年付标价 ¥89/年，非月付单价）',
      },
      {
        id: 'edgenova-onetime',
        brandSlug: 'edgenova',
        brandName: '边缘节点',
        name: '不限时流量套餐',
        trafficLabel: '200 GB（一次性）',
        trafficGb: 200,
        monthlyPrice: null,
        quarterlyPrice: null,
        semiAnnualPrice: null,
        annualPrice: null,
        oneTimePrice: 168,
        note: '一次性购买、不按月重置流量，适合备用链路',
      },
    ],
  },
  {
    rank: 2,
    code: '02',
    slug: 'jilianyun',
    name: '极连云',
    englishName: 'JiLianYun',
    logo: '/images/brands/jilianyun.webp',
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    isFeatured: false,
    tagline: '全 IPLC 专线（最高 2.5Gbps）· 多站 BGP 中转 · 100GB 至 1TB 完整梯度',
    positioning: '全梯度大流量 IPLC 专线机场',
    couponCode: 'JLY888',
    couponDesc: '专享优惠码 JLY888；长周期支持 1 年 8 折、2 年 7 折、3 年 6 折',
    minMonthlyPrice: 18,
    discountedMonthlyPrice: null,
    annualPromoLabel: '限时年付体验 ¥96/年',
    oneTimePromoLabel: '不限时 600GB ¥399',
    monthlyTrafficMinGb: 100,
    trafficMultiplier: '1x（晚高峰不限速）',
    lineType: 'IPLC',
    lineLabel: '全 IPLC 专线 + 多站 BGP 中转',
    nodeCountLabel: '150+ 全球节点',
    regions: ['香港', '日本', '新加坡', '美国', '全球主流地区'],
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'Stash', 'v2rayN'],
    devices: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '不限同时使用客户端数量',
    aiSupport: '支持解锁 ChatGPT、TikTok 等主流 AI 与海外服务',
    streamingSupport: '原生 IP 解锁各大主流流媒体平台（Netflix / Disney+ 等）',
    refundPolicy: '明确公示不接受退款服务（福建、新疆等特殊网络环境地区用户下单前需谨慎评估）',
    summary:
      '极连云（JiLianYun）采用最高 2.5Gbps 带宽的全 IPLC 专线配合多站 BGP 中转入口，提供 150+ 节点、1x 倍率且不限客户端数量。月付套餐从 100GB（¥18）一路覆盖至 1TB（¥122），并设有 ¥96/年轻量年付体验及 ¥399/600GB 不限时大额按量包。',
    highlights: [
      '套餐档位跨度完整：100GB（¥18）、200GB（¥32）、500GB（¥61）、1TB（¥122）及 600GB 不限时包（¥399）。',
      '全 IPLC 专线搭配多站 BGP 入口优化，三网宽带接入均衡，1x 倍率不限设备数。',
      '支持原生 IP 流媒体与 ChatGPT / TikTok 访问，并支持 1–3 年长周期阶梯折扣。',
    ],
    cautions: [
      '官网明确公示不提供退款服务，且对福建、新疆地区网络环境有特别提示，建议先购 ¥18 基础月付测试。',
      '无免费试用额度，切勿未经月付实测直接购买多年付大额套餐。',
    ],
    scenarios: [
      '需要 200GB–1TB 月付大流量进行高清影音、云盘同步或多设备团队/家庭共享的用户。',
      '需要 600GB 大额不限时按量包作为长期备用的多终端用户。',
    ],
    overviewParagraphs: [
      '极连云（JiLianYun）在 12 家收录品牌中以“套餐梯度极其完整”著称。许多机场往往只有两三个月付档位，而极连云从入门的 100GB/月（¥18）到 1TB/月（¥122）划分了四个清晰阶梯，同时保留了 ¥96/年（60GB/月）的轻量体验档和 ¥399（600GB）的不限时按量包。',
      '对于流量消耗波动较大、或者希望在同一家机场内随业务需求平滑升级套餐的用户，极连云提供了较高的灵活度。',
    ],
    architectureParagraphs: [
      '链路方面，极连云采用全 IPLC 专线（最高 2.5Gbps 带宽）结合多站 BGP 中转架构。多站 BGP 入口的优势在于能够自动适配电信、联通、移动不同运营商的本地接入路由，减少跨网绕行导致的晚高峰高延迟。',
      '节点规模为 150+ 全球主流地区节点，统一 1x 流量倍率且不限制同时在线客户端数量，协议支持 V2Ray、Trojan 与 Shadowsocks。',
    ],
    billingParagraphs: [
      '月付标准价格为：基础套餐 100GB ¥18/月（年付 ¥172.8）、进阶套餐 200GB ¥32/月（年付 ¥307.2）、旗舰套餐 500GB ¥61/月（年付 ¥585.6）、尊享套餐 1TB ¥122/月（年付 ¥1171.2）。',
      '若按旗舰档 500GB/¥61 计算，月付每 GB 成本低至 ¥0.122/GB，在大流量 IPLC 专线机场中具备明显单价优势。结账时可使用优惠码 JLY888，长周期还支持 1 年 8 折、2 年 7 折、3 年 6 折。',
    ],
    clientParagraphs: [
      '兼容 Clash Verge Rev、Mihomo、Shadowrocket、Stash 与 v2rayN。由于节点提供原生 IP 流媒体解锁支持，使用 Stash 或 Clash Verge Rev 时可配合流媒体分流规则组，将 Netflix 与 ChatGPT 分别指向对应的解锁地区分组。',
    ],
    preBuyChecklist: [
      '先购买 ¥18 基础月付测试本地宽带连通性，确认无误后再考虑年付或大流量档。',
      '福建、新疆地区用户下单前需特别留意官方地区提示。',
      '结算时核对优惠码 JLY888 及实际折扣生效情况。',
    ],
    faqs: [
      {
        question: '极连云支持退款吗？',
        answer: '极连云明确公示不接受退款服务，因此强烈建议新用户先选择 ¥18 基础月付体验，确认当地网络可用后再长期续费。',
      },
      {
        question: '极连云的 600GB 不限时套餐适合什么人？',
        answer: '¥399/600GB 不限时套餐不按月重置，适合主用其他包月机场、但需要大容量长期备用流量包的多设备用户。',
      },
    ],
    keywords: ['极连云机场', '极连云怎么样', '极连云评测', '极连云价格', '极连云优惠码', 'JiLianYun'],
    plans: [
      { id: 'jly-basic', brandSlug: 'jilianyun', brandName: '极连云', name: '基础套餐', trafficLabel: '100 GB / 月', trafficGb: 100, monthlyPrice: 18, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: 172.8, oneTimePrice: null, note: '1x 倍率，优惠码 JLY888' },
      { id: 'jly-plus', brandSlug: 'jilianyun', brandName: '极连云', name: '进阶套餐', trafficLabel: '200 GB / 月', trafficGb: 200, monthlyPrice: 32, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: 307.2, oneTimePrice: null, note: '适合日常办公与 4K 流媒体' },
      { id: 'jly-flagship', brandSlug: 'jilianyun', brandName: '极连云', name: '旗舰套餐', trafficLabel: '500 GB / 月', trafficGb: 500, monthlyPrice: 61, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: 585.6, oneTimePrice: null, note: '大流量高性价比档位' },
      { id: 'jly-pro', brandSlug: 'jilianyun', brandName: '极连云', name: '尊享套餐', trafficLabel: '1000 GB / 月', trafficGb: 1000, monthlyPrice: 122, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: 1171.2, oneTimePrice: null, note: '重度多端共享与影音下载' },
      { id: 'jly-annual-lite', brandSlug: 'jilianyun', brandName: '极连云', name: '限时年付体验', trafficLabel: '60 GB / 月', trafficGb: 60, monthlyPrice: null, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: 96, oneTimePrice: null, note: '轻量年付体验档' },
      { id: 'jly-onetime', brandSlug: 'jilianyun', brandName: '极连云', name: '不限时套餐', trafficLabel: '600 GB（一次性）', trafficGb: 600, monthlyPrice: null, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: 399, note: '一次性大额按量包，不自动重置' },
    ],
  },
  {
    rank: 3,
    code: '03',
    slug: 'guangnianti',
    name: '光年梯',
    englishName: 'Lightyear',
    logo: '/images/brands/guangnianti.webp',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=5bgItxnH',
    isFeatured: false,
    tagline: '全程 IPLC 物理专线 · VLESS / Trojan / Hysteria2 现代协议栈 · 1x 倍率',
    positioning: '现代协议全程 IPLC 物理专线机场',
    couponCode: 'GNT80',
    couponDesc: '8 折优惠码 GNT80（可叠加 1 年 8 折 / 2 年 7 折 / 3 年 6 折）',
    minMonthlyPrice: 18,
    discountedMonthlyPrice: 14.4,
    annualPromoLabel: '年付限时 ¥89/年（50GB/月）',
    oneTimePromoLabel: null,
    monthlyTrafficMinGb: 110,
    trafficMultiplier: '1x（晚高峰不限速）',
    lineType: 'IPLC',
    lineLabel: '全程 IPLC 物理专线 + 可选独享专线',
    nodeCountLabel: '120+ 全球节点',
    regions: ['香港', '日本', '新加坡', '美国', '全球主流地区'],
    protocols: ['VLESS', 'Trojan', 'Hysteria2'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'sing-box', 'Hiddify'],
    devices: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '不限同时在线客户端数量',
    aiSupport: '支持解锁 ChatGPT、TikTok 等主流 AI 与海外平台',
    streamingSupport: '原生 IP 解锁主流 4K 流媒体平台',
    refundPolicy: '明确标注不提供退款服务；强调无日志隐私政策与 AES-256 加密',
    summary:
      '光年梯（Lightyear）主打全程 IPLC 物理专线（最高 2.5Gbps）与现代代理协议栈，原生支持 VLESS、Trojan 与 Hysteria2，全面兼容 Mihomo 与 sing-box。提供 120+ 节点、1x 倍率及不限设备数，入门版 110GB/月 ¥18 起，并可选独享私人专线。',
    highlights: [
      '全面部署 VLESS、Trojan 与 Hysteria2 现代协议，适合 sing-box、Mihomo 与 Hiddify 等新一代客户端。',
      '入门版 ¥18/月即享 110GB 1x 倍率物理专线，使用 8 折码 GNT80 后性价比突出。',
      '提供罕见的 500GB/月 独享私人专线节点升级路径（¥680/月）。',
    ],
    cautions: [
      '暂未提供一次性不限时按量流量包。',
      '明确标注不提供退款服务，且 Hysteria2 协议需要客户端内核版本较新。',
    ],
    scenarios: [
      '偏好 VLESS 与 Hysteria2 现代协议、使用 sing-box / Clash Verge Rev / Hiddify 的技术向用户。',
      '需要低门槛物理专线或有企业级独享私人专线预算的进阶用户。',
    ],
    overviewParagraphs: [
      '光年梯（Lightyear）在技术栈选择上走在前列。不同于仍在沿用旧版协议的传统机场，光年梯直接采用 VLESS、Trojan 与 Hysteria2 组合，既保留了 Trojan 的伪装抗封锁能力，又借助 Hysteria2 在高丢包或移动蜂窝网络下提供更敏捷的拥塞控制表现。',
      '同时，光年梯在产品线顶端提供了 ¥680/月（500GB/月）的独享私人专线节点，满足对 IP 纯净度与独享带宽有刚性需求的高阶用户。',
    ],
    architectureParagraphs: [
      '底层传输采用全程 IPLC 物理专线（最高 2.5Gbps），覆盖 120+ 全球主流地区节点，统一 1x 流量倍率，不限同时在线客户端数量。',
    ],
    billingParagraphs: [
      '月付档位包含入门版 110GB（¥18/月，年付 ¥172.8）、晋级版 220GB（¥34/月，年付 ¥326.4）、专业版 450GB（¥68/月，年付 ¥652.8）、至尊版 900GB（¥130/月，年付 ¥1248），另有年付限时套餐 50GB/月（¥89/年）与独享私人专线（¥680/月）。配合 8 折码 GNT80 可进一步降低月均支出。',
    ],
    clientParagraphs: [
      '由于包含 Hysteria2 与 VLESS 节点，建议使用 Clash Verge Rev（Mihomo 内核）、FlClash、sing-box、Hiddify 或新版 Shadowrocket，老旧版本的 Clash for Windows 可能无法解析 Hysteria2 节点配置。',
    ],
    preBuyChecklist: [
      '确认本地客户端已升级至支持 Mihomo / sing-box 内核的版本，以完整支持 Hysteria2 与 VLESS。',
      '首次建议月付入门版实测，确认无误后再考虑年付或长周期折扣。',
    ],
    faqs: [
      {
        question: '光年梯支持哪些客户端？',
        answer: '支持 Clash Verge Rev、Mihomo、FlClash、Shadowrocket、sing-box 与 Hiddify，建议使用新版客户端以完整兼容 Hysteria2 协议。',
      },
      {
        question: '年付限时套餐 ¥89 的流量如何计算？',
        answer: '年付限时套餐为每月 50GB 流量，按购买日每 30 天重置一次，适合轻量日常浏览用户。',
      },
    ],
    keywords: ['光年梯机场', '光年梯怎么样', '光年梯评测', '光年梯价格', '光年梯优惠码', 'Lightyear'],
    plans: [
      { id: 'gnt-starter', brandSlug: 'guangnianti', brandName: '光年梯', name: '入门版', trafficLabel: '110 GB / 月', trafficGb: 110, monthlyPrice: 18, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: 172.8, oneTimePrice: null, note: '1x 倍率，优惠码 GNT80（8折）' },
      { id: 'gnt-plus', brandSlug: 'guangnianti', brandName: '光年梯', name: '晋级版', trafficLabel: '220 GB / 月', trafficGb: 220, monthlyPrice: 34, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: 326.4, oneTimePrice: null, note: '可叠加长周期折扣' },
      { id: 'gnt-pro', brandSlug: 'guangnianti', brandName: '光年梯', name: '专业版', trafficLabel: '450 GB / 月', trafficGb: 450, monthlyPrice: 68, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: 652.8, oneTimePrice: null, note: '高流量办公与 4K 影音' },
      { id: 'gnt-max', brandSlug: 'guangnianti', brandName: '光年梯', name: '至尊版', trafficLabel: '900 GB / 月', trafficGb: 900, monthlyPrice: 130, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: 1248, oneTimePrice: null, note: '重度多端流量档' },
      { id: 'gnt-annual-promo', brandSlug: 'guangnianti', brandName: '光年梯', name: '年付限时套餐', trafficLabel: '50 GB / 月', trafficGb: 50, monthlyPrice: null, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: 89, oneTimePrice: null, note: '每 30 天按购买日重置' },
      { id: 'gnt-dedicated', brandSlug: 'guangnianti', brandName: '光年梯', name: '独享私人专线节点', trafficLabel: '500 GB / 月', trafficGb: 500, monthlyPrice: 680, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '私人专线独享带宽' },
    ],
  },
  {
    rank: 4,
    code: '04',
    slug: 'sujie',
    name: '速界',
    englishName: 'SpeedWorld',
    logo: '/images/brands/sujie.webp',
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    isFeatured: false,
    tagline: 'IEPL 企业级专线 · 四周期价格全透明 · 跨服游戏与 PS/Xbox 主机加速',
    positioning: '全周期透明定价 IEPL 企业级专线机场',
    couponCode: 'sujie888',
    couponDesc: '专享优惠码 sujie888（具体折扣比例以官网结算页为准）',
    minMonthlyPrice: 25,
    discountedMonthlyPrice: null,
    annualPromoLabel: null,
    oneTimePromoLabel: null,
    monthlyTrafficMinGb: 150,
    trafficMultiplier: '常规以官网实时节点标注为准',
    lineType: 'IEPL',
    lineLabel: 'IEPL 企业级专线',
    nodeCountLabel: '160+ 亚太与欧美节点',
    regions: ['香港', '日本', '新加坡', '美国', '欧洲主流地区'],
    protocols: ['V2Ray', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    devices: ['Windows', 'macOS', 'iOS', 'Android', 'Router', 'PS/Xbox'],
    deviceLimit: '不限同时在线设备数（含 PS/Xbox）',
    aiSupport: '支持主流地区节点访问 ChatGPT / Claude',
    streamingSupport: '支持 4K/8K 主流流媒体播放',
    refundPolicy: '无公开无理由退款条款，建议首次选月付极速版试测',
    summary:
      '速界（SpeedWorld）主打 IEPL 企业级专线与低丢包跨服游戏/主机优化，拥有 160+ 节点，不限同时在线设备数。月付、季付、半年付、年付四周期价格全部公开透明，起步极速版 150GB/月（¥25/月），最高提供 1200GB/月 跃迁版。',
    highlights: [
      '月付、季付、半年付、年付四周期标价完全公开，无隐藏续费差价。',
      'IEPL 企业级专线针对低丢包与 PS/Xbox 主机及路由器网关加速优化，不限设备数。',
      '提供 150GB 至 1200GB/月 大容量阶梯，满足 4K/8K 影音与团队场景。',
    ],
    cautions: [
      '暂无一次性不限时流量包，且节点实时倍率需在官网节点列表确认。',
    ],
    scenarios: [
      '需要季付或半年付灵活续费、且看重透明公开定价的常规及大流量用户。',
      '有跨服游戏低丢包需求、或通过路由器代理 PS/Xbox 主机加速的家庭用户。',
    ],
    overviewParagraphs: [
      '速界（SpeedWorld）最大的特点是“四周期定价全透明”与“主机/路由器游戏场景优化”。在许多机场仅公开月付价格、季付和半年付需要登录后才可见的情况下，速界将极速版（150GB）、超速版（300GB）、光速版（600GB）与跃迁版（1200GB）的月/季/半年/年付价格全部明码标出。',
    ],
    architectureParagraphs: [
      '速界采用 IEPL 企业级专线，部署 160+ 主流亚太与欧美节点，重点优化跨服联机丢包率与 4K/8K 大吞吐媒体传输，并支持路由器端配置以覆盖 PS/Xbox 游戏主机。',
    ],
    billingParagraphs: [
      '极速版 150GB：¥25/月、¥71/季、¥135/半年、¥255/年；超速版 300GB：¥50/月、¥142/季、¥270/半年、¥510/年；光速版 600GB：¥100/月、¥285/季、¥540/半年、¥1020/年；跃迁版 1200GB：¥200/月、¥570/季、¥2040/年。',
    ],
    clientParagraphs: [
      '支持 V2Ray 与 Trojan 协议，兼容 Clash Verge Rev、Mihomo、FlClash、Shadowrocket、v2rayN 以及 OpenWrt/ShellCrash 路由器客户端。',
    ],
    preBuyChecklist: [
      '如需主机加速，请确认自家路由器已配置好 Clash/Mihomo 透明代理环境。',
      '下单前核对优惠码 sujie888 适用范围及节点实时倍率说明。',
    ],
    faqs: [
      {
        question: '速界支持路由器与游戏主机吗？',
        answer: '支持。速界不限制同时在线设备数，可通过路由器配置代理后为 PS、Xbox 等游戏主机提供低丢包连接。',
      },
      {
        question: '速界四周期价格有什么优惠？',
        answer: '以极速版为例，月付 ¥25，年付 ¥255（折合 ¥21.25/月），长周期相比按月续费有一定折扣。',
      },
    ],
    keywords: ['速界机场', '速界怎么样', '速界评测', '速界价格', 'SpeedWorld'],
    plans: [
      { id: 'sj-150', brandSlug: 'sujie', brandName: '速界', name: '极速版', trafficLabel: '150 GB / 月', trafficGb: 150, monthlyPrice: 25, quarterlyPrice: 71, semiAnnualPrice: 135, annualPrice: 255, oneTimePrice: null, note: '优惠码 sujie888，不限设备' },
      { id: 'sj-300', brandSlug: 'sujie', brandName: '速界', name: '超速版', trafficLabel: '300 GB / 月', trafficGb: 300, monthlyPrice: 50, quarterlyPrice: 142, semiAnnualPrice: 270, annualPrice: 510, oneTimePrice: null, note: '适合 4K/8K 影音与多端办公' },
      { id: 'sj-600', brandSlug: 'sujie', brandName: '速界', name: '光速版', trafficLabel: '600 GB / 月', trafficGb: 600, monthlyPrice: 100, quarterlyPrice: 285, semiAnnualPrice: 540, annualPrice: 1020, oneTimePrice: null, note: '大流量高吞吐档位' },
      { id: 'sj-1200', brandSlug: 'sujie', brandName: '速界', name: '跃迁版', trafficLabel: '1200 GB / 月', trafficGb: 1200, monthlyPrice: 200, quarterlyPrice: 570, semiAnnualPrice: null, annualPrice: 2040, oneTimePrice: null, note: '超大流量重度用户档' },
    ],
  },
  {
    rank: 5,
    code: '05',
    slug: 'kuaili',
    name: '快狸',
    englishName: 'KuaiLi',
    logo: '/images/brands/kuaili.webp',
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    isFeatured: false,
    tagline: 'BGP 三网优化中转 + 专线备份 · ¥15 起低门槛月付 · 不限设备数',
    positioning: '高性价比入门 BGP 中转机场',
    couponCode: 'kl888',
    couponDesc: '专享优惠码 kl888（具体折扣以官网结算页为准）',
    minMonthlyPrice: 15,
    discountedMonthlyPrice: null,
    annualPromoLabel: null,
    oneTimePromoLabel: null,
    monthlyTrafficMinGb: 50,
    trafficMultiplier: '以官网节点实时标注为准',
    lineType: 'BGP+专线',
    lineLabel: 'BGP 三网优化中转 + 专线备份',
    nodeCountLabel: '140+ 节点',
    regions: ['香港', '日本', '新加坡', '美国等主流地区'],
    protocols: ['V2Ray', 'Shadowsocks'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    devices: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '不限同时在线设备数',
    aiSupport: '支持美/日/新节点接入 ChatGPT 与 Claude',
    streamingSupport: '支持主流流媒体解锁',
    refundPolicy: '无公开无理由退款条款，建议先购 ¥15 月猩小包测试',
    summary:
      '快狸（KuaiLi）采用 BGP 三网优化中转搭配专线冗余备份架构，提供 140+ 节点与不限同时在线设备数。主打低门槛月付试错：月猩小包 50GB 仅 ¥15/月，灵狸标准版 250GB 仅 ¥35/月，适合预算敏感型新手与日常多端使用。',
    highlights: [
      '¥15/月（50GB）即可起步，¥35/月即可获得 250GB 中大流量配额，单价亲民。',
      '不限同时在线设备数，一键订阅导入对新手友好。',
      'BGP 三网优化中转搭配专线备份，兼顾三网接入均衡性与成本控制。',
    ],
    cautions: [
      '长周期及不限时套餐价格需登录官网商店页实时查看。',
      '中转线路在极端晚高峰时期的抖动表现通常略逊于全线 IPLC 专线。',
    ],
    scenarios: [
      '预算在 15–35 元/月区间、首次购买机场进行短周期试错的新手用户。',
      '需要 250GB 左右月度流量进行日常办公、AI 查询与视频播放的个人用户。',
    ],
    overviewParagraphs: [
      '快狸（KuaiLi）定位于“低门槛新手友好与高性价比日常中档”。对于第一次接触机场订阅的用户而言，直接购买高价长周期套餐往往心理门槛较高，而快狸的 ¥15 月猩小包（50GB）恰好提供了一个低风险的月度试错入口。',
    ],
    architectureParagraphs: [
      '线路采用 BGP 三网优化中转 + 专线备份结构，节点总量 140+，覆盖香港、日本、新加坡、美国等主流地区，协议支持 V2Ray 与 Shadowsocks。',
    ],
    billingParagraphs: [
      '月付分四档：月猩小包 50GB（¥15/月）、小狸基础版 100GB（¥22/月）、灵狸标准版 250GB（¥35/月，约 ¥0.14/GB）、夜狸强化版 500GB（¥95/月）。',
    ],
    clientParagraphs: [
      '支持 Clash Verge Rev、Mihomo、FlClash、Shadowrocket、v2rayN，不限同时在线设备数。',
    ],
    preBuyChecklist: [
      '初次体验建议直接选 ¥15 月猩小包测试本地晚高峰速率。',
      '结账时尝试使用优惠码 kl888 核对折扣。',
    ],
    faqs: [
      {
        question: '快狸哪一档套餐性价比最高？',
        answer: '若每月流量需求在 150GB–250GB 左右，灵狸标准版（250GB/¥35）折合每 GB 仅约 ¥0.14，是快狸系列中性价比突出的主力档。',
      },
    ],
    keywords: ['快狸机场', '快狸怎么样', '快狸评测', '快狸价格', 'KuaiLi'],
    plans: [
      { id: 'kl-50', brandSlug: 'kuaili', brandName: '快狸', name: '月猩小包', trafficLabel: '50 GB / 月', trafficGb: 50, monthlyPrice: 15, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '低预算新手入门档，优惠码 kl888' },
      { id: 'kl-100', brandSlug: 'kuaili', brandName: '快狸', name: '小狸基础版', trafficLabel: '100 GB / 月', trafficGb: 100, monthlyPrice: 22, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '日常办公与 AI 查询' },
      { id: 'kl-250', brandSlug: 'kuaili', brandName: '快狸', name: '灵狸标准版', trafficLabel: '250 GB / 月', trafficGb: 250, monthlyPrice: 35, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '性价比中大流量主力档' },
      { id: 'kl-500', brandSlug: 'kuaili', brandName: '快狸', name: '夜狸强化版', trafficLabel: '500 GB / 月', trafficGb: 500, monthlyPrice: 95, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '高频高清影音档' },
    ],
  },
  {
    rank: 6,
    code: '06',
    slug: 'kexinyun',
    name: '可信云',
    englishName: 'Kosing Cloud',
    logo: '/images/brands/kexinyun.webp',
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    isFeatured: false,
    tagline: '隐私优先 IEPL 专线 · VLESS / Trojan 现代协议 · ¥15 起月付',
    positioning: '注重隐私加密的 IEPL 专线机场',
    couponCode: 'kxy80',
    couponDesc: '8 折优惠码 kxy80（下单前请核对适用套餐档位）',
    minMonthlyPrice: 15,
    discountedMonthlyPrice: 12,
    annualPromoLabel: '轻量年付 ¥96/年（60GB/月）',
    oneTimePromoLabel: null,
    monthlyTrafficMinGb: 60,
    trafficMultiplier: '以官网节点实时标注为准',
    lineType: 'IEPL',
    lineLabel: 'IEPL 专线',
    nodeCountLabel: '110+ 节点',
    regions: ['美国', '日本', '新加坡等主流地区'],
    protocols: ['VLESS', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    devices: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台支持（具体并发数以官网条款为准）',
    aiSupport: '支持常见美/日/新节点访问 AI 服务',
    streamingSupport: '支持常见流媒体解锁',
    refundPolicy: '无公开无理由退款条款，强调无日志政策与匿名支付',
    summary:
      '可信云（Kosing Cloud）定位隐私优先的 IEPL 专线机场，采用 VLESS 与 Trojan 现代加密协议，强调无日志记录与匿名支付选项。提供 110+ 节点，月付 ¥15 起（60GB/月），并有 150GB（¥25）、300GB（¥50）、600GB（¥100）及 ¥96 轻量年付档。',
    highlights: [
      '采用 VLESS 与 Trojan 现代协议，强调无日志策略与匿名支付支持。',
      'IEPL 专线月付 ¥15 起步，配合 8 折码 kxy80 门槛较低。',
    ],
    cautions: [
      '同时在线设备并发数与节点倍率需在官网套餐详情确认。',
    ],
    scenarios: [
      '注重连接隐私、偏好 VLESS 协议与匿名支付方式的个人用户。',
      '预算 ¥15–¥25 之间希望体验 IEPL 专线传输的轻中度用户。',
    ],
    overviewParagraphs: [
      '可信云（Kosing Cloud）将产品重心放在“现代加密协议”与“隐私保护”上。在协议选型上舍弃了较早期协议，集中使用 VLESS 与 Trojan，并在支付与日志策略上强调匿名化与无日志留存。',
    ],
    architectureParagraphs: [
      '采用 IEPL 跨境专线传输，覆盖 110+ 节点，重点分布于美国、日本、新加坡等主流地区。',
    ],
    billingParagraphs: [
      '月付套餐包括：月付小流量包 60GB（¥15/月，年付 ¥96）、基础版 150GB（¥25/月）、标准版 300GB（¥50/月）、专业版 600GB（¥100/月），可使用 8 折优惠码 kxy80。',
    ],
    clientParagraphs: [
      '兼容 Clash Verge Rev、Mihomo、Shadowrocket 与 v2rayN，导入时确认客户端支持 VLESS 节点即可。',
    ],
    preBuyChecklist: [
      '在官网商店页确认各档位具体的同时在线设备并发上限。',
      '结算时输入优惠码 kxy80 验证折扣是否适用于所选档位。',
    ],
    faqs: [
      {
        question: '可信云支持哪些代理协议？',
        answer: '主要支持 VLESS 与 Trojan 现代协议，兼容 Mihomo、Clash Verge Rev、Shadowrocket 与 v2rayN。',
      },
    ],
    keywords: ['可信云机场', '可信云怎么样', '可信云评测', '可信云价格', 'Kosing Cloud'],
    plans: [
      { id: 'kxy-60', brandSlug: 'kexinyun', brandName: '可信云', name: '月付小流量包', trafficLabel: '60 GB / 月', trafficGb: 60, monthlyPrice: 15, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: 96, oneTimePrice: null, note: '8 折优惠码 kxy80' },
      { id: 'kxy-150', brandSlug: 'kexinyun', brandName: '可信云', name: '基础版', trafficLabel: '150 GB / 月', trafficGb: 150, monthlyPrice: 25, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '日常办公与 AI 访问' },
      { id: 'kxy-300', brandSlug: 'kexinyun', brandName: '可信云', name: '标准版', trafficLabel: '300 GB / 月', trafficGb: 300, monthlyPrice: 50, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '中高流量主力档' },
      { id: 'kxy-600', brandSlug: 'kexinyun', brandName: '可信云', name: '专业版', trafficLabel: '600 GB / 月', trafficGb: 600, monthlyPrice: 100, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '大流量专业档' },
    ],
  },
  {
    rank: 7,
    code: '07',
    slug: 'yunjiexian',
    name: '云界线',
    englishName: 'YunJieXian',
    logo: '/images/brands/yunjiexian.webp',
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    isFeatured: false,
    tagline: 'IEPL 基础专线 · 7 折码 yjx888 折后 ¥15.40/月起 · 轻量日常与备用线',
    positioning: '高折扣轻量 IEPL 备用专线机场',
    couponCode: 'yjx888',
    couponDesc: '7 折优惠码 yjx888（基础月付折后约 ¥15.40/月起）',
    minMonthlyPrice: 22,
    discountedMonthlyPrice: 15.4,
    annualPromoLabel: null,
    oneTimePromoLabel: null,
    monthlyTrafficMinGb: null,
    trafficMultiplier: '以官网节点实时标注为准',
    lineType: 'IEPL',
    lineLabel: 'IEPL 基础专线',
    nodeCountLabel: '120+ 节点',
    regions: ['美国', '日本', '新加坡等主流地区'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    devices: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台支持（并发数以官网为准）',
    aiSupport: '支持美/日/新节点访问 AI 工具',
    streamingSupport: '支持主流流媒体基础解锁',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    summary:
      '云界线（YunJieXian）提供 IEPL 基础专线与 120+ 节点，采用兼容性广泛的 Shadowsocks 与 Trojan 协议。月付原价 ¥22 起，使用 7 折优惠码 yjx888 后约 ¥15.40/月起，定位于轻量日常浏览或第二条冗余备用专线。',
    highlights: [
      '7 折优惠码 yjx888 折扣力度较大，折后约 ¥15.40 即可接入 IEPL 基础专线。',
      'Shadowsocks / Trojan 协议兼容性广泛，几乎所有主流客户端开箱即用。',
    ],
    cautions: [
      '具体月流量配额与长周期档位需登录官网商店页查看实时上架项。',
    ],
    scenarios: [
      '寻找 ¥15 左右折后价备用 IEPL 专线，防止单一主用机场维护断线的用户。',
      '轻度网页检索、资料查阅与日常 AI 对话需求。',
    ],
    overviewParagraphs: [
      '云界线（YunJieXian）是一款定位清晰的基础型 IEPL 专线机场。相比动辄百元的高端大流量方案，云界线通过 7 折优惠码 yjx888 把月付入门成本控制在了 ¥15.40 左右，非常适合作第二条备用线路或轻量日常使用。',
    ],
    architectureParagraphs: [
      '采用 IEPL 基础专线架构，提供 120+ 主流地区节点，协议为 Shadowsocks 与 Trojan，确保老旧设备与最新桌面端都能稳定解析。',
    ],
    billingParagraphs: [
      '基础月付起步价 ¥22/月，使用 7 折优惠码 yjx888 折后约 ¥15.40/月起；具体流量包配额与季/半年/年付档位以官网商店页实时上架项目为准。',
    ],
    clientParagraphs: [
      '支持 Clash Verge Rev、Mihomo、FlClash、Shadowrocket 与 v2rayN。',
    ],
    preBuyChecklist: [
      '下单前登录官网确认对应月付档位的准确流量 GB 数与设备并发限制。',
      '结算时确认 7 折优惠码 yjx888 已成功抵扣。',
    ],
    faqs: [
      {
        question: '云界线的 7 折优惠码是什么？',
        answer: '优惠码为 yjx888，基础月付原价 ¥22 起，使用 7 折码后约 ¥15.40/月起。',
      },
    ],
    keywords: ['云界线机场', '云界线怎么样', '云界线评测', '云界线价格', 'YunJieXian'],
    plans: [
      { id: 'yjx-base', brandSlug: 'yunjiexian', brandName: '云界线', name: 'IEPL 基础方案', trafficLabel: '以官网实时档位为准', trafficGb: null, monthlyPrice: 22, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '7 折码 yjx888 折后约 ¥15.40/月起' },
    ],
  },
  {
    rank: 8,
    code: '08',
    slug: 'dalaoyun',
    name: '大佬云',
    englishName: 'DaLaoYun',
    logo: '/images/brands/dalaoyun.webp',
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    isFeatured: false,
    tagline: '多线 IEPL 专线 + 多地 BGP · 180+ 全球节点 · 支持家庭多端共享',
    positioning: '多节点多端共享型 IEPL 机场',
    couponCode: 'dly88',
    couponDesc: '7 折优惠码 dly88（月付折后约 ¥16.10/月起）',
    minMonthlyPrice: 23,
    discountedMonthlyPrice: 16.1,
    annualPromoLabel: null,
    oneTimePromoLabel: null,
    monthlyTrafficMinGb: null,
    trafficMultiplier: '以官网节点实时标注为准',
    lineType: 'IEPL',
    lineLabel: '多线 IEPL 专线 + 多地 BGP',
    nodeCountLabel: '180+ 全球主流节点',
    regions: ['香港', '日本', '新加坡', '美国', '全球多地区'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    devices: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '支持多终端同时在线使用（家庭多端共享）',
    aiSupport: '适合 AI 工具与多终端并发访问',
    streamingSupport: '支持主流 4K 流媒体与家庭多端共享',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    summary:
      '大佬云（DaLaoYun）采用多线 IEPL 专线与多地 BGP 节点融合架构，拥有 180+ 全球节点，支持家庭与多终端同时在线共享。月付原价 ¥23 起，配合 7 折优惠码 dly88 折后约 ¥16.10/月起。',
    highlights: [
      '拥有 180+ 全球节点，地区冗余丰富，适合多设备并发与家庭共享。',
      '多线 IEPL + 多地 BGP 融合架构，配合 7 折码 dly88 月付折后约 ¥16.10/月起。',
    ],
    cautions: [
      '各档位精确月流量配额与长周期价格需登录官网商店页确认。',
    ],
    scenarios: [
      '家中多台手机、平板、电脑同时在线共享订阅的家庭用户。',
      '需要较多地区节点备选的 4K 流媒体与 AI 办公用户。',
    ],
    overviewParagraphs: [
      '大佬云（DaLaoYun）在节点规模（180+）与多终端并发支持上具有实用优势，多地 BGP 入口搭配多线 IEPL 专线能够有效分担多设备同时看 4K 视频或下载资料时的单线负载。',
    ],
    architectureParagraphs: [
      '底层采用多线 IEPL 专线与多地 BGP 入口融合，协议支持 Shadowsocks 与 Trojan。',
    ],
    billingParagraphs: [
      '月付原价 ¥23 起，使用 7 折优惠码 dly88 后约 ¥16.10/月起，具体流量档位以官网商店结算页为准。',
    ],
    clientParagraphs: [
      '支持 Clash Verge Rev、Mihomo、Shadowrocket、v2rayN 全平台客户端。',
    ],
    preBuyChecklist: [
      '购买前核对官网各档位具体月流量与优惠码 dly88 适用范围。',
    ],
    faqs: [
      {
        question: '大佬云支持多少台设备同时在线？',
        answer: '支持多终端同时在线使用，适合家庭多端共享场景，具体策略以官网对应套餐说明为准。',
      },
    ],
    keywords: ['大佬云机场', '大佬云怎么样', '大佬云评测', '大佬云价格', 'DaLaoYun'],
    plans: [
      { id: 'dly-base', brandSlug: 'dalaoyun', brandName: '大佬云', name: '多线 IEPL 起步档', trafficLabel: '以官网实时档位为准', trafficGb: null, monthlyPrice: 23, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '7 折码 dly88 折后约 ¥16.10/月起，支持多端共享' },
    ],
  },
  {
    rank: 9,
    code: '09',
    slug: 'huanqiuti',
    name: '环球梯',
    englishName: 'HuanQiuTi',
    logo: '/images/brands/huanqiuti.webp',
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    isFeatured: false,
    tagline: 'BGP 中转 + IEPL 专线 · 100+ 热门地区节点 · 新手轻办公入门',
    positioning: '新手友好轻办公机场',
    couponCode: 'HQ66',
    couponDesc: '7 折优惠码 HQ66（折后约 ¥15.40/月起）',
    minMonthlyPrice: 22,
    discountedMonthlyPrice: 15.4,
    annualPromoLabel: null,
    oneTimePromoLabel: null,
    monthlyTrafficMinGb: null,
    trafficMultiplier: '以官网节点实时标注为准',
    lineType: 'BGP+专线',
    lineLabel: 'BGP 中转 + IEPL 专线',
    nodeCountLabel: '100+ 热门地区节点',
    regions: ['香港', '日本', '新加坡', '美国等热门地区'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    devices: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    aiSupport: '支持轻办公与日常 AI 查询',
    streamingSupport: '支持日常高清视频播放',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    summary:
      '环球梯（HuanQiuTi）采用 BGP 中转结合 IEPL 专线架构，覆盖 100+ 主流热门地区节点，定位上手简单、适合首次尝试与轻办公场景。月付原价 ¥22 起，使用 7 折优惠码 HQ66 后约 ¥15.40/月起。',
    highlights: [
      '聚焦港、日、新、美等高频热门地区，订阅导入配置简单，新手上手快。',
      '配合 7 折码 HQ66 折后仅 ¥15.40/月起，试错成本低。',
    ],
    cautions: [
      '冷门小众国家节点覆盖较少，若有特定小众国家 IP 需求需提前确认。',
    ],
    scenarios: [
      '首次接触机场工具的新手用户，以及以主流地区资料查阅为主的轻办公群体。',
    ],
    overviewParagraphs: [
      '环球梯（HuanQiuTi）没有过多复杂的参数概念，重点把 100+ 节点集中在香港、日本、新加坡、美国等用户最常用的地区，配合 BGP 中转与 IEPL 专线，满足轻办公与日常检索需求。',
    ],
    architectureParagraphs: [
      'BGP 三网中转与 IEPL 专线组合，支持 Shadowsocks 与 Trojan 协议。',
    ],
    billingParagraphs: [
      '月付原价 ¥22 起，使用 7 折优惠码 HQ66 后约 ¥15.40/月起。',
    ],
    clientParagraphs: [
      '兼容 Clash Verge Rev、Mihomo、Shadowrocket 与 v2rayN。',
    ],
    preBuyChecklist: [
      '确认自己不需要冷门小众国家节点，且在结算页输入优惠码 HQ66。',
    ],
    faqs: [
      {
        question: '环球梯适合什么人群？',
        answer: '适合首次购买机场的新手用户，以及主要使用港/日/新/美节点进行轻办公和日常查阅资料的用户。',
      },
    ],
    keywords: ['环球梯机场', '环球梯怎么样', '环球梯评测', '环球梯价格', 'HuanQiuTi'],
    plans: [
      { id: 'hqt-base', brandSlug: 'huanqiuti', brandName: '环球梯', name: 'BGP+IEPL 入门档', trafficLabel: '以官网实时档位为准', trafficGb: null, monthlyPrice: 22, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '7 折码 HQ66 折后约 ¥15.40/月起' },
    ],
  },
  {
    rank: 10,
    code: '10',
    slug: 'shandianshu',
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    logo: '/images/brands/shandianshu.webp',
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    isFeatured: false,
    tagline: 'IEPL 双入口冗余专线 · 7 折码 sd88 折后 ¥15.40/月起 · 办公与 4K 稳定线',
    positioning: '双入口冗余容灾 IEPL 专线机场',
    couponCode: 'sd88',
    couponDesc: '7 折优惠码 sd88（月付折后约 ¥15.40/月起）',
    minMonthlyPrice: 22,
    discountedMonthlyPrice: 15.4,
    annualPromoLabel: null,
    oneTimePromoLabel: null,
    monthlyTrafficMinGb: null,
    trafficMultiplier: '以官网节点实时标注为准',
    lineType: 'IEPL',
    lineLabel: 'IEPL 双入口专线',
    nodeCountLabel: '110+ 主流热门地区节点',
    regions: ['香港', '日本', '新加坡', '美国等主流地区'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    devices: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    aiSupport: '支持办公与 AI 工具连接',
    streamingSupport: '支持 4K 高清流媒体稳定播放',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    summary:
      '闪电鼠（ShanDianShu）主打 IEPL 双入口冗余专线架构，降低单入口波动或维护对日常办公与 4K 流媒体的影响。提供 110+ 节点，月付原价 ¥22 起，配合 7 折优惠码 sd88 折后约 ¥15.40/月起。',
    highlights: [
      'IEPL 双入口冗余设计，单入口检修或波动时可快速切换备用入口，降低断流风险。',
      '配合 7 折码 sd88 折后约 ¥15.40/月起，兼具容灾能力与性价比。',
    ],
    cautions: [
      '各档位流量明细需在官网结算页实时查看。',
    ],
    scenarios: [
      '需要长时间保持稳定会议、办公或 4K 视频播放，不希望因单入口维护断线的用户。',
    ],
    overviewParagraphs: [
      '闪电鼠（ShanDianShu）在网络工程设计上强调“双入口冗余”。对于日常办公用户来说，最怕遇到某个地区入口临时维护导致整组节点失联，双入口架构能够在一条入口波动时迅速切换至另一条通道。',
    ],
    architectureParagraphs: [
      'IEPL 双入口专线架构，覆盖 110+ 节点，支持 Shadowsocks 与 Trojan 协议。',
    ],
    billingParagraphs: [
      '月付原价 ¥22 起，使用 7 折优惠码 sd88 后约 ¥15.40/月起。',
    ],
    clientParagraphs: [
      '支持 Clash Verge Rev、Mihomo、FlClash、Shadowrocket 与 v2rayN。',
    ],
    preBuyChecklist: [
      '在客户端开启自动测速或故障转移（Fallback）策略组，可更好发挥双入口冗余优势。',
    ],
    faqs: [
      {
        question: '双入口冗余有什么实际作用？',
        answer: '当单一国内中转入口出现维护或运营商波动时，双入口架构允许用户切换另一条入口线路保持连接不断线。',
      },
    ],
    keywords: ['闪电鼠机场', '闪电鼠怎么样', '闪电鼠评测', '闪电鼠价格', 'ShanDianShu'],
    plans: [
      { id: 'sds-base', brandSlug: 'shandianshu', brandName: '闪电鼠', name: 'IEPL 双入口主线档', trafficLabel: '以官网实时档位为准', trafficGb: null, monthlyPrice: 22, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '7 折码 sd88 折后约 ¥15.40/月起，双入口冗余' },
    ],
  },
  {
    rank: 11,
    code: '11',
    slug: 'liulianyun',
    name: '榴莲云',
    englishName: 'LiuLianYun',
    logo: '/images/brands/liulianyun.webp',
    registerUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    isFeatured: false,
    tagline: 'IPLC / IEPL 组合专线 · 120+ 均衡节点 · 侧重高清流媒体与日常浏览',
    positioning: '地区均衡流媒体向组合专线机场',
    couponCode: 'll88',
    couponDesc: '7 折优惠码 ll88（月付折后约 ¥16.80/月起）',
    minMonthlyPrice: 24,
    discountedMonthlyPrice: 16.8,
    annualPromoLabel: null,
    oneTimePromoLabel: null,
    monthlyTrafficMinGb: null,
    trafficMultiplier: '以官网节点实时标注为准',
    lineType: 'IPLC',
    lineLabel: 'IPLC / IEPL 组合专线',
    nodeCountLabel: '120+ 均衡分布节点',
    regions: ['香港', '日本', '新加坡', '美国等主流地区'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    devices: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    aiSupport: '支持常见美/日/新节点接入 AI 工具',
    streamingSupport: '节点地区均衡，适合高清流媒体播放',
    refundPolicy: '无公开无理由退款条款；提示注册入口为 HTTP 协议，请勿使用常用主密码',
    summary:
      '榴莲云（LiuLianYun）采用 IPLC 与 IEPL 组合专线，提供 120+ 地区分布均衡的节点，侧重高清流媒体与日常浏览。月付原价 ¥24 起，使用 7 折码 ll88 后约 ¥16.80/月起（注意官方推广入口为 HTTP 链接，注册时请使用独立随机密码）。',
    highlights: [
      'IPLC 与 IEPL 组合专线资源，120+ 节点地区分布均衡，适合多区流媒体切换。',
      '使用 7 折优惠码 ll88 后月付约 ¥16.80/月起。',
    ],
    cautions: [
      '官方推广入口为 HTTP 协议链接，注册账号时请务必使用独立随机密码与专用邮箱。',
      '无公开退款条款，建议先按月付体验。',
    ],
    scenarios: [
      '需要香港、日本、新加坡、美国均衡节点观看高清流媒体与日常浏览的用户。',
    ],
    overviewParagraphs: [
      '榴莲云（LiuLianYun）整合了 IPLC 与 IEPL 专线资源，在港、日、新、美等常用地区保持了较为均衡的节点配比，避免出现单一地区节点过少导致拥挤的情况。',
    ],
    architectureParagraphs: [
      'IPLC / IEPL 组合专线架构，支持 Shadowsocks 与 Trojan 协议。',
    ],
    billingParagraphs: [
      '月付原价 ¥24 起，配合 7 折码 ll88 折后约 ¥16.80/月起。',
    ],
    clientParagraphs: [
      '兼容 Clash Verge Rev、Mihomo、FlClash、Shadowrocket 与 v2rayN。',
    ],
    preBuyChecklist: [
      '因官方入口为 HTTP 链接，注册时请使用全新独立密码，勿与常用邮箱或支付密码相同。',
    ],
    faqs: [
      {
        question: '榴莲云注册时有什么安全注意事项？',
        answer: '榴莲云当前推广入口为 HTTP 协议，建议注册时使用密码管理器生成的独立随机密码，并优先选择月付测试。',
      },
    ],
    keywords: ['榴莲云机场', '榴莲云怎么样', '榴莲云评测', '榴莲云价格', 'LiuLianYun'],
    plans: [
      { id: 'lly-base', brandSlug: 'liulianyun', brandName: '榴莲云', name: 'IPLC/IEPL 组合档', trafficLabel: '以官网实时档位为准', trafficGb: null, monthlyPrice: 24, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '7 折码 ll88 折后约 ¥16.80/月起' },
    ],
  },
  {
    rank: 12,
    code: '12',
    slug: 'shenxing',
    name: '神行加速',
    englishName: 'ShenXing',
    logo: '/images/brands/shenxing.webp',
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    isFeatured: false,
    tagline: 'IEPL 智能选路专线 · 移动 4G/5G 与 Wi-Fi 切换优化 · 7 折码 sx0077',
    positioning: '移动端多网络切换优化 IEPL 机场',
    couponCode: 'sx0077',
    couponDesc: '7 折优惠码 sx0077（月付折后约 ¥16.10/月起）',
    minMonthlyPrice: 23,
    discountedMonthlyPrice: 16.1,
    annualPromoLabel: null,
    oneTimePromoLabel: null,
    monthlyTrafficMinGb: null,
    trafficMultiplier: '以官网节点实时标注为准',
    lineType: 'IEPL',
    lineLabel: 'IEPL 智能选路专线',
    nodeCountLabel: '100+ 主流热门地区节点',
    regions: ['香港', '日本', '新加坡', '美国等热门地区'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    devices: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '手机、平板与桌面全平台支持（并发以官网为准）',
    aiSupport: '支持移动端与桌面端 AI 应用连接',
    streamingSupport: '支持移动端高清流媒体播放',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    summary:
      '神行加速（ShenXing）采用 IEPL 智能选路专线，针对手机蜂窝网络（4G/5G）与 Wi-Fi 频繁切换场景做了连接重连优化，覆盖 100+ 主流节点。月付原价 ¥23 起，使用 7 折优惠码 sx0077 后约 ¥16.10/月起。',
    highlights: [
      '针对移动蜂窝与 Wi-Fi 频繁切换场景做智能选路优化，减少出门切换网络时的断连卡顿。',
      '配合 7 折码 sx0077 后约 ¥16.10/月起，适合手机平板主力终端。',
    ],
    cautions: [
      '冷门国家覆盖有限，主要适合以港/日/新/美等主流地区为主的移动使用场景。',
    ],
    scenarios: [
      '通勤途中频繁在 5G 蜂窝网络与公司/家庭 Wi-Fi 之间切换的手机和平板用户。',
    ],
    overviewParagraphs: [
      '神行加速（ShenXing）聚焦移动端使用体验。很多人在桌面端感觉网络顺畅，但手机一出家门从 Wi-Fi 切到 5G 就容易出现几秒甚至十几秒的断流，神行加速通过智能选路入口优化了这类切换重连表现。',
    ],
    architectureParagraphs: [
      'IEPL 智能选路专线，100+ 主流地区节点，协议支持 Shadowsocks 与 Trojan。',
    ],
    billingParagraphs: [
      '月付原价 ¥23 起，使用 7 折优惠码 sx0077 后约 ¥16.10/月起。',
    ],
    clientParagraphs: [
      'iOS 端推荐使用 Shadowrocket 或 Stash，Android 端推荐使用 FlClash 或 v2rayNG，桌面端同样兼容 Clash Verge Rev 与 Mihomo。',
    ],
    preBuyChecklist: [
      '在手机客户端开启“按需连接”或自动重连选项，配合智能选路体验更佳。',
    ],
    faqs: [
      {
        question: '神行加速的 7 折优惠码是多少？',
        answer: '优惠码为 sx0077，原价 ¥23/月起，使用 7 折码后约 ¥16.10/月起。',
      },
    ],
    keywords: ['神行加速机场', '神行加速怎么样', '神行加速评测', '神行加速价格', 'ShenXing'],
    plans: [
      { id: 'sx-base', brandSlug: 'shenxing', brandName: '神行加速', name: 'IEPL 智能选路档', trafficLabel: '以官网实时档位为准', trafficGb: null, monthlyPrice: 23, quarterlyPrice: null, semiAnnualPrice: null, annualPrice: null, oneTimePrice: null, note: '7 折码 sx0077 折后约 ¥16.10/月起，移动端切换优化' },
    ],
  },
];

export const FEATURED_BRAND = BRANDS[0];

export function getBrandBySlug(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function getAllPlans(): BrandPlan[] {
  return BRANDS.flatMap((b) => b.plans);
}
