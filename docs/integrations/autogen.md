---
sidebar_position: 6
title: AutoGen
description: Track Microsoft AutoGen multi-agent conversations
---

# AutoGen Integration

AgentOps integrates with Microsoft's AutoGen framework, providing full visibility into multi-agent conversations and workflows.

## Quick Start

```python
import agentops
from autogen import AssistantAgent, UserProxyAgent

# Initialize AgentOps
agentops.init(api_key="your-agentops-api-key")

# Configure LLM
config_list = [{"model": "gpt-4", "api_key": "your-openai-key"}]

# Create agents
assistant = AssistantAgent(
    name="assistant",
    llm_config={"config_list": config_list}
)

user_proxy = UserProxyAgent(
    name="user_proxy",
    human_input_mode="NEVER",
    code_execution_config={"work_dir": "coding"}
)

# Start conversation - all messages tracked
user_proxy.initiate_chat(
    assistant,
    message="Write a Python function to calculate fibonacci numbers"
)

agentops.end_session(end_state="Success")
```

## Supported Features

| Feature | Tracking |
|---------|----------|
| Two-agent chat | Full |
| Group chat | Full |
| Code execution | Full |
| Function calling | Full |
| Nested chats | Full |

## Agent Types

### AssistantAgent

```python
assistant = AssistantAgent(
    name="assistant",
    system_message="You are a helpful AI assistant.",
    llm_config={"config_list": config_list}
)
```

### UserProxyAgent

```python
user_proxy = UserProxyAgent(
    name="user",
    human_input_mode="TERMINATE",
    max_consecutive_auto_reply=10,
    code_execution_config={"work_dir": "workspace"}
)
```

## Group Chat

```python
from autogen import GroupChat, GroupChatManager

# Create multiple agents
coder = AssistantAgent(name="coder", llm_config=llm_config)
reviewer = AssistantAgent(name="reviewer", llm_config=llm_config)
user = UserProxyAgent(name="user", human_input_mode="NEVER")

# Create group chat
groupchat = GroupChat(
    agents=[user, coder, reviewer],
    messages=[],
    max_round=12
)

manager = GroupChatManager(groupchat=groupchat, llm_config=llm_config)

# Start group conversation - all tracked
user.initiate_chat(manager, message="Build a web scraper")
```

## Best Practices

### 1. Tag Sessions

```python
session = agentops.start_session(tags=[
    "autogen",
    "code-generation",
    "production"
])
```

### 2. Handle Termination

```python
user_proxy = UserProxyAgent(
    name="user",
    is_termination_msg=lambda x: "TERMINATE" in x.get("content", "")
)
```

## Next Steps

- [LlamaIndex](/docs/integrations/llama-index) - Query engine integration
- [Multi-Agent](/docs/advanced/multi-agent) - Advanced patterns
