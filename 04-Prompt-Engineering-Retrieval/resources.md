# Prompt Engineering & Advanced Retrieval on AWS

A focused resource guide for prompt engineering strategies and advanced retrieval mechanisms as implemented on AWS Bedrock — spanning Domain 1 tasks 1.5 and 1.6.

---

## 1. Prompt Engineering Fundamentals

### Prompt Structure Best Practices

A well-structured prompt for production use:

```
[SYSTEM PROMPT]
You are an AI assistant for {company_name}'s internal knowledge base.
Your role: Answer employee questions accurately using only the provided context.
Rules:
- If the answer is not in the context, say "I don't have enough information."
- Always cite the source document.
- Keep responses under 200 words unless asked for detail.

[CONTEXT (from RAG retrieval)]
{retrieved_documents}

[USER QUERY]
{user_question}

[OUTPUT FORMAT]
Provide the answer in the following JSON format:
{
  "answer": "your response here",
  "sources": ["document_id_1", "document_id_2"],
  "confidence": "high|medium|low"
}
```

### Prompt Engineering Techniques

| Technique | Description | When to Use |
|-----------|-------------|-------------|
| **Zero-shot** | Direct instruction without examples | Simple, well-defined tasks |
| **Few-shot** | Provide 2-5 examples of desired input/output | When output format is critical |
| **Chain-of-Thought (CoT)** | "Think step by step before answering" | Complex reasoning, math, logic |
| **Tree-of-Thought** | Explore multiple reasoning paths, then select best | Very complex problems with multiple approaches |
| **ReAct** | Alternate between reasoning and action (tool use) | Agent workflows requiring external data |
| **Self-consistency** | Generate multiple responses, pick most common | Improve reliability of complex answers |
| **Structured Output** | Specify JSON/XML schema for responses | When downstream code needs to parse output |

### Prompt Parameters Guide

| Parameter | Effect | Recommended Range |
|-----------|--------|-------------------|
| **Temperature** | Controls randomness | 0.0-0.3 for factual tasks, 0.5-0.7 for creative |
| **Top-P (nucleus)** | Limits token selection to cumulative probability | 0.9 (default), lower for more deterministic |
| **Top-K** | Limits to K most likely tokens | Model-dependent |
| **Max Tokens** | Maximum output length | Set based on expected response size + buffer |
| **Stop Sequences** | Strings that halt generation | Use to prevent runaway generation |

---

## 2. Bedrock Prompt Management

### Creating Prompt Templates

Prompt Management in Bedrock allows you to create, version, and share prompt templates:

**Key Features:**

- **Parameterized Variables**: Use `{variable_name}` syntax for dynamic content
- **Versioning**: Each edit creates a new version; rollback to any previous version
- **Sharing**: Share prompts across accounts and applications
- **Testing**: Test prompts with different variable values directly in the console
- **Model Association**: Associate a prompt with specific model IDs

### Prompt Governance Best Practices

| Practice | Implementation |
|----------|---------------|
| Central template repository | Bedrock Prompt Management + S3 for backup |
| Access control | IAM policies restricting who can create/modify prompts |
| Audit trail | CloudTrail logs for prompt creation/modification |
| Quality testing | Lambda functions that run regression tests on prompt changes |
| Usage monitoring | CloudWatch metrics for prompt invocation counts and quality |
| Change management | Version control with approval workflows before deploying new versions |

---

## 3. Bedrock Prompt Flows

Prompt Flows provide a visual, low-code builder for chaining multiple AI operations.

### Flow Components

| Component | Description |
|-----------|-------------|
| **Input Node** | Receives user input or external data |
| **Prompt Node** | Invokes an FM with a configured prompt template |
| **Knowledge Base Node** | Retrieves context from a Bedrock Knowledge Base |
| **Condition Node** | Branching logic based on model output or input classification |
| **Lambda Node** | Execute custom code for data transformation |
| **Output Node** | Returns the final result |

### Common Flow Patterns

**Pattern 1: RAG with Classification**

```
Input → [Classify Intent (Haiku)] → Condition
    ├── "factual" → [Knowledge Base Retrieve] → [Generate Answer (Sonnet)] → Output
    ├── "creative" → [Direct Generate (Sonnet)] → Output
    └── "off-topic" → [Polite Refusal Template] → Output
```

**Pattern 2: Multi-Step Document Processing**

```
Input (Document) → [Extract Key Points (Haiku)] → [Generate Summary (Sonnet)]
    → [Generate Action Items (Sonnet)] → [Combine & Format (Haiku)] → Output
```

**Pattern 3: Quality Gate**

```
Input → [Generate Response (Sonnet)] → [Evaluate Quality (Haiku)]
    ├── Score >= 0.8 → Output
    └── Score < 0.8 → [Regenerate with Modified Prompt] → Output
```

