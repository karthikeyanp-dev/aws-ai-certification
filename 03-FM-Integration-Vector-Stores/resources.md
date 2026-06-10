# Foundation Model Integration, Vector Stores & Data Management

**Exam Domain 1 — 31% of scored content**

This is the largest exam domain. It covers FM selection, data processing pipelines, vector store architecture, and the full RAG pipeline on AWS.

---

## 1. Foundation Model Selection & Configuration

### Evaluating and Choosing FMs

When selecting a foundation model, assess along these dimensions:

| Dimension | What to Evaluate |
|-----------|-----------------|
| **Capability** | Does the model handle your task? (summarization, classification, code, reasoning, multilingual) |
| **Context Window** | Can it process your input size? (4K vs. 128K vs. 200K tokens) |
| **Performance** | Benchmark scores, latency, throughput for your workload |
| **Cost** | Input/output token pricing, provisioned throughput options |
| **Safety** | Built-in safety features, alignment quality, refusal behavior |
| **Customization** | Can it be fine-tuned? Does it support LoRA/adapters on SageMaker? |

### Dynamic Model Selection Patterns

Architecture patterns that allow switching models without code changes:

- **API Gateway + Lambda Router**: Lambda inspects the request and selects the appropriate model
- **AWS AppConfig**: Store model configuration centrally and update without redeployment
- **Step Functions Choice State**: Route to different Bedrock InvokeModel tasks based on input classification
- **Bedrock Agent Multi-Agent**: Use specialized agents with different models for different subtasks

### Resilience Patterns

- **Cross-Region Inference**: Bedrock automatically routes to models in other Regions during capacity issues
- **Model Fallback**: Lambda/Step Functions catch Bedrock throttling errors and retry with a different model
- **Circuit Breaker Pattern**: Step Functions track consecutive failures and switch to a degraded mode (simpler model or cached response)
- **Graceful Degradation**: Fall back to a smaller/faster model when the primary model is unavailable

### FM Customization Lifecycle (SageMaker)

| Stage | Service/Tool | Description |
|-------|-------------|-------------|
| Fine-tuning | SageMaker Training Jobs | Train with LoRA/adapters on domain-specific data |
| Model Registry | SageMaker Model Registry | Version and track fine-tuned model artifacts |
| Deployment | SageMaker Endpoints | Deploy fine-tuned models for inference |
| Monitoring | SageMaker Model Monitor | Track model drift and performance degradation |
| Rollback | SageMaker + CodePipeline | Automated rollback to previous model version |

---

## 2. Data Processing Pipelines for FM Consumption

### Data Validation

| Service | Use Case |
|---------|----------|
| AWS Glue Data Quality | Automated data quality rules for ingestion pipelines |
| SageMaker Data Wrangler | Visual data preparation, cleaning, and transformation |
| Lambda custom validators | Custom validation logic for specific data formats |
| CloudWatch metrics | Track data quality metrics over time |

### Multimodal Data Processing

| Data Type | Processing Service | Output |
|-----------|-------------------|--------|
| Text | Bedrock text models, Lambda normalization | Clean, formatted text for FM input |
| Images | Bedrock multimodal models (Claude 3 Vision) | Image understanding, captions |
| Audio | Amazon Transcribe | Transcribed text from audio |
| Tabular | SageMaker Processing, Glue | Structured data formatted for FM consumption |
| Documents | Amazon Textract | Extracted text, tables, forms from scanned documents |

### Input Data Enhancement

Techniques to improve FM response quality by enhancing input data:

- **Text Reformatting**: Use Bedrock to restructure poorly formatted text into clean markdown
- **Entity Extraction**: Amazon Comprehend to identify and tag entities before FM processing
- **Normalization**: Lambda functions to standardize dates, numbers, and formats
- **Deduplication**: Remove redundant content to optimize token usage
- **Language Detection**: Comprehend to detect language and route to appropriate models

---

## 3. Vector Store Architecture

### Vector Database Options on AWS

| Vector Store | Type | Best For | Key Features |
|-------------|------|----------|--------------|
| **Bedrock Knowledge Bases (managed)** | Fully managed | Quick setup, AWS-native | Automatic chunking, embedding, sync |
| **OpenSearch Serverless** | Managed vector DB | Production RAG at scale | Neural plugin, HNSW, hybrid search, sharding |
| **Aurora PostgreSQL (pgvector)** | Relational + vector | Existing PostgreSQL users | pgvector extension, SQL queries, ACID |
| **Amazon Neptune** | Graph database | Knowledge graphs + vectors | Graph traversal + vector similarity |
| **DynamoDB + External** | NoSQL + vector DB | Flexible schemas | Store metadata in DynamoDB, vectors externally |
| **Amazon DocumentDB** | MongoDB-compatible | Document-oriented workloads | MongoDB API with vector search |
| **ElastiCache** | In-memory cache | Semantic caching | Sub-millisecond retrieval for cached results |

