---
sidebar_position: 6
title: Cost Tracking
description: Monitor and optimize your LLM API costs
---

# Cost Tracking

![Cost Tracking](https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&h=300&fit=crop)

AgentOps provides comprehensive cost tracking to help you monitor, analyze, and optimize your LLM API spending.

```mermaid
flowchart LR
    subgraph Tracking["Cost Tracking Flow"]
        A[LLM Call] --> B[Token Count]
        B --> C[Price Lookup]
        C --> D[Cost Calculation]
        D --> E[Aggregation]
    end

    subgraph Analytics["Cost Analytics"]
        E --> F[By Model]
        E --> G[By Session]
        E --> H[By Tag]
        E --> I[Over Time]
    end

    subgraph Actions["Actions"]
        F --> J[Alerts]
        G --> K[Budgets]
        H --> L[Reports]
        I --> M[Optimization]
    end

    style A fill:#0066FF,stroke:#3399FF,color:#fff
    style D fill:#22C55E,stroke:#16A34A,color:#fff
    style J fill:#EF4444,stroke:#DC2626,color:#fff
```

## Automatic Cost Calculation

AgentOps automatically calculates costs for all LLM calls based on current provider pricing:

```python
import agentops
from openai import OpenAI

agentops.init(api_key="your-api-key")
client = OpenAI()

# Cost is automatically calculated and tracked
response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Hello!"}]
)

# View in dashboard:
# - Model: gpt-4
# - Input tokens: 10
# - Output tokens: 25
# - Cost: $0.00125
```

## Cost Dashboard

### Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Cost Dashboard                                    [This Month ▾]       │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐   │
│  │  Total Cost  │ │   Sessions   │ │  Avg/Session │ │    Budget    │   │
│  │   $892.45    │ │    8,432     │ │    $0.106    │ │   75% used   │   │
│  │   +12.1%     │ │   +15.2%     │ │    -2.8%     │ │   $1,200     │   │
│  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘   │
│                                                                          │
│  Cost by Model                                                           │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │ gpt-4            $542.30  ████████████████████████████  61%       │ │
│  │ gpt-4-turbo      $215.80  ███████████                   24%       │ │
│  │ claude-3-opus    $98.45   █████                         11%       │ │
│  │ gpt-3.5-turbo    $35.90   ██                            4%        │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  Daily Cost Trend                                                        │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │  $50│              ▄▄                                              │ │
│  │     │         ▄▄  ████  ▄▄                                        │ │
│  │  $30│    ▄▄  ████████████████  ▄▄                                 │ │
│  │     │  ██████████████████████████████                             │ │
│  │  $10│████████████████████████████████████                         │ │
│  │   $0└─────────────────────────────────────                        │ │
│  │        1    5    10   15   20   25   30                           │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

## Pricing Models

### Supported Providers

AgentOps tracks costs for all major providers:

| Provider | Models | Pricing Updated |
|----------|--------|-----------------|
| OpenAI | GPT-4, GPT-3.5, etc. | Real-time |
| Anthropic | Claude 3, Claude 2 | Real-time |
| Google | Gemini Pro, etc. | Real-time |
| Mistral | All models | Real-time |
| Cohere | Command, Embed | Real-time |

### Pricing Calculation

```python
# Example pricing calculation
pricing = {
    "gpt-4": {
        "input": 0.03,   # per 1K tokens
        "output": 0.06   # per 1K tokens
    },
    "gpt-4-turbo": {
        "input": 0.01,
        "output": 0.03
    },
    "gpt-3.5-turbo": {
        "input": 0.0005,
        "output": 0.0015
    }
}

# Cost = (input_tokens * input_price + output_tokens * output_price) / 1000
# For gpt-4 with 1000 input and 500 output tokens:
# Cost = (1000 * 0.03 + 500 * 0.06) / 1000 = $0.06
```

## Budget Management

### Setting Budgets

```yaml
# Budget configuration in dashboard
budgets:
  - name: "Monthly Total"
    amount: 1200
    period: monthly
    alerts:
      - threshold: 75%
        channels: [email]
      - threshold: 90%
        channels: [email, slack]
      - threshold: 100%
        channels: [email, slack, pagerduty]

  - name: "Daily Limit"
    amount: 50
    period: daily
    action: warn  # or "pause"
```

### Budget Alerts

```python
# Programmatic budget monitoring
from agentops import Client

client = Client(api_key="your-api-key")

# Get current budget status
budget = client.get_budget_status()
print(f"Monthly budget: ${budget.limit}")
print(f"Current spend: ${budget.current}")
print(f"Remaining: ${budget.remaining}")
print(f"Percentage used: {budget.percentage_used}%")

# Set up alert webhook
client.set_budget_alert(
    threshold=0.9,  # 90%
    webhook_url="https://your-webhook.com/alerts"
)
```

## Cost Analytics

### By Model

```python
# Get cost breakdown by model
costs = client.get_cost_analytics(
    period="30d",
    group_by="model"
)

for model_cost in costs:
    print(f"{model_cost['model']}: ${model_cost['total']:.2f}")
    print(f"  Calls: {model_cost['call_count']}")
    print(f"  Avg cost/call: ${model_cost['avg_cost']:.4f}")
```

### By Session Tag

