# AWS Certified Generative AI Developer - Professional (AIP-C01)

## Week-by-Week Learning Plan

A structured 10-week learning plan to pass the AWS Certified Generative AI Developer - Professional exam, covering all five exam domains with hands-on labs, practice exams, and exam-day strategy.

---

## Daily Time Commitment Guide

| Schedule | Hours/Day | Weekly Total | Notes |
|----------|-----------|--------------|-------|
| Part-time (recommended) | 2-3 hours | 14-21 hours | Sustainable for working professionals |
| Intensive | 4-5 hours | 28-35 hours | Faster progress, higher burnout risk |
| Weekend-heavy | 1 hr weekdays + 4-5 hr weekends | 13-15 hours | Minimum viable pace |

**Suggested Daily Breakdown (2-3 hours):**

- 45 min: Watch video course lectures / read AWS documentation
- 75 min: Hands-on labs in the AWS Console and code
- 30 min: Review notes, flashcards, and practice questions

---

## Phase 1: AWS Prerequisites & GenAI Fundamentals (Weeks 1-2)

### Week 1: AWS Core Services Refresher & Generative AI Concepts

**Learning Objectives:**

- Refresh core AWS services: Lambda, API Gateway, S3, DynamoDB, Step Functions, IAM
- Understand the generative AI landscape: foundation models, embeddings, RAG, agents
- Set up your AWS environment for hands-on labs (Bedrock model access, IAM roles, budgets)
- Understand the AIP-C01 exam structure, domains, and weightings

**Key Resources:**