### OpenSearch Serverless Deep Dive

This is the most commonly tested vector store on the exam.

**Key Features:**

- **Neural Search Plugin**: Semantic search using embeddings
- **HNSW Index**: Approximate nearest neighbor search (fast, good recall)
- **Hybrid Search**: Combine BM25 keyword search with vector similarity
- **Sharding Strategies**: Distribute indices for performance at scale
- **Multi-Index Approaches**: Separate indices for different document types or embedding models
- **Hierarchical Indexing**: Coarse-to-fine retrieval for large document collections

**Configuration Example:**

```json
{
  "settings": {
    "index.knn": true,
    "number_of_shards": 2,
    "number_of_replicas": 1
  },
  "mappings": {
    "properties": {
      "embedding": {
        "type": "knn_vector",
        "dimension": 1536,
        "method": {
          "name": "hnsw",
          "space_type": "cosinesimil",
          "engine": "nmslib"
        }
      },
      "text": { "type": "text" },
      "metadata": { "type": "object" }
    }
  }
}
```

---

## 4. RAG Pipeline on AWS

### Complete Data Flow

```
Document Source (S3, web, DB)
    │
    ▼
Data Ingestion (Bedrock Knowledge Base / Glue / Lambda)
    │
    ▼
Document Chunking
    ├── Fixed-size (300, 500, 1000 tokens with overlap)
    ├── Semantic (split by topic/meaning similarity)
    ├── Hierarchical (parent-child relationships)
    └── Agentic (LLM determines optimal boundaries)
    │
    ▼
Embedding Model
    ├── Amazon Titan Embeddings (text-embedding-v2)
    ├── Cohere Embed v3
    ├── BGE (open-source)
    └── Model-specific embeddings
    │
    ▼
Vector Store
    ├── OpenSearch Serverless
    ├── Aurora pgvector
    └── Bedrock Managed (auto)
    │
    ▼
Query Retrieval
    ├── Pure semantic search
    ├── Hybrid search (BM25 + vector)
    ├── Multi-query expansion
    └── Self-querying (LLM constructs metadata filters)
    │
    ▼
Reranking
    ├── Bedrock Reranker models
    ├── Cross-encoder models
    └── Cohere Rerank
    │
    ▼
LLM Generation
    ├── Context injection into prompt
    ├── Streaming response
    └── Citation/source attribution
    │
    ▼
Guardrails Check → Final Response
```

### Chunking Strategy Comparison

| Strategy | Pros | Cons | Best For |
|----------|------|------|----------|
| Fixed-size (500 tokens) | Simple, predictable | May split concepts mid-sentence | General documents |
| Semantic | Preserves meaning | More complex, higher cost | Technical documents |
| Hierarchical | Maintains document structure | Complex setup | Structured docs (manuals, reports) |
| Parent-child | Small chunks for retrieval, large for context | Storage overhead | Long documents needing context |
| Agentic | Optimal boundaries per document | Expensive (LLM calls) | High-quality requirements |

### Metadata Framework

Design metadata to enable precise filtering:

```json
{
  "document_id": "doc-123",
  "source": "internal-wiki",
  "department": "engineering",
  "category": "architecture",
  "created_date": "2026-01-15",
  "last_updated": "2026-06-01",
  "author": "platform-team",
  "access_level": "internal",
  "chunk_index": 3,
  "parent_chunk_id": "doc-123-parent-1"
}
```

### Retrieval Mechanisms

| Technique | Description | When to Use |
|-----------|-------------|-------------|
| **Semantic Search** | Pure vector similarity | Default for most use cases |
| **Hybrid Search** | Combine keyword (BM25) + vector | When exact terms matter (product codes, names) |
| **Multi-Query** | Generate multiple queries from one user question | Improve recall for ambiguous questions |
| **Step-Back Prompting** | Generate a broader query for context | When specific query is too narrow |
| **HyDE** | Generate hypothetical document, embed it, search | Improve retrieval for complex questions |
| **Query Decomposition** | Break complex question into sub-queries | Multi-part questions requiring different sources |
| **Self-Querying** | LLM generates structured metadata filters | When metadata filtering improves precision |

---

## 5. Prompt Engineering & Management

### Bedrock Prompt Management

