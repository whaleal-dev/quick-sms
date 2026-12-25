import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

/** 公开文档站：https://docs.whaleal.com/quick-sms/ */
const siteUrl = process.env.DOCS_SITE_URL ?? 'https://docs.whaleal.com';
const siteBaseUrl = process.env.DOCS_SITE_BASE_URL ?? '/quick-sms/';

const config: Config = {
  title: 'Quick SMS 短信 SDK',
  tagline: '多供应商短信聚合 SDK · 国内与国际 · JDK 21',
  favicon: 'img/favicon.ico',
  future: {v4: true},
  headTags: [
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Quick SMS 多供应商短信聚合 SDK',
        url: 'https://docs.whaleal.com/quick-sms/',
        inLanguage: 'zh-CN',
        description: 'Quick SMS 是 Java 多供应商短信聚合 SDK，覆盖出站、入站、状态报告与 Webhook；仅做短信，不含邮件与 WhatsApp。',
      }),
    },
    {
      // 百度统计（docs.whaleal.com 站点）：docs 域各站共用同一 ID。
      tagName: 'script',
      attributes: {},
      innerHTML: `var _hmt = _hmt || [];
if (location.hostname === 'docs.whaleal.com') {
(function() {
var hm = document.createElement("script");
hm.src = "https://hm.baidu.com/hm.js?a592df7e4a0c989182fad01e4332e365";
var s = document.getElementsByTagName("script")[0];
s.parentNode.insertBefore(hm, s);
})();
}`,
    },
  ],
  url: siteUrl,
  baseUrl: siteBaseUrl,
  organizationName: 'whaleal-dev',
  projectName: 'quick-sms',
  // 百度统计 SPA 站内跳转 PV 补报（首屏由 <head> hm.js 上报，仅 docs.whaleal.com 放行）
  clientModules: [require.resolve('./src/client/baidu-tongji.ts')],
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          // 搜索页自带 noindex, follow，不能同时出现在 sitemap 里（信号自相矛盾）。
          ignorePatterns: ['**/search'],
        },
      } satisfies Preset.Options,
    ],
  ],
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['zh', 'en'],
        indexDocs: true,
        indexBlog: false,
        docsRouteBasePath: 'docs',
        searchResultLimits: 10,
        searchResultContextMaxLength: 80,
      },
    ],
  ],
  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'Quick SMS · Whaleal',
      logo: {
        alt: 'Quick SMS Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: '文档',
        },
        {
          type: 'search',
          position: 'right',
        },
        {
          href: 'https://github.com/whaleal-dev/quick-sms',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            {label: '开始阅读', to: '/docs/intro'},
            {label: '短信概念', to: '/docs/concepts/overview'},
            {label: 'Spring Boot', to: '/docs/getting-started/quickstart-spring-boot'},
          ],
        },
        {
          title: '资源',
          items: [
            {label: 'GitHub', href: 'https://github.com/whaleal-dev/quick-sms'},
            {label: 'Issues', href: 'https://github.com/whaleal-dev/quick-sms/issues'},
            {label: '仓库 README', href: 'https://github.com/whaleal-dev/quick-sms#readme'},
          ],
        },
        {
          title: '独立子站',
          items: [
            {label: 'quick-sms', href: 'https://docs.whaleal.com/quick-sms/'},
            {label: 'aihub', href: 'https://docs.whaleal.com/aihub/'},
            {label: 'mongo-sync', href: 'https://docs.whaleal.com/mongo-sync/'},
            {label: 'rds-sync', href: 'https://docs.whaleal.com/rds-sync/'},
            {label: 'mongo-analyzer', href: 'https://docs.whaleal.com/mongo-analyzer/'},
            {label: 'mongodb-exam-web', href: 'https://docs.whaleal.com/mongodb-exam-web/'},
            {label: 'IELTS 雅思学习', href: 'https://ielts.whaleal.com/'},
          ],
        },
        {
          title: 'Whaleal 站点',
          items: [
            {label: '官网', href: 'https://www.whaleal.com'},
            {label: '产品', href: 'https://www.whaleal.com/zh/products/'},
            {label: '消息平台', href: 'https://www.whaleal.com/zh/platform/'},
            {label: '渠道集成', href: 'https://www.whaleal.com/zh/integrations/'},
            {label: '定价', href: 'https://www.whaleal.com/zh/pricing/'},
            {label: '帮助中心', href: 'https://www.whaleal.com/zh/help/cart/'},
            {label: '控制台', href: 'https://console.whaleal.com'},
            {label: '弃单挽回', href: 'https://www.whaleal.com/install/'},
          ],
        },
      ],
      copyright: `Copyright (c) ${new Date().getFullYear()} Whaleal. All rights reserved. · 沪ICP备16014802号-2`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['java', 'bash', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
