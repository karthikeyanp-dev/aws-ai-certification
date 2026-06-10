const modules = [
  {
    id: "aws-prerequisites",
    title: "AWS Prerequisites",
    subtitle: "Core Services Refresher",
    phase: 1,
    week: "Week 1",
    weekRange: "1",
    examDomain: "Foundation",
    weight: null,
    description: "Refresh core AWS services: Lambda, API Gateway, S3, DynamoDB, Step Functions, IAM. Set up your AWS environment for hands-on labs.",
    objectives: [
      "Refresh core AWS services: Lambda, API Gateway, S3, DynamoDB, Step Functions, IAM",
      "Understand the generative AI landscape: foundation models, embeddings, RAG, agents",
      "Set up your AWS environment for hands-on labs (Bedrock model access, IAM roles, budgets)",
      "Understand the AIP-C01 exam structure, domains, and weightings",
    ],
    sections: [
      {
        title: "Core Compute & Serverless",
        content: `| Service | Why It Matters |
|---------|----------------|
| AWS Lambda | Used everywhere: Agent action groups, data processing, custom integrations, event handlers |
| Amazon ECS / EKS | Container deployment for MCP servers, model serving, complex agents |
| AWS App Runner | Quick container deployment for AI applications |
| AWS Fargate | Serverless container execution |

**Key Concepts to Master:**
- Lambda function configuration: memory, timeout, concurrency, layers
- Lambda event sources: API Gateway, S3, SQS, EventBridge, DynamoDB Streams
- Container image deployment for AI workloads (GPU-optimized instances)
- Cold start mitigation and provisioned concurrency for latency-sensitive AI APIs`
      },
      {
        title: "Storage & Data",
        content: `| Service | Why It Matters |
|---------|----------------|
| Amazon S3 | Document storage for RAG ingestion, model artifacts, prompt templates, invocation logs |
| Amazon DynamoDB | Conversation state, session management, metadata storage, semantic cache |
| Amazon Aurora | pgvector extension for vector storage in a relational database |

**Key Concepts:**
- S3 bucket policies, lifecycle rules, cross-Region replication
- S3 event notifications triggering Bedrock ingestion or Lambda
- DynamoDB single-table design for conversation history and metadata
- Aurora pgvector setup, indexing, and similarity search queries`
      },
      {
        title: "Networking & API",
        content: `| Service | Why It Matters |
|---------|----------------|
| Amazon API Gateway | Serving GenAI APIs, streaming responses, rate limiting, usage plans |
| Amazon VPC | VPC endpoints for Bedrock (network isolation), security groups |
| AWS PrivateLink | Private connectivity to Bedrock without internet exposure |
| Amazon CloudFront | Edge caching for AI responses, global distribution |

**Key Concepts:**
- API Gateway: REST vs. HTTP APIs, WebSocket APIs, streaming with SSE
- API Gateway usage plans, API keys, throttling, and rate limiting
- VPC endpoints for Bedrock and other AI services
- Security group rules for AI workload traffic`
      },
      {
        title: "Integration & Orchestration",
        content: `| Service | Why It Matters |
|---------|----------------|
| AWS Step Functions | Multi-step agent orchestration, ReAct patterns, human-in-the-loop, circuit breakers |
| Amazon EventBridge | Event-driven GenAI architectures, scheduled tasks |
| Amazon SQS / SNS | Async processing, decoupling, dead-letter queues for AI workloads |
| Amazon AppFlow | SaaS data integration for GenAI data sources |

**Key Concepts:**
- Step Functions state types: Task, Choice, Parallel, Wait, Map
- Step Functions integration with Bedrock (direct invocation from workflows)
- EventBridge event patterns and rules for triggering AI pipelines
- SQS dead-letter queues for handling failed AI inference requests`
      },
      {
        title: "Security & Identity",
        content: `| Service | Why It Matters |
|---------|----------------|
| AWS IAM | Model access policies, least privilege for AI workloads, cross-account access |
| AWS KMS | Encryption for data at rest and in transit, customer-managed keys for Bedrock |
| Amazon Cognito | User authentication for GenAI applications |
| AWS Secrets Manager | Storing API keys, credentials for external integrations |
| AWS WAF | Protecting AI API endpoints from abuse |

**Key Concepts:**
- IAM policies for Bedrock: model-level access, cross-Region inference permissions
- Resource-based policies vs. identity-based policies for AI services
- KMS key policies for encrypting Bedrock data and S3 documents
- Least privilege access patterns for Lambda functions calling Bedrock`
      },
      {
        title: "Monitoring & Observability",
        content: `| Service | Why It Matters |
|---------|----------------|
| Amazon CloudWatch | Monitoring GenAI workloads, custom metrics, dashboards, alarms |
| AWS X-Ray | Tracing FM API calls, debugging latency |
| AWS CloudTrail | Audit logging for Bedrock API calls, governance compliance |
| CloudWatch Logs Insights | Querying prompts and responses for troubleshooting |`
      },
    ],
    project: {
      title: "Set Up Your AWS Environment",
      steps: [
        "Enable Bedrock model access for Claude, Titan, Llama, and Mistral models",
        "Create an IAM role with least-privilege access for Bedrock and Lambda",
        "Set up a billing alarm in CloudWatch to track spending during study labs",
        "Deploy a simple Lambda function that invokes the Bedrock API to generate text from a prompt",
        "Store the prompts and responses in DynamoDB",
      ],
    },
    resources: [
      { name: "AWS Skill Builder - Exam Prep Plan", url: "https://skillbuilder.aws/category/exam-prep/generative-ai-developer-professional-AIP-C01", description: "Free official exam prep plan", category: "Official" },
      { name: "Official AIP-C01 Exam Guide", url: "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html", description: "Read all domain descriptions", category: "Official" },
      { name: "AWS Lambda Developer Guide", url: "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html", description: "Skim for refresher", category: "Documentation" },
      { name: "AWS Step Functions Concepts", url: "https://docs.aws.amazon.com/step-functions/latest/dg/concepts.html", description: "State machines, workflows", category: "Documentation" },
      { name: "IAM Best Practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html", description: "Least privilege, roles, policies", category: "Documentation" },
    ],
    checklist: [
      { id: "aws-pre-1", text: "Can explain the 5 exam domains and their weightings from memory" },
      { id: "aws-pre-2", text: "AWS environment set up with Bedrock model access enabled for at least 4 model families" },
      { id: "aws-pre-3", text: "Lambda function successfully invokes Bedrock and stores response in DynamoDB" },
      { id: "aws-pre-4", text: "Billing alarm configured at $20/month threshold" },
      { id: "aws-pre-5", text: "Can deploy a Lambda function with proper IAM role and VPC configuration" },
      { id: "aws-pre-6", text: "Can create an API Gateway REST API with usage plans and throttling" },
      { id: "aws-pre-7", text: "Can write an IAM policy granting least-privilege access to Bedrock" },
      { id: "aws-pre-8", text: "Can build a Step Functions state machine with Choice and Parallel states" },
      { id: "aws-pre-9", text: "Can set up CloudWatch alarms and a basic monitoring dashboard" },
      { id: "aws-pre-10", text: "Can enable CloudTrail logging for API audit trails" },
    ],
  },
  {
    id: "genai-fundamentals",
    title: "GenAI Fundamentals & Bedrock",
    subtitle: "Amazon Bedrock Platform Deep Dive",
    phase: 1,
    week: "Week 2",
    weekRange: "2",
    examDomain: "Foundation",
    weight: null,
    description: "Understand the full Bedrock platform: Model Playgrounds, Knowledge Bases, Agents, Guardrails, Prompt Flows. Learn Bedrock API patterns and model selection.",
    objectives: [
      "Understand the full Bedrock platform: Model Playgrounds, Knowledge Bases, Agents, Guardrails, Prompt Flows",
      "Learn how foundation models are accessed, invoked, and managed on AWS",
      "Understand Bedrock API patterns: InvokeModel, Converse, streaming, batch inference",
      "Learn about model selection: on-demand, provisioned throughput, cross-Region inference",
    ],
    sections: [
      {
        title: "Foundation Models on Bedrock",
        content: `| Model Family | Provider | Strengths | Best For |
|-------------|----------|-----------|----------|
| Claude 3 (Haiku, Sonnet, Opus) | Anthropic | Strong reasoning, long context, safety | Complex reasoning, RAG, agents |
| Amazon Titan | AWS | Cost-effective, AWS-native integration | Embeddings, text generation, image |
| Llama 3 | Meta | Open-source, customizable | Self-hosted, fine-tuning |
| Mistral / Mixtral | Mistral AI | Fast inference, efficient | High-throughput, cost-sensitive |
| Cohere Command | Cohere | Enterprise-focused, RAG-optimized | Enterprise search, summarization |
| Jurassic-2 | AI21 Labs | Multilingual, instruction following | Content generation, translation |
| Stable Diffusion | Stability AI | Image generation | Creative content, prototyping |`
      },
      {
        title: "Key GenAI Concepts",
        content: `| Concept | Description |
|---------|-------------|
| **Tokenization** | Converting text into tokens (subwords). Determines cost, context window usage |
| **Embeddings** | Dense vector representations of text capturing semantic meaning. Used for RAG |
| **Inference** | The process of a model generating output from a prompt |
| **Context Window** | The maximum input length a model can process at once (e.g., 200K tokens for Claude 3) |
| **Temperature** | Controls randomness. Low (0.0-0.3) = deterministic. High (0.7-1.0) = creative |
| **Top-k / Top-p** | Sampling strategies that limit token selection |
| **System Prompt** | An instruction that sets the model's behavior and constraints |
| **Few-Shot Prompting** | Providing examples in the prompt to guide output format |
| **Chain-of-Thought** | Prompting the model to reason step-by-step |
| **Hallucination** | When a model generates plausible-sounding but factually incorrect information |`
      },
      {
        title: "Bedrock Components",
        content: `| Component | Description | Exam Importance |
|-----------|-------------|----------------|
| **Knowledge Bases** | Managed RAG: ingest documents, chunk, embed, store in vector DB, retrieve | **Critical** |
| **Agents** | Autonomous AI systems with reasoning, tool use, and knowledge retrieval | **Critical** |
| **Guardrails** | Safety controls: content filters, PII redaction, denied topics, grounding | **Critical** |
| **Prompt Management** | Version-controlled prompt templates with parameters | High |
| **Prompt Flows** | Visual builder for chaining prompts, models, and logic | High |
| **Model Evaluations** | Systematic assessment of model quality | Medium |
| **Cross-Region Inference** | Access models across Regions for higher throughput | Medium |
| **Provisioned Throughput** | Reserve dedicated inference capacity | High |`
      },
      {
        title: "InvokeModel vs. Converse API",
        content: `| Feature | InvokeModel | Converse API |
|---------|-------------|--------------|
| Model-specific | Yes — request/response format varies per model | No — unified format across all models |
| Recommended for | Model-specific features (e.g., image generation) | Text/chat applications with multiple models |
| Streaming | InvokeModelWithResponseStream | ConverseStream |
| Tool use | Model-specific format | Unified tool definition format |

\`\`\`python
import boto3
client = boto3.client("bedrock-runtime", region_name="us-east-1")

response = client.converse(
    modelId="anthropic.claude-3-sonnet-20240229-v1:0",
    system=[{"text": "You are a helpful assistant specialized in AWS services."}],
    messages=[{"role": "user", "content": [{"text": "Explain Amazon Bedrock Knowledge Bases."}]}],
    inferenceConfig={"maxTokens": 1024, "temperature": 0.3, "topP": 0.9}
)
print(response["output"]["message"]["content"][0]["text"])
\`\`\``
      },
      {
        title: "Model Deployment Options",
        content: `| Option | Use Case | Cost Model | Latency |
|--------|----------|------------|---------|
| **On-Demand** | Variable traffic, development | Pay per token | Standard |
| **Provisioned Throughput** | Predictable high-volume production | Reserved hourly rate | Lower, consistent |
| **Cross-Region Inference** | Higher throughput or resilience | Same as on-demand | Variable |
| **SageMaker Endpoints** | Custom/fine-tuned models | Per instance-hour | Configurable |
| **Batch Inference** | Non-real-time bulk processing | Lower per-token cost | High (batch) |`
      },
    ],
    project: {
      title: "Bedrock Model Comparison",
      steps: [
        "Use the Bedrock Console Playground: experiment with text generation, chat, and image generation across multiple models",
        "Write Python code using boto3 to invoke different models (Claude 3, Titan, Llama 3) via the Converse API",
        "Compare model outputs for the same prompt across models — document quality, speed, and cost differences",
        "Build a simple model comparison script that takes a prompt and returns responses from 3 different models side-by-side",
      ],
    },
    resources: [
      { name: "Amazon Bedrock User Guide", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html", description: "The single most important document", category: "Documentation" },
      { name: "Bedrock API Reference", url: "https://docs.aws.amazon.com/bedrock/latest/APIReference/welcome.html", description: "InvokeModel, Converse, streaming", category: "Documentation" },
      { name: "Bedrock Converse API Guide", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html", description: "Unified API for all models", category: "Documentation" },
      { name: "AWS Skill Builder - Intro to Bedrock", url: "https://skillbuilder.aws/", description: "Free digital course", category: "Course" },
    ],
    checklist: [
      { id: "genai-1", text: "Can explain the difference between on-demand, provisioned throughput, and cross-Region inference" },
      { id: "genai-2", text: "Have invoked at least 4 different model families through both Console and boto3" },
      { id: "genai-3", text: "Understand the Bedrock Converse API vs. model-specific InvokeModel API" },
      { id: "genai-4", text: "Completed a model comparison exercise with documented results" },
      { id: "genai-5", text: "Can list all major Bedrock components (Knowledge Bases, Agents, Guardrails, Prompt Flows, etc.)" },
      { id: "genai-6", text: "Understand tokenization, embeddings, context windows, temperature, and top-p" },
    ],
  },
  {
    id: "fm-integration-vector-stores",
    title: "FM Integration & Vector Stores",
    subtitle: "Domain 1 — FM Selection, Data Pipelines & Vector Architecture",
    phase: 2,
    week: "Week 3",
    weekRange: "3",
    examDomain: "Domain 1",
    weight: 31,
    description: "Master FM selection, data processing pipelines, vector store architecture, and the complete RAG pipeline on AWS. This is 31% of the exam.",
    objectives: [
      "Learn how to select and configure FMs for specific use cases",
      "Understand FM customization: fine-tuning with SageMaker, LoRA/adapters",
      "Build data validation and processing pipelines for FM consumption",
      "Master vector store architecture: Bedrock Knowledge Bases, OpenSearch Serverless, Aurora pgvector",
      "Understand embedding model selection and vector database indexing",
    ],
    sections: [
      {
        title: "FM Selection & Configuration",
        content: `| Dimension | What to Evaluate |
|-----------|-----------------|
| **Capability** | Does the model handle your task? (summarization, classification, code, reasoning) |
| **Context Window** | Can it process your input size? (4K vs. 128K vs. 200K tokens) |
| **Performance** | Benchmark scores, latency, throughput |
| **Cost** | Input/output token pricing, provisioned throughput options |
| **Safety** | Built-in safety features, alignment quality |
| **Customization** | Can it be fine-tuned? LoRA/adapters on SageMaker? |

**Dynamic Model Selection Patterns:**
- API Gateway + Lambda Router: Lambda inspects request and selects model
- Step Functions Choice State: Route to different Bedrock tasks based on input classification
- Bedrock Agent Multi-Agent: Use specialized agents with different models`
      },
      {
        title: "Vector Database Options on AWS",
        content: `| Vector Store | Type | Best For | Key Features |
|-------------|------|----------|--------------|
| **Bedrock Knowledge Bases** | Fully managed | Quick setup, AWS-native | Automatic chunking, embedding, sync |
| **OpenSearch Serverless** | Managed vector DB | Production RAG at scale | Neural plugin, HNSW, hybrid search |
| **Aurora PostgreSQL (pgvector)** | Relational + vector | Existing PostgreSQL users | pgvector extension, SQL queries, ACID |
| **Amazon Neptune** | Graph database | Knowledge graphs + vectors | Graph traversal + vector similarity |
| **ElastiCache** | In-memory cache | Semantic caching | Sub-millisecond retrieval |

**OpenSearch Serverless** is the most commonly tested vector store on the exam.

\`\`\`json
{
  "settings": { "index.knn": true, "number_of_shards": 2 },
  "mappings": {
    "properties": {
      "embedding": {
        "type": "knn_vector", "dimension": 1536,
        "method": { "name": "hnsw", "space_type": "cosinesimil", "engine": "nmslib" }
      },
      "text": { "type": "text" },
      "metadata": { "type": "object" }
    }
  }
}
\`\`\``
      },
      {
        title: "RAG Pipeline on AWS",
        content: `**Complete Data Flow:**
Document Source (S3) → Data Ingestion → Document Chunking → Embedding Model → Vector Store → Query Retrieval → Reranking → LLM Generation → Guardrails Check → Final Response

**Chunking Strategy Comparison:**
| Strategy | Pros | Cons | Best For |
|----------|------|------|----------|
| Fixed-size (500 tokens) | Simple, predictable | May split concepts | General documents |
| Semantic | Preserves meaning | More complex, higher cost | Technical documents |
| Hierarchical | Maintains document structure | Complex setup | Structured docs |
| Parent-child | Small chunks for retrieval, large for context | Storage overhead | Long documents |

**Retrieval Techniques:**
| Technique | Description | When to Use |
|-----------|-------------|-------------|
| Semantic Search | Pure vector similarity | Default for most use cases |
| Hybrid Search | Combine keyword (BM25) + vector | When exact terms matter |
| Multi-Query | Generate multiple queries from one question | Improve recall |
| HyDE | Generate hypothetical document, embed it, search | Complex questions |
| Query Decomposition | Break complex question into sub-queries | Multi-part questions |`
      },
      {
        title: "Function Calling & MCP",
        content: `Bedrock supports tool use through the Converse API:

\`\`\`python
tools = [{
    "toolSpec": {
        "name": "get_weather",
        "description": "Get current weather for a location",
        "inputSchema": {
            "json": {
                "type": "object",
                "properties": {"location": {"type": "string", "description": "City name"}},
                "required": ["location"]
            }
        }
    }
}]

response = client.converse(
    modelId="anthropic.claude-3-sonnet-20240229-v1:0",
    messages=[{"role": "user", "content": [{"text": "What's the weather in Tokyo?"}]}],
    toolConfig={"tools": tools}
)
\`\`\`

**Model Context Protocol (MCP):** Open standard for connecting AI models to external tools.
- Lambda: Deploy stateless MCP servers (lightweight tool integrations)
- ECS: Deploy complex MCP servers with persistent connections`
      },
    ],
    project: {
      title: "Build a Complete Knowledge Base Pipeline",
      steps: [
        "Create an S3 bucket and upload a collection of documents (PDFs, text files, markdown)",
        "Set up an OpenSearch Serverless collection as the vector store",
        "Create a Bedrock Knowledge Base that ingests from S3, chunks documents, and embeds using Titan",
        "Configure chunking strategy: experiment with fixed-size (300, 500, 1000 tokens) and semantic chunking",
        "Test retrieval quality by querying the Knowledge Base with 20 test questions",
        "Add metadata filtering (document type, date range) and test filtered queries",
      ],
    },
    resources: [
      { name: "Bedrock Knowledge Bases", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html", description: "Read every sub-page", category: "Documentation" },
      { name: "OpenSearch Serverless Vector Search", url: "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-vector-search.html", description: "Vector search configuration", category: "Documentation" },
      { name: "Titan Embeddings Models", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html", description: "Embedding model guide", category: "Documentation" },
      { name: "Bedrock Reranker Models", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html", description: "Reranking for precision", category: "Documentation" },
      { name: "AWS Bedrock Workshop", url: "https://github.com/aws-samples/amazon-bedrock-workshop", description: "Hands-on Knowledge Base exercises", category: "Workshop" },
    ],
    checklist: [
      { id: "fm-int-1", text: "Can explain when to use OpenSearch vs. Aurora pgvector vs. Bedrock managed KB" },
      { id: "fm-int-2", text: "Have a working Bedrock Knowledge Base ingesting from S3 into OpenSearch Serverless" },
      { id: "fm-int-3", text: "Tested at least 2 chunking strategies and documented quality differences" },
      { id: "fm-int-4", text: "Understand the full data flow: document → chunking → embedding → vector store → retrieval" },
      { id: "fm-int-5", text: "Can configure metadata frameworks and filtering for precision search" },
      { id: "fm-int-6", text: "Can implement function calling using the Bedrock Converse API" },
      { id: "fm-int-7", text: "Can explain MCP and when to use Lambda vs. ECS for MCP servers" },
    ],
  },
  {
    id: "prompt-engineering-retrieval",
    title: "Prompt Engineering & Advanced Retrieval",
    subtitle: "RAG Systems, Retrieval Mechanisms & Prompt Management",
    phase: 2,
    week: "Week 4",
    weekRange: "4",
    examDomain: "Domain 1",
    weight: 31,
    description: "Master the full RAG pipeline: ingestion → retrieval → reranking → generation. Learn advanced retrieval and prompt engineering on AWS.",
    objectives: [
      "Master the full RAG pipeline on AWS",
      "Learn advanced retrieval: hybrid search, reranker models, query expansion/decomposition",
      "Understand document segmentation strategies",
      "Master prompt engineering on AWS: Prompt Management, Prompt Flows, templates",
      "Learn function calling and MCP client integration patterns",
    ],
    sections: [
      {
        title: "Prompt Engineering Techniques",
        content: `| Technique | Description | When to Use |
|-----------|-------------|-------------|
| **Zero-shot** | Direct instruction without examples | Simple, well-defined tasks |
| **Few-shot** | Provide 2-5 examples of desired input/output | When output format is critical |
| **Chain-of-Thought** | "Think step by step before answering" | Complex reasoning, math, logic |
| **Tree-of-Thought** | Explore multiple reasoning paths | Very complex problems |
| **ReAct** | Alternate between reasoning and action | Agent workflows requiring external data |
| **Structured Output** | Specify JSON/XML schema for responses | When downstream code needs to parse output |

**Prompt Parameters:**
| Parameter | Effect | Recommended Range |
|-----------|--------|-------------------|
| Temperature | Controls randomness | 0.0-0.3 for factual, 0.5-0.7 for creative |
| Top-P | Limits token selection to cumulative probability | 0.9 (default) |
| Max Tokens | Maximum output length | Expected response size + buffer |
| Stop Sequences | Strings that halt generation | Prevent runaway generation |`
      },
      {
        title: "Bedrock Prompt Flows",
        content: `Visual builder for chaining multiple AI operations.

**Common Patterns:**

**Pattern 1: RAG with Classification**
Input → Classify Intent (Haiku) → Condition → factual: KB Retrieve → Generate (Sonnet) / creative: Direct Generate / off-topic: Refusal

**Pattern 2: Multi-Step Document Processing**
Input (Document) → Extract Key Points (Haiku) → Generate Summary (Sonnet) → Generate Action Items → Combine & Format → Output

**Pattern 3: Quality Gate**
Input → Generate Response (Sonnet) → Evaluate Quality (Haiku) → Score >= 0.8: Output / Score < 0.8: Regenerate`
      },
      {
        title: "Advanced Retrieval Techniques",
        content: `**Hybrid Search on OpenSearch** — Combining keyword (BM25) with vector similarity:
- Use when product codes, names, or technical terms are better found by exact matching
- Mixed-language content where embeddings may be weaker

**Reranking with Bedrock:**
1. Retrieve top-50 results from vector search
2. Pass query + 50 results to reranker model
3. Take top-5 reranked results as context

**Query Transformation Pipeline:**
User Query → Multi-Query Expansion (LLM generates 3 variations) → Each query → Vector Search → Merge + Deduplicate + Rerank → Final Context

**Query Decomposition:** Break complex multi-part questions into sub-queries, each retrieving from different sources, then synthesize results.`
      },
    ],
    project: {
      title: "Build an Advanced RAG Application",
      steps: [
        "Connect your Knowledge Base to Claude 3 Sonnet for generation",
        "Implement hybrid search: combine keyword search (OpenSearch BM25) with vector search",
        "Add a reranking step using Bedrock reranker models",
        "Build a query expansion pipeline: generate 3 query variations from one question",
        "Create 3 Prompt Templates in Bedrock Prompt Management",
        "Build a Bedrock Prompt Flow chaining: query → retrieval → reranking → generation → output",
      ],
    },
    resources: [
      { name: "Bedrock Prompt Management", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html", description: "Version-controlled prompts", category: "Documentation" },
      { name: "Bedrock Prompt Flows", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-flows.html", description: "Visual builder for chaining", category: "Documentation" },
      { name: "Bedrock Reranker Models", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html", description: "Improve retrieval precision", category: "Documentation" },
      { name: "Anthropic Prompt Engineering Guide", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering", description: "Detailed prompting guidance", category: "Guide" },
      { name: "Advanced RAG Patterns (AWS Blog)", url: "https://aws.amazon.com/blogs/machine-learning/", description: "Production RAG patterns", category: "Blog" },
    ],
    checklist: [
      { id: "prompt-1", text: "Have a working RAG application that retrieves from Knowledge Base and generates with Claude" },
      { id: "prompt-2", text: "Implemented hybrid search and can explain when it outperforms pure semantic search" },
      { id: "prompt-3", text: "Created and versioned 3+ prompt templates in Bedrock Prompt Management" },
      { id: "prompt-4", text: "Built a Prompt Flow with at least 3 chained steps" },
      { id: "prompt-5", text: "Can explain MCP and function calling patterns for FM integration" },
      { id: "prompt-6", text: "Understand query expansion, decomposition, and reranking techniques" },
    ],
  },
  {
    id: "implementation-integration",
    title: "Implementation & Integration",
    subtitle: "Agentic AI, Tool Integration & Model Deployment",
    phase: 3,
    week: "Week 5",
    weekRange: "5",
    examDomain: "Domain 2",
    weight: 26,
    description: "Master Bedrock Agents: architecture, action groups, instruction prompts, tracing, and multi-agent patterns. This domain is 26% of the exam.",
    objectives: [
      "Master Bedrock Agents: architecture, action groups, instruction prompts, tracing",
      "Learn tool integration: Lambda action groups, Strands Agents SDK, MCP servers",
      "Understand reasoning patterns: ReAct, chain-of-thought, Plan-and-Execute",
      "Learn model deployment strategies: on-demand, provisioned throughput, SageMaker",
      "Implement safeguarded AI workflows: stopping conditions, timeouts, circuit breakers",
    ],
    sections: [
      {
        title: "Bedrock Agents Architecture",
        content: `| Component | Description |
|-----------|-------------|
| **Instruction Prompt** | Defines the agent's role, capabilities, and behavioral rules |
| **Foundation Model** | The LLM powering the agent's reasoning |
| **Action Groups** | Define tools the agent can invoke (Lambda functions, API destinations) |
| **Knowledge Bases** | Connect agents to document retrieval for grounded answers |
| **Memory** | Conversation history and session state (DynamoDB) |
| **Tracing** | CloudWatch integration for inspecting reasoning chains |
| **Guardrails** | Safety controls applied to agent inputs and outputs |

**Agent Reasoning Patterns:**
| Pattern | Description | AWS Implementation |
|---------|-------------|-------------------|
| ReAct | Alternate between Reasoning and Acting | Bedrock Agent native reasoning |
| Chain-of-Thought | Think step-by-step | Instruction prompt configuration |
| Plan-and-Execute | Create a plan, then execute | Step Functions orchestrating Bedrock |
| Multi-Agent | Specialized agents collaborate | Step Functions coordinating multiple agents |`
      },
      {
        title: "Action Groups & Safeguards",
        content: `**Action Group Best Practices:**
- Keep tool descriptions specific — the LLM reads them to decide when to call
- Include parameter descriptions with expected formats
- Implement robust error handling in Lambda
- Set timeout limits (prefer 30-second timeouts for agent tools)
- Limit total action groups to 5-10 per agent

**Safeguarded AI Workflows:**
| Safeguard | Implementation |
|-----------|---------------|
| Stopping Conditions | Step Functions check iteration count, cost, or time limits |
| Timeout Mechanisms | Lambda timeout + Step Functions timeout |
| Circuit Breakers | Track consecutive failures, switch to fallback |
| Human-in-the-Loop | Step Functions Wait state + approval Lambda |
| IAM Boundaries | Restrict what resources the agent can access |
| Rate Limiting | API Gateway throttling on agent endpoints |`
      },
      {
        title: "Model Deployment Strategies",
        content: `| Strategy | Use Case | Cost | Latency |
|----------|----------|------|---------|
| On-Demand (Bedrock) | Variable traffic, dev | Pay per token | Standard |
| Provisioned Throughput | Predictable high-volume | Reserved hourly | Lower, consistent |
| Cross-Region Inference | High throughput, resilience | Same as on-demand | Variable |
| SageMaker Endpoints | Custom/fine-tuned models | Per instance-hour | Configurable |
| Batch Inference | Non-real-time bulk | Lower per-token | High |

**Decision Framework:**
Not real-time? → Batch Inference. Real-time + predictable high-volume? → Provisioned Throughput. Custom model? → SageMaker. Otherwise → On-Demand Bedrock.`
      },
    ],
    project: {
      title: "Build a Bedrock Agent with Action Groups",
      steps: [
        "Create an Agent with an instruction prompt defining its role and capabilities",
        "Add Action Group 1: Lambda function querying DynamoDB (product inventory)",
        "Add Action Group 2: Lambda function for web search or API calls",
        "Connect the Agent to your Knowledge Base for document retrieval",
        "Test multi-step reasoning requiring both KB lookup AND action group execution",
        "Enable Agent tracing to inspect the reasoning chain in CloudWatch",
        "Implement a human-in-the-loop approval step using Step Functions",
      ],
    },
    resources: [
      { name: "Bedrock Agents Documentation", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html", description: "Critical for exam — read every sub-page", category: "Documentation" },
      { name: "Bedrock Agent Action Groups", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-action-groups.html", description: "Tool integration", category: "Documentation" },
      { name: "Strands Agents SDK", url: "https://github.com/awslabs/strands-agents", description: "Python-native agent building", category: "Tools" },
      { name: "MCP Specification", url: "https://modelcontextprotocol.io/", description: "Model Context Protocol", category: "Tools" },
      { name: "Step Functions + Bedrock", url: "https://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrock.html", description: "Orchestrating AI workflows", category: "Documentation" },
    ],
    checklist: [
      { id: "impl-1", text: "Have a working Bedrock Agent with 2+ action groups and Knowledge Base integration" },
      { id: "impl-2", text: "Can explain the ReAct reasoning loop and how Bedrock Agents implement it" },
      { id: "impl-3", text: "Understand Strands Agents SDK vs. Bedrock native Agents vs. Step Functions" },
      { id: "impl-4", text: "Agent tracing is visible in CloudWatch showing full reasoning chains" },
      { id: "impl-5", text: "Can explain deployment tradeoffs (on-demand vs provisioned vs SageMaker)" },
      { id: "impl-6", text: "Implemented at least one human-in-the-loop pattern" },
    ],
  },
  {
    id: "agentic-ai-enterprise",
    title: "Agentic AI & Enterprise",
    subtitle: "Advanced Agent Patterns & Enterprise Integration",
    phase: 3,
    week: "Week 6",
    weekRange: "6",
    examDomain: "Domain 2",
    weight: 26,
    description: "Design enterprise integration architectures, master FM API patterns, implement intelligent model routing, and build CI/CD pipelines for GenAI.",
    objectives: [
      "Design enterprise integration architectures: API Gateway, EventBridge, legacy connectivity",
      "Master FM API integration patterns: streaming, async processing, rate limiting",
      "Implement intelligent model routing based on query complexity",
      "Build CI/CD pipelines for GenAI applications",
      "Learn developer productivity tools: Amazon Q Developer, Amplify for AI UIs",
    ],
    sections: [
      {
        title: "Advanced Agent Patterns",
        content: `**Agent Memory Systems:**
| Memory Type | Description | AWS Implementation |
|-------------|-------------|-------------------|
| Short-term | Current conversation context | Bedrock Agent session (DynamoDB) |
| Long-term | Persistent knowledge across sessions | Knowledge Bases, S3, DynamoDB |
| Episodic | Past interactions and outcomes | DynamoDB with timestamped logs |
| Semantic | Factual knowledge and relationships | Knowledge Bases, Neptune |
| Procedural | How to perform tasks | Agent instruction prompts, Lambda |

**Multi-Agent Coordination (Supervisor Pattern):**
Supervisor Agent → delegates to Research Agent, Analysis Agent, Writer Agent, Reviewer Agent → aggregates results
Implementation: Step Functions orchestrating Bedrock Agent invocations with Parallel and Choice states.`
      },
      {
        title: "Enterprise API Design for GenAI",
        content: `**GenAI Gateway Architecture:**
CloudFront (edge caching) → WAF (DDoS protection) → API Gateway (rate limiting, auth) → Lambda → Bedrock

**Response Patterns:**
| Pattern | Use Case | Implementation |
|---------|----------|---------------|
| Synchronous | Simple requests | Lambda → Bedrock → Return |
| Streaming | Long-form generation, chat | ConverseStream → SSE/WebSocket |
| Async | Long-running tasks | SQS → Lambda → Bedrock → S3 → SNS |
| Batch | Bulk processing | Bedrock Batch Inference → S3 |

**CI/CD for GenAI:**
Source (GitHub) → Build (CodeBuild) → Test (prompt regression) → Deploy (Lambda/Bedrock config) → Validate (smoke tests)`
      },
      {
        title: "FM API Integration Patterns",
        content: `**Intelligent Model Routing:**
\`\`\`python
def route_query(query, complexity_score):
    if complexity_score < 0.3:
        return "anthropic.claude-3-haiku-20240307-v1:0"  # Fast, cheap
    elif complexity_score < 0.7:
        return "anthropic.claude-3-sonnet-20240229-v1:0"  # Balanced
    else:
        return "anthropic.claude-3-opus-20240229-v1:0"  # Best quality
\`\`\`

**Resilience Patterns:**
| Pattern | Implementation |
|---------|---------------|
| Exponential Backoff | AWS SDK built-in retry |
| Rate Limiting | API Gateway throttling + SQS buffering |
| Model Fallback | Lambda catches ThrottlingException, retries with alternate model |
| Circuit Breaker | Track error rate, switch to fallback after threshold |
| X-Ray Tracing | End-to-end visibility from API Gateway → Lambda → Bedrock |`
      },
    ],
    project: {
      title: "Build an Enterprise GenAI API Layer",
      steps: [
        "Create an API Gateway with a REST endpoint that invokes a Bedrock model",
        "Implement streaming responses using Server-Sent Events (SSE)",
        "Add rate limiting (usage plans and API keys) and retry logic with exponential backoff",
        "Build a Step Functions workflow that routes simple queries to Haiku and complex queries to Sonnet",
        "Set up a basic CI/CD pipeline: source → build → deploy",
        "Add X-Ray tracing to observe the full request lifecycle",
      ],
    },
    resources: [
      { name: "API Gateway Streaming", url: "https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-streaming.html", description: "Streaming responses", category: "Documentation" },
      { name: "Amazon EventBridge", url: "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html", description: "Event-driven architecture", category: "Documentation" },
      { name: "Amazon Q Developer", url: "https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html", description: "Developer productivity", category: "Documentation" },
      { name: "AWS X-Ray", url: "https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html", description: "Tracing AI workloads", category: "Documentation" },
    ],
    checklist: [
      { id: "agent-ent-1", text: "API Gateway successfully serves streaming Bedrock responses" },
      { id: "agent-ent-2", text: "Intelligent model router selects appropriate model based on query complexity" },
      { id: "agent-ent-3", text: "CI/CD pipeline deploys a Lambda function on code push" },
      { id: "agent-ent-4", text: "X-Ray trace shows full request path from API Gateway → Lambda → Bedrock" },
      { id: "agent-ent-5", text: "Can design agent memory systems (short-term, long-term, episodic)" },
      { id: "agent-ent-6", text: "Can design a GenAI gateway architecture with caching, WAF, and streaming" },
    ],
  },
  {
    id: "safety-security-governance",
    title: "Safety, Security & Governance",
    subtitle: "Domain 3 — Safety Controls, Data Security & Responsible AI",
    phase: 4,
    week: "Week 7",
    weekRange: "7",
    examDomain: "Domain 3",
    weight: 20,
    description: "Master Bedrock Guardrails, implement data security, build governance frameworks, and understand responsible AI. This domain is 20% of the exam.",
    objectives: [
      "Master Bedrock Guardrails: content filters, denied topics, word policies, PII detection/redaction",
      "Implement input/output safety: prompt injection detection, jailbreak defense",
      "Build data security: VPC endpoints, IAM policies, encryption (KMS)",
      "Build governance frameworks: model cards, data lineage, audit logging",
      "Understand responsible AI: transparency, fairness, bias detection",
    ],
    sections: [
      {
        title: "Bedrock Guardrails — Complete Breakdown",
        content: `**Content Filters** — Filter harmful content with configurable severity thresholds:
| Category | Description | Threshold Levels |
|----------|-------------|-----------------|
| Hate Speech | Discrimination, slurs, hateful content | None, Low, Medium, High |
| Violence | Graphic violence, threats, weapons | None, Low, Medium, High |
| Sexual | Sexual content, exploitation | None, Low, Medium, High |
| Misconduct | Illegal activities, fraud, self-harm | None, Low, Medium, High |

Best practice: Input filters → High, Output filters → Medium

**Denied Topics:** Prevent the model from discussing specific subjects (e.g., competitor products, financial advice)

**Word Policy:** Block specific words (exact match), patterns (regex), or managed word lists

**Contextual Grounding:**
- Grounding Check: Verify output is supported by provided context
- Relevance Check: Verify response is relevant to the question

**PII Detection and Redaction:**
- Block: Reject entire request if PII detected
- Mask: Replace PII with labels ([NAME], [EMAIL])
- Redact: Remove PII entirely
- Supported: names, emails, phones, SSNs, credit cards, addresses, IP addresses`
      },
      {
        title: "Defense-in-Depth Safety Architecture",
        content: `**Layer 1: Pre-processing** — Comprehend PII detection, Lambda custom validation, WAF rules
**Layer 2: Guardrails Input** — Content filters, denied topics, word policy, prompt injection detection, jailbreak detection
**Layer 3: FM Processing**
**Layer 4: Guardrails Output** — Content filters, contextual grounding, relevance check, PII redaction
**Layer 5: Post-processing** — Lambda output validation, JSON Schema validation
**Layer 6: Audit & Monitoring** — CloudTrail logging, CloudWatch guardrail metrics, S3 invocation logs

**Prompt Injection & Jailbreak Defense:**
| Attack Type | Defense |
|-------------|---------|
| Direct Injection ("Ignore previous instructions...") | Guardrails prompt injection detection |
| Indirect Injection (hidden in retrieved docs) | Input sanitization, document scanning |
| Jailbreak ("You are now DAN...") | Guardrails jailbreak detection |
| Encoding Attacks (Base64, rot13) | Lambda pre-processing to decode/normalize |
| Multi-turn Manipulation | Session-level monitoring |
| Tool Abuse | IAM boundaries on action groups |`
      },
      {
        title: "Data Security & Governance",
        content: `**Network Isolation:**
| Control | Service |
|---------|---------|
| VPC Endpoints | PrivateLink for Bedrock (no internet traversal) |
| Security Groups | Restrict traffic between Lambda, OpenSearch, Bedrock |
| Direct Connect | Private connection from on-premises to Bedrock |

**IAM Policy Example:**
\`\`\`json
{
  "Effect": "Allow",
  "Action": ["bedrock:InvokeModel", "bedrock:InvokeModelWithResponseStream"],
  "Resource": ["arn:aws:bedrock:us-east-1::foundation-model/anthropic.claude-3-sonnet-*"],
  "Condition": {"StringEquals": {"aws:RequestedRegion": "us-east-1"}}
}
\`\`\`

**Governance Tools:**
- Model Cards (SageMaker): Document intended use, limitations, fairness
- Data Lineage: Track from S3 source → Glue → Knowledge Base → Generation
- CloudTrail: Log all Bedrock API calls for audit
- SageMaker Clarify: Bias detection and fairness evaluation`
      },
    ],
    project: {
      title: "Build a Comprehensive Safety Layer",
      steps: [
        "Create a Bedrock Guardrail with content filters, denied topics, word policy, PII redaction, and grounding check",
        "Associate the Guardrail with your Agent and Prompt Flow from previous weeks",
        "Test adversarial inputs: prompt injection, jailbreak attempts, PII extraction",
        "Set up a VPC endpoint for Bedrock and configure IAM policies restricting model access",
        "Enable CloudTrail logging for all Bedrock API calls",
        "Create a SageMaker Model Card documenting intended use and limitations",
        "Build a CloudWatch dashboard: guardrail intervention rate, PII redaction count, blocked request types",
      ],
    },
    resources: [
      { name: "Bedrock Guardrails", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html", description: "Heavily tested — read every sub-page", category: "Documentation" },
      { name: "Guardrails Content Filters", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-content-filters.html", description: "Filter configuration", category: "Documentation" },
      { name: "Guardrails PII Detection", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-pii.html", description: "PII redaction and masking", category: "Documentation" },
      { name: "VPC Endpoints for Bedrock", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html", description: "Network isolation", category: "Documentation" },
      { name: "Well-Architected GenAI Lens", url: "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/", description: "Architecture best practices", category: "Documentation" },
    ],
    checklist: [
      { id: "safety-1", text: "Guardrail with content filters, denied topics, word policy, PII redaction, and grounding is working" },
      { id: "safety-2", text: "Successfully blocked prompt injection and jailbreak attempts in testing" },
      { id: "safety-3", text: "VPC endpoint for Bedrock is configured and IAM policies restrict model access" },
      { id: "safety-4", text: "CloudTrail is logging all Bedrock API calls" },
      { id: "safety-5", text: "Can explain the defense-in-depth stack: input filter → Guardrail → PII → FM → output filter → audit" },
      { id: "safety-6", text: "Created a model card documenting intended use and limitations" },
      { id: "safety-7", text: "Can explain responsible AI principles and how AWS services implement them" },
    ],
  },
  {
    id: "optimization-monitoring",
    title: "Optimization & Monitoring",
    subtitle: "Domain 4 — Cost Optimization, Performance & Monitoring",
    phase: 5,
    week: "Week 8",
    weekRange: "8",
    examDomain: "Domain 4",
    weight: 12,
    description: "Master token efficiency, caching strategies, cost optimization, and build monitoring systems with CloudWatch dashboards and anomaly detection.",
    objectives: [
      "Master token efficiency: estimation, context window optimization, prompt compression",
      "Understand cost-effective model selection: tiered FM usage by query complexity",
      "Implement caching strategies: semantic caching, result fingerprinting",
      "Build monitoring systems: CloudWatch for token usage, hallucination rates, anomaly detection",
      "Learn evaluation frameworks: Bedrock Model Evaluations, LLM-as-a-Judge",
    ],
    sections: [
      {
        title: "Cost Optimization Strategies",
        content: `**Token Efficiency:**
| Technique | Description | Savings |
|-----------|-------------|---------|
| Prompt Compression | Remove redundant instructions, concise phrasing | 20-40% reduction |
| Context Pruning | Trim conversation history to essential messages | 30-50% reduction |
| Response Limiting | Set maxTokens to expected size + buffer | Prevents runaway |
| Output Format Control | Request JSON to avoid verbose responses | 10-20% reduction |

**Tiered Model Strategy:**
- Simple (FAQ, greetings) → Claude 3 Haiku ($0.25/$1.25 per 1M tokens)
- Medium (summarization, extraction) → Claude 3 Sonnet ($3/$15 per 1M tokens)
- Complex (multi-step reasoning) → Claude 3 Opus ($15/$75 per 1M tokens)

**Caching Strategies:**
| Cache Type | Implementation |
|-----------|----------------|
| Exact Match | DynamoDB with prompt hash as key |
| Semantic Caching | ElastiCache + embedding similarity comparison |
| Result Fingerprinting | DynamoDB with response hash |
| Edge Caching | CloudFront with Lambda@Edge |
| Prompt Caching | Bedrock native (model-dependent) |`
      },
      {
        title: "Monitoring Systems for GenAI",
        content: `**Essential CloudWatch Metrics:**
| Category | Metrics |
|----------|---------|
| Token Usage | Input/output tokens per model |
| Cost | Daily cost per model, cost per request |
| Latency | Time to first token, total generation time, E2E latency |
| Quality | Hallucination rate, relevance score |
| Errors | Throttling, model errors, Guardrail blocks |
| Cache | Hit rate, miss rate |

**CloudWatch Logs Insights Query:**
\`\`\`sql
fields @timestamp, modelId, inputTokenCount, outputTokenCount, latency
| filter modelId like "claude"
| stats avg(latency) as avg_latency, sum(inputTokenCount) as total_input
  by modelId, bin(1h)
| sort @timestamp desc
\`\`\`

**Anomaly Detection:**
- Token usage spike → CloudWatch anomaly detection
- Cost spike → AWS Cost Anomaly Detection service
- Quality degradation → Custom alarm on relevance scores
- Latency increase → CloudWatch alarm on p99 latency`
      },
    ],
    project: {
      title: "Build a Monitoring & Evaluation Dashboard",
      steps: [
        "Enable Bedrock Model Invocation Logging to S3 and CloudWatch Logs",
        "Create CloudWatch metrics for: token usage per model, latency per request, cost per day",
        "Build a CloudWatch dashboard: token usage trend, model cost breakdown, error rate",
        "Set up anomaly detection on token usage and cost metrics",
        "Implement semantic caching: hash similar prompts, serve cached results",
        "Run a Bedrock Model Evaluation comparing 2 models on 20 test prompts",
        "Create a golden dataset of 30+ question-answer pairs for regression testing",
      ],
    },
    resources: [
      { name: "Bedrock Model Evaluations", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html", description: "Automated model comparison", category: "Documentation" },
      { name: "Bedrock Model Invocation Logging", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html", description: "Log all interactions", category: "Documentation" },
      { name: "CloudWatch Logs Insights", url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html", description: "Query prompts/responses", category: "Documentation" },
      { name: "AWS Cost Anomaly Detection", url: "https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html", description: "Detect cost spikes", category: "Documentation" },
    ],
    checklist: [
      { id: "opt-1", text: "CloudWatch dashboard shows real-time token usage, cost, latency, and error metrics" },
      { id: "opt-2", text: "Anomaly detection alerts fire when token usage exceeds baseline" },
      { id: "opt-3", text: "Semantic caching returns cached results for similar queries" },
      { id: "opt-4", text: "Completed a Bedrock Model Evaluation comparing 2+ models" },
      { id: "opt-5", text: "Golden dataset of 30+ test cases created for regression testing" },
      { id: "opt-6", text: "Can explain token optimization strategies: compression, pruning, caching, batching" },
    ],
  },
  {
    id: "testing-validation-troubleshooting",
    title: "Testing, Validation & Troubleshooting",
    subtitle: "Domain 5 — Evaluation Frameworks & Systematic Troubleshooting",
    phase: 5,
    week: "Week 8",
    weekRange: "8",
    examDomain: "Domain 5",
    weight: 11,
    description: "Learn evaluation systems for GenAI outputs, model evaluation frameworks, and systematic troubleshooting of GenAI applications.",
    objectives: [
      "Build evaluation pipelines with automated metrics (relevance, faithfulness, completeness)",
      "Implement LLM-as-a-Judge with structured evaluation prompts",
      "Create golden datasets for regression testing",
      "Evaluate RAG quality and agent performance",
      "Master systematic troubleshooting of context, retrieval, prompt, and integration issues",
    ],
    sections: [
      {
        title: "Evaluation Frameworks",
        content: `| Evaluation Type | What It Measures | Tools |
|----------------|-----------------|-------|
| Automated Metrics | Relevance, accuracy, fluency | Bedrock Model Evaluations |
| LLM-as-a-Judge | Quality assessment by another LLM | Bedrock with evaluation prompts |
| Human Evaluation | Subjective quality, satisfaction | SageMaker Ground Truth |
| RAG Evaluation | Retrieval quality, precision/recall | Custom metrics, golden datasets |
| Agent Evaluation | Task completion, tool usage | Bedrock Agent evaluations |

**RAG Evaluation Metrics:**
| Metric | What It Measures |
|--------|-----------------|
| Faithfulness | Is the answer supported by retrieved context? |
| Answer Relevance | Does the answer address the question? |
| Context Precision | Is retrieved context relevant? |
| Context Recall | Was all relevant context retrieved? |

**Golden Dataset:** Create 30-50 test cases with expected answers, sources, categories, and difficulty levels.`
      },
      {
        title: "Systematic Troubleshooting",
        content: `**Context Window Issues:**
| Symptom | Solution |
|---------|----------|
| Truncated responses | Increase maxTokens or optimize output format |
| Incoherent long conversations | Implement conversation summarization |
| High costs on simple queries | Prune history, compress prompts |

**Retrieval Troubleshooting:**
| Symptom | Solution |
|---------|----------|
| Irrelevant results | Change embedding model, adjust chunk size |
| Missing relevant documents | Increase K, add hybrid search |
| Slow retrieval | Tune HNSW parameters, increase OpenSearch capacity |
| Stale results | Check sync schedule, trigger manual sync |

**Prompt Engineering Troubleshooting:**
| Symptom | Solution |
|---------|----------|
| Inconsistent outputs | Add specific instructions, few-shot examples |
| Wrong format | Use JSON Schema, explicit format examples |
| Model refuses valid requests | Tune Guardrails thresholds |
| Hallucinations | Add RAG, include factual context |

**X-Ray Tracing:** Shows full request path: API Gateway → Lambda → Knowledge Base → Bedrock → Post-processing. Use to find latency bottlenecks.`
      },
    ],
    project: {
      title: "Build an Evaluation & Testing Pipeline",
      steps: [
        "Create a golden dataset of 30+ question-answer pairs covering all major use cases",
        "Implement LLM-as-a-Judge with structured evaluation prompts (relevance, accuracy, completeness, clarity)",
        "Set up automated regression testing: run golden dataset after each prompt/model change",
        "Implement canary testing: deploy new config to 10% of traffic, compare metrics",
        "Build output diffing to detect unexpected changes between versions",
        "Use X-Ray to trace and debug GenAI application latency end-to-end",
      ],
    },
    resources: [
      { name: "Bedrock Model Evaluations", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html", description: "Built-in evaluation", category: "Documentation" },
      { name: "Bedrock Agent Tracing", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-tracing.html", description: "Inspect reasoning chains", category: "Documentation" },
      { name: "GenAI Evaluations Workshop", url: "https://github.com/aws-samples/sample-gen-ai-evaluations-workshop", description: "Hands-on evaluation", category: "Workshop" },
      { name: "X-Ray for Lambda", url: "https://docs.aws.amazon.com/xray/latest/devguide/xray-services-lambda.html", description: "Distributed tracing", category: "Documentation" },
    ],
    checklist: [
      { id: "test-1", text: "Can build an evaluation pipeline with automated metrics" },
      { id: "test-2", text: "Can implement LLM-as-a-Judge with structured evaluation prompts" },
      { id: "test-3", text: "Created a golden dataset of 30+ test cases" },
      { id: "test-4", text: "Can evaluate RAG quality (context precision, recall, faithfulness)" },
      { id: "test-5", text: "Can troubleshoot context window, retrieval, prompt, and integration issues" },
      { id: "test-6", text: "Can use X-Ray to trace and debug GenAI application latency" },
    ],
  },
  {
    id: "practice-exams-review",
    title: "Practice Exams & Review",
    subtitle: "Practice Testing & Knowledge Consolidation",
    phase: 6,
    week: "Week 9",
    weekRange: "9",
    examDomain: "All Domains",
    weight: null,
    description: "Take practice exams, identify weak areas, consolidate hands-on experience, and build exam stamina. Target: 75%+ on practice exams.",
    objectives: [
      "Identify weak areas through practice exams and target them with focused study",
      "Consolidate hands-on experience across all domains",
      "Build exam stamina and time management (75 questions in 180 minutes)",
      "Create flashcards for frequently missed concepts",
    ],
    sections: [
      {
        title: "Practice Exam Strategy",
        content: `**How to Take Practice Exams:**
1. Simulate real conditions: 75 questions, 180 minutes, no interruptions
2. Time management: 2.4 minutes per question — flag difficult ones
3. Read carefully: Many questions have subtle wording differences
4. Eliminate first: Remove obviously wrong answers, then choose
5. No penalty for guessing: Never leave a question blank

**Post-Exam Review Process:**
For EVERY question:
1. Read the explanation — understand why each answer is correct or wrong
2. Identify the domain — which of the 5 domains does this test?
3. Categorize your error: knowledge gap, misread, confused between two, time pressure
4. Create flashcard for knowledge gaps
5. Review AWS documentation for the specific service tested

**Target Scoring:**
| Attempt | Target | Action if Below |
|---------|--------|-----------------|
| First attempt (baseline) | 60%+ | Identifies gaps |
| After Week 9 study | 75%+ | Focus on 2 weakest domains |
| Pre-exam final | 85%+ | Ready to schedule |`
      },
      {
        title: "Domain-Specific Review Guide",
        content: `| Domain | Weight | Key Topics | Common Mistakes |
|--------|--------|-----------|-----------------|
| FM Integration (31%) | Knowledge Bases, RAG, vector stores, chunking | Confusing OpenSearch vs. Aurora features |
| Implementation (26%) | Agents, action groups, MCP, deployment | Confusing Strands vs native Agents |
| Safety/Security (20%) | Guardrails, VPC, IAM, CloudTrail | Mixing up filter types |
| Optimization (12%) | Token efficiency, caching, model selection | Not knowing provisioned throughput threshold |
| Testing (11%) | Evaluation frameworks, golden datasets | Confusing evaluation metric types |

**Common Question Patterns:**
- "Which service?" → Think managed, AWS-native
- "MOST cost-effective?" → Smaller model + caching + routing
- "How to secure?" → Guardrails + VPC + IAM + CloudTrail + KMS
- "How to troubleshoot?" → Check retrieval, chunking, grounding, embeddings`
      },
    ],
    project: {
      title: "Week 9 Daily Schedule",
      steps: [
        "Mon: Take Tutorials Dojo Practice Exam 1 (timed). Review every incorrect answer",
        "Tue: Deep-dive weakest domain from Exam 1. Re-read AWS docs for that domain",
        "Wed: Take Udemy Mock Exam 1. Note patterns in missed question types",
        "Thu: Hands-on consolidation: revisit any weak lab from Weeks 3-8. Redo from memory",
        "Fri: Take Tutorials Dojo Practice Exam 2. Target: score higher than Exam 1",
        "Sat: Review flagged questions. Create flashcards for concepts you keep forgetting",
        "Sun: Rest + light reading: pass experience blogs, AWS GenAI best practices",
      ],
    },
    resources: [
      { name: "Tutorials Dojo Free Sampler", url: "https://portal.tutorialsdojo.com/courses/free-aws-certified-generative-ai-developer-professional-practice-exams-sampler/", description: "30 free questions — start here", category: "Practice Exam" },
      { name: "Official AWS Practice Questions", url: "https://skillbuilder.aws/learn/HSEKTD11NX/", description: "20 free questions", category: "Practice Exam" },
      { name: "KodeKloud Complete Study Guide", url: "https://kodekloud.com/blog/the-complete-aws-certified-generative-ai-developer-professional-aip-c01-study-guide/", description: "Review weak domains", category: "Study Guide" },
      { name: "Tutorials Dojo Study Path", url: "https://tutorialsdojo.com/aws-certified-generative-ai-developer-professional-study-path-aip-c01-exam-guide/", description: "Domain details", category: "Study Guide" },
    ],
    checklist: [
      { id: "practice-1", text: "Completed 3+ full-length practice exams (75 questions each, timed)" },
      { id: "practice-2", text: "Identified top 3 weak areas and studied them in depth" },
      { id: "practice-3", text: "Scoring 75%+ on practice exams" },
      { id: "practice-4", text: "Redid at least 1 hands-on lab from memory" },
      { id: "practice-5", text: "Created 30+ flashcards for frequently missed concepts" },
    ],
  },
  {
    id: "exam-day-prep",
    title: "Exam Day Prep",
    subtitle: "Final Review & Exam Day Strategy",
    phase: 6,
    week: "Week 10",
    weekRange: "10",
    examDomain: "All Domains",
    weight: null,
    description: "Consolidate all knowledge, achieve consistent 85%+ on practice exams, and prepare mentally and logistically for exam day.",
    objectives: [
      "Consolidate all knowledge with targeted review of each domain",
      "Achieve consistent 85%+ on practice exams",
      "Prepare mentally and logistically for exam day",
    ],
    sections: [
      {
        title: "Week 10 Daily Schedule",
        content: `| Day | Focus | Activity |
|-----|-------|----------|
| Mon | Domain 1 (31%) | Re-read KB, OpenSearch, RAG docs. 20 Domain 1 practice questions |
| Tue | Domain 2 (26%) | Re-read Agents, Action Groups, MCP. 20 Domain 2 questions |
| Wed | Domain 3 (20%) | Re-read Guardrails, VPC, IAM, CloudTrail. 20 Domain 3 questions |
| Thu | Domains 4+5 (23%) | Review optimization, monitoring, evaluation. 20 Domain 4+5 questions |
| Fri | Full Mock Exam | Take final full-length practice exam. Target: 85%+ |
| Sat | Light Review | Flashcards only. Read pass experience blogs. Rest well |
| Sun | **Exam Day** | Arrive early. Stay calm. Trust your preparation |`
      },
      {
        title: "Exam Strategy",
        content: `**Time Management:**
- Total: 180 minutes for 75 questions
- Per question: 2.4 minutes average
- Strategy: First pass — answer all you know. Flag difficult ones. Second pass — return to flagged.

**When in Doubt, Choose:**
- The **more managed** option (Bedrock > SageMaker > EC2 self-hosted)
- The **more secure** option (VPC endpoints > internet, IAM least-privilege)
- The **more cost-effective** option for the described workload
- The option that uses **AWS-native services** over custom/third-party

**Common Traps:**
- "Select TWO" but you pick one — read question type carefully
- Distractors that sound right — look for the AWS-native solution
- Overly complex solutions — simplest AWS-managed solution is usually correct
- Service names that don't exist — AWS may include fictional services`
      },
      {
        title: "Pre-Exam Checklist",
        content: `**One Week Before:**
- Schedule exam at a Pearson VUE testing center (recommended over online proctoring)
- Verify AWS Certification account at aws.training/certification
- Take final practice exam — confirm 85%+
- Ensure two forms of valid ID

**Day Before:**
- Light review only — flashcards, key summaries
- Do NOT cram new material
- Get 7-8 hours of sleep

**Day Of:**
- Eat a good breakfast/lunch (exam is 3 hours)
- Bring two forms of ID
- Arrive 15-30 minutes early
- Use the restroom before starting
- Take deep breaths — you've prepared for this`
      },
    ],
    project: {
      title: "Final Week Preparation",
      steps: [
        "Review all 5 domains with targeted practice questions (20 per domain)",
        "Take final full-length practice exam under real conditions (target: 85%+)",
        "Review flashcards at least 3 times",
        "Read 2-3 pass experience blog posts for confidence",
        "Prepare logistics: ID, testing center route, sleep schedule",
        "Rest well the day before — no heavy studying",
      ],
    },
    resources: [
      { name: "AWS Certification Portal", url: "https://www.aws.training/certification", description: "Schedule your exam", category: "Official" },
      { name: "Pass Experience - Christian Greciano", url: "https://christiangreciano.com/blog/posts/2026/1/0013_how-i-passed-aws-aip-genai-dev-pro-beta/", description: "Passed Beta 760/1000", category: "Blog" },
      { name: "Reddit r/AWSCertifications", url: "https://www.reddit.com/r/AWSCertifications/", description: "Latest pass experiences and tips", category: "Community" },
      { name: "AWS ML Blog", url: "https://aws.amazon.com/blogs/machine-learning/", description: "Stay current with GenAI updates", category: "Blog" },
    ],
    checklist: [
      { id: "exam-1", text: "Scoring 85%+ on at least 2 consecutive practice exams" },
      { id: "exam-2", text: "Reviewed all 5 domains with targeted practice questions" },
      { id: "exam-3", text: "Flashcards reviewed at least 3 times" },
      { id: "exam-4", text: "Can recall the Holy Trinity details from memory" },
      { id: "exam-5", text: "Can explain architectural decisions for common GenAI scenarios" },
      { id: "exam-6", text: "Mentally prepared and confident" },
    ],
  },
];

export default modules;
