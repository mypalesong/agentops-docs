---
sidebar_position: 2
title: Session API
description: Session class API reference
---

# Session API

The Session class represents a tracking session.

## Class: Session

```python
class Session:
    session_id: str
    tags: List[str]
    config: dict
    is_running: bool
```

## Properties

| Property | Type | Description |
|----------|------|-------------|
| `session_id` | `str` | Unique session identifier (UUID) |
| `tags` | `List[str]` | Session tags |
| `config` | `dict` | Session configuration |
| `is_running` | `bool` | Whether session is active |

## Methods

### session.record()

Record an event to this session.

```python
session.record(event: Event) -> None
```

#### Example

```python
session.record(Event(
    event_type="my_event",
    params={"key": "value"}
))
```

### session.add_tags()

Add tags to the session.

```python
session.add_tags(tags: List[str]) -> None
```

#### Example

```python
session.add_tags(["new_tag", "another_tag"])
```

### session.end()

End the session.

```python
session.end(
    end_state: str,
    end_state_reason: str = None
) -> None
```

#### Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `end_state` | `str` | Required | "Success", "Fail", or "Indeterminate" |
| `end_state_reason` | `str` | `None` | Explanation |

#### Example

```python
session.end(
    end_state="Success",
    end_state_reason="Completed successfully"
)
```

## End States

| State | Description |
|-------|-------------|
| `"Success"` | Session completed successfully |
| `"Fail"` | Session failed |
| `"Indeterminate"` | Outcome unclear |

## Usage Example

```python
import agentops

agentops.init(api_key="your-api-key", auto_start_session=False)

# Start session
session = agentops.start_session(tags=["example"])

# Access properties
print(f"Session ID: {session.session_id}")
print(f"Tags: {session.tags}")

# Record events
session.record(Event(event_type="start", params={}))

# Add more tags
session.add_tags(["additional"])

# End session
session.end(end_state="Success")
```
