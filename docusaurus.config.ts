import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],
  title: 'AgentOps',
  tagline: 'AI Agent Observability & Operations Platform',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // GitHub Pages 배포용 설정
  url: 'https://mypalesong.github.io',
  baseUrl: '/agentops-ai/',

  organizationName: 'mypalesong',
  projectName: 'agentops-ai',
  trailingSlash: false,
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/agentops/agentops-docs/tree/main/',
        },
        blog: {
          showReadingTime: true,
          blogSidebarTitle: 'All Posts',
          blogSidebarCount: 'ALL',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/agentops/agentops-docs/tree/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    announcementBar: {
      id: 'announcement',
      content: 'AgentOps v2.0 is here! Check out the <a href="/docs/whats-new">new features</a>',
      backgroundColor: '#0066FF',
      textColor: '#ffffff',
      isCloseable: true,
    },
    navbar: {
      title: 'AgentOps',
      logo: {
        alt: 'AgentOps Logo',
        src: 'img/logo.svg',
      },
      style: 'dark',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          type: 'docSidebar',
          sidebarId: 'apiSidebar',
          position: 'left',
          label: 'API Reference',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {
          href: 'https://github.com/AgentOps-AI/agentops',
          label: 'GitHub',
          position: 'right',
        },
        {
          href: 'https://app.agentops.ai',
          label: 'Dashboard',
          position: 'right',
          className: 'navbar-dashboard-link',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {label: 'Getting Started', to: '/docs/getting-started/introduction'},
            {label: 'Core Concepts', to: '/docs/core-concepts/overview'},
            {label: 'Integrations', to: '/docs/integrations/overview'},
            {label: 'API Reference', to: '/docs/api/client'},
          ],
        },
        {
          title: 'Community',
          items: [
            {label: 'Discord', href: 'https://discord.gg/agentops'},
            {label: 'Twitter', href: 'https://twitter.com/agentopsai'},
            {label: 'GitHub Discussions', href: 'https://github.com/AgentOps-AI/agentops/discussions'},
          ],
        },
        {
          title: 'Resources',
          items: [
            {label: 'Blog', to: '/blog'},
            {label: 'Roadmap', href: 'https://github.com/AgentOps-AI/agentops/projects'},
          ],
        },
        {
          title: 'Company',
          items: [
            {label: 'About', href: 'https://agentops.ai/about'},
            {label: 'Careers', href: 'https://agentops.ai/careers'},
            {label: 'Contact', href: 'https://agentops.ai/contact'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} AgentOps, Inc. All rights reserved.`,
    },
    prism: {
      theme: prismThemes.vsLight,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['python', 'bash', 'json', 'yaml', 'typescript'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
