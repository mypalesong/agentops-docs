---
sidebar_position: 3
title: Quickstart
description: Get up and running with AgentOps in under 5 minutes
---

# Quickstart

![Quickstart](https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=300&fit=crop)

Get AgentOps integrated into your AI application in just a few minutes. This guide will walk you through the essential steps to start monitoring your agents.

```mermaid
flowchart LR
    A[1. Install SDK] --> B[2. Initialize]
    B --> C[3. Run Agent]
    C --> D[4. View Dashboard]

    style A fill:#0066FF,stroke:#3399FF,color:#fff
    style B fill:#22C55E,stroke:#16A34A,color:#fff
    style C fill:#F59E0B,stroke:#D97706,color:#fff
    style D fill:#8B5CF6,stroke:#7C3AED,color:#fff
```

## Prerequisites

Before starting, ensure you have:

- [ ] AgentOps SDK installed (`pip install agentops`)
- [ ] API key from [app.agentops.ai](https://app.agentops.ai)
- [ ] Python 3.8 or higher

## Step 1: Initialize AgentOps

The simplest way to get started is with just two lines of code:

```python title="main.py"
import agentops

# Initialize AgentOps - this instruments all supported LLM providers
agentops.init(api_key="your-api-key")
```

:::tip Auto-Instrumentation
When you call `agentops.init()`, it automatically instruments OpenAI, Anthropic, and other supported providers. No additional configuration needed!
:::

## Step 2: Run Your Agent

Now run your existing agent code. AgentOps will automatically capture all LLM interactions:

```python title="simple_agent.py"
import agentops
from openai import OpenAI

# Initialize AgentOps
agentops.init(api_key="your-api-key")

# Your existing code works unchanged
client = OpenAI()

response = client.chat.completions.create(
    model="gpt-4",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Explain quantum computing in simple terms."}
    ]
)

print(response.choices[0].message.content)

# End session with status
agentops.end_session(end_state="Success")
```

## Step 3: View in Dashboard

After running your agent:

1. Go to [app.agentops.ai](https://app.agentops.ai)
2. Navigate to **Sessions**
3. Click on your latest session to see:
   - Full conversation transcript
   - Token usage and costs
   - Response times
   - Any errors that occurred

## Complete Example

Here's a more comprehensive example showing AgentOps features:

```python title="complete_example.py"
import agentops
from openai import OpenAI

# Initialize with configuration
agentops.init(
    api_key="your-api-key",
    default_tags=["quickstart", "demo"],
    max_wait_time=30000,  # 30 seconds
    max_queue_size=100
)

# Start a named session
session = agentops.start_session(
    tags=["customer-support", "v1.0"],
    config={"environment": "development"}
)

# Create OpenAI client
client = OpenAI()

def process_user_query(query: str) -> str:
    """Process a user query and return the response."""

    # Record custom event for the query
    agentops.record(agentops.Event(
        event_type="user_query",
        params={"query": query, "length": len(query)}
    ))

    # Make the LLM call - automatically tracked
    response = client.chat.completions.create(
        model="gpt-4",
        messages=[
            {
                "role": "system",
                "content": "You are a helpful customer support agent."
            },
            {"role": "user", "content": query}
        ],
        temperature=0.7,
        max_tokens=500
    )

    answer = response.choices[0].message.content

    # Record the response event
    agentops.record(agentops.Event(
        event_type="agent_response",
        params={
            "response_length": len(answer),
            "model": "gpt-4"
        }
    ))

    return answer

# Process multiple queries
queries = [
    "What are your business hours?",
    "How can I return a product?",
    "Do you offer international shipping?"
]

for query in queries:
    print(f"\nUser: {query}")
    response = process_user_query(query)
    print(f"Agent: {response[:200]}...")

# End session with success
agentops.end_session(
    end_state="Success",
    end_state_reason="All queries processed successfully"
)
```

## Using with Different Providers

### Anthropic (Claude)

```python title="anthropic_example.py"
import agentops
from anthropic import Anthropic

agentops.init(api_key="your-api-key")

client = Anthropic()

message = client.messages.create(
    model="claude-3-opus-20240229",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "What is the meaning of life?"}
    ]
)

print(message.content[0].text)
agentops.end_session(end_state="Success")
```

### LangChain

```python title="langchain_example.py"
import agentops
from langchain_openai import ChatOpenAI
from langchain.agents import initialize_agent, Tool
from langchain.agents import AgentType

agentops.init(api_key="your-api-key")

# Create tools
tools = [
    Tool(
        name="Calculator",
        func=lambda x: eval(x),
        description="Useful for math calculations"
    )
]

# Initialize LLM
llm = ChatOpenAI(model="gpt-4", temperature=0)

# Create agent
agent = initialize_agent(
    tools,
    llm,
    agent=AgentType.ZERO_SHOT_REACT_DESCRIPTION,
    verbose=True
)

# Run agent - automatically tracked
result = agent.run("What is 25 * 47?")
print(result)

agentops.end_session(end_state="Success")
```

## Session Management

### Automatic vs Manual Sessions

```python
# Automatic session (started on first event)
agentops.init(api_key="your-api-key")
# Session starts automatically when you make LLM calls

# Manual session (explicit control)
agentops.init(api_key="your-api-key", auto_start_session=False)
session = agentops.start_session(tags=["manual"])
# ... your code ...
session.end(end_state="Success")
```

### Multiple Sessions

```python
import agentops

agentops.init(api_key="your-api-key", auto_start_session=False)

# Run multiple independent sessions
for task in ["task1", "task2", "task3"]:
    session = agentops.start_session(tags=[task])

    # Process task...

    session.end(end_state="Success")
```

## Error Handling

AgentOps automatically captures errors, but you can also handle them explicitly:

```python
import agentops
from openai import OpenAI

agentops.init(api_key="your-api-key")
client = OpenAI()

try:
    response = client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": "Hello"}]
    )
    agentops.end_session(end_state="Success")

except Exception as e:
    # Record the error
    agentops.record(agentops.ErrorEvent(
        error_type=type(e).__name__,
        details=str(e)
    ))

    # End session with failure
    agentops.end_session(
        end_state="Fail",
        end_state_reason=str(e)
    )
    raise
```

## What's Being Tracked?

When you use AgentOps, the following is automatically captured:

| Data | Description |
|------|-------------|
| **LLM Calls** | All requests/responses to OpenAI, Anthropic, etc. |
| **Token Usage** | Input and output token counts |
| **Costs** | Estimated costs based on model pricing |
| **Latency** | Response times for each call |
| **Errors** | Any exceptions or API errors |
| **Tool Calls** | Function/tool invocations (for supported frameworks) |

## Next Steps

Now that you have AgentOps running:

1. [**Configuration**](/docs/getting-started/configuration) - Customize AgentOps for your needs
2. [**Core Concepts**](/docs/core-concepts/overview) - Understand sessions, events, and agents
3. [**Dashboard Guide**](/docs/features/monitoring) - Learn to use the monitoring dashboard
