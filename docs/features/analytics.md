---
sidebar_position: 3
title: Analytics
description: Analyze agent performance with built-in analytics
---

# Analytics

AgentOps provides powerful analytics to help you understand agent performance, identify trends, and make data-driven decisions.

## Analytics Dashboard

### Overview Metrics

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Analytics Dashboard                              [Last 7 Days ▾]       │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Key Metrics                                                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐       │
│  │   Sessions  │ │   LLM Calls │ │    Tokens   │ │    Cost     │       │
│  │    8,432    │ │   45,291    │ │  12.5M      │ │   $892.45   │       │
│  │   +15.2%    │ │   +22.8%    │ │  +18.4%     │ │   +12.1%    │       │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘       │
│                                                                          │
│  Session Volume                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │ 2000 │                              ████                            │ │
│  │      │                         ████████████                         │ │
│  │ 1000 │    ████████████████████████████████████████████             │ │
│  │      │████████████████████████████████████████████████████         │ │
│  │    0 └────────────────────────────────────────────────────────     │ │
│  │        Mon    Tue    Wed    Thu    Fri    Sat    Sun               │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

## Performance Analytics

### Latency Analysis

Track response times across your agents:

```
Latency Distribution (Last 24h)
┌────────────────────────────────────────────────────┐
│                                                    │
│  P50: 1.2s  ████████████████                      │
│  P75: 2.1s  ██████████████████████████            │
│  P90: 3.5s  ████████████████████████████████████  │
│  P99: 8.2s  █████████████████████████████████████ │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Latency by Model

| Model | P50 | P75 | P90 | P99 |
|-------|-----|-----|-----|-----|
| gpt-4 | 1.8s | 2.5s | 4.2s | 12s |
| gpt-3.5-turbo | 0.6s | 0.9s | 1.5s | 3.2s |
| claude-3-opus | 2.2s | 3.1s | 5.0s | 15s |
| claude-3-sonnet | 1.1s | 1.6s | 2.8s | 6.5s |

### Success Rate Trends

```python
# Query success rates programmatically
from agentops import Client

client = Client(api_key="your-api-key")

metrics = client.get_analytics(
    metric="success_rate",
    period="7d",
    group_by="day"
)

for day in metrics:
    print(f"{day['date']}: {day['success_rate']:.1f}%")
```

## Cost Analytics

### Cost Breakdown

```
Cost by Model (Last 30 Days)
┌──────────────────────────────────────────────────────────┐
│                                                          │
│  gpt-4           $542.30  ████████████████████████████  │
│  gpt-4-turbo     $215.80  ███████████                   │
│  claude-3-opus   $98.45   █████                         │
│  gpt-3.5-turbo   $35.90   ██                            │
│                                                          │
│  Total: $892.45                                          │
└──────────────────────────────────────────────────────────┘
```

### Cost Trends

Track spending over time:

```
Daily Cost (Last 14 Days)
┌────────────────────────────────────────────────────────┐
│  $60 │                                    ██           │
│      │                              ██    ██    ██     │
│  $40 │    ██    ██          ██    ██████████████████   │
│      │  ██████████████████████████████████████████     │
│  $20 │████████████████████████████████████████████     │
│      │                                                 │
│   $0 └─────────────────────────────────────────────    │
│        1  2  3  4  5  6  7  8  9  10 11 12 13 14      │
└────────────────────────────────────────────────────────┘
```

### Cost per Session

Analyze cost efficiency:

```python
# Get cost per session analytics
analytics = client.get_analytics(
    metric="cost_per_session",
    period="30d",
    group_by="tag"
)

# Results
# customer-support: $0.12/session
# data-analysis: $0.45/session
# content-generation: $0.28/session
```

## Token Analytics

### Token Usage

```
Token Usage by Type (Last 7 Days)
┌──────────────────────────────────────────────────────────┐
│                                                          │
│  Input Tokens   │  8.2M  ████████████████████████████   │
│  Output Tokens  │  4.3M  ███████████████                │
│                                                          │
│  Avg per Call: Input 180, Output 95                     │
└──────────────────────────────────────────────────────────┘
```

### Token Efficiency

Track token usage patterns:

| Metric | Value | Trend |
|--------|-------|-------|
| Avg Input Tokens | 180 | -5% |
| Avg Output Tokens | 95 | +2% |
| Max Tokens Hit | 3.2% | -1.5% |
| Truncated Responses | 0.8% | -0.3% |

## Agent Analytics

### Agent Performance Comparison

```
Agent Performance (Last 7 Days)
┌─────────────────────────────────────────────────────────────────────────┐
│ Agent            │ Sessions │ Success │ Avg Time │ Avg Cost │ Errors   │
├─────────────────────────────────────────────────────────────────────────┤
│ CustomerSupport  │   2,450  │  96.2%  │   3.2s   │  $0.15   │    92    │
│ DataAnalysis     │     890  │  94.8%  │   8.5s   │  $0.42   │    46    │
│ ContentWriter    │   1,230  │  98.1%  │   5.1s   │  $0.28   │    23    │
│ ResearchAgent    │     560  │  92.5%  │  12.3s   │  $0.65   │    42    │
└─────────────────────────────────────────────────────────────────────────┘
```

### Tool Usage Analytics

Track which tools are used most:

```python
tool_analytics = client.get_analytics(
    metric="tool_usage",
    period="7d"
)

