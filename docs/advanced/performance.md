---
sidebar_position: 4
title: Performance
description: Optimize AgentOps for high-performance applications
---

# Performance Optimization

Learn how to configure AgentOps for optimal performance in production environments.

## SDK Configuration

### Queue Settings

```python
agentops.init(
    api_key="your-api-key",
    max_wait_time=5000,    # Max ms before flush (default: 5000)
    max_queue_size=100,    # Max events before flush (default: 100)
)
```

### For High-Throughput Applications

```python
agentops.init(
    api_key="your-api-key",
    max_wait_time=1000,    # Flush more frequently
    max_queue_size=50,     # Smaller batches
)
```

### For Low-Latency Applications

```python
agentops.init(
    api_key="your-api-key",
    max_wait_time=10000,   # Buffer longer
    max_queue_size=200,    # Larger batches
)
```

## Reducing Overhead

### Disable Auto-Instrumentation

```python
# Only track what you need
agentops.init(
    api_key="your-api-key",
    instrument_llm_calls=False  # Disable if using manual tracking
)
```

### Selective Event Recording

```python
# Only record important events in production
if os.getenv("ENVIRONMENT") == "production":
    # Skip verbose debugging events
    pass
else:
    agentops.record(Event(event_type="debug", params={...}))
```

## Memory Management

### Event Size Limits

```python
# Truncate large data
def truncate_params(params, max_length=10000):
    truncated = {}
    for key, value in params.items():
        str_val = str(value)
        if len(str_val) > max_length:
            truncated[key] = str_val[:max_length] + "..."
        else:
            truncated[key] = value
    return truncated

agentops.record(Event(
    event_type="large_data",
    params=truncate_params(large_params)
))
```

## Monitoring SDK Performance

```python
import time

start = time.time()
agentops.record(Event(event_type="test", params={}))
overhead = (time.time() - start) * 1000

print(f"Recording overhead: {overhead:.2f}ms")
```

## Best Practices

1. **Tune queue settings**: Balance latency vs throughput
2. **Limit event size**: Truncate large payloads
3. **Use sampling**: Record subset of high-volume events
4. **Monitor overhead**: Track SDK performance impact

## Next Steps

- [Configuration](/docs/getting-started/configuration) - All config options
- [Best Practices](/docs/guides/best-practices) - Production guidelines