---

## 4. Advanced Retrieval Techniques

### Hybrid Search on OpenSearch

Combining keyword (BM25) search with vector similarity search:

```json
{
  "query": {
    "hybrid": {
      "queries": [
        {
          "match": {
            "text": {
              "query": "how to deploy a Bedrock agent"
            }
          }
        },
        {
          "knn": {
            "embedding": {
              "vector": [0.1, 0.2, ...],
              "k": 10
            }
          }
        }
      ]
    }
  }
}
```

**When to use hybrid search:**

- Product codes, names, or technical terms that exact matching finds better
- Documents where keyword overlap is a strong relevance signal
- Mixed-language content where embeddings may be weaker

### Reranking with Bedrock

After initial retrieval, use a reranker model to reorder results by relevance:

| Step | Description |
|------|-------------|
| 1. Retrieve | Get top-50 results from vector search |
| 2. Rerank | Pass query + 50 results to reranker model |
| 3. Select | Take top-5 reranked results as context |

Reranking significantly improves precision at a small latency cost.

### Query Transformation Pipeline

```
User Query: "How do I set up monitoring for my GenAI app on AWS?"
    │
    ├── Multi-Query Expansion (LLM generates 3 variations):
    │   1. "AWS CloudWatch monitoring for generative AI applications"
    │   2. "Observability setup for LLM workloads on Amazon Bedrock"
    │   3. "GenAI application metrics and dashboards AWS"
    │
    ├── Each query → Vector Search → Results
    │
    └── Merge + Deduplicate + Rerank → Final Context
```

### Query Decomposition

For complex multi-part questions, break into sub-queries:

```
Complex Question: "Compare the cost and performance of Claude 3 Sonnet vs. Haiku
for RAG applications, and recommend a deployment strategy."

Decomposed Sub-Queries:
1. "Claude 3 Sonnet pricing and token costs on Bedrock"
2. "Claude 3 Haiku pricing and token costs on Bedrock"
3. "Claude 3 Sonnet vs Haiku benchmark performance comparison"
4. "Best deployment strategies for RAG applications on AWS"
```

Each sub-query retrieves from different sources, then results are synthesized.

---

## 5. Function Calling & Tool Use

### Tool Definition Best Practices

- Keep tool descriptions clear and specific — the LLM reads them to decide when to call
- Include parameter descriptions with expected formats and examples
- Limit the number of tools (5-10 per agent) to avoid confusion
- Use `required` fields to enforce critical parameters
- Include error handling instructions in the tool description

### Tool Execution Flow

```
User asks: "What's our Q2 revenue?"
    │
    ▼
LLM decides to call tool: get_financial_data(quarter="Q2", metric="revenue")
    │
    ▼
Application executes Lambda function → returns: {"revenue": "$4.2M", "growth": "12%"}
    │
    ▼
LLM receives tool result → generates natural language answer
    │
    ▼
Response: "Our Q2 revenue was $4.2M, representing 12% growth."
```

---

## 6. Key Resources

### AWS Documentation

| Resource | Link |
|----------|------|
| Bedrock Prompt Management | https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html |
| Bedrock Prompt Flows | https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-flows.html |
| Bedrock Converse API (Tool Use) | https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html |
| Bedrock Guardrails (for prompt safety) | https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html |

### Articles & Guides

| Resource | Description |
|----------|-------------|
| [Anthropic Prompt Engineering Guide](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering) | Detailed prompting guidance (applicable to Claude on Bedrock) |
| [AWS Blog - Advanced RAG Patterns](https://aws.amazon.com/blogs/machine-learning/) | Search for RAG and retrieval articles |
| [OpenSearch Hybrid Search Guide](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/hybrid-search.html) | Configuration and best practices |

### Practice Resources

| Resource | Description |
|----------|-------------|
| AWS Bedrock Console Playground | Experiment with prompts directly in the console |
| Prompt Management Console | Create and test versioned templates |
| Prompt Flows Builder | Visual builder for chaining operations |

---

## 7. Key Concepts Checklist

- [ ] Can write structured prompts with system instructions, context, and output format
- [ ] Can explain when to use CoT, few-shot, and ReAct prompting
- [ ] Can create and version prompt templates in Bedrock Prompt Management
- [ ] Can build a Prompt Flow with conditional branching and Knowledge Base retrieval
- [ ] Can implement hybrid search combining BM25 and vector similarity
- [ ] Can set up a reranking pipeline to improve retrieval precision
- [ ] Can implement query expansion and decomposition patterns
- [ ] Can define tools for function calling using the Converse API
- [ ] Can design a prompt governance framework with versioning, access control, and audit
- [ ] Understand temperature, top-p, and top-k parameter effects
