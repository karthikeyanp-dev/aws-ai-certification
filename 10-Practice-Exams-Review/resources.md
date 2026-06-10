# Practice Exams & Review

Resources for practice testing, identifying weak areas, and consolidating knowledge before exam day.

---

## 1. Practice Exam Resources

### Official AWS Practice Questions

| Resource | Questions | Cost | Link |
|----------|-----------|------|------|
| Official Practice Question Set | 20 | Free | https://skillbuilder.aws/learn/HSEKTD11NX/ |
| AWS Skill Builder SimuLearn | Domain-specific scenarios | Free (with subscription) | https://skillbuilder.aws/ |

### Third-Party Practice Exams

| Resource | Questions | Cost | Link |
|----------|-----------|------|------|
| Tutorials Dojo Free Sampler | 30 | Free | https://portal.tutorialsdojo.com/courses/free-aws-certified-generative-ai-developer-professional-practice-exams-sampler/ |
| Tutorials Dojo Full Practice Exams | 200+ | ~$25 | https://tutorialsdojo.com/ |
| Udemy: 4 Mock Exams (Stephane Maarek) | 275 | ~$15 | Search "AWS Certified Generative AI Developer Pro Mock Exams" on Udemy |
| Udemy: Practice Exams (Abhishek Singh) | 100 | ~$12 | Search on Udemy |
| Whizlabs Practice Tests | 200+ | Subscription | https://www.whizlabs.com/ |
| ExamCert Mobile App | Variable | Free/Paid | https://www.examcert.app/exams/aws-aip-c01/ |
| ExamTopics (community) | Variable | Free | https://www.examtopics.com/exams/amazon/aws-certified-generative-ai-developer-professional-aip-c01/ |

**Note:** Use ExamTopics with caution — community-answered questions may contain incorrect answers. Always verify against official documentation.

---

## 2. Practice Exam Strategy

### How to Take Practice Exams

1. **Simulate real conditions**: 75 questions, 180 minutes, no interruptions
2. **Time management**: 2.4 minutes per question — flag difficult ones and return later
3. **Read carefully**: Many questions have subtle wording differences between answer choices
4. **Eliminate first**: Remove obviously wrong answers, then choose from remaining
5. **No penalty for guessing**: Never leave a question blank

### Post-Exam Review Process

For EVERY question (correct and incorrect):

