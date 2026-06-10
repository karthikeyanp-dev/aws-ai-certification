# AWS Certified Generative AI Developer - Professional (AIP-C01)

> A structured, self-paced study plan for passing the AWS Certified Generative AI Developer - Professional exam in 10 weeks.

---

## About the Certification

The AWS Certified Generative AI Developer - Professional (AIP-C01) validates your ability to integrate foundation models into production applications on AWS. It covers the full lifecycle: selecting and configuring models, building RAG pipelines, designing agentic AI systems, implementing safety controls, optimizing for cost and performance, and evaluating GenAI quality.

| Detail | Value |
|---|---|
| **Exam Code** | AIP-C01 |
| **Duration** | 180 minutes (3 hours) |
| **Questions** | 75 (65 scored + 10 unscored) |
| **Passing Score** | 750 / 1000 (scaled) |
| **Cost** | $300 USD |
| **Recommended Experience** | 2+ years on AWS, 1+ year hands-on with Generative AI |

This collection is designed for developers and engineers who want a structured, resource-rich path to certification — combining video courses, official AWS documentation, hands-on labs, and practice exams.

---

## Learning Path Overview

```
Phase 1              Phase 2              Phase 3              Phase 4
[AWS + GenAI Basics] → [FM Integration]    → [Implementation]     → [Safety & Governance]
    2 weeks                2 weeks               2 weeks               1 week

Phase 5              Phase 6
[Optimization+Test]  → [Practice & Exam Day]
    1 week               2 weeks
```

**Total estimated time: 10 weeks at ~14-21 hours/week**

| Phase | Topic | Duration | Folder |
|-------|-------|----------|--------|
| 1 | AWS Prerequisites & GenAI Fundamentals | 2 weeks | `01-AWS-Prerequisites/`, `02-GenAI-Fundamentals/` |
| 2 | FM Integration, Vector Stores & RAG | 2 weeks | `03-FM-Integration-Vector-Stores/`, `04-Prompt-Engineering-Retrieval/` |
| 3 | Implementation, Agentic AI & Enterprise | 2 weeks | `05-Implementation-Integration/`, `06-Agentic-AI-Enterprise/` |
| 4 | Safety, Security & Governance | 1 week | `07-Safety-Security-Governance/` |
| 5 | Optimization, Testing & Troubleshooting | 1 week | `08-Optimization-Monitoring/`, `09-Testing-Validation-Troubleshooting/` |
| 6 | Practice Exams & Exam Day Prep | 2 weeks | `10-Practice-Exams-Review/`, `11-Exam-Day-Prep/` |

---

## Quick-Start Guide

If you want to start immediately, follow these steps:

1. **Start here** — Review the roadmap in [`00-Roadmap/`](./00-Roadmap/) for the complete week-by-week learning plan.
2. **Refresh AWS fundamentals** — Work through [`01-AWS-Prerequisites/`](./01-AWS-Prerequisites/) to ensure your Lambda, API Gateway, IAM, and Step Functions knowledge is solid.
3. **Learn Bedrock** — Complete [`02-GenAI-Fundamentals/`](./02-GenAI-Fundamentals/) to understand the Bedrock platform inside and out.
4. **Build a RAG pipeline** — Follow [`03-FM-Integration-Vector-Stores/`](./03-FM-Integration-Vector-Stores/) to build your first Knowledge Base with OpenSearch.
5. **Build an Agent** — Jump to [`05-Implementation-Integration/`](./05-Implementation-Integration/) to create a Bedrock Agent with action groups.
6. **Add safety** — Configure Guardrails using [`07-Safety-Security-Governance/`](./07-Safety-Security-Governance/).

> **80/20 Rule**: The "holy trinity" — **Bedrock Knowledge Bases + Agents + Guardrails** — covers roughly 80% of what you need for this exam. Prioritize depth in these three services before broadening.

---

## Table of Contents

| Folder | Description |
|--------|-------------|
| [`00-Roadmap/`](./00-Roadmap/) | Week-by-week learning plan with objectives, resources, projects, and milestones |
| [`01-AWS-Prerequisites/`](./01-AWS-Prerequisites/) | AWS core services refresher: Lambda, S3, DynamoDB, IAM, Step Functions, API Gateway |
| [`02-GenAI-Fundamentals/`](./02-GenAI-Fundamentals/) | GenAI concepts, Amazon Bedrock platform overview, API fundamentals, model families |
| [`03-FM-Integration-Vector-Stores/`](./03-FM-Integration-Vector-Stores/) | FM selection, data pipelines, vector stores (OpenSearch, pgvector), RAG pipeline, embeddings |
| [`04-Prompt-Engineering-Retrieval/`](./04-Prompt-Engineering-Retrieval/) | Prompt engineering, Prompt Management, Prompt Flows, advanced retrieval (hybrid, reranking) |
| [`05-Implementation-Integration/`](./05-Implementation-Integration/) | Bedrock Agents, action groups, MCP, deployment strategies, enterprise integration, CI/CD |
| [`06-Agentic-AI-Enterprise/`](./06-Agentic-AI-Enterprise/) | Advanced agent patterns, multi-agent, memory, human-in-the-loop, enterprise API design |
| [`07-Safety-Security-Governance/`](./07-Safety-Security-Governance/) | Guardrails, content filters, PII, prompt injection defense, VPC, IAM, governance, responsible AI |
| [`08-Optimization-Monitoring/`](./08-Optimization-Monitoring/) | Token efficiency, caching, cost optimization, CloudWatch dashboards, monitoring, anomaly detection |
| [`09-Testing-Validation-Troubleshooting/`](./09-Testing-Validation-Troubleshooting/) | Evaluation frameworks, LLM-as-a-Judge, golden datasets, RAG evaluation, troubleshooting |
| [`10-Practice-Exams-Review/`](./10-Practice-Exams-Review/) | Practice exam resources, review strategy, flashcard approach, common question patterns |
| [`11-Exam-Day-Prep/`](./11-Exam-Day-Prep/) | Pre-exam checklist, exam strategy, quick references, post-exam next steps |

