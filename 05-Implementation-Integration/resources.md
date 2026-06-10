# Implementation & Integration — Agentic AI, Deployment & Enterprise Patterns

**Exam Domain 2 — 26% of scored content**

This domain covers building production-grade GenAI applications: agentic AI systems, model deployment strategies, enterprise integration architectures, and FM API patterns.

---

## 1. Agentic AI Systems

### Bedrock Agents Architecture

A Bedrock Agent is an autonomous AI system that reasons, plans, and takes actions to complete user requests.

**Core Components:**

| Component | Description |
|-----------|-------------|
| **Instruction Prompt** | Defines the agent's role, capabilities, and behavioral rules |
| **Foundation Model** | The LLM powering the agent's reasoning |
| **Action Groups** | Define tools the agent can invoke (Lambda functions, API destinations) |
| **Knowledge Bases** | Connect agents to document retrieval for grounded answers |
| **Memory** | Conversation history and session state (DynamoDB) |
| **Tracing** | CloudWatch integration for inspecting reasoning chains |
| **Guardrails** | Safety controls applied to agent inputs and outputs |

### Agent Reasoning Patterns

| Pattern | Description | AWS Implementation |
|---------|-------------|-------------------|
| **ReAct** | Alternate between Reasoning and Acting | Bedrock Agent native reasoning |
| **Chain-of-Thought** | Think step-by-step before answering | Instruction prompt configuration |
| **Plan-and-Execute** | Create a plan, then execute each step | Step Functions orchestrating Bedrock invocations |
| **Reflexion** | Generate, evaluate, then refine output | Step Functions loop with evaluation Lambda |
| **Multi-Agent** | Specialized agents collaborate on tasks | Step Functions coordinating multiple agents |

### Action Groups Deep Dive

Action Groups define the tools an agent can use:

```python
# Action Group definition example (conceptual)
action_group = {
    "name": "inventory_lookup",
    "description": "Look up product inventory, pricing, and availability",
    "executor": {
        "lambda": "arn:aws:lambda:us-east-1:123456789:function:inventory-lookup"
    },
    "parameters": {
        "product_id": {"type": "string", "description": "The product identifier"},
        "warehouse": {"type": "string", "description": "Warehouse location code"}
    }
}
```

**Best Practices for Action Groups:**

- Keep tool descriptions specific — the LLM reads them to decide when to call
- Include parameter descriptions with expected formats
- Implement robust error handling in Lambda (return structured errors the LLM can interpret)
- Set timeout limits (Lambda 15-minute max, but prefer 30-second timeouts for agent tools)
- Limit total action groups to 5-10 per agent to avoid confusion

### Strands Agents SDK

The Strands Agents SDK provides a Python-native way to build agents:

| Feature | Description |
|---------|-------------|
| **Model Providers** | Use Bedrock, SageMaker, or custom model providers |
| **Tool Definitions** | Python decorators to define tools with type hints |
| **Multi-Agent** | Agent Squad for coordinating multiple specialized agents |
| **MCP Integration** | Built-in support for Model Context Protocol |
| **Middleware** | Hooks for logging, tracing, and guardrails |

### Model Context Protocol (MCP)

MCP is an open standard for connecting AI models to external tools and data:

| Deployment | When to Use | AWS Service |
|-----------|-------------|-------------|
| **Stateless MCP Server** | Simple tool integrations, no persistent state | AWS Lambda |
| **Complex MCP Server** | Long-running processes, persistent connections, GPU workloads | Amazon ECS on Fargate |
| **MCP Client** | Connecting Bedrock Agents to MCP-compatible tools | MCP client libraries (Python) |

### Safeguarded AI Workflows

| Safeguard | Implementation |
|-----------|---------------|
| **Stopping Conditions** | Step Functions check iteration count, cost, or time limits |
| **Timeout Mechanisms** | Lambda timeout + Step Functions timeout for overall workflow |
| **Circuit Breakers** | Step Functions track consecutive failures and switch to fallback |
| **Human-in-the-Loop** | Step Functions `Wait` state + approval Lambda for sensitive actions |
| **IAM Boundaries** | Restrict what resources the agent can access |
| **Rate Limiting** | API Gateway throttling on agent endpoints |
| **Output Validation** | Lambda post-processing to verify agent output before returning |

### Multi-Agent Patterns

