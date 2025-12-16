---
sidebar_position: 7
title: LlamaIndex
description: Integrate AgentOps with LlamaIndex for RAG observability
---

# LlamaIndex Integration

AgentOps provides full integration with LlamaIndex, tracking query engines, indices, and LLM calls.

## Quick Start

```python
import agentops
from llama_index.core import VectorStoreIndex, SimpleDirectoryReader
from llama_index.llms.openai import OpenAI

# Initialize AgentOps
agentops.init(api_key="your-agentops-api-key")

# Load documents
documents = SimpleDirectoryReader("data").load_data()

# Create index
index = VectorStoreIndex.from_documents(documents)

# Query - all LLM calls tracked
query_engine = index.as_query_engine()
response = query_engine.query("What is the main topic?")

print(response)
agentops.end_session(end_state="Success")
```

## Supported Components

| Component | Tracking |
|-----------|----------|
| Query Engines | Full |
| Chat Engines | Full |
| Indices | Full |
| LLMs | Full |
| Agents | Full |

## Query Engines

```python
# Basic query engine
query_engine = index.as_query_engine()
response = query_engine.query("Summarize the document")

# With custom LLM
llm = OpenAI(model="gpt-4", temperature=0)
query_engine = index.as_query_engine(llm=llm)
```

## Chat Engines

```python
# Create chat engine with memory
chat_engine = index.as_chat_engine(chat_mode="context")

# Multi-turn conversation - all tracked
response1 = chat_engine.chat("What is this about?")
response2 = chat_engine.chat("Tell me more")
```

## Agents

```python
from llama_index.core.agent import ReActAgent
from llama_index.core.tools import QueryEngineTool

# Create tools
tool = QueryEngineTool.from_defaults(
    query_engine=query_engine,
    name="document_search",
    description="Search documents"
)

# Create agent
agent = ReActAgent.from_tools([tool], llm=llm, verbose=True)

# Agent execution tracked
response = agent.chat("Find information about AI")
```

## Best Practices

```python
session = agentops.start_session(tags=[
    "llama-index",
    "rag",
    "production"
])
```

## Next Steps

- [RAG Patterns](/docs/advanced/custom-events) - Advanced RAG
- [Best Practices](/docs/guides/best-practices) - Optimization
