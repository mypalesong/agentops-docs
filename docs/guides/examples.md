---
sidebar_position: 4
title: Examples
description: Complete examples using AgentOps
---

# Examples

Complete, runnable examples demonstrating AgentOps features.

## Basic Chat Agent

```python
import agentops
from openai import OpenAI

agentops.init(api_key="your-agentops-key")
client = OpenAI()

session = agentops.start_session(tags=["chat", "example"])

response = client.chat.completions.create(
    model="gpt-4",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What is Python?"}
    ]
)

print(response.choices[0].message.content)
session.end(end_state="Success")
```

## Tool-Using Agent

```python
import agentops
from agentops import tool
from openai import OpenAI

agentops.init(api_key="your-agentops-key")

@tool(name="calculator")
def calculate(expression: str) -> float:
    return eval(expression)

@tool(name="weather")
def get_weather(city: str) -> str:
    return f"Sunny, 72°F in {city}"

client = OpenAI()
session = agentops.start_session(tags=["tools", "example"])

# Use tools in your agent logic
result = calculate("25 * 4")
weather = get_weather("Tokyo")

session.end(end_state="Success")
```

## Multi-Turn Conversation

```python
import agentops
from openai import OpenAI

agentops.init(api_key="your-agentops-key")
client = OpenAI()

session = agentops.start_session(tags=["conversation"])
messages = []

def chat(user_input):
    messages.append({"role": "user", "content": user_input})

    response = client.chat.completions.create(
        model="gpt-4",
        messages=messages
    )

    assistant_message = response.choices[0].message.content
    messages.append({"role": "assistant", "content": assistant_message})

    return assistant_message

# Multi-turn conversation
chat("Hi, I'm learning Python")
chat("What should I learn first?")
chat("Can you show me an example?")

session.end(end_state="Success")
```

## RAG Application

```python
import agentops
from openai import OpenAI

agentops.init(api_key="your-agentops-key")
client = OpenAI()

session = agentops.start_session(tags=["rag", "example"])

# Simulate retrieval
def retrieve(query):
    agentops.record(agentops.Event(
        event_type="retrieval",
        params={"query": query, "results": 3}
    ))
    return ["Doc 1 content", "Doc 2 content"]

# RAG pipeline
query = "What is machine learning?"
context = retrieve(query)

response = client.chat.completions.create(
    model="gpt-4",
    messages=[
        {"role": "system", "content": f"Context: {context}"},
        {"role": "user", "content": query}
    ]
)

print(response.choices[0].message.content)
session.end(end_state="Success")
```

## Error Handling

```python
import agentops
from agentops import ErrorEvent
from openai import OpenAI, RateLimitError

agentops.init(api_key="your-agentops-key")
client = OpenAI()

session = agentops.start_session(tags=["error-handling"])

try:
    response = client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": "Hello"}]
    )
    session.end(end_state="Success")

except RateLimitError as e:
    agentops.record(ErrorEvent(
        error_type="RateLimitError",
        details=str(e)
    ))
    session.end(end_state="Fail", end_state_reason="Rate limited")

except Exception as e:
    agentops.record(ErrorEvent(
        error_type=type(e).__name__,
        details=str(e)
    ))
    session.end(end_state="Fail", end_state_reason=str(e))
```

## More Examples

Find more examples in the [AgentOps GitHub repository](https://github.com/AgentOps-AI/agentops/tree/main/examples).
