# Generative AI Fundamentals & Amazon Bedrock Platform

A comprehensive introduction to generative AI concepts and the Amazon Bedrock platform — the central service for the entire AIP-C01 exam.

---

## 1. Generative AI Core Concepts

### Foundation Models

A foundation model (FM) is a large AI model trained on broad data that can be adapted for various downstream tasks. Unlike traditional ML models built for a single purpose, FMs provide general capabilities (text generation, summarization, classification, code generation) that can be specialized through prompting, fine-tuning, or retrieval augmentation.

**Key model families on Bedrock:**

| Model Family | Provider | Strengths | Best For |
|-------------|----------|-----------|----------|
| Claude 3 (Haiku, Sonnet, Opus) | Anthropic | Strong reasoning, long context, safety | Complex reasoning, RAG, agents |
| Amazon Titan | AWS | Cost-effective, AWS-native integration | Embeddings, text generation, image |
| Llama 3 | Meta | Open-source, customizable | Self-hosted, fine-tuning |
| Mistral / Mixtral | Mistral AI | Fast inference, efficient | High-throughput, cost-sensitive |
| Cohere Command | Cohere | Enterprise-focused, RAG-optimized | Enterprise search, summarization |
| Jurassic-2 | AI21 Labs | Multilingual, instruction following | Content generation, translation |
| Stable Diffusion | Stability AI | Image generation | Creative content, prototyping |

### Key Generative AI Concepts

| Concept | Description |
|---------|-------------|
| **Tokenization** | Converting text into tokens (subwords). Determines cost, context window usage, and how models "see" text. |
| **Embeddings** | Dense vector representations of text capturing semantic meaning. Used for similarity search in RAG. |
| **Inference** | The process of a model generating output from a prompt. Includes single-turn and streaming inference. |
| **Context Window** | The maximum input length a model can process at once (e.g., 200K tokens for Claude 3). |
| **Temperature** | Controls randomness in generation. Low (0.0-0.3) = deterministic. High (0.7-1.0) = creative. |
| **Top-k / Top-p** | Sampling strategies that limit token selection to the k most likely or cumulative probability p. |
| **System Prompt** | An instruction that sets the model's behavior, role, and constraints for a conversation. |
| **Few-Shot Prompting** | Providing examples in the prompt to guide the model's output format and style. |
| **Chain-of-Thought** | Prompting the model to reason step-by-step before arriving at an answer. |
| **Hallucination** | When a model generates plausible-sounding but factually incorrect information. |

---

## 2. Amazon Bedrock Platform Overview

Amazon Bedrock is a fully managed service that provides access to foundation models, tools for building GenAI applications, and enterprise-grade security — all through a unified API.

### Bedrock Components

| Component | Description | Exam Importance |
|-----------|-------------|----------------|
| **Model Playgrounds** | Interactive console for testing models with different prompts and parameters | Low |
| **Model Access** | Enable/disable model families in your account and Regions | Medium |
| **Knowledge Bases** | Managed RAG: ingest documents, chunk, embed, store in vector DB, retrieve | **Critical** |
| **Agents** | Autonomous AI systems with reasoning, tool use, and knowledge retrieval | **Critical** |
| **Guardrails** | Safety controls: content filters, PII redaction, denied topics, grounding | **Critical** |
| **Prompt Management** | Version-controlled prompt templates with parameters | High |
| **Prompt Flows** | Visual builder for chaining prompts, models, and logic | High |
| **Model Evaluations** | Systematic assessment of model quality using automated and human metrics | Medium |
| **Model Invocation Logging** | Log all prompts and responses to S3/CloudWatch for audit | Medium |
| **Cross-Region Inference** | Access models across Regions for higher throughput and resilience | Medium |
| **Provisioned Throughput** | Reserve dedicated inference capacity for predictable workloads | High |
| **Data Automation** | Extract structured data from unstructured documents | Medium |
| **AgentCore** | Runtime and infrastructure for deploying agents at scale | Medium |

---

## 3. Bedrock API Fundamentals

### InvokeModel vs. Converse API

| Feature | InvokeModel | Converse API |
|---------|-------------|--------------|
| Model-specific | Yes — request/response format varies per model | No — unified format across all models |
| Recommended for | Model-specific features (e.g., image generation) | Text/chat applications with multiple models |
| Streaming | Supported via InvokeModelWithResponseStream | Supported via ConverseStream |
| Tool use | Model-specific format | Unified tool definition format |
| System prompts | Model-specific | Unified system prompt parameter |

