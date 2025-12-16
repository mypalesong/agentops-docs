---
sidebar_position: 3
title: Async Operations
description: Handle asynchronous operations with AgentOps
---

# Async Operations

AgentOps fully supports asynchronous Python code, ensuring all async LLM calls and operations are properly tracked.

## Async LLM Calls

### OpenAI Async

```python
import asyncio
import agentops
from openai import AsyncOpenAI

agentops.init(api_key="your-api-key")

async def main():
    client = AsyncOpenAI()

    response = await client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": "Hello!"}]
    )

    return response.choices[0].message.content

result = asyncio.run(main())
agentops.end_session(end_state="Success")
```

### Anthropic Async

```python
from anthropic import AsyncAnthropic

async def main():
    client = AsyncAnthropic()

    message = await client.messages.create(
        model="claude-3-sonnet-20240229",
        max_tokens=1024,
        messages=[{"role": "user", "content": "Hello!"}]
    )

    return message.content[0].text
```

## Concurrent Requests

```python
async def process_queries(queries):
    client = AsyncOpenAI()

    tasks = [
        client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": q}]
        )
        for q in queries
    ]

    # All concurrent calls tracked
    responses = await asyncio.gather(*tasks)
    return responses

queries = ["Question 1", "Question 2", "Question 3"]
results = asyncio.run(process_queries(queries))
```

## Async Context Manager

```python
async def process_with_session():
    agentops.init(api_key="your-api-key")
    session = agentops.start_session(tags=["async"])

    try:
        client = AsyncOpenAI()
        response = await client.chat.completions.create(...)
        session.end(end_state="Success")
        return response
    except Exception as e:
        session.end(end_state="Fail", end_state_reason=str(e))
        raise
```

## Best Practices

1. **Initialize before async**: Call `agentops.init()` in sync context
2. **End sessions properly**: Ensure sessions end even on errors
3. **Use gather for concurrency**: Track all parallel requests

## Next Steps

- [Performance](/docs/advanced/performance) - Optimize async operations
- [Best Practices](/docs/guides/best-practices) - Production patterns
