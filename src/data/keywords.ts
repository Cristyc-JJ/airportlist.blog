export interface KeywordCluster {
  id: string;
  category: string;
  targetUrl: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
}

export const KEYWORD_CLUSTERS: KeywordCluster[] = [
  {
    id: 'home',
    category: '机场核心词',
    targetUrl: '/',
    primaryKeyword: '2026-2027机场清单',
    secondaryKeywords: ['机场推荐', '2026机场推荐', '2027机场推荐', '机场推荐指南'],
  },
  {
    id: 'airport-recommendation',
    category: '机场核心词',
    targetUrl: '/airport-recommendation/',
    primaryKeyword: '2026-2027机场推荐',
    secondaryKeywords: ['机场推荐哪个好', '机场哪个好用', '高性价比机场', '新手机场', 'Clash机场', 'iPhone机场'],
  },
  {
    id: 'airport-ranking',
    category: '机场核心词',
    targetUrl: '/airport-ranking/',
    primaryKeyword: '机场排行榜',
    secondaryKeywords: ['机场排名', '机场评测', '机场品牌大全'],
  },
  {
    id: 'stable-airport',
    category: '机场分类词',
    targetUrl: '/stable-airport/',
    primaryKeyword: '稳定机场推荐',
    secondaryKeywords: ['稳定机场', 'AI机场', 'ChatGPT机场', '流媒体机场'],
  },
  {
    id: 'cheap-airport',
    category: '机场分类词',
    targetUrl: '/cheap-airport/',
    primaryKeyword: '便宜机场推荐',
    secondaryKeywords: ['便宜机场', '月付机场', '年付机场', '不限时机场', '大流量机场'],
  },
  {
    id: 'dedicated-line',
    category: '机场分类词',
    targetUrl: '/dedicated-line-airport/',
    primaryKeyword: '专线机场推荐',
    secondaryKeywords: ['IPLC机场', 'IEPL机场', 'IPLC和IEPL专线区别'],
  },
  {
    id: 'airport-price',
    category: '价格与计费',
    targetUrl: '/airport-price/',
    primaryKeyword: '机场套餐价格',
    secondaryKeywords: ['机场月付多少钱', '机场年付划算吗', '每GB单价计算'],
  },
  {
    id: 'tizi',
    category: '梯子关键词',
    targetUrl: '/tizi-recommendation/',
    primaryKeyword: '梯子推荐',
    secondaryKeywords: ['2026梯子推荐', '2027梯子推荐', '稳定梯子', '便宜梯子', '好用的梯子', '梯子排行榜', '梯子哪个好', '梯子价格', '手机梯子', '电脑梯子', 'Clash梯子', '梯子软件', '梯子订阅'],
  },
  {
    id: 'vpn',
    category: 'VPN关键词',
    targetUrl: '/vpn-recommendation/',
    primaryKeyword: 'VPN推荐',
    secondaryKeywords: ['2026 VPN推荐', '2027 VPN推荐', 'VPN排行榜', '付费VPN', '免费VPN', '手机VPN', 'Windows VPN', 'Mac VPN', 'iPhone VPN', 'Android VPN', 'ChatGPT VPN', 'VPN选购指南'],
  },
  {
    id: 'vpn-vs-airport',
    category: '对比关键词',
    targetUrl: '/vpn-vs-airport/',
    primaryKeyword: 'VPN和机场区别',
    secondaryKeywords: ['机场和VPN有什么区别', '机场与传统VPN对比'],
  },
  {
    id: 'clash-guide',
    category: '客户端关键词',
    targetUrl: '/clash-guide/',
    primaryKeyword: 'Clash 客户端教程',
    secondaryKeywords: ['Clash Verge Rev', 'Mihomo', 'Clash Meta', 'Shadowrocket', 'Stash', 'sing-box', 'v2rayN', 'v2rayNG', 'FlClash', 'Hiddify'],
  },
  {
    id: 'knowledge',
    category: '技术关键词',
    targetUrl: '/airport-knowledge/',
    primaryKeyword: '机场知识百科',
    secondaryKeywords: ['机场订阅', '订阅导入', '订阅转换', '流量倍率', 'IEPL', 'IPLC', 'CN2 GIA', 'BGP', 'Shadowsocks', 'SSR', 'V2Ray', 'VMess', 'VLESS', 'Trojan', 'REALITY', 'Hysteria2', 'TUN模式', '系统代理', '规则分流'],
  },
  {
    id: 'troubleshooting',
    category: '长尾排障词',
    targetUrl: '/troubleshooting/',
    primaryKeyword: '机场节点超时与排障',
    secondaryKeywords: ['机场节点超时怎么办', '机场晚上卡顿怎么办', 'Clash订阅失败怎么办', 'DNS异常', '网络丢包', '节点延迟'],
  },
];
