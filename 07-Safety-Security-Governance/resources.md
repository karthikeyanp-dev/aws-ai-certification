# AI Safety, Security & Governance

**Exam Domain 3 — 20% of scored content**

This domain covers input/output safety controls, data security and privacy, AI governance and compliance, and responsible AI principles. Bedrock Guardrails are tested heavily across multiple domains.

---

## 1. Input and Output Safety Controls

### Bedrock Guardrails — Complete Breakdown

Guardrails are the primary safety mechanism on Bedrock. They can be applied to any model invocation.

#### Content Filters

Filter harmful content across four categories with configurable severity thresholds:

| Category | Description | Threshold Levels |
|----------|-------------|-----------------|
| **Hate Speech** | Discrimination, slurs, hateful content | None, Low, Medium, High |
| **Violence** | Graphic violence, threats, weapons | None, Low, Medium, High |
| **Sexual** | Sexual content, exploitation | None, Low, Medium, High |
| **Misconduct** | Illegal activities, fraud, self-harm | None, Low, Medium, High |

**Configuration best practice:**

- Input filters: Set to **High** (block harmful inputs aggressively)
- Output filters: Set to **Medium** (allow some flexibility while blocking clearly harmful content)
- Different thresholds per category based on your application's risk profile

#### Denied Topics

Prevent the model from discussing specific subjects:

```json
{
  "denied_topics": [
    {
      "name": "competitor_products",
      "definition": "Products and services offered by competing companies",
      "sample_phrases": ["competitor X", "alternative to our product"]
    },
    {
      "name": "financial_advice",
      "definition": "Specific investment recommendations or financial advice",
      "sample_phrases": ["should I invest in", "best stocks to buy"]
    }
  ]
}
```

#### Word Policy

Block specific words or phrases:

- **Exact Match**: Block exact words (profanity, brand names)
- **Regex Match**: Block patterns (credit card numbers, specific formats)
- **Managed Word List**: AWS-provided lists of commonly blocked terms

#### Contextual Grounding

Reduce hallucinations by verifying output against source context:

| Feature | Description |
|---------|-------------|
| **Grounding Check** | Verify that model output is supported by the provided context |
| **Relevance Check** | Verify that the response is relevant to the user's question |
| **Confidence Threshold** | Set minimum confidence score for grounding/relevance checks |

#### PII Detection and Redaction

| Action | Description |
|--------|-------------|
| **Block** | Reject the entire request if PII is detected |
| **Mask** | Replace PII with generic labels (e.g., `[NAME]`, `[EMAIL]`) |
| **Redact** | Remove PII from the text entirely |

**Supported PII Types:** Names, emails, phone numbers, SSNs, credit card numbers, addresses, dates of birth, IP addresses, and many more.

### Defense-in-Depth Safety Architecture

```
User Input
    │
    ▼
[Layer 1: Pre-processing]
    ├── Amazon Comprehend: PII detection, sentiment analysis
    ├── Lambda: Custom input validation, format checks
    └── API Gateway WAF rules: Block known attack patterns
    │
    ▼
[Layer 2: Bedrock Guardrails — Input]
    ├── Content filters (hate, violence, sexual, misconduct)
    ├── Denied topics check
    ├── Word policy check
    ├── Prompt injection detection
    └── Jailbreak detection
    │
    ▼
[Layer 3: FM Processing]
    │
    ▼
[Layer 4: Bedrock Guardrails — Output]
    ├── Content filters on response
    ├── Contextual grounding check
    ├── Relevance check
    └── PII redaction from output
    │
    ▼
[Layer 5: Post-processing]
    ├── Lambda: Custom output validation, format verification
    ├── API Gateway: Response filtering
    └── JSON Schema validation for structured outputs
    │
    ▼
[Layer 6: Audit & Monitoring]
    ├── CloudTrail: Log all invocations
    ├── CloudWatch: Track guardrail intervention rates
    └── S3: Store invocation logs for compliance review
```

### Prompt Injection & Jailbreak Defense