```python
# Cost by use case
costs = client.get_cost_analytics(
    period="30d",
    group_by="tag"
)

# Results:
# customer-support: $342.50
# data-analysis: $245.80
# content-generation: $198.45
# code-review: $105.70
```

### By Time Period

```python
# Daily cost trend
daily_costs = client.get_cost_analytics(
    period="30d",
    group_by="day"
)

for day in daily_costs:
    print(f"{day['date']}: ${day['cost']:.2f}")
```

## Cost Optimization

### Identify Expensive Sessions

```python
# Find most expensive sessions
expensive_sessions = client.get_sessions(
    sort_by="cost",
    order="desc",
    limit=10
)

for session in expensive_sessions:
    print(f"Session {session.session_id}: ${session.total_cost:.2f}")
    print(f"  Model: {session.primary_model}")
    print(f"  Tokens: {session.total_tokens}")
```

### Model Comparison

```python
# Compare model costs for similar tasks
comparison = client.compare_model_costs(
    sessions_filter={"tags": ["customer-support"]},
    models=["gpt-4", "gpt-4-turbo", "gpt-3.5-turbo"]
)

# Results:
# gpt-4: avg $0.15/session, 94% success
# gpt-4-turbo: avg $0.08/session, 93% success
# gpt-3.5-turbo: avg $0.02/session, 88% success
```

### Cost Reduction Strategies

#### 1. Use Appropriate Models

```python
# Route simple queries to cheaper models
def select_model(query_complexity):
    if query_complexity == "simple":
        return "gpt-3.5-turbo"  # $0.002/1K tokens
    elif query_complexity == "moderate":
        return "gpt-4-turbo"    # $0.02/1K tokens
    else:
        return "gpt-4"          # $0.06/1K tokens
```

#### 2. Optimize Prompts

```python
# Track prompt length vs cost
agentops.record(Event(
    event_type="prompt_optimization",
    params={
        "original_length": len(original_prompt),
        "optimized_length": len(optimized_prompt),
        "savings_percent": (1 - len(optimized_prompt)/len(original_prompt)) * 100
    }
))
```

#### 3. Implement Caching

```python
# Cache common responses
from functools import lru_cache

@lru_cache(maxsize=1000)
def get_cached_response(query_hash):
    # Check cache before calling LLM
    pass

# Track cache hit rates
agentops.record(Event(
    event_type="cache_stats",
    params={
        "hits": cache_hits,
        "misses": cache_misses,
        "savings": estimated_savings
    }
))
```

#### 4. Set Token Limits

```python
# Prevent runaway costs
response = client.chat.completions.create(
    model="gpt-4",
    messages=messages,
    max_tokens=500  # Limit output
)

# Track truncations
if response.choices[0].finish_reason == "length":
    agentops.record(Event(
        event_type="token_limit_hit",
        params={"max_tokens": 500}
    ))
```

## Cost Reporting

### Generate Reports

```python
# Generate cost report
report = client.generate_cost_report(
    period="monthly",
    format="pdf",
    include=[
        "summary",
        "by_model",
        "by_tag",
        "trends",
        "recommendations"
    ]
)

# Email report
report.send_to(["finance@company.com"])
```

### Scheduled Reports

```yaml
# Automated reporting
reports:
  - name: "Weekly Cost Summary"
    schedule: "0 9 * * MON"
    recipients: [team@company.com]
    content:
      - weekly_total
      - comparison_to_budget
      - top_cost_drivers
      - optimization_suggestions
```

## API Access

### Query Costs

```python
from agentops import Client

client = Client(api_key="your-api-key")

# Get total cost for period
total = client.get_total_cost(
    start_date="2024-01-01",
    end_date="2024-01-31"
)

# Get cost for specific sessions
session_costs = client.get_session_costs(
    session_ids=["sess_abc123", "sess_def456"]
)

# Get real-time cost
current_cost = client.get_current_cost(period="today")
```

### Cost Events

```python
# Custom cost tracking for non-LLM expenses
agentops.record(Event(
    event_type="external_cost",
    params={
        "service": "google-search-api",
        "cost": 0.005,
        "currency": "USD"
    }
))
```

## Best Practices

### 1. Set Realistic Budgets

```python
# Calculate budget based on expected usage
expected_sessions_per_day = 1000
avg_cost_per_session = 0.10
buffer = 1.2  # 20% buffer

daily_budget = expected_sessions_per_day * avg_cost_per_session * buffer
monthly_budget = daily_budget * 30
```

### 2. Monitor Cost Anomalies

```python
# Alert on unusual spending
client.set_anomaly_detection(
    metric="hourly_cost",
    sensitivity="medium",
    channels=["slack"]
)
```

### 3. Regular Cost Reviews

- **Daily**: Check for anomalies
- **Weekly**: Review trends and efficiency
- **Monthly**: Full cost analysis and optimization

### 4. Track ROI

```python
# Link costs to business value
agentops.record(Event(
    event_type="business_outcome",
    params={
        "session_id": session.session_id,
        "session_cost": session.total_cost,
        "value_generated": 50.00,  # e.g., ticket resolved
        "roi": (50.00 - session.total_cost) / session.total_cost
    }
))
```

## Next Steps

- [Analytics](/docs/features/analytics) - Deeper cost analysis
- [Monitoring](/docs/features/monitoring) - Real-time cost monitoring
- [Best Practices](/docs/guides/best-practices) - Cost optimization tips
