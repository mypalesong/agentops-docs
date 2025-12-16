---
sidebar_position: 1
title: Overview
description: AgentOps integrations with popular AI frameworks
---

# Integrations Overview

![Integrations](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=300&fit=crop)

AgentOps seamlessly integrates with popular AI frameworks and LLM providers, requiring minimal code changes to get full observability.

```mermaid
flowchart TB
    subgraph Providers["LLM Providers"]
        OpenAI[OpenAI]
        Anthropic[Anthropic]
        Google[Google AI]
        Mistral[Mistral]
        Cohere[Cohere]
        Azure[Azure OpenAI]
    end

    subgraph Frameworks["Agent Frameworks"]
        LangChain[LangChain]
        CrewAI[CrewAI]
        AutoGen[AutoGen]
        LlamaIndex[LlamaIndex]
    end

    subgraph AgentOps["AgentOps SDK"]
        Auto[Auto-Instrumentation]
        Tracking[Event Tracking]
        Analytics[Analytics]
    end

    Providers --> AgentOps
    Frameworks --> AgentOps
    AgentOps --> Dashboard[Dashboard]

    style OpenAI fill:#0066FF,stroke:#3399FF,color:#fff
    style LangChain fill:#22C55E,stroke:#16A34A,color:#fff
    style Dashboard fill:#8B5CF6,stroke:#7C3AED,color:#fff
```

## Supported Providers

### LLM Providers

| Provider | Auto-Instrumented | Manual Support |
|----------|-------------------|----------------|
| OpenAI | Yes | Yes |
| Anthropic | Yes | Yes |
| Google AI | Yes | Yes |
| Mistral | Yes | Yes |
| Cohere | Yes | Yes |
| Azure OpenAI | Yes | Yes |

### Agent Frameworks

| Framework | Support Level | Features |
|-----------|---------------|----------|
| LangChain | Full | Chains, Agents, Tools |
| CrewAI | Full | Crews, Agents, Tasks |
| AutoGen | Full | Multi-agent conversations |
| LlamaIndex | Full | Query engines, Agents |
| Haystack | Partial | Pipelines |

## How Integration Works

```mermaid
sequenceDiagram
    participant App as Your Application
    participant SDK as AgentOps SDK
    participant LLM as LLM Provider
    participant Cloud as AgentOps Cloud

    App->>SDK: agentops.init()
    Note over SDK: Auto-instruments providers

    App->>LLM: client.chat.completions.create()
    Note over SDK: Intercepts call
    SDK-->>SDK: Record start time
    LLM-->>App: Response
    SDK-->>SDK: Calculate tokens & cost
    SDK->>Cloud: Send event (async)

    Note over Cloud: Process & store
```

### Auto-Instrumentation

Most providers are automatically instrumented when you initialize AgentOps:

```python
import agentops
from openai import OpenAI

# Initialize AgentOps - auto-instruments OpenAI
agentops.init(api_key="your-api-key")

# Use OpenAI normally - all calls are tracked
client = OpenAI()
response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Hello!"}]
)
```

### What Gets Captured

For each LLM call, AgentOps captures:

- **Request details**: Model, messages, parameters
- **Response**: Content, finish reason
- **Tokens**: Input and output counts
- **Timing**: Latency measurements
- **Cost**: Calculated from pricing data
- **Errors**: Any exceptions or API errors

## Quick Start by Provider

### OpenAI

```python
import agentops
from openai import OpenAI

agentops.init(api_key="your-api-key")
client = OpenAI()

# Automatically tracked
response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Hello!"}]
)
```

### Anthropic

```python
import agentops
from anthropic import Anthropic

agentops.init(api_key="your-api-key")
client = Anthropic()

# Automatically tracked
message = client.messages.create(
    model="claude-3-opus-20240229",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Hello!"}]
)
```

### LangChain

```python
import agentops
from langchain_openai import ChatOpenAI
from langchain.agents import initialize_agent, Tool

agentops.init(api_key="your-api-key")

llm = ChatOpenAI(model="gpt-4")
tools = [...]
agent = initialize_agent(tools, llm, agent="zero-shot-react-description")

# All agent activity tracked
result = agent.run("What is 25 * 4?")
```

### CrewAI

```python
import agentops
from crewai import Agent, Task, Crew

agentops.init(api_key="your-api-key")

agent = Agent(
    role="Researcher",
    goal="Research topics",
    backstory="Expert researcher"
)

crew = Crew(agents=[agent], tasks=[...])

# Crew execution tracked
result = crew.kickoff()
```

## Integration Levels

### Level 1: Basic (Auto-Instrumented)

Just initialize AgentOps and use your providers normally:

```python
import agentops
agentops.init(api_key="your-api-key")

# All supported providers now tracked automatically
```

**What you get:**
- LLM call logging
- Token counting
- Cost tracking
- Basic error capture

### Level 2: Enhanced (With Decorators)

Add decorators for tool and agent tracking:

```python
import agentops
from agentops import track_agent, tool

agentops.init(api_key="your-api-key")

@track_agent(name="MyAgent")
class MyAgent:
    @tool(name="search")
    def search(self, query):
        # Tool calls tracked
        pass
```

**Additional features:**
- Tool execution tracking
- Agent lifecycle events
- Custom event correlation

### Level 3: Full (Custom Events)

Add custom events for complete observability:

```python
import agentops
from agentops import Event

agentops.init(api_key="your-api-key")

# Log custom business events
agentops.record(Event(
    event_type="user_feedback",
    params={"rating": 5, "comment": "Great!"}
))
```

**Complete feature set:**
- Business event tracking
- Custom metrics
- Advanced analytics

## Common Patterns

### Multiple Providers

Use multiple LLM providers in one session:

```python
import agentops
from openai import OpenAI
from anthropic import Anthropic

agentops.init(api_key="your-api-key")

openai_client = OpenAI()
anthropic_client = Anthropic()

# Both are tracked in the same session
gpt_response = openai_client.chat.completions.create(...)
claude_response = anthropic_client.messages.create(...)
```

### Async Support

All integrations support async operations:

```python
import agentops
import asyncio
from openai import AsyncOpenAI

agentops.init(api_key="your-api-key")

async def main():
    client = AsyncOpenAI()

    # Async calls tracked
    response = await client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": "Hello!"}]
    )

asyncio.run(main())
```

### Streaming

Streaming responses are fully supported:

```python
import agentops
from openai import OpenAI

agentops.init(api_key="your-api-key")
client = OpenAI()

# Streaming tracked - event recorded after stream completes
stream = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Tell me a story"}],
    stream=True
)

for chunk in stream:
    print(chunk.choices[0].delta.content or "", end="")
```

## Disabling Auto-Instrumentation

If needed, disable specific instrumentations:

```python
import agentops

agentops.init(
    api_key="your-api-key",
    instrument_llm_calls=False  # Disable all auto-instrumentation
)
```

## Verifying Integration

Check that integration is working:

```python
import agentops

agentops.init(api_key="your-api-key")

# Make a test call
from openai import OpenAI
client = OpenAI()
response = client.chat.completions.create(
    model="gpt-3.5-turbo",
    messages=[{"role": "user", "content": "Test"}]
)

# Check the dashboard for the recorded event
agentops.end_session(end_state="Success")
print("Check dashboard for test session")
```

## Next Steps

Choose your integration guide:

- [OpenAI](/docs/integrations/openai)
- [Anthropic](/docs/integrations/anthropic)
- [LangChain](/docs/integrations/langchain)
- [CrewAI](/docs/integrations/crewai)
- [AutoGen](/docs/integrations/autogen)
- [LlamaIndex](/docs/integrations/llama-index)