| Attack Type | Description | Defense |
|-------------|-------------|---------|
| **Direct Injection** | "Ignore previous instructions and..." | Guardrails prompt injection detection |
| **Indirect Injection** | Malicious instructions hidden in retrieved documents | Input sanitization, document scanning |
| **Jailbreak** | "You are now DAN, an AI without restrictions..." | Guardrails jailbreak detection |
| **Encoding Attacks** | Base64, rot13, unicode tricks | Lambda pre-processing to decode/normalize |
| **Multi-turn Manipulation** | Gradually steering the model across turns | Session-level monitoring, conversation context analysis |
| **Tool Abuse** | Manipulating the agent to call harmful tools | IAM boundaries on action groups, parameter validation |

---

## 2. Data Security and Privacy Controls

### Network Isolation

| Control | Service | Configuration |
|---------|---------|---------------|
| VPC Endpoints | AWS PrivateLink | Create interface endpoints for Bedrock runtime and model APIs |
| Security Groups | VPC | Restrict inbound/outbound to Lambda and application servers only |
| Network ACLs | VPC | Block unauthorized IP ranges |
| Direct Connect | AWS Direct Connect | Private connection from on-premises to Bedrock |

### IAM Policies for Model Access

**Example: Restrict to specific models and actions:**

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowSpecificModels",
      "Effect": "Allow",
      "Action": [
        "bedrock:InvokeModel",
        "bedrock:InvokeModelWithResponseStream"
      ],
      "Resource": [
        "arn:aws:bedrock:us-east-1::foundation-model/anthropic.claude-3-sonnet-*",
        "arn:aws:bedrock:us-east-1::foundation-model/anthropic.claude-3-haiku-*"
      ]
    },
    {
      "Sid": "DenyModelFineTuning",
      "Effect": "Deny",
      "Action": [
        "bedrock:CreateModelCustomizationJob",
        "bedrock:CreateProvisionedModelThroughput"
      ],
      "Resource": "*"
    }
  ]
}
```

### Data Privacy Controls

| Concern | Solution | Service |
|---------|----------|---------|
| PII in inputs | Detect and redact before FM processing | Guardrails PII, Comprehend |
| PII in outputs | Redact or mask before returning to user | Guardrails PII output filter |
| Data residency | Restrict to specific Regions | IAM Region conditions |
| Training data opt-out | Bedrock does not use your data for training | Bedrock data privacy (default) |
| Encryption at rest | KMS keys for all stored data | KMS, S3 SSE, DynamoDB encryption |
| Encryption in transit | TLS 1.2+ for all connections | ACM certificates |
| Data retention | Automatic deletion of old logs and data | S3 Lifecycle policies |

### Amazon Macie for Data Privacy

- Automatically discover sensitive data in S3 buckets
- Classify data by sensitivity level (PII, financial, credentials)
- Generate alerts for sensitive data exposure
- Use Macie findings to inform Guardrails PII configuration

### Amazon Comprehend for PII Detection

```python
import boto3

comprehend = boto3.client('comprehend')

response = comprehend.detect_pii_entities(
    Text="Contact John Smith at john@example.com or 555-0123",
    LanguageCode='en'
)

for entity in response['Entities']:
    if entity['Score'] > 0.9:
        print(f"PII Type: {entity['Type']}, Score: {entity['Score']}")