- [AWS Skill Builder - Exam Prep Plan for AIP-C01](https://skillbuilder.aws/category/exam-prep/generative-ai-developer-professional-AIP-C01) (free, official)
- [Official AIP-C01 Exam Guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html) (read all domain descriptions)
- Udemy - Stephane Maarek: "Ultimate AWS Certified Generative AI Developer Professional" — Sections 1-3 (intro + AWS refresher)
- [AWS Lambda Developer Guide](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) (skim for refresher)
- [AWS Step Functions Concepts](https://docs.aws.amazon.com/step-functions/latest/dg/concepts.html) (state machines, workflows)
- [IAM Best Practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) (least privilege, roles, policies)
- Blog: [What is Generative AI? (AWS)](https://aws.amazon.com/what-is/generative-ai/)

**Hands-on Project:**

- Set up your AWS environment: enable Bedrock model access for Claude, Titan, Llama, and Mistral models
- Create an IAM role with least-privilege access for Bedrock and Lambda
- Set up a billing alarm in CloudWatch to track spending during study labs
- Deploy a simple Lambda function that invokes the Bedrock API to generate text from a prompt
- Store the prompts and responses in DynamoDB

**Milestone/Checkpoint:**

- [ ] Can explain the 5 exam domains and their weightings from memory
- [ ] AWS environment is set up with Bedrock model access enabled for at least 4 model families
- [ ] Lambda function successfully invokes Bedrock and stores response in DynamoDB
- [ ] Billing alarm configured at $20/month threshold
- [ ] Completed Section 1-3 of Stephane Maarek's Udemy course

---

### Week 2: Amazon Bedrock Platform Deep Dive

**Learning Objectives:**

- Understand the full Bedrock platform: Model Playgrounds, Knowledge Bases, Agents, Guardrails, Prompt Flows
- Learn how foundation models are accessed, invoked, and managed on AWS
- Understand Bedrock API patterns: InvokeModel, Converse, streaming, batch inference
- Learn about model selection: on-demand, provisioned throughput, cross-Region inference

**Key Resources:**

- [Amazon Bedrock User Guide](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html) (read thoroughly — this is the single most important document)
- [Bedrock API Reference](https://docs.aws.amazon.com/bedrock/latest/APIReference/welcome.html) (InvokeModel, Converse, streaming)
- Udemy - Stephane Maarek: Sections 4-6 (Bedrock platform overview)
- [AWS Skill Builder - Introduction to Amazon Bedrock](https://skillbuilder.aws/) (free digital course)
- [Bedrock Model Playground](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html) (explore all available models)
- Blog: [Amazon Bedrock - The Complete Guide (Whizlabs)](https://www.whizlabs.com/blog/amazon-bedrock-guide/)

**Hands-on Project:**

- Use the Bedrock Console Playground: experiment with text generation, chat, and image generation across multiple models
- Write Python code using `boto3` to invoke different models (Claude 3, Titan, Llama 3) via the Converse API
- Compare model outputs for the same prompt across models — document quality, speed, and cost differences
- Build a simple model comparison script that takes a prompt and returns responses from 3 different models side-by-side

**Milestone/Checkpoint:**

- [ ] Can explain the difference between on-demand, provisioned throughput, and cross-Region inference
- [ ] Have invoked at least 4 different model families through both the Console and `boto3`
- [ ] Understand the Bedrock Converse API vs. model-specific InvokeModel API
- [ ] Completed a model comparison exercise with documented results
- [ ] Finished Udemy course Sections 4-6

---

## Phase 2: Domain 1 — Foundation Model Integration, Data Management & Compliance (Weeks 3-4)

> **This domain is 31% of the exam — the single largest domain. Invest heavily here.**

### Week 3: FM Selection, Data Pipelines & Vector Store Architecture

**Learning Objectives:**

- Learn how to select and configure FMs for specific use cases (performance benchmarks, cost, capability)
- Understand FM customization: fine-tuning with SageMaker, LoRA/adapters, Model Registry lifecycle
- Build data validation and processing pipelines for FM consumption (Glue Data Quality, SageMaker Data Wrangler)
- Master vector store architecture: Bedrock Knowledge Bases, OpenSearch Serverless, Aurora pgvector, DynamoDB + external vector DB
- Understand embedding model selection (Titan Embeddings, Cohere embed, BGE) and vector database indexing

**Key Resources:**

- [Bedrock Knowledge Bases Documentation](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html) (read every sub-page)
- [Amazon OpenSearch Serverless - Vector Search](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-vector-search.html)
- [Amazon Aurora pgvector](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraPostgreSQLReleaseNotes/AuroraPostgreSQL.Updates.html) (Aurora with pgvector extension)
- [AWS Glue Data Quality](https://docs.aws.amazon.com/glue/latest/dg/data-quality.html)
- Udemy - Stephane Maarek: Sections on Knowledge Bases and Data Management
- [AWS Skill Builder Advanced Learning Plan](https://skillbuilder.aws/) — Labs on Knowledge Bases and OpenSearch
- Blog: [Vector Databases on AWS — Choosing the Right One](https://aws.amazon.com/blogs/database/vector-databases-on-aws/)
- [Titan Embeddings Model Guide](https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html)

**Hands-on Project:**

- **Build a Complete Knowledge Base Pipeline:**
  1. Create an S3 bucket and upload a collection of documents (PDFs, text files, markdown)
  2. Set up an OpenSearch Serverless collection as the vector store
  3. Create a Bedrock Knowledge Base that ingests from S3, chunks documents, and embeds using Titan
  4. Configure chunking strategy: experiment with fixed-size (300, 500, 1000 tokens) and semantic chunking
  5. Test retrieval quality by querying the Knowledge Base with 20 test questions
  6. Add metadata filtering (document type, date range) and test filtered queries
- Compare: same queries against Aurora pgvector — note differences in setup complexity, retrieval quality, and cost

**Milestone/Checkpoint:**

- [ ] Can explain when to use OpenSearch vs. Aurora pgvector vs. Bedrock managed KB vs. DynamoDB vectors
- [ ] Have a working Bedrock Knowledge Base ingesting from S3 into OpenSearch Serverless
- [ ] Tested at least 2 chunking strategies and documented quality differences
- [ ] Understand the full data flow: document → chunking → embedding → vector store → retrieval
- [ ] Can configure metadata frameworks and filtering for precision search

---

### Week 4: RAG Systems, Retrieval Mechanisms & Prompt Engineering

**Learning Objectives:**

- Master the full RAG pipeline on AWS: ingestion → retrieval → reranking → generation
- Learn advanced retrieval: hybrid search (keyword + vector), Bedrock reranker models, query expansion/decomposition
- Understand document segmentation: fixed-size, hierarchical, semantic chunking, parent-child retrieval
- Master prompt engineering on AWS: Bedrock Prompt Management, Prompt Flows, templates, governance
- Learn function calling and Model Context Protocol (MCP) client integration patterns

**Key Resources:**

- [Bedrock Prompt Management](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html)
- [Bedrock Prompt Flows](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-flows.html) (sequential chains, branching, reusable components)
- [Bedrock Knowledge Base - Retrieval Configuration](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-retrieve.html)
- [Amazon Bedrock Reranker Models](https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html)
- Udemy - Stephane Maarek: Sections on RAG and Prompt Engineering
- [AWS Workshop: Build & Scale GenAI Apps with Bedrock](https://github.com/aws-samples/build-scale-generative-ai-applications-with-amazon-bedrock-workshop) (RAG chapters)
- Blog: [Advanced RAG Patterns on AWS (AWS Blog)](https://aws.amazon.com/blogs/machine-learning/)
- [DeepLearning.AI - Building and Evaluating Advanced RAG](https://www.deeplearning.ai/courses/building-evaluating-advanced-rag/) (for general RAG concepts)

**Hands-on Project:**

- **Build an Advanced RAG Application:**
  1. Connect your Knowledge Base from Week 3 to a Bedrock model (Claude 3 Sonnet) for generation
  2. Implement hybrid search: combine keyword search (OpenSearch BM25) with vector search
  3. Add a reranking step using Bedrock reranker models to improve result ordering
  4. Build a query expansion pipeline: use a lightweight LLM to generate 3 query variations from one user question
  5. Create 3 Prompt Templates in Bedrock Prompt Management: system prompt, RAG context prompt, and a summarization prompt
  6. Build a Bedrock Prompt Flow that chains: user query → Knowledge Base retrieval → reranking → generation → output formatting

**Milestone/Checkpoint:**

- [ ] Have a working RAG application that retrieves from Knowledge Base and generates with Claude
- [ ] Implemented hybrid search and can explain when it outperforms pure semantic search
- [ ] Created and versioned 3+ prompt templates in Bedrock Prompt Management
- [ ] Built a Prompt Flow with at least 3 chained steps
- [ ] Can explain MCP and function calling patterns for FM integration
- [ ] Understand query expansion, decomposition, and reranking techniques

---

## Phase 3: Domain 2 — Implementation & Integration (Weeks 5-6)

> **This domain is 26% of the exam. Focus on agentic AI, deployment patterns, and enterprise integration.**

### Week 5: Agentic AI, Tool Integration & Model Deployment

**Learning Objectives:**

- Master Bedrock Agents: architecture, action groups, instruction prompts, tracing, and multi-agent patterns
- Learn tool integration: Lambda action groups, Strands Agents SDK, MCP servers (Lambda for stateless, ECS for complex)
- Understand reasoning patterns: ReAct, chain-of-thought, Plan-and-Execute using Step Functions
- Learn model deployment strategies: on-demand (Lambda), provisioned throughput (Bedrock), SageMaker endpoints
- Implement safeguarded AI workflows: stopping conditions, timeouts, circuit breakers, human-in-the-loop

**Key Resources:**

- [Bedrock Agents Documentation](https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html) (read every sub-page — critical for exam)
- [Bedrock Agent Action Groups](https://docs.aws.amazon.com/bedrock/latest/userguide/agents-action-groups.html)
- [AWS Strands Agents SDK](https://github.com/awslabs/strands-agents) (GitHub)
- [Model Context Protocol (MCP) Specification](https://modelcontextprotocol.io/)
- Udemy - Stephane Maarek: Sections on Agents and Agentic AI
- [AWS Skill Builder Advanced Learning Plan](https://skillbuilder.aws/) — Agent labs
- Blog: [Building Agentic AI on AWS (AWS Blog)](https://aws.amazon.com/blogs/machine-learning/)
- [Step Functions - Orchestrating AI Workflows](https://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrock.html)
- [SageMaker Model Registry](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html) (fine-tuning lifecycle)

**Hands-on Project:**

- **Build a Bedrock Agent with Action Groups:**
  1. Create an Agent with an instruction prompt that defines its role and capabilities
  2. Add Action Group 1: A Lambda function that queries a DynamoDB table (e.g., product inventory)
  3. Add Action Group 2: A Lambda function that performs web search or API calls (e.g., weather, news)
  4. Connect the Agent to your Knowledge Base from Week 3 for document retrieval
  5. Test multi-step reasoning: ask questions that require both knowledge base lookup AND action group execution
  6. Enable Agent tracing to inspect the reasoning chain in CloudWatch
  7. Implement a human-in-the-loop approval step using Step Functions for sensitive actions
- **Bonus:** Build a multi-agent system using Step Functions that coordinates a "Research Agent" and a "Writer Agent"

**Milestone/Checkpoint:**

- [ ] Have a working Bedrock Agent with 2+ action groups and Knowledge Base integration
- [ ] Can explain the ReAct reasoning loop and how Bedrock Agents implement it
- [ ] Understand when to use Strands Agents SDK vs. Bedrock native Agents vs. Step Functions orchestration
- [ ] Agent tracing is visible in CloudWatch showing full reasoning chains
- [ ] Can explain on-demand vs. provisioned throughput vs. SageMaker endpoint deployment tradeoffs
- [ ] Implemented at least one human-in-the-loop pattern

---

### Week 6: Enterprise Integration, FM APIs & Application Patterns

**Learning Objectives:**

- Design enterprise integration architectures: API Gateway, EventBridge, legacy system connectivity
- Master FM API integration patterns: streaming (SSE, WebSocket), async processing (SQS), rate limiting, retry with exponential backoff
- Implement intelligent model routing: static routing, content-based dynamic routing via Step Functions
- Build CI/CD pipelines for GenAI applications: CodePipeline, CodeBuild, automated testing, rollback
- Understand cross-environment patterns: Outposts, Wavelength, hybrid cloud
- Learn developer productivity tools: Amazon Q Developer, Amplify for AI UIs

**Key Resources:**

- [API Gateway - Streaming Responses](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-streaming.html)
- [Amazon EventBridge - Event-Driven Architecture](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html)
- [AWS SDK - Exponential Backoff and Retry](https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html)
- [AWS CodePipeline for ML/AI](https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html)
- Udemy - Stephane Maarek: Sections on Enterprise Integration and Deployment
- [Amazon Q Developer](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html)
- [AWS Amplify - AI/ML Integrations](https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html)
- Blog: [Building GenAI Gateway Architectures (AWS Blog)](https://aws.amazon.com/blogs/architecture/)
- [X-Ray for Tracing AI Workloads](https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html)

**Hands-on Project:**

- **Build an Enterprise GenAI API Layer:**
  1. Create an API Gateway with a REST endpoint that invokes a Bedrock model
  2. Implement streaming responses using Server-Sent Events (SSE) through API Gateway
  3. Add rate limiting (usage plans and API keys) and retry logic with exponential backoff
  4. Build a Step Functions workflow that routes simple queries to a fast/cheap model and complex queries to a powerful/expensive model
  5. Set up a basic CI/CD pipeline using CodePipeline: source (CodeCommit/GitHub) → build (CodeBuild) → deploy (Lambda/Bedrock config)
  6. Add X-Ray tracing to observe the full request lifecycle from API Gateway through Lambda to Bedrock
- **Bonus:** Create an EventBridge rule that triggers a Bedrock invocation when a new document is uploaded to S3

**Milestone/Checkpoint:**

- [ ] API Gateway successfully serves streaming Bedrock responses
- [ ] Intelligent model router selects appropriate model based on query complexity
- [ ] CI/CD pipeline deploys a Lambda function on code push
- [ ] X-Ray trace shows full request path from API Gateway → Lambda → Bedrock
- [ ] Can explain hybrid cloud patterns (Outposts, Wavelength) and when to use them
- [ ] Understand Amazon Q Developer's capabilities for developer productivity

---

## Phase 4: Domain 3 — AI Safety, Security & Governance (Week 7)

> **This domain is 20% of the exam. Bedrock Guardrails alone will appear in many questions.**

### Week 7: Safety Controls, Data Security, Governance & Responsible AI

**Learning Objectives:**

- Master Bedrock Guardrails: content filters, denied topics, word policies, contextual grounding, PII detection/redaction
- Implement input/output safety: prompt injection detection, jailbreak defense, content classifiers, defense-in-depth
- Build data security: VPC endpoints for Bedrock, IAM policies for model access, Lake Formation, encryption (KMS)
- Implement privacy controls: PII detection (Comprehend, Macie), data masking, anonymization, Bedrock data privacy
- Build governance frameworks: model cards (SageMaker), data lineage (Glue), audit logging (CloudTrail)
- Understand responsible AI: transparency, fairness evaluation, bias detection, explainability

**Key Resources:**

- [Bedrock Guardrails Documentation](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html) (read every sub-page — heavily tested)
- [Guardrails - Content Filters](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-content-filters.html)
- [Guardrails - PII Detection and Redaction](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-pii.html)
- [Guardrails - Prompt Injection Detection](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-injection.html)
- [Bedrock Data Privacy](https://docs.aws.amazon.com/bedrock/latest/userguide/data-privacy.html)
- [VPC Endpoints for Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html)
- [Amazon Comprehend PII Detection](https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html)
- [Amazon Macie - Data Privacy](https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html)
- [AWS KMS for AI Workloads](https://docs.aws.amazon.com/kms/latest/developerguide/overview.html)
- [SageMaker Clarify - Bias Detection](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-fairness-and-explainability.html)
- Udemy - Stephane Maarek: Sections on Safety and Security
- [AWS Well-Architected - Generative AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/)
- Blog: [Implementing Responsible AI on AWS (AWS Blog)](https://aws.amazon.com/blogs/machine-learning/)

**Hands-on Project:**

- **Build a Comprehensive Safety Layer for Your GenAI Application:**
  1. Create a Bedrock Guardrail with:
     - Content filters for hate speech, violence, sexual content (set thresholds: High for input, Medium for output)
     - Denied topics policy (e.g., "Do not discuss competitors")
     - Word policy (block specific terms)
     - PII detection with redaction for emails, phone numbers, SSNs
     - Contextual grounding check to reduce hallucinations
  2. Associate the Guardrail with your Agent and Prompt Flow from previous weeks
  3. Test adversarial inputs: attempt prompt injection, jailbreak attempts, PII extraction — verify Guardrails block them
  4. Set up a VPC endpoint for Bedrock and configure IAM policies restricting model access to specific models
  5. Enable CloudTrail logging for all Bedrock API calls and model invocations
  6. Create a SageMaker Model Card documenting a model's intended use, limitations, and fairness considerations
  7. Build a CloudWatch dashboard showing: Guardrail intervention rate, PII redaction count, blocked request types

**Milestone/Checkpoint:**

- [ ] Guardrail with content filters, denied topics, word policy, PII redaction, and grounding check is working
- [ ] Successfully blocked prompt injection and jailbreak attempts in testing
- [ ] VPC endpoint for Bedrock is configured and IAM policies restrict model access
- [ ] CloudTrail is logging all Bedrock API calls
- [ ] Can explain the full defense-in-depth stack: input filter → Guardrail → PII check → FM → output filter → audit
- [ ] Created a model card documenting intended use and limitations
- [ ] Can discuss responsible AI principles and how AWS services implement them

---

## Phase 5: Domains 4 & 5 — Optimization, Testing & Validation (Week 8)

> **Combined 23% of the exam. Focus on cost optimization, monitoring, and evaluation frameworks.**

### Week 8: Cost Optimization, Monitoring, Evaluation & Troubleshooting

**Learning Objectives:**

- Master token efficiency: estimation, context window optimization, prompt compression, response limiting
- Understand cost-effective model selection: tiered FM usage by query complexity, price-to-performance analysis
- Implement caching strategies: semantic caching, result fingerprinting, edge caching, prompt caching
- Build monitoring systems: CloudWatch for token usage, hallucination rates, response quality, anomaly detection
- Learn evaluation frameworks: Bedrock Model Evaluations, LLM-as-a-Judge, RAG evaluation, A/B testing
- Understand troubleshooting: context window overflow, embedding quality, retrieval drift, prompt regression

**Key Resources:**

- [Bedrock Model Evaluations](https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html)
- [CloudWatch for GenAI Workloads](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-metric-streams.html)
- [Bedrock Model Invocation Logging](https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html)
- [AWS Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html)
- [AWS Cost Anomaly Detection](https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html)
- Udemy - Stephane Maarek: Sections on Optimization and Testing
- [AWS Skill Builder Advanced Learning Plan](https://skillbuilder.aws/) — Monitoring and Evaluation labs
- Blog: [Evaluating GenAI Applications (AWS Blog)](https://aws.amazon.com/blogs/machine-learning/)
- [AWS GenAI Evaluations Workshop (GitHub)](https://github.com/aws-samples/sample-gen-ai-evaluations-workshop)
- [Amazon Bedrock Bedrock Model Invocation Logs](https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html)
- [CloudWatch Logs Insights](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html) (query prompts/responses)

**Hands-on Project:**

- **Build a Monitoring & Evaluation Dashboard:**
  1. Enable Bedrock Model Invocation Logging to S3 and CloudWatch Logs
  2. Create CloudWatch metrics for: token usage per model, latency per request, cost per day
  3. Build a CloudWatch dashboard with widgets: token usage trend, model cost breakdown, error rate, latency percentiles
  4. Set up anomaly detection on token usage and cost metrics (alert when usage spikes)
  5. Implement semantic caching: hash similar prompts, store results in ElastiCache/DynamoDB, serve cached responses for repeated queries
  6. Run a Bedrock Model Evaluation: compare Claude 3 Sonnet vs. Haiku on 20 test prompts using automated metrics (relevance, faithfulness)
  7. Use CloudWatch Logs Insights to query model invocation logs: find highest-cost prompts, slowest responses, most common errors
  8. Create a golden dataset of 30+ question-answer pairs for regression testing

**Milestone/Checkpoint:**

- [ ] CloudWatch dashboard shows real-time token usage, cost, latency, and error metrics
- [ ] Anomaly detection alerts fire when token usage exceeds baseline
- [ ] Semantic caching returns cached results for similar queries (measure cache hit rate)
- [ ] Completed a Bedrock Model Evaluation comparing 2+ models
- [ ] Golden dataset of 30+ test cases is created for regression testing
- [ ] Can explain token optimization strategies: compression, pruning, caching, batching
- [ ] Can troubleshoot: context window overflow, embedding quality degradation, retrieval drift, prompt regression

---

## Phase 6: Practice Exams & Consolidation (Weeks 9-10)

> **Target: Score 85%+ consistently on practice exams before scheduling the real exam.**

### Week 9: Practice Exams, Weak Area Focus & Hands-On Consolidation

**Learning Objectives:**

- Identify weak areas through practice exams and target them with focused study
- Consolidate hands-on experience across all domains
- Build exam stamina and time management (75 questions in 180 minutes = 2.4 minutes/question)

**Key Resources:**

- [Tutorials Dojo - Free Practice Exam Sampler](https://portal.tutorialsdojo.com/courses/free-aws-certified-generative-ai-developer-professional-practice-exams-sampler/) (30 questions — start here)
- [Tutorials Dojo - Full Practice Exams](https://tutorialsdojo.com/) (take Practice Exam 1 and 2)
- [Official AWS Practice Question Set](https://skillbuilder.aws/learn/HSEKTD11NX/) (20 free questions)
- Udemy: "AWS Certified Generative AI Developer Pro - 4 Mock Exams" (take Mock Exam 1 and 2)
- [KodeKloud Complete Study Guide](https://kodekloud.com/blog/the-complete-aws-certified-generative-ai-developer-professional-aip-c01-study-guide/) (review weak domain sections)
- [Tutorials Dojo Study Path](https://tutorialsdojo.com/aws-certified-generative-ai-developer-professional-study-path-aip-c01-exam-guide/) (re-read domain details)

**Daily Schedule:**

| Day | Activity |
|:---:|---|
| Mon | Take Tutorials Dojo Practice Exam 1 (timed mode). Score and review every incorrect answer in depth. |
| Tue | Deep-dive into weakest domain identified from Exam 1. Re-read AWS documentation for that domain. |
| Wed | Take Udemy Mock Exam 1. Score and review. Note patterns in question types you miss. |
| Thu | Hands-on consolidation: revisit any lab from Weeks 3-8 that felt weak. Redo it from memory. |
| Fri | Take Tutorials Dojo Practice Exam 2. Target: score higher than Exam 1. |
| Sat | Review all flagged questions from the week. Create flashcards for concepts you keep forgetting. |
| Sun | Rest + light reading: pass experience blogs, AWS blog posts on GenAI best practices. |

**Milestone/Checkpoint:**

- [ ] Completed 3+ full-length practice exams (75 questions each, timed)
- [ ] Identified top 3 weak areas and studied them in depth
- [ ] Scoring 75%+ on practice exams (on track toward 85% target)
- [ ] Redid at least 1 hands-on lab from memory
- [ ] Created 30+ flashcards for frequently missed concepts

---

### Week 10: Final Review, Flashcards & Exam Day Prep

**Learning Objectives:**

- Consolidate all knowledge with targeted review of each domain
- Achieve consistent 85%+ on practice exams
- Prepare mentally and logistically for exam day

**Daily Schedule:**

| Day | Focus | Activity |
|:---:|---|---|
| Mon | Domain 1 (31%) | Re-read Bedrock Knowledge Bases, OpenSearch, and RAG docs. Take 20 Domain 1 practice questions. |
| Tue | Domain 2 (26%) | Re-read Bedrock Agents, Action Groups, MCP, enterprise integration. Take 20 Domain 2 practice questions. |
| Wed | Domain 3 (20%) | Re-read Guardrails, VPC endpoints, IAM, CloudTrail, Responsible AI. Take 20 Domain 3 practice questions. |
| Thu | Domains 4+5 (23%) | Review optimization, caching, monitoring, evaluation, troubleshooting. Take 20 Domain 4+5 questions. |
| Fri | Full Mock Exam | Take final full-length practice exam under real conditions. Target: 85%+. |
| Sat | Light Review | Review flashcards only. Read 2-3 pass experience blog posts. No heavy studying. Rest well. |
| Sun | **Exam Day** | Arrive early. Stay calm. Trust your preparation. |

**Pre-Exam Checklist:**

- [ ] Scoring 85%+ on at least 2 consecutive practice exams
- [ ] Reviewed all 5 domains with targeted practice questions
- [ ] Flashcards reviewed at least 3 times
- [ ] Know your exam location (testing center recommended over online proctoring)
- [ ] Prepared two forms of ID
- [ ] Slept 7+ hours the night before
- [ ] Ate a good meal before the exam
- [ ] Arrived 15-30 minutes early

**Milestone/Checkpoint:**

- [ ] Consistent 85%+ on practice exams across all domains
- [ ] Can recall the "holy trinity" (Knowledge Bases + Agents + Guardrails) details from memory
- [ ] Can explain architectural decisions for common GenAI scenarios on AWS
- [ ] Mentally prepared and confident

---

## Post-Exam: Next Steps

If you **pass:**

- Share your achievement on LinkedIn and the AWS Certification community
- Consider pursuing the next certification: AWS Certified Machine Learning - Specialty or AWS Certified Solutions Architect - Professional
- Apply your knowledge to real projects at work or in your portfolio

If you **don't pass** (and many great engineers don't on their first try):

- Review your score report to identify weak domain areas
- Wait 14 days before retaking (AWS policy)
- Use the waiting period to deep-dive into weak domains with hands-on labs
- Take 2-3 more practice exams focusing on your weak areas
- Retake with confidence

---

## Tips for Success

1. **The "holy trinity" is everything**: Bedrock Knowledge Bases + Agents + Guardrails appear in nearly every question across all domains. Master them deeply.
2. **Hands-on is non-negotiable**: You cannot pass by watching videos alone. Build real things in the AWS Console.
3. **Read AWS documentation**: Courses summarize, but the exam tests specific details found only in official docs.
4. **Understand the "why"**: Don't just memorize services — understand why you'd choose one architecture over another.
5. **Think AWS-native**: When two answers seem correct, prefer the more AWS-managed/serverless option.
6. **No penalty for guessing**: Never leave a question unanswered. Flag difficult ones and return later.
7. **Build flashcards early**: Start creating Anki/Quizlet cards in Week 1. Review daily for 10-15 minutes.
8. **Join communities**: Reddit r/AWSCertifications, Discord AWS Study Groups — learn from people who've passed.
9. **Stay current**: The GenAI landscape on AWS evolves rapidly. Follow the AWS Machine Learning Blog for updates.
10. **Pair learning with building**: Every concept should result in something running in your AWS account within 24 hours.

---

## Summary & Key Metrics

| Phase | Weeks | Exam Domain | Key Deliverable |
|-------|-------|-------------|----------------|
| Prerequisites + Fundamentals | 1-2 | — | Working Bedrock API invocation + model comparison |
| FM Integration & Data | 3-4 | Domain 1 (31%) | Complete RAG pipeline with Knowledge Base + OpenSearch |
| Implementation & Integration | 5-6 | Domain 2 (26%) | Bedrock Agent with action groups + enterprise API layer |
| Safety, Security, Governance | 7 | Domain 3 (20%) | Guardrails + VPC + IAM + CloudTrail safety stack |
| Optimization, Testing | 8 | Domain 4+5 (23%) | Monitoring dashboard + evaluation pipeline |
| Practice & Consolidation | 9-10 | All Domains | 85%+ on practice exams, exam-ready |

**Total estimated time investment:** 140-210 hours (at 2-3 hours/day over 10 weeks)

---

*Last updated: June 2026*
