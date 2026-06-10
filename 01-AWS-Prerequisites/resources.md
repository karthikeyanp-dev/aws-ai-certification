# AWS Prerequisites

Before diving into GenAI-specific content, ensure your AWS fundamentals are solid. This folder covers the core services and concepts that appear throughout the AIP-C01 exam.

---

## 1. Core Compute & Serverless

| Service | Documentation | Why It Matters |
|---------|--------------|----------------|
| AWS Lambda | [Developer Guide](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) | Used everywhere: Agent action groups, data processing, custom integrations, event handlers |
| Amazon ECS / EKS | [ECS Guide](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/) | Container deployment for MCP servers, model serving, complex agents |
| AWS App Runner | [Developer Guide](https://docs.aws.amazon.com/apprunner/latest/dg/what-is-apprunner.html) | Quick container deployment for AI applications |
| AWS Fargate | [Fargate Guide](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html) | Serverless container execution |

### Key Concepts to Master

- Lambda function configuration: memory, timeout, concurrency, layers
- Lambda event sources: API Gateway, S3, SQS, EventBridge, DynamoDB Streams
- Container image deployment for AI workloads (GPU-optimized instances)
- Cold start mitigation and provisioned concurrency for latency-sensitive AI APIs

---

## 2. Storage & Data

| Service | Documentation | Why It Matters |
|---------|--------------|----------------|
| Amazon S3 | [User Guide](https://docs.aws.amazon.com/AmazonS3/latest/userguide/) | Document storage for RAG ingestion, model artifacts, prompt templates, invocation logs |
| Amazon DynamoDB | [Developer Guide](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/) | Conversation state, session management, metadata storage, semantic cache |
| Amazon Aurora | [User Guide](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/) | pgvector extension for vector storage in a relational database |

### Key Concepts to Master

- S3 bucket policies, lifecycle rules, cross-Region replication
- S3 event notifications triggering Bedrock ingestion or Lambda
- DynamoDB single-table design for conversation history and metadata
- Aurora pgvector setup, indexing, and similarity search queries

---

## 3. Networking & API

| Service | Documentation | Why It Matters |
|---------|--------------|----------------|
| Amazon API Gateway | [Developer Guide](https://docs.aws.amazon.com/apigateway/latest/developerguide/) | Serving GenAI APIs, streaming responses, rate limiting, usage plans |
| Amazon VPC | [User Guide](https://docs.aws.amazon.com/vpc/latest/userguide/) | VPC endpoints for Bedrock (network isolation), security groups |
| AWS PrivateLink | [User Guide](https://docs.aws.amazon.com/vpc/latest/privatelink/) | Private connectivity to Bedrock without internet exposure |
| Amazon CloudFront | [Developer Guide](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/) | Edge caching for AI responses, global distribution |

### Key Concepts to Master

- API Gateway: REST vs. HTTP APIs, WebSocket APIs, streaming with SSE
- API Gateway usage plans, API keys, throttling, and rate limiting
- VPC endpoints for Bedrock and other AI services
- Security group rules for AI workload traffic

---

## 4. Integration & Orchestration

| Service | Documentation | Why It Matters |
|---------|--------------|----------------|
| AWS Step Functions | [Developer Guide](https://docs.aws.amazon.com/step-functions/latest/dg/) | Multi-step agent orchestration, ReAct patterns, human-in-the-loop, circuit breakers |
| Amazon EventBridge | [User Guide](https://docs.aws.amazon.com/eventbridge/latest/userguide/) | Event-driven GenAI architectures, scheduled tasks |
| Amazon SQS / SNS | [SQS Guide](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/) | Async processing, decoupling, dead-letter queues for AI workloads |
| Amazon AppFlow | [User Guide](https://docs.aws.amazon.com/appflow/latest/userguide/) | SaaS data integration for GenAI data sources |

### Key Concepts to Master

- Step Functions state types: Task, Choice, Parallel, Wait, Map
- Step Functions integration with Bedrock (direct Bedrock invocation from workflows)
- EventBridge event patterns and rules for triggering AI pipelines
- SQS dead-letter queues for handling failed AI inference requests

---

## 5. Security & Identity

| Service | Documentation | Why It Matters |
|---------|--------------|----------------|
| AWS IAM | [User Guide](https://docs.aws.amazon.com/IAM/latest/UserGuide/) | Model access policies, least privilege for AI workloads, cross-account access |
| AWS KMS | [Developer Guide](https://docs.aws.amazon.com/kms/latest/developerguide/) | Encryption for data at rest and in transit, customer-managed keys for Bedrock |
| Amazon Cognito | [Developer Guide](https://docs.aws.amazon.com/cognito/latest/developerguide/) | User authentication for GenAI applications |
| AWS Secrets Manager | [User Guide](https://docs.aws.amazon.com/secretsmanager/latest/userguide/) | Storing API keys, credentials for external integrations |
| AWS WAF | [Developer Guide](https://docs.aws.amazon.com/waf/latest/developerguide/) | Protecting AI API endpoints from abuse |

### Key Concepts to Master

- IAM policies for Bedrock: model-level access, cross-Region inference permissions
- Resource-based policies vs. identity-based policies for AI services
- KMS key policies for encrypting Bedrock data and S3 documents
- Least privilege access patterns for Lambda functions calling Bedrock

---

## 6. Monitoring & Observability

| Service | Documentation | Why It Matters |
|---------|--------------|----------------|
| Amazon CloudWatch | [User Guide](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/) | Monitoring GenAI workloads, custom metrics, dashboards, alarms |
| AWS X-Ray | [Developer Guide](https://docs.aws.amazon.com/xray/latest/devguide/) | Tracing FM API calls, debugging latency |
| AWS CloudTrail | [User Guide](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/) | Audit logging for Bedrock API calls, governance compliance |
| CloudWatch Logs Insights | [Query Syntax](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html) | Querying prompts and responses for troubleshooting |

### Key Concepts to Master

- CloudWatch custom metrics for token usage, latency, error rates
- CloudWatch dashboards for GenAI-specific monitoring
- X-Ray tracing for distributed AI application debugging
- CloudTrail events for Bedrock: InvokeModel, CreateAgent, CreateKnowledgeBase

---

## 7. Developer Tools & IaC

| Service | Documentation | Why It Matters |
|---------|--------------|----------------|
| AWS CDK | [Developer Guide](https://docs.aws.amazon.com/cdk/v2/guide/) | Infrastructure as Code for GenAI applications |
| AWS CloudFormation | [User Guide](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/) | Templated deployment of AI infrastructure |
| AWS CodePipeline | [User Guide](https://docs.aws.amazon.com/codepipeline/latest/userguide/) | CI/CD for GenAI applications |
| AWS SAM | [Developer Guide](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/) | Serverless application deployment |

### Key Concepts to Master

- CDK constructs for Bedrock, Lambda, API Gateway, OpenSearch
- CloudFormation templates for reproducible GenAI infrastructure
- CodePipeline stages: source, build, test, deploy for AI applications
- Automated testing strategies for GenAI apps (prompt regression, output validation)

---

## 8. Recommended Refresher Courses

| Course | Platform | Duration | Cost |
|--------|----------|----------|------|
| AWS Cloud Practitioner Essentials | [AWS Skill Builder](https://skillbuilder.aws/) | 6 hours | Free |
| AWS Technical Essentials | [AWS Skill Builder](https://skillbuilder.aws/) | 4 hours | Free |
| AWS Solutions Architect Associate (if new to AWS) | Stephane Maarek / Udemy | 27 hours | ~$15 |

---

## Key Concepts Checklist

- [ ] Can deploy a Lambda function with proper IAM role and VPC configuration
- [ ] Can create an API Gateway REST API with usage plans and throttling
- [ ] Can set up S3 bucket with lifecycle rules and event notifications
- [ ] Can create a DynamoDB table with appropriate partition/sort keys
- [ ] Can write an IAM policy granting least-privilege access to Bedrock
- [ ] Can create a VPC endpoint for private access to an AWS service
- [ ] Can build a Step Functions state machine with Choice and Parallel states
- [ ] Can set up CloudWatch alarms and a basic monitoring dashboard
- [ ] Can enable CloudTrail logging for API audit trails
- [ ] Can deploy infrastructure using CloudFormation or CDK
