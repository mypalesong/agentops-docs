---
sidebar_position: 2
title: Multi-Agent Systems
description: Monitor and debug complex multi-agent architectures
---

# Multi-Agent Systems

![Multi-Agent Systems](https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&h=300&fit=crop)

AgentOps excels at tracking complex multi-agent systems, providing visibility into agent interactions, delegation patterns, and collaborative workflows.

## Architecture Patterns

```mermaid
flowchart TB
    subgraph Patterns["Multi-Agent Architecture Patterns"]
        subgraph Coordinator["Coordinator Pattern"]
            C[Coordinator] --> W1[Worker 1]
            C --> W2[Worker 2]
            C --> W3[Worker 3]
        end

        subgraph Pipeline["Pipeline Pattern"]
            P1[Stage 1] --> P2[Stage 2]
            P2 --> P3[Stage 3]
        end

        subgraph Swarm["Swarm Pattern"]
            S1[Agent] <--> S2[Agent]
            S2 <--> S3[Agent]
            S3 <--> S1
        end
    end

    style C fill:#0066FF,stroke:#3399FF,color:#fff
    style P1 fill:#22C55E,stroke:#16A34A,color:#fff
    style S1 fill:#F59E0B,stroke:#D97706,color:#fff
```

### Coordinator Pattern

```python
from agentops import track_agent

@track_agent(name="Coordinator")
class CoordinatorAgent:
    def __init__(self):
        self.workers = []

    def add_worker(self, worker):
        self.workers.append(worker)

    def delegate(self, task):
        worker = self.select_worker(task)
        return worker.execute(task)

@track_agent(name="Worker")
class WorkerAgent:
    def execute(self, task):
        # Task execution tracked
        pass
```

### Pipeline Pattern

```python
@track_agent(name="Stage1")
class PreprocessingAgent:
    def process(self, data):
        return cleaned_data

@track_agent(name="Stage2")
class AnalysisAgent:
    def analyze(self, data):
        return analysis

@track_agent(name="Stage3")
class OutputAgent:
    def format(self, analysis):
        return formatted_output

# Pipeline execution - all stages tracked
def run_pipeline(data):
    stage1 = PreprocessingAgent()
    stage2 = AnalysisAgent()
    stage3 = OutputAgent()

    result = stage1.process(data)
    result = stage2.analyze(result)
    return stage3.format(result)
```

## Inter-Agent Communication

```python
def send_message(sender, receiver, message):
    agentops.record(Event(
        event_type="agent_message",
        params={
            "sender": sender.name,
            "receiver": receiver.name,
            "message_type": message.type
        }
    ))
    receiver.receive(message)
```

## Tracking Workflows

```python
workflow_id = str(uuid.uuid4())

agentops.record(Event(
    event_type="workflow_start",
    params={"workflow_id": workflow_id, "agents": ["A", "B", "C"]}
))

# Track each agent's contribution
for agent in agents:
    agentops.record(Event(
        event_type="agent_step",
        params={
            "workflow_id": workflow_id,
            "agent": agent.name,
            "action": agent.last_action
        }
    ))

agentops.record(Event(
    event_type="workflow_end",
    params={"workflow_id": workflow_id, "success": True}
))
```

## Best Practices

1. **Name agents clearly**: Use descriptive, unique names
2. **Track handoffs**: Log when work transfers between agents
3. **Correlate events**: Use workflow IDs to group related events
4. **Monitor bottlenecks**: Track which agents slow down pipelines

## Next Steps

- [CrewAI](/docs/integrations/crewai) - Multi-agent framework
- [AutoGen](/docs/integrations/autogen) - Microsoft multi-agent
- [Debugging](/docs/features/debugging) - Debug multi-agent issues
