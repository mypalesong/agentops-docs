import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'getting-started/introduction',
        'getting-started/installation',
        'getting-started/quickstart',
        'getting-started/configuration',
      ],
    },
    {
      type: 'category',
      label: 'Core Concepts',
      items: [
        'core-concepts/overview',
        'core-concepts/architecture',
        'core-concepts/sessions',
        'core-concepts/events',
        'core-concepts/agents',
        'core-concepts/tools',
      ],
    },
    {
      type: 'category',
      label: 'Features',
      items: [
        'features/monitoring',
        'features/logging',
        'features/analytics',
        'features/debugging',
        'features/replay',
        'features/cost-tracking',
      ],
    },
    {
      type: 'category',
      label: 'Integrations',
      items: [
        'integrations/overview',
        'integrations/openai',
        'integrations/anthropic',
        'integrations/langchain',
        'integrations/crewai',
        'integrations/autogen',
        'integrations/llama-index',
      ],
    },
    {
      type: 'category',
      label: 'Advanced',
      items: [
        'advanced/custom-events',
        'advanced/multi-agent',
        'advanced/async-operations',
        'advanced/performance',
        'advanced/security',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      items: [
        'guides/best-practices',
        'guides/troubleshooting',
        'guides/migration',
        'guides/examples',
      ],
    },
  ],
  apiSidebar: [
    {
      type: 'category',
      label: 'API Reference',
      collapsed: false,
      items: [
        'api/client',
        'api/session',
        'api/events',
        'api/decorators',
        'api/callbacks',
        'api/configuration',
      ],
    },
  ],
};

export default sidebars;
