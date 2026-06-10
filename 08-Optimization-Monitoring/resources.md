# Operational Efficiency & Optimization for GenAI Applications

**Exam Domain 4 — 12% of scored content**

This domain covers cost optimization, performance tuning, and monitoring systems for GenAI workloads. While the smallest domain by weight, these topics appear across scenario-based questions in other domains as well.

---

## 1. Cost Optimization Strategies

### Token Efficiency

| Technique | Description | Savings Potential |
|-----------|-------------|----------------|
| **Prompt Compression** | Remove redundant instructions, use concise phrasing | 20-40% token reduction |
| **Context Pruning** | Trim conversation history to essential messages only | 30-50% token reduction |
| **Response Limiting** | Set `maxTokens` to expected output size + buffer | Prevents runaway costs |
| **Output Format Control** | Request JSON or specific formats to avoid verbose responses | 10-20% token reduction |
| **Token Estimation** | Pre-calculate token counts before API calls | Budgeting and planning |
| **Context Window Optimization** | Send only relevant context, not entire documents | Significant for RAG |

### Cost-Effective Model Selection

**Tiered Model Strategy:**

```
Query Complexity Analysis
    │
    ├── Simple (FAQ, greetings, short answers)
    │   → Claude 3 Haiku ($0.25/$1.25 per 1M tokens)
    │   → Amazon Titan Text Express
    │
    ├── Medium (summarization, extraction, moderate reasoning)
    │   → Claude 3 Sonnet ($3/$15 per 1M tokens)
    │   → Cohere Command R
    │
    └── Complex (multi-step reasoning, code generation, analysis)
        → Claude 3 Opus ($15/$75 per 1M tokens)
        → Claude 3.5 Sonnet
```

### Caching Strategies

| Cache Type | Description | Implementation |
|-----------|-------------|----------------|
| **Exact Match** | Cache identical requests | DynamoDB with prompt hash as key |
| **Semantic Caching** | Cache similar queries using embedding similarity | ElastiCache + embedding comparison |
| **Result Fingerprinting** | Hash model responses to detect repeated outputs | DynamoDB with response hash |
| **Edge Caching** | Cache at CloudFront for global users | CloudFront with Lambda@Edge |
| **Prompt Caching** | Reuse system prompt tokens across requests | Bedrock native (model-dependent) |
| **Embedding Caching** | Cache document embeddings to avoid re-computation | S3 or DynamoDB |

**Semantic Caching Implementation:**

```python
import hashlib
import numpy as np

def get_cache_key(prompt_embedding, threshold=0.95):
    """Check if a similar prompt exists in cache."""
    cached_entries = get_all_cached_embeddings()
    for entry in cached_entries:
        similarity = cosine_similarity(prompt_embedding, entry['embedding'])
        if similarity >= threshold:
            return entry['cache_key']
    return None  # Cache miss
```

### Provisioned Throughput vs. On-Demand

| Factor | On-Demand | Provisioned Throughput |
|--------|-----------|----------------------|
| Pricing | Per token (input + output) | Reserved hourly rate |
| Commitment | None | 1-month or 6-month term |
| Capacity | Shared, variable | Dedicated, guaranteed |
| Latency | Variable | Consistent, lower |
| Best For | Development, variable traffic | Production, predictable volume |
| Scaling | Automatic | Manual (purchase more units) |
| Cost Break-Even | — | ~500K+ tokens/hour sustained |

**Decision Rule:** If your application processes more than 500K tokens/hour consistently for a month, provisioned throughput is likely cheaper.

---

## 2. Performance Optimization

### Latency Reduction

| Technique | Description | Impact |
|-----------|-------------|--------|
| **Streaming Responses** | Return tokens as generated, not all at once | Perceived latency: near-zero |
| **Pre-computation** | Cache responses for predictable queries | Eliminates FM latency for cached |
| **Parallel Requests** | Send to multiple models, use fastest | 30-50% latency reduction |
| **Smaller Models for Routing** | Use Haiku for classification before routing | Fast classification step |
| **Optimized Retrieval** | Index optimization, hybrid search, reranking | Faster context assembly |
| **Connection Pooling** | Reuse HTTP connections to Bedrock | Reduce connection overhead |

### Retrieval Performance Optimization

| Optimization | Description |
|-------------|-------------|
| **Index Tuning** | Optimize HNSW parameters in OpenSearch (ef_construction, ef_search, m) |
| **Query Preprocessing** | Normalize queries before embedding (lowercase, remove stop words) |
| **Hybrid Search Scoring** | Tune weights between BM25 and vector scores |
| **Result Limiting** | Retrieve top-K (e.g., 10) then rerank top-N (e.g., 5) |
| **Partition Strategy** | Partition indices by document type for faster targeted search |
| **Warm Indices** | Keep frequently accessed indices in memory |

### FM Throughput Optimization

| Technique | Description |
|-----------|-------------|
| **Batching** | Group multiple requests into a single batch inference call |
| **Concurrent Invocations** | Parallel Lambda functions invoking Bedrock simultaneously |
| **Token Processing** | Optimize prompt length to reduce processing time |
| **Provisioned Throughput** | Dedicated capacity for consistent throughput |
| **Cross-Region Inference** | Distribute load across Regions for higher aggregate throughput |

