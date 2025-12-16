---
sidebar_position: 4
title: Decorators
description: AgentOps decorator API reference
---

# Decorators

Decorators for tracking agents and tools.

## @track_agent

Track an agent class.

```python
@track_agent(name: str = None, agent_id: str = None)
```

### Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `name` | `str` | Class name | Display name for agent |
| `agent_id` | `str` | Auto-generated | Custom agent ID |

### Example

```python
from agentops import track_agent

@track_agent(name="CustomerSupport")
class CustomerSupportAgent:
    def __init__(self):
        pass

    def handle_query(self, query):
        # All methods are tracked
        return response
```

### With Custom ID

```python
@track_agent(name="Analyst", agent_id="analyst-001")
class AnalystAgent:
    pass
```

## @tool

Track a tool/function.

```python
@tool(name: str = None)
```

### Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `name` | `str` | Function name | Display name for tool |

### Example

```python
from agentops import tool

@tool(name="web_search")
def search_web(query: str) -> list:
    """Search the web for information."""
    results = perform_search(query)
    return results

@tool(name="calculator")
def calculate(expression: str) -> float:
    """Evaluate math expression."""
    return eval(expression)
```

### Async Support

```python
@tool(name="async_fetch")
async def fetch_data(url: str) -> dict:
    """Fetch data asynchronously."""
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as response:
            return await response.json()
```

## Tracked Data

### Agent Decorator

| Data | Description |
|------|-------------|
| `agent_id` | Unique identifier |
| `name` | Agent name |
| `class` | Class name |
| `created_at` | Creation timestamp |

### Tool Decorator

| Data | Description |
|------|-------------|
| `tool_name` | Tool name |
| `input` | Function arguments |
| `output` | Return value |
| `latency_ms` | Execution time |
| `success` | Whether it succeeded |

## Complete Example

```python
import agentops
from agentops import track_agent, tool

agentops.init(api_key="your-api-key")

@tool(name="search")
def search(query: str) -> list:
    return ["result1", "result2"]

@track_agent(name="ResearchAgent")
class ResearchAgent:
    def research(self, topic):
        results = search(topic)  # Tool call tracked
        return results

# Usage
agent = ResearchAgent()
agent.research("AI trends")

agentops.end_session(end_state="Success")
```
