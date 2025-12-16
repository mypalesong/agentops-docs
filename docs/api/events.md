---
sidebar_position: 3
title: Events API
description: Event classes API reference
---

# Events API

Event classes for recording activities in AgentOps.

## Class: Event

Base event class for custom events.

```python
class Event:
    event_type: str
    params: dict
    result: str = None
```

### Constructor

```python
Event(
    event_type: str,
    params: dict = None
)
```

### Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `event_type` | `str` | Required | Type identifier |
| `params` | `dict` | `{}` | Event parameters |

### Properties

| Property | Type | Description |
|----------|------|-------------|
| `event_type` | `str` | Event type identifier |
| `params` | `dict` | Event data |
| `result` | `str` | "success", "fail", or "indeterminate" |

### Example

```python
from agentops import Event

event = Event(
    event_type="user_action",
    params={
        "action": "click",
        "element": "button"
    }
)
event.result = "success"

agentops.record(event)
```

## Class: ErrorEvent

Event for recording errors.

```python
class ErrorEvent(Event):
    error_type: str
    details: str
```

### Constructor

```python
ErrorEvent(
    error_type: str,
    details: str,
    params: dict = None
)
```

### Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `error_type` | `str` | Required | Error type name |
| `details` | `str` | Required | Error details |
| `params` | `dict` | `{}` | Additional parameters |

### Example

```python
from agentops import ErrorEvent

try:
    risky_operation()
except Exception as e:
    agentops.record(ErrorEvent(
        error_type=type(e).__name__,
        details=str(e),
        params={"context": "processing"}
    ))
```

## Class: ActionEvent

Event for recording agent actions.

```python
class ActionEvent(Event):
    action_type: str
```

### Constructor

```python
ActionEvent(
    action_type: str,
    params: dict = None
)
```

### Example

```python
from agentops import ActionEvent

agentops.record(ActionEvent(
    action_type="tool_selection",
    params={
        "selected": "web_search",
        "reason": "user asked for current info"
    }
))
```

## Event Types Summary

| Class | Use Case |
|-------|----------|
| `Event` | Custom/general events |
| `ErrorEvent` | Errors and exceptions |
| `ActionEvent` | Agent decisions and actions |
