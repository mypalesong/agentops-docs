---
sidebar_position: 3
title: Migration Guide
description: Migrate to AgentOps from other solutions
---

# Migration Guide

Guide for migrating to AgentOps from other observability solutions.

## From No Observability

### Step 1: Install

```bash
pip install agentops
```

### Step 2: Add Two Lines

```python
import agentops
agentops.init(api_key="your-api-key")

# Your existing code works unchanged
```

### Step 3: View Dashboard

Visit [app.agentops.ai](https://app.agentops.ai) to see your sessions.

## From LangSmith

```python
# Before (LangSmith)
from langsmith import Client
client = Client()

# After (AgentOps)
import agentops
agentops.init(api_key="your-api-key")
# LangChain calls automatically tracked
```

## From Custom Logging

```python
# Before (custom logging)
logger.info(f"LLM call: {prompt}")
response = llm.call(prompt)
logger.info(f"Response: {response}")

# After (AgentOps)
import agentops
agentops.init(api_key="your-api-key")
response = llm.call(prompt)  # Automatically tracked
```

## Version Migration

### Upgrading AgentOps

```bash
pip install --upgrade agentops
```

### Breaking Changes

Check the [GitHub releases](https://github.com/AgentOps-AI/agentops/releases) for breaking changes between versions.

## Best Practices

1. **Test in staging first**: Verify tracking works
2. **Remove old logging**: Avoid duplicate tracking
3. **Update tags**: Use new tagging conventions
4. **Review dashboards**: Set up new views

## Next Steps

- [Quickstart](/docs/getting-started/quickstart) - Get started
- [Configuration](/docs/getting-started/configuration) - Configure options
