import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HeroSection() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className={styles.heroBackground}>
        <div className={styles.heroGlow}></div>
        <div className={styles.heroGrid}></div>
      </div>
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <span>New</span> AgentOps v2.0 Released
          </div>
          <Heading as="h1" className={styles.heroTitle}>
            Observability for
            <span className={styles.heroTitleGradient}> AI Agents</span>
          </Heading>
          <p className={styles.heroSubtitle}>
            Monitor, debug, and optimize your AI agents with comprehensive
            observability. Track every LLM call, tool invocation, and agent
            decision in real-time.
          </p>
          <div className={styles.heroButtons}>
            <Link
              className={clsx('button', styles.primaryButton)}
              to="/docs/getting-started/introduction">
              Get Started
            </Link>
            <Link
              className={clsx('button', styles.secondaryButton)}
              to="/docs/getting-started/quickstart">
              Quick Start Guide
            </Link>
          </div>
          <div className={styles.heroCode}>
            <div className={styles.codeHeader}>
              <span className={styles.codeDot}></span>
              <span className={styles.codeDot}></span>
              <span className={styles.codeDot}></span>
              <span className={styles.codeTitle}>quickstart.py</span>
            </div>
            <pre className={styles.codeBlock}>
              <code>
{`import agentops
agentops.init(api_key="your-api-key")

# Your existing agent code works unchanged
response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Hello!"}]
)

agentops.end_session(end_state="Success")`}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </header>
  );
}

type FeatureItem = {
  title: string;
  icon: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Session Recording',
    icon: '🎬',
    description: (
      <>
        Capture every LLM call, tool invocation, and agent decision.
        Replay sessions step-by-step to understand agent behavior.
      </>
    ),
  },
  {
    title: 'Real-time Monitoring',
    icon: '📊',
    description: (
      <>
        Watch your agents work in real-time. Get instant visibility
        into performance, errors, and cost metrics.
      </>
    ),
  },
  {
    title: 'Cost Tracking',
    icon: '💰',
    description: (
      <>
        Track LLM API costs automatically. Set budgets, get alerts,
        and optimize spending across all providers.
      </>
    ),
  },
  {
    title: 'Multi-Agent Support',
    icon: '🤖',
    description: (
      <>
        Track complex multi-agent workflows. Visualize agent
        interactions and debug coordination issues.
      </>
    ),
  },
  {
    title: 'Framework Integrations',
    icon: '🔌',
    description: (
      <>
        Works with LangChain, CrewAI, AutoGen, and more.
        Just two lines of code to get started.
      </>
    ),
  },
  {
    title: 'Powerful Analytics',
    icon: '📈',
    description: (
      <>
        Analyze agent performance with built-in analytics.
        Identify bottlenecks and optimize for production.
      </>
    ),
  },
];

function FeatureCard({title, icon, description}: FeatureItem) {
  return (
    <div className={styles.featureCard}>
      <div className={styles.featureIcon}>{icon}</div>
      <Heading as="h3" className={styles.featureTitle}>{title}</Heading>
      <p className={styles.featureDescription}>{description}</p>
    </div>
  );
}

function FeaturesSection() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            Everything you need for agent observability
          </Heading>
          <p className={styles.sectionSubtitle}>
            AgentOps provides comprehensive tools to monitor, debug, and optimize your AI agents.
          </p>
        </div>
        <div className={styles.featureGrid}>
          {FeatureList.map((props, idx) => (
            <FeatureCard key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

type IntegrationItem = {
  name: string;
  description: string;
  link: string;
};

const IntegrationList: IntegrationItem[] = [
  { name: 'OpenAI', description: 'GPT-4, GPT-3.5', link: '/docs/integrations/openai' },
  { name: 'Anthropic', description: 'Claude 3, Claude 2', link: '/docs/integrations/anthropic' },
  { name: 'LangChain', description: 'Chains & Agents', link: '/docs/integrations/langchain' },
  { name: 'CrewAI', description: 'Multi-Agent Crews', link: '/docs/integrations/crewai' },
  { name: 'AutoGen', description: 'Microsoft AutoGen', link: '/docs/integrations/autogen' },
  { name: 'LlamaIndex', description: 'RAG & Agents', link: '/docs/integrations/llama-index' },
];

function IntegrationsSection() {
  return (
    <section className={styles.integrations}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            Works with your favorite frameworks
          </Heading>
          <p className={styles.sectionSubtitle}>
            Auto-instrumentation for all major LLM providers and agent frameworks.
          </p>
        </div>
        <div className={styles.integrationGrid}>
          {IntegrationList.map((item, idx) => (
            <Link key={idx} to={item.link} className={styles.integrationCard}>
              <span className={styles.integrationName}>{item.name}</span>
              <span className={styles.integrationDesc}>{item.description}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className={styles.cta}>
      <div className="container">
        <div className={styles.ctaContent}>
          <Heading as="h2" className={styles.ctaTitle}>
            Ready to see your agents clearly?
          </Heading>
          <p className={styles.ctaSubtitle}>
            Start monitoring your AI agents in minutes. Free tier available.
          </p>
          <div className={styles.ctaButtons}>
            <Link
              className={clsx('button', styles.primaryButton)}
              to="/docs/getting-started/introduction">
              Get Started Free
            </Link>
            <Link
              className={clsx('button', styles.outlineButton)}
              href="https://app.agentops.ai">
              View Dashboard Demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="AI Agent Observability Platform"
      description="Monitor, debug, and optimize your AI agents with AgentOps. Track LLM calls, costs, and performance in real-time.">
      <HeroSection />
      <main>
        <FeaturesSection />
        <IntegrationsSection />
        <CTASection />
      </main>
    </Layout>
  );
}
