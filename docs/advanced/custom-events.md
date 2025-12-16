---
sidebar_position: 1
title: Custom Events
description: Create and track custom events for domain-specific observability
---

# Custom Events

Custom events allow you to track domain-specific activities in your AI agents beyond the automatically captured LLM calls and tool usage.

## Creating Custom Events

### Basic Event

```python
from agentops import Event

agentops.record(Event(
    event_type="user_action",
    params={
        "action": "button_click",
        "element": "submit",
        "page": "checkout"
    }
))
```

### Event with Result

```python
event = Event(
    event_type="validation",
    params={"input": user_input}
)

if is_valid(user_input):
    event.result = "success"
else:
    event.result = "fail"
    event.params["errors"] = validation_errors

agentops.record(event)
```

## Event Types

### Business Events

```python
# Order processing
agentops.record(Event(
    event_type="order_created",
    params={
        "order_id": "ORD-12345",
        "total": 99.99,
        "items": 3
    }
))

# User feedback
agentops.record(Event(
    event_type="user_feedback",
    params={
        "rating": 5,
        "comment": "Great experience!"
    }
))
```

### Performance Events

```python
import time

start = time.time()
result = expensive_operation()
duration = time.time() - start

agentops.record(Event(
    event_type="performance",
    params={
        "operation": "data_processing",
        "duration_ms": duration * 1000,
        "items": len(result)
    }
))
```

### State Changes

```python
agentops.record(Event(
    event_type="state_change",
    params={
        "from": "pending",
        "to": "processing",
        "entity": "order",
        "entity_id": "12345"
    }
))
```

## Best Practices

1. **Use consistent naming**: `snake_case` for event types
2. **Include context**: Add relevant IDs and metadata
3. **Avoid sensitive data**: Never log passwords or PII
4. **Set results**: Mark events as success/fail when applicable

## Next Steps

- [Multi-Agent](/docs/advanced/multi-agent) - Multi-agent patterns
- [Analytics](/docs/features/analytics) - Analyze custom events
