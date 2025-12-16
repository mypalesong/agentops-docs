---
sidebar_position: 3
title: Anthropic
description: Integrate AgentOps with Anthropic Claude models
---

# Anthropic Integration

AgentOps provides full integration with Anthropic's Claude models, automatically tracking all API calls and conversations.

## Quick Start

```python
import agentops
from anthropic import Anthropic

# Initialize AgentOps
agentops.init(api_key="your-agentops-api-key")

# Create Anthropic client
client = Anthropic()

# Make API calls - automatically tracked
message = client.messages.create(
    model="claude-3-opus-20240229",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "What is the theory of relativity?"}
    ]
)

print(message.content[0].text)
agentops.end_session(end_state="Success")
```

## Supported Models

| Model | Description |
|-------|-------------|
| `claude-3-opus-20240229` | Most capable model |
| `claude-3-sonnet-20240229` | Balanced performance |
| `claude-3-haiku-20240307` | Fast and efficient |
| `claude-2.1` | Previous generation |
| `claude-2.0` | Previous generation |

## Features

### Basic Messages

```python
message = client.messages.create(
    model="claude-3-sonnet-20240229",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "Explain quantum computing"}
    ]
)
```

### System Prompts

```python
message = client.messages.create(
    model="claude-3-opus-20240229",
    max_tokens=1024,
    system="You are a helpful Python programming assistant.",
    messages=[
        {"role": "user", "content": "How do I read a CSV file?"}
    ]
)
```

### Multi-turn Conversations

```python
messages = [
    {"role": "user", "content": "I want to learn about machine learning"},
    {"role": "assistant", "content": "Great! Let's start with the basics..."},
    {"role": "user", "content": "What are neural networks?"}
]

response = client.messages.create(
    model="claude-3-sonnet-20240229",
    max_tokens=1024,
    messages=messages
)
```

### Streaming

```python
with client.messages.stream(
    model="claude-3-sonnet-20240229",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Write a poem about AI"}]
) as stream:
    for text in stream.text_stream:
        print(text, end="")

# Complete response tracked after stream ends
```

### Tool Use

```python
tools = [
    {
        "name": "get_weather",
        "description": "Get the current weather for a location",
        "input_schema": {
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
]

response = client.messages.create(
    model="claude-3-opus-20240229",
    max_tokens=1024,
    tools=tools,
    messages=[{"role": "user", "content": "What's the weather in Paris?"}]
)

# Tool usage is tracked
for block in response.content:
    if block.type == "tool_use":
        print(f"Tool: {block.name}")
        print(f"Input: {block.input}")
```

### Vision

```python
import base64

# Read and encode image
with open("image.jpg", "rb") as f:
    image_data = base64.standard_b64encode(f.read()).decode("utf-8")

message = client.messages.create(
    model="claude-3-opus-20240229",
    max_tokens=1024,
    messages=[
        {
            "role": "user",
            "content": [
                {
                    "type": "image",
                    "source": {
                        "type": "base64",
                        "media_type": "image/jpeg",
                        "data": image_data
                    }
                },
                {
                    "type": "text",
                    "text": "What's in this image?"
                }
            ]
        }
    ]
)
```

### Async Support

```python
import asyncio
from anthropic import AsyncAnthropic

agentops.init(api_key="your-agentops-api-key")

async def main():
    client = AsyncAnthropic()

    message = await client.messages.create(
        model="claude-3-sonnet-20240229",
        max_tokens=1024,
        messages=[{"role": "user", "content": "Hello!"}]
    )

    print(message.content[0].text)

asyncio.run(main())
```

## Tracked Data

For each Anthropic call, AgentOps captures:

| Field | Description |
|-------|-------------|
| `model` | Model used |
| `system` | System prompt |
| `messages` | Conversation messages |
| `response` | Response content |
| `input_tokens` | Input token count |
| `output_tokens` | Output token count |
| `cost` | Calculated cost |
| `latency_ms` | Response time |
| `stop_reason` | Why generation stopped |
| `tool_use` | Any tool calls made |

## Pricing

AgentOps calculates costs based on Anthropic pricing:

| Model | Input (per 1K) | Output (per 1K) |
|-------|---------------|-----------------|
| claude-3-opus | $0.015 | $0.075 |
| claude-3-sonnet | $0.003 | $0.015 |
| claude-3-haiku | $0.00025 | $0.00125 |

## Advanced Usage

### Conversation Management

```python
class ConversationManager:
    def __init__(self, model="claude-3-sonnet-20240229"):
        self.client = Anthropic()
        self.model = model
        self.messages = []
        self.system = None

    def set_system(self, system_prompt):
        self.system = system_prompt

    def chat(self, user_message):
        self.messages.append({"role": "user", "content": user_message})

        response = self.client.messages.create(
            model=self.model,
            max_tokens=1024,
            system=self.system,
            messages=self.messages
        )

        assistant_message = response.content[0].text
        self.messages.append({"role": "assistant", "content": assistant_message})

        return assistant_message

# Usage
agentops.init(api_key="your-agentops-api-key")
session = agentops.start_session(tags=["anthropic", "conversation"])

conv = ConversationManager()
conv.set_system("You are a friendly assistant.")
conv.chat("Hello!")
conv.chat("What can you help me with?")

session.end(end_state="Success")
```

### Tool Use Handling

```python
def handle_tool_use(response):
    """Process tool use requests from Claude."""
    results = []

    for block in response.content:
        if block.type == "tool_use":
            # Track tool call
            agentops.record(Event(
                event_type="claude_tool_request",
                params={
                    "tool": block.name,
                    "input": block.input
                }
            ))

            # Execute tool
            result = execute_tool(block.name, block.input)

            results.append({
                "type": "tool_result",
                "tool_use_id": block.id,
                "content": result
            })

    return results
```

## Error Handling

```python
import agentops
from anthropic import Anthropic, APIError, RateLimitError

agentops.init(api_key="your-agentops-api-key")
client = Anthropic()

try:
    message = client.messages.create(
        model="claude-3-opus-20240229",
        max_tokens=1024,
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

### 1. Choose the Right Model

```python
# Complex reasoning - use Opus
complex_response = client.messages.create(
    model="claude-3-opus-20240229",
    max_tokens=2048,
    messages=[{"role": "user", "content": complex_task}]
)

# General tasks - use Sonnet
general_response = client.messages.create(
    model="claude-3-sonnet-20240229",
    max_tokens=1024,
    messages=[{"role": "user", "content": general_task}]
)

# Simple/fast tasks - use Haiku
simple_response = client.messages.create(
    model="claude-3-haiku-20240307",
    max_tokens=256,
    messages=[{"role": "user", "content": simple_task}]
)
```

### 2. Use System Prompts Effectively

```python
message = client.messages.create(
    model="claude-3-sonnet-20240229",
    max_tokens=1024,
    system="""You are a technical documentation writer.
    - Use clear, concise language
    - Include code examples
    - Format with markdown""",
    messages=[{"role": "user", "content": "Document the login API"}]
)
```

### 3. Tag Sessions Appropriately

```python
session = agentops.start_session(tags=[
    "anthropic",
    "claude-3-opus",
    "analysis",
    "production"
])
```

## Next Steps

- [Tool Use Guide](/docs/advanced/custom-events) - Advanced tool patterns
- [Cost Tracking](/docs/features/cost-tracking) - Monitor Claude costs
- [Best Practices](/docs/guides/best-practices) - Optimization tips
