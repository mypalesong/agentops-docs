---
sidebar_position: 2
title: OpenAI
description: Integrate AgentOps with OpenAI GPT models
---

# OpenAI Integration

AgentOps provides seamless integration with OpenAI's GPT models, automatically capturing all API calls with zero configuration.

## Quick Start

```python
import agentops
from openai import OpenAI

# Initialize AgentOps
agentops.init(api_key="your-agentops-api-key")

# Create OpenAI client
client = OpenAI()

# Make API calls - automatically tracked
response = client.chat.completions.create(
    model="gpt-4",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What is the capital of France?"}
    ]
)

print(response.choices[0].message.content)
agentops.end_session(end_state="Success")
```

## Supported Features

### Chat Completions

```python
# Standard chat completion
response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Hello!"}],
    temperature=0.7,
    max_tokens=500
)

# With system message
response = client.chat.completions.create(
    model="gpt-4",
    messages=[
        {"role": "system", "content": "You are a Python expert."},
        {"role": "user", "content": "How do I read a file?"}
    ]
)
```

### Streaming

```python
# Streaming responses
stream = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Tell me a story"}],
    stream=True
)

for chunk in stream:
    content = chunk.choices[0].delta.content
    if content:
        print(content, end="")

# AgentOps records the complete response after streaming ends
```

### Function Calling

```python
# Define functions
tools = [
    {
        "type": "function",
        "function": {
            "name": "get_weather",
            "description": "Get the current weather",
            "parameters": {
                "type": "object",
                "properties": {
                    "location": {
                        "type": "string",
                        "description": "City name"
                    }
                },
                "required": ["location"]
            }
        }
    }
]

# Call with tools
response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "What's the weather in Tokyo?"}],
    tools=tools,
    tool_choice="auto"
)

# Tool calls are tracked
if response.choices[0].message.tool_calls:
    for tool_call in response.choices[0].message.tool_calls:
        print(f"Function: {tool_call.function.name}")
        print(f"Arguments: {tool_call.function.arguments}")
```

### Vision (GPT-4V)

```python
# Image analysis
response = client.chat.completions.create(
    model="gpt-4-vision-preview",
    messages=[
        {
            "role": "user",
            "content": [
                {"type": "text", "text": "What's in this image?"},
                {
                    "type": "image_url",
                    "image_url": {
                        "url": "https://example.com/image.jpg"
                    }
                }
            ]
        }
    ],
    max_tokens=300
)
```

### Async Support

```python
import asyncio
from openai import AsyncOpenAI

agentops.init(api_key="your-agentops-api-key")

async def main():
    client = AsyncOpenAI()

    # Async calls are tracked
    response = await client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": "Hello!"}]
    )

    print(response.choices[0].message.content)

asyncio.run(main())
```

### Embeddings

```python
# Generate embeddings
response = client.embeddings.create(
    model="text-embedding-3-small",
    input="The quick brown fox jumps over the lazy dog"
)

# Embedding requests are tracked
embedding = response.data[0].embedding
```

## Tracked Data

For each OpenAI call, AgentOps captures:

| Field | Description |
|-------|-------------|
| `model` | Model used (gpt-4, gpt-3.5-turbo, etc.) |
| `messages` | Full conversation context |
| `completion` | Response content |
| `prompt_tokens` | Input token count |
| `completion_tokens` | Output token count |
| `total_tokens` | Total tokens used |
| `cost` | Calculated cost in USD |
| `latency_ms` | Response time |
| `finish_reason` | Why generation stopped |
| `tool_calls` | Any function calls made |

## Pricing

AgentOps automatically calculates costs based on current OpenAI pricing:

| Model | Input (per 1K) | Output (per 1K) |
|-------|---------------|-----------------|
| gpt-4 | $0.03 | $0.06 |
| gpt-4-turbo | $0.01 | $0.03 |
| gpt-4o | $0.005 | $0.015 |
| gpt-3.5-turbo | $0.0005 | $0.0015 |

## Advanced Usage

### Conversation Tracking

Track multi-turn conversations:

```python
import agentops
from openai import OpenAI

agentops.init(api_key="your-agentops-api-key")
client = OpenAI()

# Start session for conversation
session = agentops.start_session(tags=["conversation", "support"])

conversation = []

def chat(user_message):
    conversation.append({"role": "user", "content": user_message})

    response = client.chat.completions.create(
        model="gpt-4",
        messages=conversation
    )

    assistant_message = response.choices[0].message.content
    conversation.append({"role": "assistant", "content": assistant_message})

    return assistant_message

# Multi-turn conversation
chat("Hi, I need help with my order")
chat("Order number is 12345")
chat("I want to return it")

session.end(end_state="Success")
```

### Retry with Different Models

```python
def call_with_fallback(messages):
    """Try GPT-4, fall back to GPT-3.5 on rate limit."""
    try:
        return client.chat.completions.create(
            model="gpt-4",
            messages=messages
        )
    except openai.RateLimitError:
        agentops.record(Event(
            event_type="fallback",
            params={"from": "gpt-4", "to": "gpt-3.5-turbo", "reason": "rate_limit"}
        ))
        return client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=messages
        )
```

### Batch Processing

```python
import agentops
from openai import OpenAI

agentops.init(api_key="your-agentops-api-key", auto_start_session=False)
client = OpenAI()

queries = [
    "What is Python?",
    "What is JavaScript?",
    "What is Rust?"
]

for i, query in enumerate(queries):
    session = agentops.start_session(tags=[f"batch-{i}"])

    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[{"role": "user", "content": query}]
    )

    session.end(end_state="Success")
```

## Error Handling

```python
import agentops
from openai import OpenAI, APIError, RateLimitError

agentops.init(api_key="your-agentops-api-key")
client = OpenAI()

try:
    response = client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": "Hello!"}]
    )
    agentops.end_session(end_state="Success")

except RateLimitError as e:
    agentops.record(ErrorEvent(
        error_type="RateLimitError",
        details=str(e)
    ))
    agentops.end_session(end_state="Fail", end_state_reason="Rate limited")

except APIError as e:
    agentops.record(ErrorEvent(
        error_type="APIError",
        details=str(e)
    ))
    agentops.end_session(end_state="Fail", end_state_reason=str(e))
```

## Best Practices

### 1. Use Appropriate Models

```python
# Use GPT-4 for complex tasks
complex_response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": complex_query}]
)

# Use GPT-3.5 for simple tasks (cheaper)
simple_response = client.chat.completions.create(
    model="gpt-3.5-turbo",
    messages=[{"role": "user", "content": simple_query}]
)
```

### 2. Set Token Limits

```python
response = client.chat.completions.create(
    model="gpt-4",
    messages=messages,
    max_tokens=500  # Prevent runaway costs
)
```

### 3. Tag Sessions by Purpose

```python
session = agentops.start_session(tags=[
    "openai",
    "gpt-4",
    "customer-support",
    "production"
])
```

## Next Steps

- [Function Calling Guide](/docs/advanced/custom-events) - Advanced function calling
- [Cost Tracking](/docs/features/cost-tracking) - Monitor OpenAI costs
- [Best Practices](/docs/guides/best-practices) - Optimization tips