1. **Read the explanation** — understand why each answer is correct or wrong
2. **Identify the domain** — which of the 5 domains does this question test?
3. **Categorize your error**:
   - Knowledge gap (didn't know the concept)
   - Misread the question (careless error)
   - Confused between two close answers
   - Time pressure (rushed through)
4. **Create flashcard** for the concept if it's a knowledge gap
5. **Review AWS documentation** for the specific service/feature tested

### Target Scoring

| Practice Exam | Target Score | Action if Below |
|--------------|-------------|----------------|
| First attempt (baseline) | 60%+ | Don't worry — this identifies gaps |
| After Week 9 study | 75%+ | Focus on 2 weakest domains |
| Pre-exam final | 85%+ | Ready to schedule; below means more study |

---

## 3. Domain-Specific Review Guides

### Quick Review by Domain

| Domain | Weight | Key Topics to Review | Most Common Mistakes |
|--------|--------|---------------------|---------------------|
| **1. FM Integration** (31%) | Knowledge Bases, RAG, vector stores, prompt engineering, chunking strategies | Confusing OpenSearch vs. Aurora pgvector features, chunking strategy tradeoffs |
| **2. Implementation** (26%) | Agents, action groups, MCP, deployment strategies, enterprise integration | Confusing Strands vs. native Agents, on-demand vs. provisioned throughput |
| **3. Safety/Security** (20%) | Guardrails (all types), VPC endpoints, IAM, CloudTrail, responsible AI | Mixing up Guardrails filter types, forgetting defense-in-depth layers |
| **4. Optimization** (12%) | Token efficiency, caching, model selection, cost optimization | Not knowing when to use provisioned throughput, caching strategy differences |
| **5. Testing** (11%) | Evaluation frameworks, LLM-as-a-Judge, golden datasets, troubleshooting | Confusing evaluation metric types, troubleshooting approach for retrieval issues |

### The "Holy Trinity" Quick Reference

These three services appear across nearly every domain. Know them cold:

**Amazon Bedrock Knowledge Bases:**

- Data sources: S3, Confluence, SharePoint, Salesforce, Web
- Chunking: fixed-size, semantic, hierarchical, none (pre-chunked)
- Embedding models: Titan Embeddings, Cohere embed
- Vector stores: OpenSearch Serverless, Aurora pgvector, managed (auto)
- Sync: automatic on schedule, incremental, full re-ingestion
- Metadata: automatic extraction, custom metadata attributes

**Amazon Bedrock Agents:**

- Components: instruction prompt, FM, action groups, Knowledge Bases, memory
- Reasoning: ReAct, chain-of-thought
- Action groups: Lambda functions, API destinations
- Multi-agent: supervisor pattern with Step Functions
- Tracing: CloudWatch integration showing reasoning chain
- Guardrails: applied to agent inputs and outputs

**Amazon Bedrock Guardrails:**

- Content filters: hate, violence, sexual, misconduct (configurable thresholds)
- Denied topics: prevent discussion of specific subjects
- Word policy: block specific words/patterns
- PII: detect and redact/mask/block PII in inputs and outputs
- Contextual grounding: verify output is supported by context
- Prompt injection: detect attempts to manipulate model behavior
- Jailbreak: detect attempts to bypass safety controls

---

## 4. Flashcard Strategy

### What to Put on Flashcards

- Service-specific features (e.g., "What chunking strategies does Bedrock KB support?")
- Architecture decision criteria (e.g., "When to use on-demand vs. provisioned throughput?")
- Configuration details (e.g., "What are the Guardrails content filter categories?")
- Troubleshooting steps (e.g., "How to diagnose poor retrieval quality?")
- Cost optimization techniques (e.g., "Name 3 ways to reduce token usage")

### Recommended Flashcard Tools

| Tool | Platform | Notes |
|------|----------|-------|
| Anki | Desktop/Mobile | Spaced repetition, highly customizable |
| Quizlet | Web/Mobile | Easy to create and share |
| AWS Skill Builder Flashcards | Web | Official if available |

---

## 5. Common Exam Question Patterns

### Pattern 1: "Which service should you use?"

**Example:** A company needs to build a chatbot that answers employee questions using internal documentation. The solution must automatically ingest documents from S3, chunk them, create embeddings, and store them in a vector database with minimal operational overhead.

**Answer approach:** Bedrock Knowledge Bases (managed, minimal setup, S3 ingestion, automatic chunking and embedding).

### Pattern 2: "What is the MOST cost-effective approach?"

**Example:** An application processes 10,000 simple customer queries per day. Most queries are FAQ-type questions. The company wants to minimize costs while maintaining acceptable quality.

**Answer approach:** Use a smaller/cheaper model (Haiku) for simple queries, route complex queries to a more powerful model (Sonnet). Implement caching for repeated queries.

### Pattern 3: "How do you secure this?"

**Example:** A healthcare company is building a GenAI application that processes patient records. They need to ensure that PII is never exposed in model outputs and that all API calls are private.

**Answer approach:** Bedrock Guardrails with PII redaction, VPC endpoints for Bedrock (private connectivity), IAM least-privilege policies, CloudTrail audit logging, KMS encryption.

### Pattern 4: "How do you troubleshoot this?"

**Example:** Users report that a RAG application is returning irrelevant answers. The retrieval step finds 10 documents but the generated response references information not in any retrieved document.

**Answer approach:** This describes hallucination. Enable Guardrails contextual grounding check. Review chunking strategy (chunks may be too small/large). Add reranking to improve retrieval quality. Verify embedding model is appropriate for the domain.

---

## 6. Key Resources

### Study Guides for Review

| Resource | Link |
|----------|------|
| KodeKloud Complete Study Guide | https://kodekloud.com/blog/the-complete-aws-certified-generative-ai-developer-professional-aip-c01-study-guide/ |
| Tutorials Dojo Study Path | https://tutorialsdojo.com/aws-certified-generative-ai-developer-professional-study-path-aip-c01-exam-guide/ |
| Whizlabs AIP-C01 Guide | https://www.whizlabs.com/blog/aws-generative-ai-developer-guide/ |

### Pass Experience Blogs

| Blog | Key Takeaway |
|------|-------------|
| [Christian Greciano - Passed Beta 760/1000](https://christiangreciano.com/blog/posts/2026/1/0013_how-i-passed-aws-aip-genai-dev-pro-beta/) | Focus on RAG, Knowledge Bases, Guardrails, logging |
| [Dev.to - AIP-C01 in 2 Weeks](https://dev.to/makendrang/aws-certified-generative-ai-developer-professional-in-2-weeks-part-2-advanced-learning-exam-4d9o) | Udemy course + AWS Skill Builder Advanced Plan |
| [Amr Abed's Study Plan](https://amrabed.medium.com/the-only-aip-c01-study-plan-you-need-fda948411879) | Curated plan from early passer |
| [AWS Builder Blog](https://builder.aws.com/content/3Dw1sHKBU4WlzLEfEzTuuKH6syQ/how-i-prepared-for-the-aws-certified-generative-ai-developer-professional-exam) | Hands-on learning approach |

### Reddit

| Thread | Description |
|--------|-------------|
| r/AWSCertifications | Search "AIP-C01" for latest pass experiences and tips |

---

## 7. Key Concepts Checklist

- [ ] Completed at least 3 full-length practice exams (75 questions each)
- [ ] Scoring 85%+ consistently across multiple practice exams
- [ ] Reviewed every incorrect answer and understand the explanation
- [ ] Created flashcards for all frequently missed concepts
- [ ] Can answer "holy trinity" questions (Knowledge Bases, Agents, Guardrails) from memory
- [ ] Reviewed all 4 common question patterns with examples
- [ ] Identified and strengthened top 3 weak domains
- [ ] Read at least 2 pass experience blog posts