### Model Parameter Tuning

| Parameter | Effect on Quality | Effect on Speed |
|-----------|-------------------|----------------|
| **Temperature** | Higher = more creative, lower = more deterministic | No significant effect |
| **Top-P** | Higher = more diverse, lower = more focused | No significant effect |
| **Top-K** | Higher = more diverse, lower = more focused | No significant effect |
| **Max Tokens** | Higher = longer outputs | Higher = slower generation |
| **Stop Sequences** | No effect on quality | Can speed up (early stopping) |

---

## 3. Monitoring Systems for GenAI

### CloudWatch Dashboard for GenAI

**Essential Metrics to Track:**

| Category | Metrics | CloudWatch Implementation |
|----------|---------|--------------------------|
| **Token Usage** | Input tokens, output tokens, total tokens per model | Custom metrics via Bedrock invocation logs |
| **Cost** | Daily cost per model, cost per request, projected monthly | Cost Explorer + custom metrics |
| **Latency** | Time to first token, total generation time, E2E latency | X-Ray traces + custom metrics |
| **Quality** | Hallucination rate, relevance score, user satisfaction | Custom metrics from evaluation pipeline |
| **Errors** | Throttling, model errors, timeout rates, Guardrail blocks | CloudWatch alarms |
| **Guardrails** | Intervention rate, content blocked count, PII redacted count | Guardrails CloudWatch metrics |
| **Cache** | Cache hit rate, cache miss rate, cache size | DynamoDB/ElastiCache metrics |
| **Retrieval** | Search latency, relevance score, chunk count | OpenSearch metrics |

### Bedrock Model Invocation Logging

Enable logging to capture every model interaction:

| Destination | Use Case | Configuration |
|-------------|----------|---------------|
| **S3** | Long-term storage, compliance, batch analysis | Bedrock console → Model invocation logging |
| **CloudWatch Logs** | Real-time monitoring, alerting, Logs Insights queries | Bedrock console → Model invocation logging |

**CloudWatch Logs Insights Query Example:**

```sql
fields @timestamp, modelId, inputTokenCount, outputTokenCount, latency
| filter modelId like "claude"
| stats avg(latency) as avg_latency, sum(inputTokenCount) as total_input, sum(outputTokenCount) as total_output
  by modelId, bin(1h)
| sort @timestamp desc
```

### Anomaly Detection

| Anomaly | Detection Method |
|---------|-----------------|
| Token usage spike | CloudWatch anomaly detection on token metrics |
| Cost spike | AWS Cost Anomaly Detection service |
| Quality degradation | Custom CloudWatch alarm on relevance/faithfulness scores |
| Latency increase | CloudWatch alarm on p99 latency |
| Error rate increase | CloudWatch alarm on 5xx error percentage |
| Unusual query patterns | CloudWatch Logs Insights + Lambda analysis |

### Vector Store Monitoring

| Metric | Tool | Action |
|--------|------|--------|
| Search latency | OpenSearch CloudWatch metrics | Optimize index, increase instance size |
| Index size growth | OpenSearch metrics | Review data retention, optimize embeddings |
| Data freshness | Lambda + CloudWatch Events | Trigger re-ingestion when stale |
| Query relevance | Custom evaluation pipeline | Tune chunking, embedding model, reranking |

---

## 4. Key Resources

### AWS Documentation

| Resource | Link |
|----------|------|
| Bedrock Model Invocation Logging | https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html |
| CloudWatch Custom Metrics | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html |
| CloudWatch Anomaly Detection | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html |
| AWS Cost Anomaly Detection | https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html |
| CloudWatch Logs Insights | https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html |
| Bedrock Provisioned Throughput | https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html |
| X-Ray for Lambda | https://docs.aws.amazon.com/xray/latest/devguide/xray-services-lambda.html |

### Blog Posts & Guides

| Resource | Description |
|----------|-------------|
| [Optimizing GenAI Costs on AWS](https://aws.amazon.com/blogs/machine-learning/) | Search for cost optimization articles |
| [Monitoring LLM Applications](https://aws.amazon.com/blogs/mt/) | Observability patterns for AI |
| AWS Well-Architected Cost Optimization Pillar | Framework for cost decisions |

---

## 5. Key Concepts Checklist

- [ ] Can implement 3+ token efficiency techniques (compression, pruning, format control)
- [ ] Can design a tiered model selection strategy based on query complexity
- [ ] Can implement semantic caching with embedding similarity
- [ ] Can decide between on-demand and provisioned throughput based on usage patterns
- [ ] Can build a CloudWatch dashboard tracking token usage, cost, latency, and quality
- [ ] Can write CloudWatch Logs Insights queries for model invocation analysis
- [ ] Can set up anomaly detection for cost and usage spikes
- [ ] Can optimize retrieval performance (index tuning, hybrid search, caching)
- [ ] Can explain the tradeoffs of temperature, top-p, top-k on quality and speed
- [ ] Can implement streaming responses to reduce perceived latency