### Python SDK Example (Converse API)

```python
import boto3

client = boto3.client("bedrock-runtime", region_name="us-east-1")

response = client.converse(
    modelId="anthropic.claude-3-sonnet-20240229-v1:0",
    system=[{"text": "You are a helpful assistant specialized in AWS services."}],
    messages=[
        {
            "role": "user",
            "content": [{"text": "Explain Amazon Bedrock Knowledge Bases."}]
        }
    ],
    inferenceConfig={
        "maxTokens": 1024,
        "temperature": 0.3,
        "topP": 0.9
    }
)

print(response["output"]["message"]["content"][0]["text"])
```

### Streaming Example

```python
response = client.converse_stream(
    modelId="anthropic.claude-3-haiku-20240307-v1:0",
    messages=[{"role": "user", "content": [{"text": "Write a poem about cloud computing."}]}]
)

stream = response["stream"]
for event in stream:
    if "contentBlockDelta" in event:
        print(event["contentBlockDelta"]["delta"]["text"], end="", flush=True)
```

---

## 4. Model Deployment Options

| Option | Use Case | Cost Model | Latency |
|--------|----------|------------|---------|
| **On-Demand** | Variable traffic, development, prototyping | Pay per token (input + output) | Standard |
| **Provisioned Throughput** | Predictable high-volume production workloads | Reserved capacity (hourly rate) | Lower, consistent |
| **Cross-Region Inference** | Need higher throughput or Region-level resilience | Same as on-demand, cross-Region | Variable |
| **SageMaker Endpoints** | Custom/fine-tuned models not available on Bedrock | Per instance-hour | Configurable |
| **Batch Inference** | Non-real-time bulk processing | Lower per-token cost | High (batch) |

---

## 5. Key Resources

### Official Documentation

| Resource | Link |
|----------|------|
| Amazon Bedrock User Guide | https://docs.aws.amazon.com/bedrock/latest/userguide/ |
| Bedrock API Reference | https://docs.aws.amazon.com/bedrock/latest/APIReference/ |
| Bedrock Converse API Guide | https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html |
| Supported Model Families | https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html |
| Bedrock Quotas | https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html |

### Courses

| Course | Platform | Duration | Cost |
|--------|----------|----------|------|
| Introduction to Amazon Bedrock | AWS Skill Builder | 1 hour | Free |
| Ultimate AWS Certified Generative AI Developer Professional | Udemy (Maarek) | 20+ hours | ~$15 |
| AWS Certified Generative AI Developer Professional (AIP-C01) | Udemy (Frank Kane) | 15+ hours | ~$15 |
| Amazon Bedrock Fundamentals | AWS Skill Builder | 2 hours | Free |

### Video Resources

| Video | Link |
|-------|------|
| AWS re:Invent - Amazon Bedrock Deep Dive | Search "Bedrock deep dive re:Invent" on YouTube |
| How to Study & Pass AIP-C01 | https://www.youtube.com/watch?v=Ckn5xwY0Zaw |
| The NEW AWS Certified Generative AI Developer Professional | https://www.youtube.com/watch?v=Pnjo3sfiY-c |

### GitHub Repositories

| Repository | Description |
|-----------|-------------|
| [aws-samples/amazon-bedrock-workshop](https://github.com/aws-samples/amazon-bedrock-workshop) | Official AWS Bedrock workshop with hands-on exercises |
| [aws-samples/build-scale-generative-ai-applications-with-amazon-bedrock-workshop](https://github.com/aws-samples/build-scale-generative-ai-applications-with-amazon-bedrock-workshop) | Building and scaling GenAI apps |
| [build-on-aws/gen-ai-workshop](https://github.com/build-on-aws/gen-ai-workshop) | PartyRock and Bedrock fundamentals |

---

## 6. Key Concepts Checklist

- [ ] Can explain what a foundation model is and name the major model families on Bedrock
- [ ] Can describe the difference between InvokeModel and Converse APIs
- [ ] Can write Python code to invoke a Bedrock model using boto3
- [ ] Can implement streaming responses from Bedrock
- [ ] Can explain on-demand vs. provisioned throughput vs. cross-Region inference
- [ ] Can list all major Bedrock components (Knowledge Bases, Agents, Guardrails, Prompt Flows, etc.)
- [ ] Can configure model access in the AWS Console for multiple model families
- [ ] Understand tokenization, embeddings, context windows, temperature, and top-p
