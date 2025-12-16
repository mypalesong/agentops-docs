---
sidebar_position: 1
title: Overview
description: Understand the core concepts that power AgentOps observability
---

# Core Concepts Overview

![AgentOps Concepts](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=300&fit=crop)

Understanding AgentOps core concepts will help you effectively monitor and debug your AI agents. This page provides an overview of the key abstractions used throughout the platform.

## The AgentOps Data Model

```mermaid
flowchart TB
    subgraph Session["Session Container"]
        direction TB
        A[Session] --> B[Events]
        A --> C[Agents]
        A --> D[Metrics]
    end

    subgraph Events["Event Types"]
        B --> E[LLM Events]
        B --> F[Tool Events]
        B --> G[Custom Events]
        B --> H[Error Events]
    end

    subgraph AgentTracking["Agent Tracking"]
        C --> I[Agent Actions]
        C --> J[Agent State]
        C --> K[Agent Lifecycle]
    end

    subgraph Analytics["Computed Metrics"]
        D --> L[Cost Analysis]
        D --> M[Performance]
        D --> N[Token Usage]
    end

    style A fill:#0066FF,stroke:#3399FF,color:#fff
    style B fill:#22C55E,stroke:#16A34A,color:#fff
    style C fill:#F59E0B,stroke:#D97706,color:#fff
    style D fill:#8B5CF6,stroke:#7C3AED,color:#fff
```

## Key Concepts

### Sessions

A **Session** represents a single execution of your agent from start to finish. Think of it as a "run" or "conversation" that contains all the activities performed by your agent.

```python
import agentops

# Start a session
session = agentops.start_session(tags=["support", "v1.2"])

# Your agent code runs here...

# End the session
session.end(end_state="Success")
```

**Key Properties:**
- Unique session ID
- Start and end timestamps
- Tags for filtering
- End state (Success, Fail, Indeterminate)
- Associated events and metrics

[Learn more about Sessions](/docs/core-concepts/sessions)

### Events

**Events** are the atomic units of observability in AgentOps. Every action, decision, and interaction is captured as an event.

```python
# Events are recorded automatically for LLM calls
response = client.chat.completions.create(...)

# You can also record custom events
agentops.record(agentops.Event(
    event_type="user_feedback",
    params={"rating": 5, "comment": "Great response!"}
))
```

**Event Types:**
- **LLM Events** - API calls to language models
- **Tool Events** - Function/tool invocations
- **Action Events** - Agent actions and decisions
- **Error Events** - Exceptions and failures
- **Custom Events** - Your domain-specific events

[Learn more about Events](/docs/core-concepts/events)

### Agents

An **Agent** is an autonomous entity within your application that can make decisions and take actions. AgentOps tracks agent lifecycles and behaviors.

```python
from agentops import track_agent

@track_agent(name="ResearchAgent")
class ResearchAgent:
    def __init__(self):
        self.findings = []

    def research(self, topic):
        # Agent logic here
        pass
```

[Learn more about Agents](/docs/core-concepts/agents)

### Tools

**Tools** are functions or capabilities that agents can invoke. AgentOps tracks tool usage to understand agent behavior.

```python
from agentops import tool

@tool(name="web_search")
def search_web(query: str) -> list:
    """Search the web for information."""
    # Implementation
    return results
```

[Learn more about Tools](/docs/core-concepts/tools)

## How Data Flows

```mermaid
flowchart TB
    subgraph App["Your Application"]
        direction LR
        Agent[Agent Code] --> LLM[LLM Calls]
        LLM --> Tool[Tool Execution]
        Agent --> Tool
    end

    subgraph SDK["AgentOps SDK"]
        direction LR
        Capture[Event Capture] --> Queue[Event Queue]
        Queue --> Batch[Batch Processor]
    end

    subgraph Cloud["AgentOps Cloud"]
        direction TB
        API[API Gateway] --> Process[Processing Pipeline]
        Process --> Store[(Data Storage)]
        Store --> Dashboard[Dashboard]
    end

    App --> SDK
    SDK --> Cloud

    style Agent fill:#0066FF,stroke:#3399FF,color:#fff
    style LLM fill:#22C55E,stroke:#16A34A,color:#fff
    style Tool fill:#F59E0B,stroke:#D97706,color:#fff
    style Dashboard fill:#8B5CF6,stroke:#7C3AED,color:#fff
```

