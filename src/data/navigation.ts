export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const SITE_META = {
  name: '2026-2027机场清单',
  domain: 'https://airportlist.blog',
  tagline: '未来机场星图 · 数字航站中枢',
  description:
    '2026-2027机场推荐与网络连接指南门户，整理12家机场品牌档案、套餐价格、IPLC/IEPL专线知识、梯子推荐、VPN对比与Clash客户端配置教程。',
  updatedAt: '2026-12-14',
  email: 'contact@airportlist.blog',
};

export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '机场推荐', href: '/airport-recommendation/' },
  { label: '机场排行榜', href: '/airport-ranking/' },
  { label: '机场品牌库', href: '/brands/' },
  { label: '梯子推荐', href: '/tizi-recommendation/' },
  { label: 'VPN 推荐', href: '/vpn-recommendation/' },
  { label: '客户端教程', href: '/clash-guide/' },
  { label: '网络知识', href: '/airport-knowledge/' },
];

export const FOOTER_NAV = {
  core: [
    { label: '2026-2027机场推荐', href: '/airport-recommendation/' },
    { label: '机场品牌排行榜', href: '/airport-ranking/' },
    { label: '12家机场品牌库', href: '/brands/' },
    { label: '边缘节点品牌档案', href: '/brands/edgenova/' },
    { label: '套餐价格对比中心', href: '/airport-price/' },
    { label: '稳定机场推荐', href: '/stable-airport/' },
    { label: '便宜机场推荐', href: '/cheap-airport/' },
    { label: '专线机场推荐', href: '/dedicated-line-airport/' },
  ],
  knowledge: [
    { label: '2026-2027梯子推荐', href: '/tizi-recommendation/' },
    { label: '2026-2027 VPN 推荐', href: '/vpn-recommendation/' },
    { label: 'VPN 与机场的区别', href: '/vpn-vs-airport/' },
    { label: 'Clash 客户端教程', href: '/clash-guide/' },
    { label: '机场技术知识百科', href: '/airport-knowledge/' },
    { label: '网络与订阅故障排查', href: '/troubleshooting/' },
    { label: '全站内容搜索', href: '/search/' },
    { label: 'RSS 订阅源', href: '/rss.xml' },
  ],
  legal: [
    { label: '关于我们', href: '/about/' },
    { label: '机场评测方法', href: '/methodology/' },
    { label: '内容编辑规范', href: '/editorial-standards/' },
    { label: '数据来源说明', href: '/data-sources/' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '服务条款', href: '/terms/' },
    { label: '免责声明', href: '/disclaimer/' },
    { label: '内容纠错', href: '/correction/' },
    { label: '更新记录', href: '/changelog/' },
    { label: 'Sitemap', href: '/sitemap-index.xml' },
  ],
};