- Create versioned prompt templates with parameters (variables)
- Track prompt versions and rollback if needed
- Share prompts across teams and applications
- Parameterized templates: `{topic}`, `{context}`, `{output_format}`

### Bedrock Prompt Flows

Visual builder for chaining multiple steps:

```
User Input
    │
    ▼
[Step 1: Classify Intent] → Claude Haiku (fast, cheap)
    │
    ├── "factual" → [Step 2a: Knowledge Base Retrieval] → [Step 3: Generate Answer]
    ├── "creative" → [Step 2b: Direct Generation] → [Step 3: Format Output]
    └── "sensitive" → [Step 2c: Escalate to Human]
```

Key features: sequential chains, conditional branching, parallel execution, reusable components.

### Prompt Governance

| Concern | Solution |
|---------|----------|
| Version control | Bedrock Prompt Management with versioning |
| Access control | IAM policies for prompt templates |
| Audit trail | CloudTrail for prompt usage, CloudWatch Logs for invocations |
| Quality assurance | Lambda for output verification, Step Functions for edge case testing |
| Template storage | S3 for template repositories alongside Prompt Management |

---

## 6. Function Calling & Model Context Protocol (MCP)

### Function Calling on Bedrock

Bedrock supports tool use through the Converse API:

```python
tools = [
    {
        "toolSpec": {
            "name": "get_weather",
            "description": "Get current weather for a location",
            "inputSchema": {
                "json": {
                    "type": "object",
                    "properties": {
                        "location": {"type": "string", "description": "City name"}
                    },
                    "required": ["location"]
                }
            }
        }
    }
]

response = client.converse(
    modelId="anthropic.claude-3-sonnet-20240229-v1:0",
    messages=[{"role": "user", "content": [{"text": "What's the weather in Tokyo?"}]}],
    toolConfig={"tools": tools}
)
```

### Model Context Protocol (MCP)

MCP is an open standard for connecting AI models to external tools and data sources. On AWS:

- **Lambda**: Deploy stateless MCP servers (lightweight tool integrations)
- **ECS**: Deploy complex MCP servers with persistent connections
- **MCP Client Libraries**: Connect Bedrock Agents to MCP-compatible tools

---

## 7. Key Resources

### AWS Documentation

| Resource | Link |
|----------|------|
| Bedrock Knowledge Bases | https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html |
| OpenSearch Serverless Vector Search | https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-vector-search.html |
| Bedrock Prompt Management | https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html |
| Bedrock Prompt Flows | https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-flows.html |
| Titan Embeddings Models | https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html |
| Aurora pgvector | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraPostgreSQLReleaseNotes/ |
| Bedrock Reranker Models | https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html |

### Workshops & Labs

| Resource | Description |
|----------|-------------|
| [AWS Bedrock Workshop](https://github.com/aws-samples/amazon-bedrock-workshop) | Hands-on exercises covering Knowledge Bases, RAG, embeddings |
| [Build & Scale GenAI Apps Workshop](https://github.com/aws-samples/build-scale-generative-ai-applications-with-amazon-bedrock-workshop) | Production RAG patterns |
| AWS Skill Builder Advanced Learning Plan | Labs on Knowledge Bases and OpenSearch |

### Courses

| Course | Platform | Focus |
|--------|----------|-------|
| Stephane Maarek - Ultimate AIP-C01 | Udemy | Knowledge Bases, RAG, vector stores sections |
| Frank Kane - AIP-C01 | Udemy | FM selection, data pipelines |
| DeepLearning.AI - Building and Evaluating Advanced RAG | DeepLearning.AI | General RAG concepts (not AWS-specific) |

---

## 8. Key Concepts Checklist

- [ ] Can evaluate and select an FM based on capability, cost, latency, and context window
- [ ] Can design a dynamic model selection architecture without code changes
- [ ] Can build a data validation pipeline using Glue Data Quality and Lambda
- [ ] Can set up a Bedrock Knowledge Base with S3 data source and OpenSearch vector store
- [ ] Can explain the tradeoffs between fixed-size, semantic, and hierarchical chunking
- [ ] Can configure hybrid search combining BM25 and vector similarity in OpenSearch
- [ ] Can create and version prompt templates in Bedrock Prompt Management
- [ ] Can build a Prompt Flow with conditional branching
- [ ] Can implement function calling using the Bedrock Converse API
- [ ] Can explain MCP and when to use Lambda vs. ECS for MCP servers
- [ ] Can design a metadata framework for precise retrieval filtering
- [ ] Can implement query expansion and decomposition patterns
