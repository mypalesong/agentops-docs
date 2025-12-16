---
sidebar_position: 4
title: LangChain
description: Integrate AgentOps with LangChain for chain and agent observability
---

# LangChain Integration

![LangChain Integration](https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1200&h=300&fit=crop)

AgentOps provides comprehensive integration with LangChain, tracking chains, agents, tools, and all LLM calls automatically.

```mermaid
flowchart LR
    subgraph LangChain["LangChain Components"]
        Chains[Chains]
        Agents[Agents]
        Tools[Tools]
        Memory[Memory]
    end

    subgraph AgentOps["AgentOps Tracking"]
        Events[Event Capture]
        Metrics[Metrics]
        Cost[Cost Analysis]
    end

    Chains --> Events
    Agents --> Events
    Tools --> Events
    Memory --> Events

    Events --> Dashboard[Dashboard]
    Metrics --> Dashboard
    Cost --> Dashboard

    style Chains fill:#0066FF,stroke:#3399FF,color:#fff
    style Agents fill:#22C55E,stroke:#16A34A,color:#fff
    style Dashboard fill:#8B5CF6,stroke:#7C3AED,color:#fff
```

## Quick Start

```python
import agentops
from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage

# Initialize AgentOps
agentops.init(api_key="your-agentops-api-key")

# Create LangChain components
llm = ChatOpenAI(model="gpt-4")

# Use normally - all calls tracked
response = llm.invoke([HumanMessage(content="Hello!")])
print(response.content)

agentops.end_session(end_state="Success")
```

## Supported Components

| Component | Tracking Level |
|-----------|---------------|
| Chat Models | Full |
| LLMs | Full |
| Chains | Full |
| Agents | Full |
| Tools | Full |
| Memory | Partial |
| Retrievers | Partial |

## Chat Models

### OpenAI

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-4",
    temperature=0.7
)

response = llm.invoke([
    {"role": "system", "content": "You are a helpful assistant."},
    {"role": "user", "content": "What is LangChain?"}
])
```

### Anthropic

```python
from langchain_anthropic import ChatAnthropic

llm = ChatAnthropic(
    model="claude-3-sonnet-20240229",
    temperature=0.7
)

response = llm.invoke("Explain machine learning")
```

## Chains

### Simple Chains

```python
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

llm = ChatOpenAI(model="gpt-4")
prompt = ChatPromptTemplate.from_template("Tell me about {topic}")
parser = StrOutputParser()

# Create chain
chain = prompt | llm | parser

# Run chain - all steps tracked
result = chain.invoke({"topic": "artificial intelligence"})
```

### Complex Chains

```python
from langchain_core.runnables import RunnableParallel, RunnablePassthrough

# Parallel execution
analysis_chain = RunnableParallel(
    summary=prompt_summary | llm | parser,
    sentiment=prompt_sentiment | llm | parser,
    keywords=prompt_keywords | llm | parser
)

result = analysis_chain.invoke({"text": document})
```

## Agents

### ReAct Agent

```python
from langchain_openai import ChatOpenAI
from langchain.agents import create_react_agent, AgentExecutor
from langchain.tools import Tool
from langchain import hub

# Initialize AgentOps
agentops.init(api_key="your-agentops-api-key")

# Define tools
def search(query):
    return f"Results for: {query}"

tools = [
    Tool(
        name="Search",
        func=search,
        description="Search for information"
    )
]

# Create agent
llm = ChatOpenAI(model="gpt-4")
prompt = hub.pull("hwchase17/react")
agent = create_react_agent(llm, tools, prompt)
agent_executor = AgentExecutor(agent=agent, tools=tools, verbose=True)

# Run agent - all steps tracked
result = agent_executor.invoke({"input": "What is the capital of France?"})
```

### Tool Calling Agent

```python
from langchain_openai import ChatOpenAI
from langchain.agents import create_tool_calling_agent, AgentExecutor
from langchain_core.tools import tool

@tool
def multiply(a: int, b: int) -> int:
    """Multiply two numbers."""
    return a * b

@tool
def add(a: int, b: int) -> int:
    """Add two numbers."""
    return a + b

