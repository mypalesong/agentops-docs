---
sidebar_position: 4
title: Debugging
description: Debug your AI agents with powerful debugging tools
---

# Debugging

AgentOps provides powerful debugging tools to help you identify and fix issues in your AI agents quickly and efficiently.

## Session Replay

### Replay Any Session

Step through any session to understand exactly what happened:

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Session Replay: sess_abc123                               [▶ Play]    │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Timeline ────────────────●────────────────────────────────────────────  │
│                           ↑                                              │
│                        Current                                           │
│                                                                          │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  Event 3 of 8: LLM Call                                           │  │
│  │                                                                    │  │
│  │  Model: gpt-4                                                     │  │
│  │  Time: 10:30:01.250                                               │  │
│  │                                                                    │  │
│  │  ┌─────────────────────────────────────────────────────────────┐ │  │
│  │  │ Input:                                                       │ │  │
│  │  │ [System] You are a helpful customer support agent.          │ │  │
│  │  │ [User] I need help with my order #12345                     │ │  │
│  │  └─────────────────────────────────────────────────────────────┘ │  │
│  │                                                                    │  │
│  │  ┌─────────────────────────────────────────────────────────────┐ │  │
│  │  │ Output:                                                      │ │  │
│  │  │ I'll help you with order #12345. Let me look that up...    │ │  │
│  │  └─────────────────────────────────────────────────────────────┘ │  │
│  │                                                                    │  │
│  │  Tokens: 45 → 28  |  Cost: $0.0219  |  Latency: 1.2s            │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│  [◀ Prev]  [Step]  [▶ Next]  [⏭ End]                                    │
└─────────────────────────────────────────────────────────────────────────┘
```

### Navigation Controls

- **Play**: Auto-advance through events
- **Step**: Move one event at a time
- **Jump**: Go to specific event or time
- **Search**: Find events by content

## Error Analysis

### Error Dashboard

View all errors in one place:

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Errors (Last 24 Hours)                                    [42 Total]  │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Error Distribution                                                      │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │ RateLimitError      ████████████████████████████  18 (43%)        │ │
│  │ TimeoutError        ███████████████               12 (29%)        │ │
│  │ ValidationError     ████████                       8 (19%)        │ │
│  │ APIError            ████                           4 (9%)         │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  Recent Errors                                                           │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │ ● RateLimitError   | sess_abc123 | 5 min ago  | gpt-4            │ │
│  │ ● TimeoutError     | sess_def456 | 12 min ago | claude-3         │ │
│  │ ● ValidationError  | sess_ghi789 | 25 min ago | gpt-4            │ │
│  └────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### Error Details

Click any error to see full details:

```python
{
    "error_type": "RateLimitError",
    "message": "Rate limit exceeded for gpt-4",
    "timestamp": "2024-01-15T10:30:00Z",
    "session_id": "sess_abc123",
    "stack_trace": """
        Traceback (most recent call last):
          File "agent.py", line 45, in process
            response = client.chat.completions.create(...)
          File "openai/_client.py", line 230, in create
            raise RateLimitError("Rate limit exceeded")
        openai.RateLimitError: Rate limit exceeded
    """,
    "context": {
        "model": "gpt-4",
        "request_count": 150,
        "window": "1 minute"
    }
}
```

## Debugging Techniques

### 1. Compare Sessions

Compare successful vs failed sessions:

```python
from agentops import Client

client = Client(api_key="your-api-key")

# Get a failed session
failed_session = client.get_session("sess_failed123")

# Get a similar successful session
success_session = client.get_session("sess_success456")

# Compare events
print("Failed session events:")
for event in failed_session.events:
    print(f"  {event.event_type}: {event.params}")

print("\nSuccessful session events:")
for event in success_session.events:
    print(f"  {event.event_type}: {event.params}")
```

### 2. Trace LLM Interactions

Examine the full prompt and response:

```python
# In your code, add detailed logging
agentops.record(Event(
    event_type="debug_prompt",
    params={
        "full_prompt": messages,
        "model": "gpt-4",
        "temperature": 0.7,
        "max_tokens": 1000
    }
))

response = client.chat.completions.create(
    model="gpt-4",
    messages=messages
)

agentops.record(Event(
    event_type="debug_response",
    params={
        "full_response": response.choices[0].message.content,
        "finish_reason": response.choices[0].finish_reason,
        "usage": response.usage.dict()
    }
))
```

### 3. Add Debug Events

Insert debug checkpoints in your code:

```python
def process_request(request):
    # Debug checkpoint 1
    agentops.record(Event(
        event_type="debug_checkpoint",
        params={
            "checkpoint": "start",
            "request_id": request.id,
            "input_size": len(request.data)
        }
    ))

    # Process step 1
    result1 = step_one(request)

    # Debug checkpoint 2
    agentops.record(Event(
        event_type="debug_checkpoint",
        params={
            "checkpoint": "after_step_one",
            "result1_valid": result1 is not None
        }
    ))

    # Process step 2
    result2 = step_two(result1)

    # Debug checkpoint 3
    agentops.record(Event(
        event_type="debug_checkpoint",
        params={
            "checkpoint": "complete",
            "success": True
        }
    ))

    return result2