```
User Request → [Supervisor Agent]
    │
    ├── [Research Agent] → Searches knowledge bases, gathers facts
    ├── [Analysis Agent] → Processes data, generates insights
    ├── [Writer Agent] → Composes final response
    └── [Review Agent] → Checks quality, flags issues
    │
    ▼
[Supervisor Agent] → Synthesizes results → Final Response
```

Implementation: Step Functions orchestrating multiple Bedrock Agent invocations with data passing between them.

---

## 2. Model Deployment Strategies

### Deployment Comparison

| Strategy | Use Case | Cost | Latency | Scalability |
|----------|----------|------|---------|-------------|
| **On-Demand (Bedrock)** | Variable traffic, development | Pay per token | Standard | Auto-scales |
| **Provisioned Throughput** | Predictable high-volume production | Reserved hourly rate | Lower, consistent | Fixed capacity |
| **Cross-Region Inference** | High throughput needs, resilience | Same as on-demand | Variable | Multi-Region |
| **SageMaker Endpoints** | Custom/fine-tuned models | Per instance-hour | Configurable | Auto-scaling |
| **Lambda + Bedrock** | Serverless, event-driven AI | Pay per invocation + token | Cold start possible | Auto-scales |
| **Batch Inference** | Non-real-time bulk processing | Lower per-token cost | High (hours) | Scheduled |

### Decision Framework

```
Is the workload real-time?
├── No → Batch Inference (lowest cost)
└── Yes → Is traffic predictable and high-volume?
    ├── Yes → Provisioned Throughput (consistent latency, reserved pricing)
    └── No → Is it a custom/fine-tuned model?
        ├── Yes → SageMaker Endpoint (with auto-scaling)
        └── No → On-Demand Bedrock (simplest, pay per token)
```

### Model Cascading

Route queries by complexity to optimize cost:

```
User Query → [Complexity Classifier (Haiku - fast/cheap)]
    ├── Simple → Haiku (low cost, fast response)
    ├── Medium → Sonnet (balanced cost/quality)
    └── Complex → Opus (highest quality, higher cost)
```

---

## 3. Enterprise Integration Architectures

### API Gateway Patterns for GenAI

| Pattern | Description | Configuration |
|---------|-------------|---------------|
| **Streaming REST** | Server-Sent Events for real-time token streaming | Integration response: streaming, chunked transfer |
| **WebSocket** | Bidirectional communication for chat interfaces | WebSocket API + Lambda connection management |
| **Rate Limiting** | Protect AI endpoints from abuse | Usage plans, API keys, throttling settings |
| **Request Transformation** | Normalize incoming requests before FM processing | Mapping templates, Lambda authorizers |
| **Caching** | Cache identical requests to reduce FM calls | API Gateway caching with TTL |

### Event-Driven AI Architectures

```
Event Sources                    Processing                    Output
─────────────                    ──────────                    ──────
S3 Upload ──→ EventBridge ──→ Lambda ──→ Bedrock ──→ S3 (summary)
DynamoDB Stream ──→ EventBridge ──→ Step Functions ──→ Bedrock Agent ──→ SNS
API Request ──→ API Gateway ──→ Lambda ──→ Bedrock ──→ WebSocket (stream)
Schedule ──→ EventBridge ──→ Step Functions ──→ Batch Bedrock ──→ S3
```

### CI/CD for GenAI Applications

| Stage | Service | Purpose |
|-------|---------|---------|
| Source | CodeCommit / GitHub | Code and prompt template versioning |
| Build | CodeBuild | Compile, lint, run unit tests |
| Test | CodeBuild + Lambda | Run prompt regression tests against golden dataset |
| Deploy | CodeDeploy / CloudFormation | Deploy Lambda, update Bedrock configs |
| Validate | Lambda + CloudWatch | Post-deployment smoke tests, quality checks |
| Rollback | CodePipeline | Automated rollback on quality gate failure |

### Cross-Environment Patterns

| Pattern | Service | Use Case |
|---------|---------|----------|
| On-premises AI | AWS Outposts | Run Bedrock-connected workloads in your data center |
| Edge AI | AWS Wavelength | Low-latency AI at the network edge (5G) |
| Hybrid routing | Direct Connect + PrivateLink | Secure connectivity between on-prem and Bedrock |

---

## 4. FM API Integration Patterns

### Streaming Implementation

