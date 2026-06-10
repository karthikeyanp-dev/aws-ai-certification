# Testing, Validation & Troubleshooting

**Exam Domain 5 — 11% of scored content**

This domain covers evaluation systems for GenAI outputs, model evaluation frameworks, and systematic troubleshooting of GenAI applications.

---

## 1. Evaluation Systems for GenAI

### Evaluation Framework Overview

| Evaluation Type | What It Measures | Tools/Approach |
|----------------|-----------------|----------------|
| **Automated Metrics** | Relevance, accuracy, fluency, consistency | Bedrock Model Evaluations, custom Lambda |
| **LLM-as-a-Judge** | Quality assessment by another LLM | Bedrock with structured evaluation prompts |
| **Human Evaluation** | Subjective quality, user satisfaction | SageMaker Ground Truth, custom annotation UIs |
| **RAG Evaluation** | Retrieval quality, context precision/recall | Custom metrics, golden datasets |
| **Agent Evaluation** | Task completion, tool usage, reasoning quality | Bedrock Agent evaluations, custom metrics |
| **Regression Testing** | Consistency over time, no quality degradation | Golden datasets + automated test pipelines |

### Bedrock Model Evaluations

Built-in evaluation capability for comparing models:

| Feature | Description |
|---------|-------------|
| **Predefined Metrics** | Relevance, faithfulness, completeness, helpfulness |
| **Custom Evaluation** | Define your own evaluation criteria with prompts |
| **Human Evaluation** | Route to human reviewers via SageMaker Ground Truth |
| **Comparison Mode** | Side-by-side evaluation of two models |
| **Batch Evaluation** | Evaluate model performance across a dataset |

### LLM-as-a-Judge Pattern

```python
evaluation_prompt = """
You are an expert evaluator. Rate the following AI response on a scale of 1-5 for each criterion.

CRITERIA:
- Relevance (1-5): How well does the response address the user's question?
- Accuracy (1-5): Is the information factually correct?
- Completeness (1-5): Does it cover all aspects of the question?
- Clarity (1-5): Is it well-organized and easy to understand?

USER QUESTION: {question}
RETRIEVED CONTEXT: {context}
AI RESPONSE: {response}

OUTPUT FORMAT (JSON):
{
  "relevance": <score>,
  "accuracy": <score>,
  "completeness": <score>,
  "clarity": <score>,
  "overall": <average>,
  "explanation": "<brief justification>"
}
"""
```

### RAG Evaluation Metrics

| Metric | What It Measures | How to Calculate |
|--------|-----------------|-----------------|
| **Faithfulness** | Is the answer supported by retrieved context? | LLM checks each claim against context |
| **Answer Relevance** | Does the answer address the question? | LLM evaluates question-answer alignment |
| **Context Precision** | Is retrieved context relevant? | Ratio of relevant chunks to total retrieved |
| **Context Recall** | Was all relevant context retrieved? | Compare against golden dataset answers |
| **Retrieval Latency** | How fast is the retrieval step? | Measure time for Knowledge Base query |

### Golden Dataset for Regression Testing

Create a test suite of question-answer pairs:

```json
[
  {
    "id": "test-001",
    "question": "How do I create a Bedrock Knowledge Base?",
    "expected_answer_contains": ["S3 data source", "embedding model", "vector store"],
    "expected_sources": ["bedrock-kb-doc-001"],
    "category": "how-to",
    "difficulty": "basic"
  },
  {
    "id": "test-002",
    "question": "What is the difference between Claude 3 Haiku and Sonnet?",
    "expected_answer_contains": ["cost", "speed", "capability", "context window"],
    "expected_sources": ["model-comparison-doc-001"],
    "category": "comparison",
    "difficulty": "intermediate"
  }
]
```

**Recommended size:** 30-50 questions covering all major use cases and difficulty levels.

### Agent Performance Evaluation