tools = [multiply, add]
llm = ChatOpenAI(model="gpt-4")
prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful math assistant."),
    ("human", "{input}"),
    ("placeholder", "{agent_scratchpad}")
])

agent = create_tool_calling_agent(llm, tools, prompt)
agent_executor = AgentExecutor(agent=agent, tools=tools)

result = agent_executor.invoke({"input": "What is 5 * 3 + 2?"})
```

## Tools

### Custom Tools

```python
from langchain_core.tools import tool

@tool
def get_weather(location: str) -> str:
    """Get the weather for a location."""
    # Tool calls are automatically tracked
    return f"Weather in {location}: Sunny, 72°F"

@tool
def search_database(query: str) -> list:
    """Search the database."""
    # AgentOps tracks input/output
    return ["Result 1", "Result 2"]
```

### Structured Tools

```python
from langchain_core.tools import StructuredTool
from pydantic import BaseModel

class SearchInput(BaseModel):
    query: str
    max_results: int = 10

def search_func(query: str, max_results: int = 10) -> list:
    return [f"Result {i}" for i in range(max_results)]

search_tool = StructuredTool.from_function(
    func=search_func,
    name="Search",
    description="Search for information",
    args_schema=SearchInput
)
```

## Memory

```python
from langchain_openai import ChatOpenAI
from langchain.memory import ConversationBufferMemory
from langchain.chains import ConversationChain

llm = ChatOpenAI(model="gpt-4")
memory = ConversationBufferMemory()

conversation = ConversationChain(
    llm=llm,
    memory=memory,
    verbose=True
)

# Conversation with memory - all turns tracked
conversation.predict(input="Hi, I'm Alice")
conversation.predict(input="What's my name?")
```

## RAG (Retrieval-Augmented Generation)

```python
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_community.vectorstores import Chroma
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough

# Initialize AgentOps
agentops.init(api_key="your-agentops-api-key")

# Create vector store
embeddings = OpenAIEmbeddings()
vectorstore = Chroma.from_texts(documents, embeddings)
retriever = vectorstore.as_retriever()

# Create RAG chain
template = """Answer based on context:
{context}

Question: {question}
"""
prompt = ChatPromptTemplate.from_template(template)
llm = ChatOpenAI(model="gpt-4")

rag_chain = (
    {"context": retriever, "question": RunnablePassthrough()}
    | prompt
    | llm
)

# Run RAG - retrieval and generation tracked
result = rag_chain.invoke("What is the main topic?")
```

## Streaming

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-4", streaming=True)

# Stream responses - complete response tracked after streaming
for chunk in llm.stream("Tell me a story"):
    print(chunk.content, end="")
```

## Async Support

```python
import asyncio
from langchain_openai import ChatOpenAI

async def main():
    llm = ChatOpenAI(model="gpt-4")

    # Async calls tracked
    response = await llm.ainvoke("Hello!")
    print(response.content)

asyncio.run(main())
```

## Tracked Data

AgentOps captures for LangChain:

| Component | Data Captured |
|-----------|---------------|
| **Chains** | Input, output, intermediate steps |
| **Agents** | Thoughts, actions, observations |
| **Tools** | Name, input, output, duration |
| **LLMs** | Prompts, responses, tokens, cost |

## Best Practices

### 1. Tag Sessions by Chain Type

```python
session = agentops.start_session(tags=[
    "langchain",
    "rag-chain",
    "production"
])
```

### 2. Use Verbose Mode for Debugging

```python
agent_executor = AgentExecutor(
    agent=agent,
    tools=tools,
    verbose=True  # Helps with debugging
)
```

### 3. Track Custom Events

```python
# Before chain execution
agentops.record(Event(
    event_type="chain_start",
    params={"chain_type": "rag", "query": query}
))

result = chain.invoke({"query": query})

# After chain execution
agentops.record(Event(
    event_type="chain_complete",
    params={"result_length": len(result)}
))
```

## Next Steps

- [CrewAI](/docs/integrations/crewai) - Multi-agent framework
- [Advanced Chains](/docs/advanced/multi-agent) - Complex chain patterns
- [Best Practices](/docs/guides/best-practices) - Optimization tips
