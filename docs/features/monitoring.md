---
sidebar_position: 1
title: Monitoring
description: Real-time monitoring and dashboards for your AI agents
---

# Monitoring

![Monitoring Dashboard](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=300&fit=crop)

AgentOps provides comprehensive real-time monitoring capabilities to help you understand how your AI agents perform in production.

## Dashboard Overview

```mermaid
flowchart TB
    subgraph Dashboard["AgentOps Dashboard"]
        subgraph Metrics["Key Metrics"]
            Sessions[Total Sessions<br/>1,247]
            Success[Success Rate<br/>94.2%]
            Cost[Total Cost<br/>$127.45]
        end

        subgraph Charts["Visualizations"]
            Activity[Session Activity]
            Timeline[Event Timeline]
            CostChart[Cost Breakdown]
        end

        subgraph Details["Session Details"]
            List[Session List]
            Events[Event Stream]
            Trace[Request Trace]
        end
    end

    Metrics --> Charts
    Charts --> Details

    style Sessions fill:#0066FF,stroke:#3399FF,color:#fff
    style Success fill:#22C55E,stroke:#16A34A,color:#fff
    style Cost fill:#F59E0B,stroke:#D97706,color:#fff
```

The AgentOps dashboard is your central hub for monitoring agent activity.

## Key Metrics

### Session Metrics

| Metric | Description |
|--------|-------------|
| **Total Sessions** | Number of sessions in time period |
| **Success Rate** | Percentage of successful sessions |
| **Avg Duration** | Average session duration |
| **Active Sessions** | Currently running sessions |

### LLM Metrics

| Metric | Description |
|--------|-------------|
| **Total Calls** | Number of LLM API calls |
| **Token Usage** | Input/output tokens consumed |
| **Avg Latency** | Average response time |
| **Error Rate** | Failed API calls percentage |

### Cost Metrics

| Metric | Description |
|--------|-------------|
| **Total Cost** | Total spending in period |
| **Cost per Session** | Average cost per session |
| **Cost by Model** | Breakdown by model |
| **Cost Trend** | Spending over time |

## Real-time Monitoring

### Live Session View

Watch sessions as they execute:

```python
import agentops

# Start a session with live tracking
session = agentops.start_session(tags=["live-demo"])

# Events appear in real-time on dashboard
for step in workflow:
    result = process_step(step)
    agentops.record(Event(
        event_type="workflow_step",
        params={"step": step.name, "status": "completed"}
    ))
```

### Streaming Events

Events stream to the dashboard as they occur:

1. **LLM calls** - See requests and responses live
2. **Tool usage** - Watch tools being invoked
3. **Custom events** - Your logged events appear instantly
4. **Errors** - Immediate visibility into failures

## Filtering and Search

### By Tags

Filter sessions by tags:

```
# Dashboard filter examples
tag:production
tag:gpt-4 AND tag:customer-support
tag:v2.0 NOT tag:test
```

### By Time Range

- Last hour
- Last 24 hours
- Last 7 days
- Custom range

### By Status

- All sessions
- Success only
- Failed only
- Running

### By Cost

```
# Filter by cost
cost:>1.00
cost:<0.10
cost:0.10-1.00
```

## Session Details View

Click on any session to see detailed information:

### Timeline View

```
┌─────────────────────────────────────────────────────────────────┐
│ Session: sess_abc123                                             │
│ Started: 2024-01-15 10:30:00 UTC                                │
│ Duration: 4.2 seconds                                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│ 10:30:00.000 │ ● Session Started                                │
│              │   Tags: [production, customer-support]           │
│              │                                                   │
│ 10:30:00.150 │ ▶ LLM Call (gpt-4)                               │
│              │   Tokens: 150 → 200                              │
│              │   Cost: $0.0525                                  │
│              │   Latency: 1.2s                                  │
│              │                                                   │
│ 10:30:01.400 │ ⚙ Tool: web_search                               │
│              │   Query: "customer refund policy"                │
│              │   Results: 5                                     │
│              │   Latency: 450ms                                 │
│              │                                                   │
│ 10:30:01.900 │ ▶ LLM Call (gpt-4)                               │
│              │   Tokens: 500 → 150                              │
│              │   Cost: $0.0975                                  │
│              │   Latency: 800ms                                 │
│              │                                                   │
│ 10:30:02.800 │ ✓ Session Ended                                  │
│              │   State: Success                                  │
│              │   Total Cost: $0.15                              │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### LLM Call Details

Expand any LLM call to see:

- Full prompt/messages
- Complete response
- Token breakdown
- Model parameters
- Timing details

### Metadata

View session configuration and environment:

```json
{
  "config": {
    "user_id": "user-123",
    "environment": "production"
  },
  "host_env": {
    "os": "Linux",
    "python_version": "3.11.0",
    "sdk_version": "0.3.0"
  }
}
```

## Alerts and Notifications

### Setting Up Alerts

Configure alerts for important events:

```yaml
# Alert configuration example
alerts:
  - name: High Error Rate
    condition: error_rate > 10%
    window: 5 minutes
    channels: [slack, email]

  - name: Cost Spike
    condition: cost > $10/hour
    channels: [slack]

  - name: Session Failure
    condition: end_state == "Fail"
    tags: [production]
    channels: [pagerduty]
```

### Alert Types

| Type | Description |
|------|-------------|
| **Error Rate** | Triggered when errors exceed threshold |
| **Cost Threshold** | Alerts on spending limits |
| **Latency** | Slow response warnings |
| **Session State** | Failures in specific sessions |

## Dashboard Customization

### Custom Views

Create custom dashboard views:

1. **Development View** - Focus on debugging info
2. **Production View** - Key health metrics
3. **Cost View** - Spending analysis
4. **Performance View** - Latency and throughput

### Widgets

Add widgets to your dashboard:

- Session count chart
- Cost breakdown pie chart
- Latency histogram
- Error rate over time
- Top models by usage
- Agent activity timeline

## API Access

Access monitoring data programmatically:

```python
from agentops import Client

client = Client(api_key="your-api-key")

# Get sessions
sessions = client.get_sessions(
    start_time="2024-01-01",
    end_time="2024-01-15",
    tags=["production"],
    limit=100
)

# Get session details
session = client.get_session("sess_abc123")
print(session.events)
print(session.metrics)

# Get aggregate metrics
metrics = client.get_metrics(
    period="24h",
    group_by="model"
)
```

## Best Practices

### 1. Use Meaningful Tags

```python
# Good - enables useful filtering
session = agentops.start_session(tags=[
    "production",
    "customer-support",
    "v2.3.1",
    f"user-{user.tier}"
])
```

### 2. Monitor Key Metrics

Set up alerts for:
- Error rate > 5%
- Avg latency > 5s
- Daily cost > budget
- Session failures in production

### 3. Regular Reviews

- Daily: Check error rate and failures
- Weekly: Review cost trends
- Monthly: Analyze usage patterns

### 4. Set Up Dashboards by Team

- Engineering: Errors, latency, debugging
- Product: Usage, features, user flows
- Finance: Costs, budgets, forecasting

## Next Steps

- [Analytics](/docs/features/analytics) - Deep dive into analytics
- [Debugging](/docs/features/debugging) - Debug agent issues
- [Cost Tracking](/docs/features/cost-tracking) - Manage costs
