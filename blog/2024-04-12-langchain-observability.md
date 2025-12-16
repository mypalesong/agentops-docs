---
slug: langchain-observability-complete-guide
title: "LangChain + AgentOps: Complete Observability Guide"
authors:
  - name: Emily Zhang
    title: Developer Advocate at AgentOps
    url: https://github.com/emilyzhang
    image_url: https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face
tags: [langchain, integration, tutorial, observability]
description: "Learn how to add full observability to your LangChain agents with AgentOps. Step-by-step guide with examples."
image: https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1200&h=630&fit=crop
---

# LangChain + AgentOps: Complete Observability Guide

![LangChain Observability](https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1200&h=400&fit=crop)

LangChain is one of the most popular frameworks for building AI agents, but debugging LangChain applications can be challenging. This guide shows you how to add comprehensive observability to your LangChain agents using AgentOps.

<!--truncate-->

## Why Observability Matters for LangChain

LangChain applications involve multiple components working together:

```mermaid
flowchart TB
    subgraph "LangChain Application"
        A[User Input] --> B[Prompt Template]
        B --> C[LLM]
        C --> D{Agent Decision}
        D -->|Tool Call| E[Tool Executor]
        E --> F[Tool 1: Search]
        E --> G[Tool 2: Calculator]
        E --> H[Tool 3: Database]
        F --> D
        G --> D
        H --> D
        D -->|Final Answer| I[Output Parser]
        I --> J[Response]
    end

    style C fill:#0066FF,stroke:#3399FF,color:#fff
    style E fill:#22C55E,stroke:#16A34A,color:#fff
    style D fill:#F59E0B,stroke:#D97706,color:#fff
```

Without observability, you're flying blind. You can't see:
- Which tools are being called and why
- How much each LLM call costs
- Where bottlenecks occur in the chain
- Why the agent made certain decisions

## Quick Setup

Getting started takes just two lines of code:

```python
import agentops
agentops.init(api_key="your-api-key")

# Your existing LangChain code works unchanged!
from langchain.agents import create_openai_functions_agent, AgentExecutor
from langchain_openai import ChatOpenAI
from langchain.tools import tool

@tool
def search_web(query: str) -> str:
    """Search the web for information."""
    # Your search implementation
    return f"Results for: {query}"

llm = ChatOpenAI(model="gpt-4")
agent = create_openai_functions_agent(llm, [search_web], prompt)
executor = AgentExecutor(agent=agent, tools=[search_web])

# AgentOps automatically tracks everything!
result = executor.invoke({"input": "What's the weather in Tokyo?"})
```

That's it! AgentOps automatically instruments:
- All LLM calls with prompts and responses
- Tool invocations with inputs and outputs
- Agent reasoning steps
- Token usage and costs

## Deep Dive: What Gets Tracked

### LLM Calls

Every call to the LLM is captured with full context:

```mermaid
sequenceDiagram
    participant App as LangChain App
    participant AO as AgentOps
    participant LLM as OpenAI

    App->>AO: Start tracking
    App->>LLM: chat.completions.create()
    Note over AO: Captures: model, messages,<br/>temperature, tokens
    LLM-->>App: Response
    Note over AO: Captures: response content,<br/>finish reason, usage
    AO->>AO: Calculate cost
    App->>AO: End tracking
```

In the AgentOps dashboard, you see:

| Metric | Example Value |
|--------|---------------|
| Model | gpt-4-0125-preview |
| Input Tokens | 1,234 |
| Output Tokens | 567 |
| Latency | 2.3s |
| Cost | $0.0456 |
| Prompt | "You are a helpful assistant..." |
| Response | "Based on my search..." |

### Tool Executions

Tool calls are tracked with timing and results:

```python
from langchain.tools import tool
from agentops import ActionEvent

@tool
def database_query(query: str) -> str:
    """Execute a database query and return results."""
    # AgentOps automatically tracks this tool execution
    # But you can add custom events for more detail:

    agentops.record(ActionEvent(
        action_type="database_query",
        params={
            "query": query,
            "table": extract_table_name(query)
        }
    ))

    results = execute_query(query)

    agentops.record(ActionEvent(
        action_type="database_result",
        params={
            "row_count": len(results),
            "columns": list(results.columns)
        }
    ))

    return results.to_string()
```

### Agent Reasoning

See exactly how your agent thinks:

