---
sidebar_position: 5
title: Callbacks
description: Callback handlers API reference
---

# Callbacks

Callback handlers for custom event processing.

## Event Hooks

### add_event_hook()

Add a hook to process events before sending.

```python
agentops.add_event_hook(callback: Callable[[Event], Event]) -> None
```

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `callback` | `Callable` | Function that receives and returns an Event |

### Example

```python
def my_hook(event):
    """Process event before sending."""
    # Add custom data
    event.params["custom_field"] = "value"

    # Optionally modify event
    if event.event_type == "llm":
        event.params["tagged"] = True

    return event

agentops.add_event_hook(my_hook)
```

### Filtering Events

```python
def filter_hook(event):
    """Filter out certain events."""
    # Return None to skip event
    if event.event_type == "debug":
        return None
    return event

agentops.add_event_hook(filter_hook)
```

## Session Callbacks

### on_session_start

```python
def on_start(session):
    print(f"Session started: {session.session_id}")

agentops.on_session_start(on_start)
```

### on_session_end

```python
def on_end(session):
    print(f"Session ended: {session.end_state}")

agentops.on_session_end(on_end)
```

## Framework Callbacks

### LangChain Handler

```python
from agentops.langchain import AgentOpsHandler

handler = AgentOpsHandler()

llm = ChatOpenAI(callbacks=[handler])
```

### Custom Handler

```python
class CustomHandler:
    def on_llm_start(self, serialized, prompts, **kwargs):
        agentops.record(Event(
            event_type="llm_start",
            params={"prompts": prompts}
        ))

    def on_llm_end(self, response, **kwargs):
        agentops.record(Event(
            event_type="llm_end",
            params={"response": str(response)}
        ))
```

## Example Usage

```python
import agentops

def logging_hook(event):
    """Log all events."""
    print(f"Event: {event.event_type}")
    print(f"Params: {event.params}")
    return event

def enrichment_hook(event):
    """Add metadata to events."""
    event.params["environment"] = "production"
    event.params["version"] = "1.0.0"
    return event

# Add multiple hooks
agentops.add_event_hook(logging_hook)
agentops.add_event_hook(enrichment_hook)

agentops.init(api_key="your-api-key")
```