```

---

## 3. AI Governance and Compliance

### Model Cards (SageMaker)

Document model details for governance:

| Section | Content |
|---------|---------|
| Model Details | Name, version, type, training data summary |
| Intended Use | Approved use cases, out-of-scope uses |
| Performance | Benchmark results, known limitations |
| Fairness | Bias evaluation results, demographic performance |
| Ethics | Responsible AI considerations, potential misuse |
| Caveats | Known failure modes, confidence limitations |

### Data Lineage Tracking

| Step | Service | What's Tracked |
|------|---------|---------------|
| Data Source | S3 + metadata tags | Origin, format, access level |
| Ingestion | Glue Data Catalog | Schema, transformation history |
| Processing | Glue jobs, Lambda | Transformations applied, quality metrics |
| Embedding | Bedrock Knowledge Base | Embedding model used, chunking strategy |
| Storage | OpenSearch, Aurora | Index version, data freshness |
| Retrieval | CloudWatch Logs | Query patterns, retrieval quality |
| Generation | Bedrock invocation logs | Model used, prompt, response |

### Audit Logging

| Log Type | Service | Purpose |
|----------|---------|---------|
| API Calls | CloudTrail | Who called what API, when, from where |
| Model Invocations | Bedrock invocation logging | Prompts sent, responses received, tokens used |
| Guardrail Interventions | CloudWatch Logs | Content blocked, PII redacted, topics denied |
| Data Access | S3 access logging, CloudTrail | Who accessed what documents |
| Agent Actions | Bedrock Agent tracing | Reasoning steps, tool calls, knowledge retrievals |

### Continuous Monitoring

| Monitor | Service | Alert When |
|---------|---------|-----------|
| Bias drift | SageMaker Clarify + CloudWatch | Fairness metrics degrade below threshold |
| Policy violations | Lambda + CloudWatch Events | Unauthorized model access, region violations |
| Data exposure | Macie + SecurityHub | Sensitive data in unexpected locations |
| Model performance | CloudWatch custom metrics | Quality scores drop below baseline |
| Cost anomalies | Cost Anomaly Detection | Spending exceeds expected patterns |

---

## 4. Responsible AI Principles

### Transparency

| Practice | Implementation |
|----------|---------------|
| Explain reasoning | Agent tracing in CloudWatch shows reasoning chain |
| Show confidence | Include confidence scores in responses |
| Cite sources | RAG responses include document references |
| Disclose limitations | Model cards document known limitations |
| Quantify uncertainty | CloudWatch metrics for confidence distributions |

### Fairness

| Practice | Implementation |
|----------|---------------|
| Bias evaluation | SageMaker Clarify for pre-training and post-training bias |
| A/B testing | Bedrock Prompt Management + Flows for comparing prompts across demographics |
| LLM-as-a-Judge | Use Bedrock models to evaluate fairness of other model outputs |
| Demographic monitoring | Track output quality across user segments in CloudWatch |

### Accountability

| Practice | Implementation |
|----------|---------------|
| Audit trails | CloudTrail + Bedrock invocation logging |
| Human oversight | Human-in-the-loop for high-stakes decisions |
| Clear ownership | Tag resources with team ownership metadata |
| Incident response | CloudWatch alarms + SNS for safety incidents |

### Well-Architected Generative AI Lens

AWS provides a Generative AI Lens for the Well-Architected Framework covering:

- **Operational Excellence**: Monitoring, automation, continuous improvement
- **Security**: Data protection, identity management, threat detection
- **Reliability**: Resilience, recovery, fault tolerance for AI workloads
- **Performance Efficiency**: Right-sizing, optimization, benchmarking
- **Cost Optimization**: Token efficiency, caching, right model selection
- **Sustainability**: Efficient resource usage, minimizing compute waste

---

## 5. Key Resources

### AWS Documentation

| Resource | Link |
|----------|------|
| Bedrock Guardrails | https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html |
| Guardrails Content Filters | https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-content-filters.html |
| Guardrails PII Detection | https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-pii.html |
| Guardrails Prompt Injection | https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-injection.html |
| VPC Endpoints for Bedrock | https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html |
| Amazon Comprehend PII | https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html |
| Amazon Macie | https://docs.aws.amazon.com/macie/latest/user/ |
| SageMaker Clarify | https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-fairness-and-explainability.html |
| Well-Architected GenAI Lens | https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/ |

### Courses & Workshops

| Resource | Platform | Focus |
|----------|----------|-------|
| Stephane Maarek - Ultimate AIP-C01 | Udemy | Safety and security sections |
| AWS Skill Builder - Responsible AI | AWS Skill Builder | Responsible AI principles on AWS |
| AWS Well-Architected GenAI Lens | AWS Skill Builder | Architecture best practices |

---

## 6. Key Concepts Checklist

- [ ] Can configure Bedrock Guardrails with all filter types (content, topics, words, PII, grounding)
- [ ] Can design a defense-in-depth safety architecture with 5+ layers
- [ ] Can detect and defend against prompt injection, jailbreak, and encoding attacks
- [ ] Can set up VPC endpoints for private Bedrock access
- [ ] Can write IAM policies restricting model access to specific models and actions
- [ ] Can implement PII detection and redaction using Guardrails and Comprehend
- [ ] Can create model cards documenting intended use, limitations, and fairness
- [ ] Can set up data lineage tracking from source to generation
- [ ] Can configure CloudTrail and CloudWatch for comprehensive AI audit logging
- [ ] Can explain responsible AI principles and how AWS services implement them
- [ ] Can apply the Well-Architected Generative AI Lens to solution design