```

### 4. Conditional Debugging

Enable verbose logging for specific conditions:

```python
import agentops

DEBUG_MODE = os.getenv("DEBUG_MODE", "false").lower() == "true"

def debug_log(event_type, params):
    """Only log if in debug mode."""
    if DEBUG_MODE:
        agentops.record(Event(
            event_type=f"debug_{event_type}",
            params=params
        ))

# Usage
debug_log("state", {"current_step": 5, "memory_usage": "256MB"})
```

## Common Issues

### Rate Limit Errors

```python
# Solution: Add retry logic
from tenacity import retry, stop_after_attempt, wait_exponential

@retry(
    stop=stop_after_attempt(3),
    wait=wait_exponential(multiplier=1, min=4, max=60)
)
def call_llm_with_retry(messages):
    try:
        return client.chat.completions.create(
            model="gpt-4",
            messages=messages
        )
    except RateLimitError as e:
        agentops.record(ErrorEvent(
            error_type="RateLimitError",
            details=str(e),
            params={"retry": "scheduled"}
        ))
        raise
```

### Timeout Errors

```python
# Solution: Configure appropriate timeouts
client = OpenAI(
    timeout=60.0,  # Increase timeout
    max_retries=3
)

# Log timeout configuration
agentops.record(Event(
    event_type="config",
    params={"timeout": 60, "max_retries": 3}
))
```

### Unexpected Responses

```python
# Solution: Validate and log responses
response = client.chat.completions.create(...)

if response.choices[0].finish_reason == "length":
    agentops.record(Event(
        event_type="warning",
        params={
            "issue": "response_truncated",
            "max_tokens": max_tokens,
            "actual_tokens": response.usage.completion_tokens
        }
    ))

if not validate_response(response):
    agentops.record(ErrorEvent(
        error_type="ValidationError",
        details="Response failed validation",
        params={"response": response.choices[0].message.content[:500]}
    ))
```

## Debug Tools

### Local Debug Mode

Enable enhanced local logging:

```python
import agentops
import logging

# Enable debug logging
logging.basicConfig(level=logging.DEBUG)
agentops_logger = logging.getLogger("agentops")
agentops_logger.setLevel(logging.DEBUG)

# Initialize with debug settings
agentops.init(
    api_key="your-api-key",
    default_tags=["debug"]
)
```

### Event Inspector

Inspect events before they're sent:

```python
def event_inspector(event):
    """Inspect events for debugging."""
    print(f"Event: {event.event_type}")
    print(f"Params: {json.dumps(event.params, indent=2)}")
    return event

# Apply inspector
agentops.add_event_hook(event_inspector)
```

### Session Dump

Export full session for offline analysis:

```python
from agentops import Client

client = Client(api_key="your-api-key")

# Get full session data
session = client.get_session("sess_abc123", include_events=True)

# Export for analysis
with open("debug_session.json", "w") as f:
    json.dump({
        "session": session.to_dict(),
        "events": [e.to_dict() for e in session.events]
    }, f, indent=2)
```

## Best Practices

### 1. Tag Debug Sessions

```python
if os.getenv("DEBUG"):
    session = agentops.start_session(tags=["debug", "investigation"])
```

### 2. Include Context in Errors

```python
try:
    result = process(data)
except Exception as e:
    agentops.record(ErrorEvent(
        error_type=type(e).__name__,
        details=str(e),
        params={
            "input_data": str(data)[:1000],  # First 1000 chars
            "state": current_state,
            "step": current_step
        }
    ))
```

### 3. Use Structured Error Types

```python
# Define custom error events
class DebugError:
    VALIDATION = "validation_error"
    TIMEOUT = "timeout_error"
    RATE_LIMIT = "rate_limit_error"
    UNEXPECTED = "unexpected_error"

# Use consistently
agentops.record(ErrorEvent(
    error_type=DebugError.VALIDATION,
    details="Input validation failed",
    params={"field": "email", "value": input_value}
))
```

### 4. Clean Up Debug Code

```python
# Use environment-based debugging
if os.getenv("AGENTOPS_DEBUG"):
    # Verbose debug logging
    agentops.record(Event(
        event_type="debug_verbose",
        params={"state": full_state_dump}
    ))
else:
    # Production logging
    agentops.record(Event(
        event_type="state_change",
        params={"state": state_name}
    ))
```

## Next Steps

- [Replay](/docs/features/replay) - Session replay in detail
- [Logging](/docs/features/logging) - Comprehensive logging
- [Troubleshooting](/docs/guides/troubleshooting) - Common issues and solutions