## Session Lifecycle

```python
import agentops

# 1. Initialize AgentOps
agentops.init(api_key="your-api-key")

# 2. Start Session
session = agentops.start_session(tags=["example"])

# 3. Events are recorded during execution
#    - LLM calls (automatic)
#    - Tool invocations (automatic with decorators)
#    - Custom events (manual)

# 4. End Session
session.end(
    end_state="Success",  # or "Fail", "Indeterminate"
    end_state_reason="Completed all tasks"
)
```

## States and Transitions

### Session States

| State | Description | When to Use |
|-------|-------------|-------------|
| `Running` | Session is active | During execution |
| `Success` | Completed successfully | Agent achieved its goal |
| `Fail` | Completed with failure | Error occurred or goal not met |
| `Indeterminate` | Completed with unclear result | Unable to determine success |

### Event States

Events can have the following outcomes:

| State | Description |
|-------|-------------|
| `success` | Event completed successfully |
| `fail` | Event failed |
| `indeterminate` | Outcome unclear |

## Metrics and Analytics

AgentOps automatically calculates key metrics:

### Performance Metrics
- **Latency** - Time taken for each operation
- **Token Usage** - Input/output tokens per call
- **Throughput** - Events per second

### Cost Metrics
- **Per-call cost** - Cost of each LLM call
- **Session cost** - Total cost per session
- **Cumulative cost** - Running total across sessions

### Quality Metrics
- **Success rate** - Percentage of successful sessions
- **Error rate** - Frequency of errors
- **Retry rate** - How often operations are retried

## Relationships

Understanding how concepts relate:

```mermaid
erDiagram
    SESSION ||--o{ EVENT : contains
    SESSION ||--o{ AGENT : tracks
    SESSION ||--|| METRICS : computes

    EVENT {
        string id
        string type
        timestamp created_at
        json params
    }

    SESSION {
        string id
        string state
        timestamp start
        timestamp end
        array tags
    }

    AGENT {
        string id
        string name
        string class
    }

    METRICS {
        float cost
        int tokens
        float latency
    }
```

```mermaid
mindmap
    root((Session))
        Events
            LLM Events
            Tool Events
            Custom Events
            Error Events
        Agents
            Agent Actions
            Agent State
            Agent Lifecycle
        Metrics
            Cost Analysis
            Token Usage
            Performance
```

## Best Practices

### 1. Tag Sessions Meaningfully

```python
session = agentops.start_session(tags=[
    "production",        # Environment
    "customer-support",  # Use case
    "gpt-4",            # Model
    "v2.1.0"            # Version
])
```

### 2. Record Important Custom Events

```python
# Record business-critical events
agentops.record(agentops.Event(
    event_type="order_processed",
    params={
        "order_id": "12345",
        "amount": 99.99,
        "status": "completed"
    }
))
```

### 3. Handle Errors Properly

```python
try:
    result = agent.run(task)
    session.end(end_state="Success")
except Exception as e:
    agentops.record(agentops.ErrorEvent(
        error_type=type(e).__name__,
        details=str(e)
    ))
    session.end(end_state="Fail", end_state_reason=str(e))
```

### 4. Use Agent and Tool Decorators

```python
from agentops import track_agent, tool

@track_agent(name="Analyst")
class AnalystAgent:
    @tool(name="analyze_data")
    def analyze(self, data):
        # Tool usage is automatically tracked
        return analysis
```

## Next Steps

Dive deeper into each concept:

- [Architecture](/docs/core-concepts/architecture) - Technical architecture
- [Sessions](/docs/core-concepts/sessions) - Session management in detail
- [Events](/docs/core-concepts/events) - Event types and recording
- [Agents](/docs/core-concepts/agents) - Agent tracking and decorators
- [Tools](/docs/core-concepts/tools) - Tool instrumentation