---

## Prerequisites

This study plan assumes you already have:

| Skill | Level Required | Notes |
|-------|---------------|-------|
| AWS Fundamentals | Intermediate | Comfortable with Lambda, S3, IAM, API Gateway, Step Functions |
| Python | Intermediate | boto3 SDK, API calls, basic scripting |
| APIs & Web | Working knowledge | REST APIs, HTTP, JSON, streaming |
| ML/AI Concepts | Basic awareness | Know what LLMs, embeddings, and RAG are at a high level |

If you are new to AWS, spend an extra 1-2 weeks working through [`01-AWS-Prerequisites/`](./01-AWS-Prerequisites/) and consider getting the AWS Cloud Practitioner or Solutions Architect Associate certification first.

---

## How to Use This Study Plan

### Recommended Workflow

1. **Follow the phases sequentially.** Each phase builds on the previous one. Domain 1 (FM Integration) is the foundation for everything else.

2. **Active learning over passive watching.** Each section contains:
   - Detailed resource files with documentation links, courses, and code examples
   - Hands-on project descriptions for every week
   - Milestone checklists to track your progress

   Prioritize building in the AWS Console. Watching videos without hands-on practice will not prepare you for the scenario-based exam questions.

3. **Track your progress.** Use the milestone checkboxes in [`00-Roadmap/learning_plan.md`](./00-Roadmap/learning_plan.md) to mark completed topics and maintain momentum.

4. **Build the "holy trinity" early.** In Phase 2 (Weeks 3-4), you'll build a complete RAG pipeline. In Phase 3 (Weeks 5-6), you'll add an Agent on top. In Phase 4 (Week 7), you'll wrap everything in Guardrails. This layered approach mirrors how the exam tests these services together.

5. **Start practice exams in Week 9.** Use practice exams to identify weak areas, not to memorize answers. Review every incorrect question in depth.

### Time Commitment

- **Part-time (recommended, ~14-21 hrs/week):** Complete in 10 weeks
- **Intensive (~28-35 hrs/week):** Complete in 6-7 weeks
- **Casual (~7-10 hrs/week):** Complete in 14-16 weeks

### Suggested AWS Setup

Before starting, ensure you have:

```
- An active AWS account
- Bedrock model access enabled (Claude 3, Titan, Llama, Mistral)
- An IAM user/role with Bedrock, Lambda, S3, DynamoDB, OpenSearch access
- A billing alarm set at $20/month (CloudWatch)
- Python 3.11+ with boto3 installed
- A code editor (VS Code recommended)
```

---

## Exam Domains and Weightings

| Domain | Name | Weight | Key Services |
|--------|------|--------|-------------|
| 1 | Foundation Model Integration, Data Management, and Compliance | **31%** | Bedrock Knowledge Bases, OpenSearch, Titan Embeddings |
| 2 | Implementation and Integration | **26%** | Bedrock Agents, Step Functions, API Gateway, Lambda |
| 3 | AI Safety, Security, and Governance | **20%** | Bedrock Guardrails, IAM, VPC, CloudTrail |
| 4 | Operational Efficiency and Optimization | **12%** | CloudWatch, Caching, Provisioned Throughput |
| 5 | Testing, Validation, and Troubleshooting | **11%** | Bedrock Model Evaluations, X-Ray, Logs Insights |

---

## Primary Video Courses

Pick ONE as your foundation:

| Course | Instructor | Platform | Duration |
|--------|-----------|----------|----------|
| Ultimate AWS Certified Generative AI Developer Professional | Stephane Maarek | Udemy | ~20 hours |
| AWS Certified Generative AI Developer Professional (AIP-C01) | Frank Kane | Udemy | ~15 hours |

Both are highly rated by people who passed the exam. Stephane Maarek's course is the most recommended across Reddit, blogs, and community discussions.

---

## Contributing & Updating

This is a living document. As AWS adds new Bedrock features and exam content evolves, update resources, add new workshops, and refine the learning path. Date-stamp any time-sensitive references so they can be reviewed periodically.

---

*Last updated: June 2026*
