---
sidebar_position: 2
title: Logging
description: Comprehensive logging for AI agent activities
---

# Logging

AgentOps provides comprehensive logging capabilities that capture every aspect of your AI agent's execution. This enables debugging, auditing, and analysis of agent behavior.

## Automatic Logging

### What's Logged Automatically

When you initialize AgentOps, the following is captured automatically:

| Category | Data Captured |
|----------|---------------|
| **LLM Calls** | Prompts, responses, tokens, latency, cost |
| **Errors** | Exceptions, stack traces, context |
| **Session** | Start/end times, state, metadata |
| **Environment** | OS, Python version, SDK version |

### How It Works

```python
import agentops
from openai import OpenAI

# Initialize - automatic logging begins
agentops.init(api_key="your-api-key")

client = OpenAI()

# This call is automatically logged
response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Hello!"}]
)

# Logged data includes:
# - Full request (model, messages, parameters)
# - Full response (content, finish_reason)
# - Token counts (prompt_tokens, completion_tokens)
# - Timing (start_time, end_time, latency_ms)
# - Cost calculation
```

## Custom Logging

### Logging Events

Record custom events for domain-specific tracking:

```python
from agentops import Event

# Log a custom event
agentops.record(Event(
    event_type="user_interaction",
    params={
        "action": "button_click",
        "element": "submit_form",
        "user_id": "user-123"
    }
))
```

### Log Levels

Use different event types to indicate severity:

```python
# Informational
agentops.record(Event(
    event_type="info",
    params={"message": "Processing started", "items": 100}
))

# Warning
agentops.record(Event(
    event_type="warning",
    params={"message": "Rate limit approaching", "remaining": 10}
))

# Error (use ErrorEvent for better tracking)
from agentops import ErrorEvent

agentops.record(ErrorEvent(
    error_type="ValidationError",
    details="Invalid input format",
    params={"field": "email", "value": "not-an-email"}
))
```

### Structured Logging

Log structured data for easy querying:

```python
# Log with consistent structure
agentops.record(Event(
    event_type="api_call",
    params={
        "service": "payment_gateway",
        "endpoint": "/v1/charge",
        "method": "POST",
        "status_code": 200,
        "latency_ms": 245,
        "request_id": "req-abc123"
    }
))
```

## Log Categories

### Agent Logs

Track agent decisions and actions:

```python
# Decision logging
agentops.record(Event(
    event_type="agent_decision",
    params={
        "agent": "RouterAgent",
        "decision": "route_to_specialist",
        "options": ["general", "specialist", "escalate"],
        "confidence": 0.92,
        "reasoning": "Technical question detected"
    }
))

# Action logging
agentops.record(Event(
    event_type="agent_action",
    params={
        "agent": "ExecutorAgent",
        "action": "execute_tool",
        "tool": "database_query",
        "success": True
    }
))
```

### Tool Logs

Track tool usage patterns:

```python
from agentops import tool

@tool(name="search_api")
def search(query: str) -> list:
    """Tool calls are automatically logged."""
    return results

# Manual tool logging
agentops.record(Event(
    event_type="tool_execution",
    params={
        "tool": "external_api",
        "input": {"query": "search term"},
        "output_size": 15,
        "cached": False,
        "latency_ms": 320
    }
))
```

### Performance Logs

Track performance metrics:

```python
import time

start = time.time()
result = expensive_operation()
duration = time.time() - start

agentops.record(Event(
    event_type="performance",
    params={
        "operation": "data_processing",
        "duration_seconds": duration,
        "items_processed": len(result),
        "throughput": len(result) / duration
    }
))
```

## Contextual Logging

### Adding Context

Add context to group related logs:

```python
# Start a logical unit of work
workflow_id = str(uuid.uuid4())

agentops.record(Event(
    event_type="workflow_start",
    params={"workflow_id": workflow_id, "type": "order_processing"}
))

# All subsequent events include the workflow_id
for step in steps:
    agentops.record(Event(
        event_type="workflow_step",
        params={
            "workflow_id": workflow_id,
            "step": step.name,
            "status": "completed"
        }
    ))

agentops.record(Event(
    event_type="workflow_end",
    params={"workflow_id": workflow_id, "success": True}
))
```

