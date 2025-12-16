---
sidebar_position: 2
title: Architecture
description: Technical architecture of the AgentOps platform
---

# Architecture

![Architecture](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=300&fit=crop)

This document describes the technical architecture of AgentOps, including how the SDK works, data flow, and infrastructure components.

## System Overview

```mermaid
flowchart TB
    subgraph Client["Client Environment"]
        subgraph App["Your Application"]
            Agent[Agent Code] --> LLM[LLM Calls]
            LLM --> Tools[Tools/Functions]
        end

        subgraph SDK["AgentOps SDK"]
            Instrument[Instrumentation] --> Builder[Event Builder]
            Builder --> Queue[Queue Manager]
            Queue --> HTTP[HTTP Client]
        end

        App --> SDK
    end

    subgraph Cloud["AgentOps Cloud"]
        subgraph Gateway["API Gateway"]
            Auth[Auth] --> Rate[Rate Limiter]
            Rate --> Route[Router]
            Route --> LB[Load Balancer]
        end

        subgraph Pipeline["Processing Pipeline"]
            Ingest[Event Ingestion] --> Enrich[Data Enricher]
            Enrich --> Cost[Cost Calculator]
            Cost --> Analytics[Analytics Engine]
        end

        subgraph Storage["Data Storage"]
            SessionDB[(Sessions DB)]
            EventDB[(Events DB)]
            MetricsDB[(Metrics DB)]
        end

        subgraph Dashboard["Dashboard & API"]
            WebApp[Web App]
            REST[REST API]
            WS[WebSocket Server]
        end

        Gateway --> Pipeline
        Pipeline --> Storage
        Storage --> Dashboard
    end

    HTTP -->|HTTPS| Gateway

    style Agent fill:#0066FF,stroke:#3399FF,color:#fff
    style Analytics fill:#22C55E,stroke:#16A34A,color:#fff
    style WebApp fill:#8B5CF6,stroke:#7C3AED,color:#fff
```

## SDK Architecture

### Component Overview

```python
# Internal SDK structure (conceptual)

class AgentOps:
    """Main AgentOps SDK class"""

    def __init__(self):
        self.client = HTTPClient()        # HTTP communication
        self.queue = EventQueue()          # Event buffering
        self.instrumentor = Instrumentor() # Auto-instrumentation
        self.session_manager = SessionManager()
```

### Auto-Instrumentation

AgentOps uses monkey-patching to automatically instrument LLM provider libraries:

```mermaid
sequenceDiagram
    participant App as Your Application
    participant Wrapper as AgentOps Wrapper
    participant Original as Original LLM Client
    participant Queue as Event Queue

    App->>Wrapper: client.chat.completions.create(...)
    Note over Wrapper: 1. Capture start time
    Note over Wrapper: 2. Record request parameters
    Wrapper->>Original: Call original method
    Original-->>Wrapper: Response
    Note over Wrapper: 3. Capture response
    Note over Wrapper: 4. Calculate tokens/cost
    Wrapper->>Queue: Queue event (async)
    Wrapper-->>App: Return response
```

### Event Queue

Events are queued and sent in batches for efficiency:

```python
class EventQueue:
    """Manages event batching and transmission"""

    def __init__(self, max_size=100, max_wait_ms=5000):
        self.queue = []
        self.max_size = max_size
        self.max_wait_ms = max_wait_ms
        self.worker_thread = Thread(target=self._process_queue)

    def add(self, event):
        self.queue.append(event)
        if len(self.queue) >= self.max_size:
            self._flush()

    def _process_queue(self):
        while True:
            sleep(self.max_wait_ms / 1000)
            if self.queue:
                self._flush()

    def _flush(self):
        events = self.queue.copy()
        self.queue.clear()
        self._send_batch(events)
```

## Data Models

### Session Schema

```typescript
interface Session {
  id: string;                    // Unique session ID (UUID)
  project_id: string;            // Project identifier
  start_timestamp: string;       // ISO 8601 timestamp
  end_timestamp?: string;        // ISO 8601 timestamp
  end_state?: "Success" | "Fail" | "Indeterminate";
  end_state_reason?: string;
  tags: string[];
  host_env: {
    os: string;
    python_version: string;
    sdk_version: string;
  };
  config: Record<string, any>;
}
```