# Results
# web_search: 12,450 calls, 98.2% success
# database_query: 8,920 calls, 99.1% success
# calculator: 3,210 calls, 99.9% success
# email_send: 1,890 calls, 97.5% success
```

## Custom Analytics

### Creating Custom Metrics

Define custom metrics based on your events:

```python
# Track custom conversion metric
agentops.record(Event(
    event_type="conversion",
    params={
        "type": "signup",
        "source": "chatbot",
        "value": 1
    }
))

# Query custom metrics
custom_metrics = client.get_analytics(
    event_type="conversion",
    period="30d",
    aggregation="sum",
    group_by="params.type"
)
```

### Funnel Analysis

Track user journeys through your agent:

```python
# Track funnel steps
funnel_events = [
    ("funnel_start", {"step": "greeting"}),
    ("funnel_step", {"step": "need_identification"}),
    ("funnel_step", {"step": "solution_offered"}),
    ("funnel_complete", {"step": "resolution"})
]

for event_type, params in funnel_events:
    agentops.record(Event(
        event_type=event_type,
        params={**params, "session_id": session.session_id}
    ))
```

## Analytics API

### Query Analytics

```python
from agentops import Client

client = Client(api_key="your-api-key")

# Get session analytics
session_analytics = client.get_analytics(
    metric="sessions",
    period="30d",
    group_by="day",
    filters={
        "tags": ["production"],
        "end_state": "Success"
    }
)

# Get LLM analytics
llm_analytics = client.get_analytics(
    metric="llm_calls",
    period="7d",
    group_by="model",
    filters={
        "min_cost": 0.01
    }
)

# Get cost analytics
cost_analytics = client.get_analytics(
    metric="cost",
    period="30d",
    group_by=["model", "tag"],
    aggregation="sum"
)
```

### Export Analytics

```python
# Export to CSV
analytics_data = client.export_analytics(
    metrics=["sessions", "cost", "tokens"],
    period="90d",
    format="csv"
)

with open("analytics_export.csv", "w") as f:
    f.write(analytics_data)

# Export to JSON
json_data = client.export_analytics(
    metrics=["sessions", "cost", "tokens"],
    period="90d",
    format="json"
)
```

## Alerts Based on Analytics

### Anomaly Detection

```yaml
# Alert on anomalies
alerts:
  - name: "Unusual Error Rate"
    type: anomaly
    metric: error_rate
    sensitivity: high
    channels: [slack]

  - name: "Cost Spike"
    type: threshold
    metric: hourly_cost
    threshold: ">$50"
    channels: [email, slack]
```

### Scheduled Reports

```yaml
# Weekly analytics report
reports:
  - name: "Weekly Performance"
    schedule: "0 9 * * MON"  # Every Monday at 9 AM
    metrics:
      - sessions
      - success_rate
      - avg_latency
      - total_cost
    compare_to: "previous_week"
    recipients: [team@company.com]
```

## Best Practices

### 1. Set Up Key Dashboards

Create focused dashboards for different stakeholders:

- **Engineering**: Error rates, latency, system health
- **Product**: Usage patterns, feature adoption
- **Finance**: Cost tracking, budget utilization

### 2. Track Business Metrics

```python
# Link technical metrics to business outcomes
agentops.record(Event(
    event_type="business_metric",
    params={
        "metric": "customer_satisfaction",
        "score": 4.5,
        "session_id": session.session_id
    }
))
```

### 3. Regular Review Cadence

- **Daily**: Check error rates and anomalies
- **Weekly**: Review performance trends
- **Monthly**: Analyze cost efficiency and ROI

### 4. Use Cohort Analysis

Compare performance across different user segments:

```python
# Tag sessions by cohort
session = agentops.start_session(tags=[
    f"cohort:{user.signup_month}",
    f"plan:{user.subscription_tier}",
    f"region:{user.region}"
])
```

## Next Steps

- [Cost Tracking](/docs/features/cost-tracking) - Detailed cost management
- [Monitoring](/docs/features/monitoring) - Real-time monitoring
- [Debugging](/docs/features/debugging) - Use analytics for debugging