### Request Correlation

Correlate logs across services:

```python
# Generate or receive correlation ID
correlation_id = request.headers.get("X-Correlation-ID", str(uuid.uuid4()))

# Include in all events
agentops.record(Event(
    event_type="service_call",
    params={
        "correlation_id": correlation_id,
        "service": "user-service",
        "operation": "get_user"
    }
))
```

## Log Filtering in Dashboard

### Search Syntax

```
# Filter by event type
event_type:llm
event_type:tool
event_type:error

# Filter by parameters
params.model:gpt-4
params.success:false
params.latency_ms:>1000

# Combine filters
event_type:llm AND params.model:gpt-4 AND params.cost:>0.01

# Time-based
timestamp:>2024-01-15
timestamp:2024-01-15..2024-01-20
```

### Saved Filters

Create saved filters for common queries:

- **Errors Today**: `event_type:error AND timestamp:today`
- **Expensive Calls**: `event_type:llm AND params.cost:>0.10`
- **Slow Operations**: `params.latency_ms:>5000`

## Log Export

### Export to File

```python
from agentops import Client

client = Client(api_key="your-api-key")

# Export session logs
logs = client.export_logs(
    session_id="sess_abc123",
    format="json"
)

with open("session_logs.json", "w") as f:
    json.dump(logs, f, indent=2)
```

### Export to External Systems

```python
# Export to your logging infrastructure
logs = client.get_events(
    start_time="2024-01-01",
    end_time="2024-01-31"
)

for log in logs:
    # Send to your system
    external_logger.info(
        log["event_type"],
        extra=log["params"]
    )
```

## Integration with Logging Libraries

### Python logging

```python
import logging
import agentops

# Create a custom handler
class AgentOpsHandler(logging.Handler):
    def emit(self, record):
        agentops.record(agentops.Event(
            event_type=f"log_{record.levelname.lower()}",
            params={
                "message": record.getMessage(),
                "logger": record.name,
                "level": record.levelname,
                "filename": record.filename,
                "lineno": record.lineno
            }
        ))

# Add handler to root logger
logging.root.addHandler(AgentOpsHandler())

# Now standard logging goes to AgentOps
logging.info("This is logged to AgentOps")
logging.error("This error is captured")
```

### structlog

```python
import structlog
import agentops

def agentops_processor(logger, method_name, event_dict):
    agentops.record(agentops.Event(
        event_type=f"log_{method_name}",
        params=event_dict
    ))
    return event_dict

structlog.configure(
    processors=[
        agentops_processor,
        structlog.dev.ConsoleRenderer()
    ]
)

log = structlog.get_logger()
log.info("structured_event", user_id="123", action="login")
```

## Best Practices

### 1. Log Meaningful Events

```python
# Good - actionable information
agentops.record(Event(
    event_type="order_created",
    params={
        "order_id": "ORD-123",
        "total": 99.99,
        "items": 3,
        "payment_method": "credit_card"
    }
))

# Bad - too vague
agentops.record(Event(
    event_type="something_happened",
    params={"data": "stuff"}
))
```

### 2. Use Consistent Event Types

```python
# Good - consistent naming convention
"user_login"
"user_logout"
"user_profile_updated"

# Bad - inconsistent
"UserLogin"
"user-logout"
"profileUpdate"
```

### 3. Include Timing Information

```python
agentops.record(Event(
    event_type="external_call",
    params={
        "service": "payment-api",
        "latency_ms": 250,
        "timestamp": datetime.utcnow().isoformat()
    }
))
```

### 4. Don't Log Sensitive Data

```python
# Good - sensitive data excluded
agentops.record(Event(
    event_type="user_authenticated",
    params={
        "user_id": user.id,
        "method": "oauth",
        "success": True
    }
))

# Bad - contains sensitive data
agentops.record(Event(
    event_type="user_authenticated",
    params={
        "password": user.password,  # Never!
        "token": access_token       # Never!
    }
))
```

## Next Steps

- [Debugging](/docs/features/debugging) - Use logs for debugging
- [Analytics](/docs/features/analytics) - Analyze log data
- [Monitoring](/docs/features/monitoring) - Real-time monitoring
