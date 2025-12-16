---
sidebar_position: 1
title: Client API
description: AgentOps Client API reference
---

# Client API

The main AgentOps client API for initialization and session management.

## agentops.init()

Initialize the AgentOps SDK.

```python
agentops.init(
    api_key: str = None,
    parent_key: str = None,
    endpoint: str = "https://api.agentops.ai",
    max_wait_time: int = 5000,
    max_queue_size: int = 100,
    default_tags: List[str] = None,
    instrument_llm_calls: bool = True,
    auto_start_session: bool = True,
    skip_auto_end_session: bool = False,
    env_data_opt_out: bool = False,
    inherited_session_id: str = None
) -> None
```

### Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `api_key` | `str` | `None` | AgentOps API key (or use env var) |
| `parent_key` | `str` | `None` | Parent API key for organizations |
| `endpoint` | `str` | `https://api.agentops.ai` | API endpoint URL |
| `max_wait_time` | `int` | `5000` | Max milliseconds before queue flush |
| `max_queue_size` | `int` | `100` | Max events before queue flush |
| `default_tags` | `List[str]` | `None` | Default tags for all sessions |
| `instrument_llm_calls` | `bool` | `True` | Auto-instrument LLM providers |
| `auto_start_session` | `bool` | `True` | Start session automatically |
| `skip_auto_end_session` | `bool` | `False` | Skip auto session end on exit |
| `env_data_opt_out` | `bool` | `False` | Don't collect environment data |
| `inherited_session_id` | `str` | `None` | Continue existing session |

### Example

```python
import agentops

agentops.init(
    api_key="your-api-key",
    default_tags=["production"],
    max_wait_time=10000
)
```

## agentops.start_session()

Start a new tracking session.

```python
agentops.start_session(
    tags: List[str] = None,
    config: dict = None,
    inherited_session_id: str = None
) -> Session
```

### Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `tags` | `List[str]` | `None` | Tags for this session |
| `config` | `dict` | `None` | Configuration metadata |
| `inherited_session_id` | `str` | `None` | Continue existing session |

### Returns

`Session` object.

### Example

```python
session = agentops.start_session(
    tags=["customer-support", "gpt-4"],
    config={"user_id": "123", "priority": "high"}
)
```

## agentops.end_session()

End the current session.

```python
agentops.end_session(
    end_state: str,
    end_state_reason: str = None
) -> None
```

### Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `end_state` | `str` | Required | "Success", "Fail", or "Indeterminate" |
| `end_state_reason` | `str` | `None` | Explanation for end state |

### Example

```python
agentops.end_session(
    end_state="Success",
    end_state_reason="All tasks completed"
)
```

## agentops.record()

Record an event to the current session.

```python
agentops.record(event: Event) -> None
```

### Example

```python
from agentops import Event

agentops.record(Event(
    event_type="custom_event",
    params={"key": "value"}
))
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `AGENTOPS_API_KEY` | API key |
| `AGENTOPS_PARENT_KEY` | Parent API key |
| `AGENTOPS_ENDPOINT` | API endpoint |
| `AGENTOPS_MAX_WAIT_TIME` | Queue flush timeout |
| `AGENTOPS_MAX_QUEUE_SIZE` | Queue size limit |
| `AGENTOPS_ENV_DATA_OPT_OUT` | Opt out of env data |