```mermaid
flowchart TD
    A["User: What's the capital of France<br/>and its population?"] --> B[Agent Reasoning]

    B --> C["Thought: I need to find two pieces<br/>of information"]
    C --> D["Action: search_web"]
    D --> E["Input: capital of France"]
    E --> F["Observation: Paris is the capital"]

    F --> G["Thought: Now I need the population"]
    G --> H["Action: search_web"]
    H --> I["Input: population of Paris"]
    I --> J["Observation: 2.1 million"]

    J --> K["Thought: I have both answers"]
    K --> L["Final Answer: Paris, 2.1 million"]

    style A fill:#0066FF,stroke:#3399FF,color:#fff
    style L fill:#22C55E,stroke:#16A34A,color:#fff
```

## Advanced Integration Patterns

### Custom Callbacks

For fine-grained control, use custom callbacks:

```python
from langchain.callbacks.base import BaseCallbackHandler
from agentops import ActionEvent

class AgentOpsCallback(BaseCallbackHandler):
    """Custom callback for detailed AgentOps integration."""

    def on_chain_start(self, serialized, inputs, **kwargs):
        agentops.record(ActionEvent(
            action_type="chain_start",
            params={
                "chain_type": serialized.get("name", "unknown"),
                "inputs": str(inputs)[:500]  # Truncate for storage
            }
        ))

    def on_chain_end(self, outputs, **kwargs):
        agentops.record(ActionEvent(
            action_type="chain_end",
            params={"outputs": str(outputs)[:500]}
        ))

    def on_agent_action(self, action, **kwargs):
        agentops.record(ActionEvent(
            action_type="agent_action",
            params={
                "tool": action.tool,
                "tool_input": str(action.tool_input)[:500],
                "log": action.log[:200]
            }
        ))

    def on_tool_error(self, error, **kwargs):
        agentops.record(ActionEvent(
            action_type="tool_error",
            params={
                "error_type": type(error).__name__,
                "error_message": str(error)
            }
        ))

# Use the callback
executor = AgentExecutor(
    agent=agent,
    tools=tools,
    callbacks=[AgentOpsCallback()]
)
```

### Tracking RAG Pipelines

For Retrieval-Augmented Generation:

```python
from langchain.vectorstores import Chroma
from langchain.embeddings import OpenAIEmbeddings
from langchain.chains import RetrievalQA

# Initialize with AgentOps tracking
agentops.init(api_key="your-api-key")

# Create your RAG pipeline
embeddings = OpenAIEmbeddings()
vectorstore = Chroma(embedding_function=embeddings)

# Track retrieval metrics
class TrackedRetriever:
    def __init__(self, retriever):
        self.retriever = retriever

    def get_relevant_documents(self, query: str):
        start_time = time.time()

        docs = self.retriever.get_relevant_documents(query)

        agentops.record(ActionEvent(
            action_type="retrieval",
            params={
                "query": query,
                "num_docs_retrieved": len(docs),
                "latency_ms": (time.time() - start_time) * 1000,
                "doc_sources": [doc.metadata.get("source") for doc in docs]
            }
        ))

        return docs

# Use in your chain
qa_chain = RetrievalQA.from_chain_type(
    llm=ChatOpenAI(),
    retriever=TrackedRetriever(vectorstore.as_retriever())
)
```

```mermaid
flowchart LR
    subgraph "RAG Pipeline with Observability"
        A[Query] --> B[Embedding]
        B --> C[Vector Search]
        C --> D[Retrieved Docs]
        D --> E[Context Assembly]
        E --> F[LLM]
        F --> G[Response]

        B -.->|Track| H[AgentOps]
        C -.->|Track| H
        F -.->|Track| H
    end

    style H fill:#0066FF,stroke:#3399FF,color:#fff
```

### Multi-Chain Workflows

Track complex workflows with multiple chains:

```python
from langchain.chains import SequentialChain

# Create multiple chains
research_chain = LLMChain(llm=llm, prompt=research_prompt, output_key="research")
analysis_chain = LLMChain(llm=llm, prompt=analysis_prompt, output_key="analysis")
summary_chain = LLMChain(llm=llm, prompt=summary_prompt, output_key="summary")

# Combine into sequential chain
full_pipeline = SequentialChain(
    chains=[research_chain, analysis_chain, summary_chain],
    input_variables=["topic"],
    output_variables=["research", "analysis", "summary"]
)

# Track with custom session tags
with agentops.start_session(tags=["multi-chain", "research-pipeline"]):
    result = full_pipeline.invoke({"topic": "AI in healthcare"})

    # Add session-level metrics
    agentops.record(ActionEvent(
        action_type="pipeline_complete",
        params={
            "topic": "AI in healthcare",
            "research_length": len(result["research"]),
            "analysis_length": len(result["analysis"]),
            "summary_length": len(result["summary"])
        }
    ))
```

