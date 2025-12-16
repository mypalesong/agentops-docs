---
sidebar_position: 2
title: Troubleshooting
description: Solutions to common AgentOps issues
---

# Troubleshooting

Solutions to common issues when using AgentOps.

## Sessions Not Recording

### Events Not Appearing

```python
# Ensure AgentOps is initialized before making calls
import agentops
from openai import OpenAI

agentops.init(api_key="your-api-key")  # Initialize first!

client = OpenAI()  # Then create clients
response = client.chat.completions.create(...)
```

### Session Not Ending

```python
# Always end sessions
agentops.end_session(end_state="Success")

# Or use try/finally
try:
    # Your code
    agentops.end_session(end_state="Success")
finally:
    if session.is_running:
        agentops.end_session(end_state="Indeterminate")
```

## API Key Issues

### Invalid API Key

```python
# Check your API key is set correctly
import os
print(os.getenv("AGENTOPS_API_KEY"))

# Ensure no extra whitespace
api_key = os.getenv("AGENTOPS_API_KEY").strip()
```

### Key Not Found

```bash
# Set the environment variable
export AGENTOPS_API_KEY="your-api-key"

# Or use .env file
echo "AGENTOPS_API_KEY=your-api-key" >> .env
```

## Network Issues

### Connection Errors

```python
# Check network/proxy settings
import os
os.environ["HTTPS_PROXY"] = "http://proxy:8080"

# Increase timeout
agentops.init(
    api_key="your-api-key",
    max_wait_time=30000  # 30 seconds
)
```

### SSL Errors

```bash
# Update certificates
pip install --upgrade certifi

# macOS
/Applications/Python\ 3.x/Install\ Certificates.command
```

## Auto-Instrumentation Issues

### Provider Not Tracked

```python
# Ensure init is called before importing providers
import agentops
agentops.init(api_key="your-api-key")

# Now import and use providers
from openai import OpenAI
client = OpenAI()
```

### Streaming Not Complete

```python
# Consume the entire stream
stream = client.chat.completions.create(..., stream=True)
for chunk in stream:
    print(chunk.choices[0].delta.content or "", end="")
# Event recorded after stream completes
```

## Debug Mode

```python
import logging
logging.basicConfig(level=logging.DEBUG)
logging.getLogger("agentops").setLevel(logging.DEBUG)

agentops.init(api_key="your-api-key")
```

## Getting Help

- Check [documentation](/docs/getting-started/introduction)
- Join [Discord](https://discord.gg/agentops)
- Open [GitHub issue](https://github.com/AgentOps-AI/agentops/issues)

## Next Steps

- [Configuration](/docs/getting-started/configuration) - Config options
- [Best Practices](/docs/guides/best-practices) - Usage guidelines