```python
import boto3

client = boto3.client("bedrock-runtime")

# Streaming with ConverseStream API
response = client.converse_stream(
    modelId="anthropic.claude-3-sonnet-20240229-v1:0",
    messages=[{"role": "user", "content": [{"text": "Explain quantum computing."}]}]
)

for event in response["stream"]:
    if "contentBlockDelta" in event:
        chunk = event["contentBlockDelta"]["delta"]["text"]
        # Stream chunk to client via WebSocket or SSE
        yield chunk
```

### Resilience Patterns

| Pattern | Implementation |
|---------|---------------|
| **Exponential Backoff** | AWS SDK built-in retry with configurable max attempts |
| **Rate Limiting** | API Gateway throttling + SQS buffering for burst traffic |
| **Model Fallback** | Lambda catches ThrottlingException, retries with alternate model |
| **Circuit Breaker** | Step Functions track error rate, switch to fallback after threshold |
| **Dead Letter Queue** | SQS DLQ for failed inference requests, Lambda retries asynchronously |
| **X-Ray Tracing** | End-to-end visibility from API Gateway → Lambda → Bedrock |

### Intelligent Model Routing

```python
import boto3

def route_query(query, complexity_score):
    if complexity_score < 0.3:
        return "anthropic.claude-3-haiku-20240307-v1:0"  # Fast, cheap
    elif complexity_score < 0.7:
        return "anthropic.claude-3-sonnet-20240229-v1:0"  # Balanced
    else:
        return "anthropic.claude-3-opus-20240229-v1:0"  # Best quality
```

---

## 5. Application Integration Patterns

### Developer Productivity with Amazon Q Developer

| Feature | Description |
|---------|-------------|
| Code Suggestions | AI-powered autocomplete in IDE |
| Code Generation | Generate functions from natural language descriptions |
| Code Transformation | Upgrade Java versions, migrate frameworks |
| Security Scanning | Detect vulnerabilities in code |
| Troubleshooting | Explain errors and suggest fixes |

### AWS Amplify for AI UIs

- Declarative UI development for GenAI applications
- Built-in authentication with Cognito
- API integration with API Gateway and AppSync
- Real-time updates with subscriptions

### Amazon Bedrock Data Automation

- Extract structured data from unstructured documents
- Process invoices, contracts, forms automatically
- Output structured JSON for downstream processing
- Integrate with Step Functions for document processing pipelines

---

## 6. Key Resources

### AWS Documentation

| Resource | Link |
|----------|------|
| Bedrock Agents | https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html |
| Bedrock Action Groups | https://docs.aws.amazon.com/bedrock/latest/userguide/agents-action-groups.html |
| Strands Agents SDK | https://github.com/awslabs/strands-agents |
| MCP Specification | https://modelcontextprotocol.io/ |
| API Gateway Streaming | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-streaming.html |
| Step Functions + Bedrock | https://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrock.html |
| Amazon Q Developer | https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/ |
| AWS X-Ray | https://docs.aws.amazon.com/xray/latest/devguide/ |

### Workshops

| Resource | Description |
|----------|-------------|
| [Bedrock Agents Workshop](https://github.com/aws-samples/amazon-bedrock-workshop) | Build agents with action groups |
| AWS Skill Builder Advanced Plan | Agent and enterprise integration labs |

### Courses

| Course | Platform | Focus |
|--------|----------|-------|
| Stephane Maarek - Ultimate AIP-C01 | Udemy | Agents, deployment, integration sections |
| Frank Kane - AIP-C01 | Udemy | Implementation patterns |

---

## 7. Key Concepts Checklist

- [ ] Can build a Bedrock Agent with instruction prompt, action groups, and Knowledge Base
- [ ] Can explain ReAct, chain-of-thought, and plan-and-execute reasoning patterns
- [ ] Can implement a human-in-the-loop approval step using Step Functions
- [ ] Can design a multi-agent system using Step Functions orchestration
- [ ] Can explain when to use Strands Agents SDK vs. Bedrock native Agents
- [ ] Can choose the right deployment strategy (on-demand, provisioned, SageMaker)
- [ ] Can implement streaming responses through API Gateway
- [ ] Can design a model routing architecture based on query complexity
- [ ] Can set up a CI/CD pipeline for GenAI applications
- [ ] Can implement exponential backoff, circuit breakers, and fallback patterns
- [ ] Can explain MCP and deploy MCP servers on Lambda and ECS
- [ ] Can describe Amazon Q Developer capabilities and AWS Amplify for AI UIs