## Debugging Common Issues

### Issue 1: Agent Loops

When your agent gets stuck in a loop:

```mermaid
flowchart LR
    A[Detect Loop] --> B{Loop Count > 3?}
    B -->|Yes| C[Alert in AgentOps]
    B -->|No| D[Continue]
    C --> E[Review in Dashboard]
    E --> F[Identify Pattern]
    F --> G[Fix Prompt/Tools]

    style C fill:#EF4444,stroke:#DC2626,color:#fff
```

AgentOps shows you:
- The exact sequence of tool calls
- What inputs triggered the loop
- How many iterations occurred

### Issue 2: High Latency

Identify bottlenecks in your chain:

```python
# AgentOps automatically tracks timing, but you can add custom spans
with agentops.start_span("custom_processing"):
    # Your slow operation
    processed_data = expensive_operation(data)

# In the dashboard, you'll see timing breakdown:
# - LLM calls: 2.5s
# - Tool executions: 1.2s
# - Custom processing: 0.8s
# - Other: 0.1s
```

### Issue 3: Unexpected Costs

Track costs in real-time:

```python
# Set up cost alerts
agentops.init(
    api_key="your-api-key",
    tags=["production"],
    # Get alerted if session cost exceeds $1
    max_session_cost=1.0
)
```

## Best Practices

### 1. Use Meaningful Tags

```python
agentops.init(api_key="your-api-key")

# Start sessions with descriptive tags
with agentops.start_session(tags=[
    "customer-support",
    "tier-enterprise",
    f"user-{user_id}",
    f"version-{app_version}"
]):
    result = agent.run(user_query)
```

### 2. Record Business Events

```python
# Track business-relevant events, not just technical ones
agentops.record(ActionEvent(
    action_type="customer_intent",
    params={
        "intent": "refund_request",
        "sentiment": "frustrated",
        "priority": "high"
    }
))
```

### 3. Set Up Alerts

Configure alerts for:
- Cost exceeding thresholds
- Error rate spikes
- Latency increases
- Agent loop detection

## Real-World Example

Here's a complete example of a production-ready LangChain agent with full observability:

```python
import agentops
from langchain.agents import create_openai_functions_agent, AgentExecutor
from langchain_openai import ChatOpenAI
from langchain.tools import tool
from langchain.prompts import ChatPromptTemplate, MessagesPlaceholder

# Initialize AgentOps
agentops.init(
    api_key="your-api-key",
    default_tags=["production", "customer-support"]
)

# Define tools with clear descriptions
@tool
def search_knowledge_base(query: str) -> str:
    """Search our knowledge base for relevant articles."""
    results = kb_client.search(query, limit=3)
    return "\n".join([r.content for r in results])

@tool
def get_customer_info(customer_id: str) -> str:
    """Get customer information including plan and history."""
    customer = db.get_customer(customer_id)
    return f"Name: {customer.name}, Plan: {customer.plan}, Since: {customer.created_at}"

@tool
def create_support_ticket(title: str, description: str, priority: str) -> str:
    """Create a support ticket for issues that need human attention."""
    ticket = ticketing.create(title=title, description=description, priority=priority)

    agentops.record(ActionEvent(
        action_type="ticket_created",
        params={"ticket_id": ticket.id, "priority": priority}
    ))

    return f"Ticket created: {ticket.id}"

# Create agent
tools = [search_knowledge_base, get_customer_info, create_support_ticket]
prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful customer support agent."),
    ("human", "{input}"),
    MessagesPlaceholder(variable_name="agent_scratchpad")
])

llm = ChatOpenAI(model="gpt-4", temperature=0)
agent = create_openai_functions_agent(llm, tools, prompt)
executor = AgentExecutor(agent=agent, tools=tools, verbose=True)

# Run with session tracking
def handle_customer_query(customer_id: str, query: str):
    with agentops.start_session(tags=[f"customer-{customer_id}"]):
        try:
            result = executor.invoke({
                "input": f"Customer ID: {customer_id}\nQuery: {query}"
            })

            agentops.record(ActionEvent(
                action_type="query_resolved",
                params={
                    "customer_id": customer_id,
                    "resolution_type": "automated"
                }
            ))

            agentops.end_session(end_state="Success")
            return result["output"]

        except Exception as e:
            agentops.end_session(end_state="Fail", end_state_reason=str(e))
            raise
```

---

*Ready to add observability to your LangChain agents? [Get started free](/docs/getting-started/quickstart) and see what your agents are really doing.*