### Event Schema

```typescript
interface Event {
  id: string;                    // Unique event ID
  session_id: string;            // Parent session
  event_type: string;            // Type identifier
  timestamp: string;             // ISO 8601 timestamp
  params: Record<string, any>;   // Event-specific data
  result?: "success" | "fail" | "indeterminate";
}

interface LLMEvent extends Event {
  event_type: "llm";
  params: {
    provider: string;            // "openai", "anthropic", etc.
    model: string;               // "gpt-4", "claude-3", etc.
    prompt: Message[];           // Input messages
    completion: string;          // Output text
    prompt_tokens: number;
    completion_tokens: number;
    cost: number;
    latency_ms: number;
  };
}
```

### Agent Schema

```typescript
interface Agent {
  id: string;
  session_id: string;
  name: string;
  agent_class: string;
  created_at: string;
}
```

## Communication Protocol

### Event Submission

```http
POST /v1/events HTTP/1.1
Host: api.agentops.ai
Authorization: Bearer <api-key>
Content-Type: application/json

{
  "session_id": "sess_abc123",
  "events": [
    {
      "event_type": "llm",
      "timestamp": "2024-01-15T10:30:00Z",
      "params": {...}
    }
  ]
}
```

### Response Format

```json
{
  "status": "success",
  "processed": 5,
  "failed": 0,
  "errors": []
}
```

## Security Architecture

### Authentication Flow

```mermaid
sequenceDiagram
    participant SDK as Client SDK
    participant Gateway as API Gateway
    participant Auth as Auth Service

    SDK->>Gateway: Request + API Key Header
    Gateway->>Auth: Validate Key
    Auth-->>Gateway: Key Valid + Project ID
    Gateway-->>SDK: 200 OK

    Note over SDK,Auth: All subsequent requests use validated session
```

### Data Encryption

| Layer | Encryption |
|-------|------------|
| Transport | TLS 1.3 |
| Storage | AES-256 |
| API Keys | Hashed with bcrypt |

## Scalability

### Horizontal Scaling

```mermaid
flowchart TB
    LB[Load Balancer] --> API1[API Server 1]
    LB --> API2[API Server 2]
    LB --> API3[API Server 3]

    API1 --> MQ[(Message Queue)]
    API2 --> MQ
    API3 --> MQ

    MQ --> W1[Worker 1]
    MQ --> W2[Worker 2]
    MQ --> W3[Worker 3]

    W1 --> DB[(Database Cluster)]
    W2 --> DB
    W3 --> DB

    style LB fill:#0066FF,stroke:#3399FF,color:#fff
    style MQ fill:#F59E0B,stroke:#D97706,color:#fff
    style DB fill:#22C55E,stroke:#16A34A,color:#fff
```

### Data Partitioning

- Sessions partitioned by project ID
- Events partitioned by timestamp
- Metrics aggregated hourly/daily

## Performance Characteristics

### SDK Overhead

| Operation | Overhead |
|-----------|----------|
| Event recording | < 1ms |
| Queue flush | Async, non-blocking |
| Memory usage | < 10MB typical |

### API Latency

| Endpoint | P50 | P99 |
|----------|-----|-----|
| Event ingestion | 50ms | 200ms |
| Session query | 100ms | 500ms |
| Dashboard load | 200ms | 1s |

## Reliability

### Retry Logic

```python
class HTTPClient:
    def send(self, data, max_retries=3):
        for attempt in range(max_retries):
            try:
                response = self._post(data)
                if response.ok:
                    return response
            except Exception as e:
                if attempt == max_retries - 1:
                    raise
                sleep(2 ** attempt)  # Exponential backoff
```

### Failure Handling

- Events buffered locally on network failure
- Automatic retry with exponential backoff
- Dead letter queue for failed events
- Graceful degradation (agent continues working)

## Next Steps

- [Sessions](/docs/core-concepts/sessions) - Deep dive into session management
- [Events](/docs/core-concepts/events) - Understanding event types
- [Performance](/docs/advanced/performance) - Optimization tips
