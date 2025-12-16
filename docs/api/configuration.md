---
sidebar_position: 6
title: Configuration
description: Configuration options API reference
---

# Configuration

Complete reference for AgentOps configuration options.

## Initialization Options

```python
agentops.init(
    api_key="your-api-key",
    parent_key=None,
    endpoint="https://api.agentops.ai",
    max_wait_time=5000,
    max_queue_size=100,
    default_tags=None,
    instrument_llm_calls=True,
    auto_start_session=True,
    skip_auto_end_session=False,
    env_data_opt_out=False,
    inherited_session_id=None
)
```

## Option Reference

### Core Settings

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `api_key` | `str` | Required | Your AgentOps API key |
| `parent_key` | `str` | `None` | Organization parent key |
| `endpoint` | `str` | `https://api.agentops.ai` | API endpoint URL |

### Session Settings

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `auto_start_session` | `bool` | `True` | Auto-start session on init |
| `skip_auto_end_session` | `bool` | `False` | Skip auto-end on exit |
| `default_tags` | `List[str]` | `None` | Tags for all sessions |
| `inherited_session_id` | `str` | `None` | Continue existing session |

### Performance Settings

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `max_wait_time` | `int` | `5000` | Max ms before queue flush |
| `max_queue_size` | `int` | `100` | Max events before flush |

### Privacy Settings

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `instrument_llm_calls` | `bool` | `True` | Auto-instrument LLM calls |
| `env_data_opt_out` | `bool` | `False` | Don't collect env metadata |

## Environment Variables

| Variable | Maps To |
|----------|---------|
| `AGENTOPS_API_KEY` | `api_key` |
| `AGENTOPS_PARENT_KEY` | `parent_key` |
| `AGENTOPS_ENDPOINT` | `endpoint` |
| `AGENTOPS_MAX_WAIT_TIME` | `max_wait_time` |
| `AGENTOPS_MAX_QUEUE_SIZE` | `max_queue_size` |
| `AGENTOPS_ENV_DATA_OPT_OUT` | `env_data_opt_out` |

## Configuration Patterns

### Development

```python
agentops.init(
    api_key=os.getenv("AGENTOPS_API_KEY"),
    default_tags=["development"],
    max_wait_time=30000,
    max_queue_size=500
)
```

### Production

```python
agentops.init(
    api_key=os.getenv("AGENTOPS_API_KEY"),
    default_tags=["production"],
    max_wait_time=5000,
    max_queue_size=100,
    skip_auto_end_session=False
)
```

### Testing

```python
agentops.init(
    api_key=os.getenv("AGENTOPS_TEST_KEY"),
    default_tags=["test", "ci"],
    auto_start_session=False
)
```

### High Security

```python
agentops.init(
    api_key=os.getenv("AGENTOPS_API_KEY"),
    env_data_opt_out=True,
    instrument_llm_calls=True
)
```