| Metric | Description | How to Measure |
|--------|-------------|---------------|
| **Task Completion Rate** | Percentage of tasks successfully completed | Track agent outcomes over N runs |
| **Tool Usage Effectiveness** | Are tools called correctly with valid parameters? | Analyze action group invocation logs |
| **Reasoning Quality** | Is the reasoning chain logical and efficient? | LLM-as-a-Judge on reasoning traces |
| **Step Efficiency** | Number of steps to complete a task | Count reasoning + action cycles |
| **Error Recovery** | Does the agent handle tool failures gracefully? | Inject failures and observe recovery |
| **Hallucination Rate** | Does the agent fabricate tool results? | Compare agent claims against actual tool outputs |

### User Feedback Collection

| Method | Implementation |
|--------|---------------|
| **Thumbs Up/Down** | API endpoint logging user ratings to DynamoDB |
| **Star Rating** | 1-5 rating widget, stored with request ID |
| **Free-text Feedback** | Text input analyzed by Comprehend for sentiment |
| **Annotation Workflows** | SageMaker Ground Truth for structured human review |
| **A/B Testing** | Bedrock Prompt Management versions + CloudWatch comparison |

---

## 2. Systematic Troubleshooting

### Context Window Issues

| Symptom | Diagnosis | Solution |
|---------|-----------|----------|
| Truncated responses | Output hit `maxTokens` limit | Increase `maxTokens` or optimize output format |
| "I don't have enough context" | Relevant context not in prompt | Improve RAG retrieval, add more context |
| Incoherent long conversations | Conversation history exceeding context window | Implement conversation summarization |
| High costs on simple queries | Sending too much context | Prune conversation history, compress prompts |
| Errors on long documents | Document exceeds context window | Implement chunking, use RAG instead of full-document |

### Retrieval Troubleshooting

| Symptom | Diagnosis | Solution |
|---------|-----------|----------|
| Irrelevant results | Poor embedding quality or wrong chunking | Change embedding model, adjust chunk size |
| Missing relevant documents | Recall too low | Increase K in top-K retrieval, add hybrid search |
| Slow retrieval | Index not optimized | Tune HNSW parameters, increase OpenSearch capacity |
| Stale results | Knowledge Base not synced | Check sync schedule, trigger manual sync |
| Duplicate results | Overlapping chunks | Adjust chunk overlap, deduplicate post-retrieval |
| Metadata filtering fails | Incorrect metadata schema | Review metadata configuration, fix data types |

**Embedding Quality Diagnostics:**

```python
# Test embedding quality with known similar/dissimilar pairs
test_pairs = [
    ("How to create an S3 bucket?", "Creating storage buckets in AWS", True),   # Should be similar
    ("How to create an S3 bucket?", "Best restaurants in Tokyo", False),         # Should be dissimilar
]

for q1, q2, expected_similar in test_pairs:
    emb1 = get_embedding(q1)
    emb2 = get_embedding(q2)
    similarity = cosine_similarity(emb1, emb2)
    is_correct = (similarity > 0.7) == expected_similar
    print(f"Q1: {q1[:30]}... Q2: {q2[:30]}... Sim: {similarity:.3f} Correct: {is_correct}")
```

### Prompt Engineering Troubleshooting

| Symptom | Diagnosis | Solution |
|---------|-----------|----------|
| Inconsistent outputs | Prompt too vague | Add specific instructions, few-shot examples |
| Wrong output format | Format instructions unclear | Use JSON Schema, add explicit format examples |
| Model refuses valid requests | Over-active safety filters | Tune Guardrails thresholds, refine denied topics |
| Hallucinations | No grounding context | Add RAG, include factual context in prompt |
| Verbose responses | No length guidance | Add "Keep response under X words" instruction |
| Ignoring instructions | Poor instruction formatting | Use clear section headers, XML-style tags |

### Integration Troubleshooting

| Symptom | Diagnosis | Solution |
|---------|-----------|----------|
| Throttling errors (429) | Exceeding model quota | Request quota increase, implement backoff, add caching |
| Timeout errors | Lambda timeout too short | Increase Lambda timeout, use streaming |
| Permission denied | IAM policy too restrictive | Review and update IAM policies |
| Cold start latency | Lambda cold starts | Enable provisioned concurrency |
| Streaming not working | Incorrect API configuration | Verify ConverseStream setup, check API Gateway config |

### Using X-Ray for Troubleshooting

X-Ray traces show the full request path:

```
API Gateway (50ms)
    │
    ▼
Lambda Authorizer (10ms)
    │
    ▼
Lambda Handler (200ms)
    ├── Knowledge Base Retrieval (150ms)
    │   └── OpenSearch Query (120ms)
    ├── Bedrock InvokeModel (800ms)
    │   └── Time to first token: 200ms
    └── Post-processing (30ms)
    │
    ▼
Total: 1,090ms
```

**Key X-Ray queries for GenAI:**

- Find slowest Bedrock invocations
- Identify Knowledge Base retrieval bottlenecks
- Track Lambda-to-Bedrock latency trends
- Detect error patterns across model invocations

---

## 3. Deployment Validation

### Pre-Deployment Checklist

| Check | Method |
|-------|--------|
| Prompt regression test | Run golden dataset, compare against baseline scores |
| Hallucination rate | Evaluate 30+ responses for factual accuracy |
| Semantic drift | Compare output embeddings against previous version |
| Response consistency | Run same prompt 10 times, measure variance |
| Guardrails functioning | Test adversarial inputs, verify blocking |
| Latency acceptable | p95 and p99 latency within SLA |
| Cost within budget | Estimated monthly cost from token analysis |

### Canary Testing

Deploy new model/prompt configuration to 5-10% of traffic:

```
[API Gateway Canary]
    ├── 90% → Stable model + prompt configuration
    └── 10% → New model + prompt configuration
        │
        ▼
CloudWatch compares metrics:
    - Error rate
    - Latency
    - User satisfaction
    - Hallucination rate
```

If canary metrics degrade → automatic rollback via CodeDeploy.

### Output Diffing for Consistency

Compare model outputs between versions to detect unexpected changes:

```python
def compare_outputs(golden_dataset, old_config, new_config):
    results = []
    for test in golden_dataset:
        old_response = invoke_model(test["question"], old_config)
        new_response = invoke_model(test["question"], new_config)
        similarity = semantic_similarity(old_response, new_response)
        results.append({
            "question": test["question"],
            "similarity": similarity,
            "significant_change": similarity < 0.8
        })
    return results
```

---

## 4. Key Resources

### AWS Documentation

| Resource | Link |
|----------|------|
| Bedrock Model Evaluations | https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html |
| Bedrock Agent Tracing | https://docs.aws.amazon.com/bedrock/latest/userguide/agents-tracing.html |
| CloudWatch Logs Insights | https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html |
| X-Ray for Lambda | https://docs.aws.amazon.com/xray/latest/devguide/xray-services-lambda.html |
| SageMaker Ground Truth | https://docs.aws.amazon.com/sagemaker/latest/dg/sms.html |

### Workshops

| Resource | Description |
|----------|-------------|
| [AWS GenAI Evaluations Workshop](https://github.com/aws-samples/sample-gen-ai-evaluations-workshop) | Hands-on evaluation techniques |
| AWS Skill Builder Advanced Plan | Evaluation and troubleshooting labs |

### Courses

| Course | Platform | Focus |
|--------|----------|-------|
| Stephane Maarek - Ultimate AIP-C01 | Udemy | Testing and evaluation sections |
| DeepLearning.AI - Evaluating and Debugging Generative AI | DeepLearning.AI | General evaluation concepts |

---

## 5. Key Concepts Checklist

- [ ] Can build an evaluation pipeline with automated metrics (relevance, faithfulness, completeness)
- [ ] Can implement LLM-as-a-Judge with structured evaluation prompts
- [ ] Can create a golden dataset of 30+ test cases for regression testing
- [ ] Can evaluate RAG quality (context precision, context recall, faithfulness)
- [ ] Can evaluate agent performance (task completion, tool usage, reasoning quality)
- [ ] Can troubleshoot context window overflow with summarization and pruning
- [ ] Can diagnose retrieval quality issues (embeddings, chunking, indexing)
- [ ] Can troubleshoot prompt engineering problems (inconsistency, format issues, refusals)
- [ ] Can use X-Ray to trace and debug GenAI application latency
- [ ] Can implement canary testing and output diffing for deployment validation
- [ ] Can set up user feedback collection and A/B testing pipelines
