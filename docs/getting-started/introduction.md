---
sidebar_position: 1
title: Introduction
description: Learn what AgentOps is and how it helps you monitor, debug, and optimize your AI agents
---

# Introduction to AgentOps

![AgentOps Platform](https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=300&fit=crop)

AgentOps is a comprehensive **observability and operations platform** designed specifically for AI agents. It provides real-time monitoring, debugging, analytics, and optimization tools to help you build reliable and efficient AI-powered applications.

## What is AgentOps?

As AI agents become more complex and autonomous, understanding their behavior becomes increasingly challenging. AgentOps addresses this challenge by providing:

- **Full Session Recording** - Capture every interaction, decision, and tool call made by your agents
- **Real-time Monitoring** - Watch your agents work in real-time with live dashboards
- **Cost Tracking** - Monitor and optimize your LLM API costs
- **Debug Tools** - Quickly identify and fix issues with detailed logs and traces
- **Analytics** - Gain insights into agent performance and user behavior

## Why AgentOps?

### The Challenge with AI Agents

Building AI agents is exciting, but operating them in production presents unique challenges:

```python
# Without observability, you're flying blind
agent.run("Complete the quarterly report")
# What happened? How long did it take? What did it cost?
```

### The AgentOps Solution

With AgentOps, every aspect of your agent's execution is captured and analyzed:

```python
import agentops

# Initialize AgentOps
agentops.init(api_key="your-api-key")

# Now every action is automatically tracked
agent.run("Complete the quarterly report")

# Session automatically records:
# - All LLM calls and responses
# - Tool invocations and results
# - Timing and cost metrics
# - Errors and exceptions
```

## Key Features

| Feature | Description |
|---------|-------------|
| **Session Replay** | Replay any agent session step-by-step |
| **LLM Monitoring** | Track all LLM API calls with full request/response logging |
| **Cost Analytics** | Monitor spending across different models and providers |
| **Error Tracking** | Automatic error detection with stack traces |
| **Multi-Agent Support** | Track complex multi-agent workflows |
| **Custom Events** | Log domain-specific events and metrics |

## Supported Frameworks

AgentOps integrates seamlessly with popular AI frameworks:

- **OpenAI** - GPT-4, GPT-3.5, and all OpenAI models
- **Anthropic** - Claude 3, Claude 2, and all Anthropic models
- **LangChain** - Full support for chains, agents, and tools
- **CrewAI** - Multi-agent crew monitoring
- **AutoGen** - Microsoft's multi-agent framework
- **LlamaIndex** - Query engines and agents

## How It Works

```mermaid
flowchart TB
    subgraph App["Your Application"]
        Agent[AI Agent]
        LLM[LLM Calls]
        Tools[Tool Usage]
    end

    subgraph SDK["AgentOps SDK"]
        Capture[Auto-Capture]
        Queue[Event Queue]
    end

    subgraph Cloud["AgentOps Cloud"]
        Process[Processing]
        Store[(Storage)]
    end

    subgraph Outputs["Outputs"]
        Dashboard[Dashboard]
        Alerts[Alerts]
        Analytics[Analytics]
    end

    Agent --> Capture
    LLM --> Capture
    Tools --> Capture
    Capture --> Queue
    Queue --> Process
    Process --> Store
    Store --> Dashboard
    Store --> Alerts
    Store --> Analytics

    style Agent fill:#0066FF,stroke:#3399FF,color:#fff
    style Dashboard fill:#22C55E,stroke:#16A34A,color:#fff
    style Alerts fill:#EF4444,stroke:#DC2626,color:#fff
    style Analytics fill:#8B5CF6,stroke:#7C3AED,color:#fff
```

1. **Instrument** - Add the AgentOps SDK to your application
2. **Capture** - Automatically record all agent activities
3. **Analyze** - View sessions, metrics, and insights in the dashboard
4. **Optimize** - Use data to improve agent performance

## Quick Example

Here's a complete example showing AgentOps in action:

```python title="example.py"
import agentops
from openai import OpenAI

# Initialize AgentOps
agentops.init(api_key="your-api-key")

# Create OpenAI client - automatically instrumented
client = OpenAI()

# Start a session
session = agentops.start_session(tags=["demo", "quickstart"])

# Make API calls - automatically tracked
response = client.chat.completions.create(
    model="gpt-4",
    messages=[
        {"role": "user", "content": "What is AgentOps?"}
    ]
)

# Log custom events
agentops.record(agentops.Event(
    event_type="user_query",
    params={"query": "What is AgentOps?"}
))

# End the session
agentops.end_session(end_state="Success")
```

## Next Steps

Ready to get started? Follow these guides:

1. [**Installation**](/docs/getting-started/installation) - Install the AgentOps SDK
2. [**Quickstart**](/docs/getting-started/quickstart) - Build your first monitored agent
3. [**Configuration**](/docs/getting-started/configuration) - Configure AgentOps for your needs

:::tip Dashboard Access
Sign up at [app.agentops.ai](https://app.agentops.ai) to get your API key and access the dashboard.
:::
