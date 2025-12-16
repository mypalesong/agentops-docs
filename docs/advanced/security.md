---
sidebar_position: 5
title: Security
description: Security best practices for AgentOps
---

# Security

Best practices for securely using AgentOps in your applications.

## API Key Management

### Environment Variables

```bash
# Never hardcode API keys
export AGENTOPS_API_KEY="your-api-key"
```

```python
import os
import agentops

# Load from environment
agentops.init(api_key=os.getenv("AGENTOPS_API_KEY"))
```

### Secrets Management

```python
# Use secrets manager in production
from your_secrets_manager import get_secret

api_key = get_secret("agentops-api-key")
agentops.init(api_key=api_key)
```

## Data Privacy

### Avoid Logging Sensitive Data

```python
# Bad - logs PII
agentops.record(Event(
    event_type="user_login",
    params={
        "email": user.email,        # PII
        "password": password,       # Never!
        "ssn": user.ssn            # Never!
    }
))

# Good - no PII
agentops.record(Event(
    event_type="user_login",
    params={
        "user_id": user.id,        # ID only
        "method": "oauth",
        "success": True
    }
))
```

### Hash Sensitive Identifiers

```python
import hashlib

def hash_identifier(identifier):
    return hashlib.sha256(identifier.encode()).hexdigest()[:16]

agentops.record(Event(
    event_type="user_action",
    params={
        "user_hash": hash_identifier(user.email)
    }
))
```

### Opt Out of Environment Data

```python
agentops.init(
    api_key="your-api-key",
    env_data_opt_out=True  # Don't collect system info
)
```

## Network Security

### HTTPS Only

All AgentOps communication uses TLS encryption by default.

### Proxy Configuration

```python
import os

# Configure proxy for corporate environments
os.environ["HTTPS_PROXY"] = "https://proxy.company.com:8080"

agentops.init(api_key="your-api-key")
```

## Audit Logging

```python
# Log security-relevant events
agentops.record(Event(
    event_type="security_audit",
    params={
        "action": "permission_granted",
        "resource": "admin_panel",
        "actor_id": admin.id,
        "timestamp": datetime.utcnow().isoformat()
    }
))
```

## Best Practices

1. **Never log credentials**: Passwords, tokens, API keys
2. **Hash PII**: If you must track users, use hashed identifiers
3. **Use environment variables**: Keep secrets out of code
4. **Enable TLS**: Always use HTTPS (default)
5. **Review logged data**: Audit what's being sent to AgentOps

## Next Steps

- [Configuration](/docs/getting-started/configuration) - Security settings
- [Best Practices](/docs/guides/best-practices) - Production security
