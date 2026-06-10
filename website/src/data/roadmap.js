export const certificationInfo = {
  name: "AWS Certified Generative AI Developer - Professional",
  code: "AIP-C01",
  duration: "180 minutes (3 hours)",
  questions: "75 (65 scored + 10 unscored)",
  passingScore: "750 / 1000 (scaled)",
  cost: "$300 USD",
  recommendedExperience: "2+ years on AWS, 1+ year hands-on with Generative AI",
  totalWeeks: 10,
  hoursPerWeek: "14-21",
  totalHours: "140-210",
};

export const phases = [
  {
    id: 1,
    name: "AWS + GenAI Basics",
    description: "Build your foundation with AWS core services and GenAI fundamentals",
    weeks: "1-2",
    duration: "2 weeks",
    modules: ["aws-prerequisites", "genai-fundamentals"],
    color: "#FF9900",
  },
  {
    id: 2,
    name: "FM Integration",
    description: "Master vector stores, RAG pipelines, and prompt engineering",
    weeks: "3-4",
    duration: "2 weeks",
    modules: ["fm-integration-vector-stores", "prompt-engineering-retrieval"],
    color: "#2074d5",
  },
  {
    id: 3,
    name: "Implementation",
    description: "Build agentic AI systems and enterprise integrations",
    weeks: "5-6",
    duration: "2 weeks",
    modules: ["implementation-integration", "agentic-ai-enterprise"],
    color: "#10b981",
  },
  {
    id: 4,
    name: "Safety & Governance",
    description: "Implement safety controls, security, and responsible AI",
    weeks: "7",
    duration: "1 week",
    modules: ["safety-security-governance"],
    color: "#ef4444",
  },
  {
    id: 5,
    name: "Optimization + Testing",
    description: "Optimize performance, monitor systems, and validate outputs",
    weeks: "8",
    duration: "1 week",
    modules: ["optimization-monitoring", "testing-validation-troubleshooting"],
    color: "#8b5cf6",
  },
  {
    id: 6,
    name: "Practice & Exam Day",
    description: "Practice exams, review weak areas, and prepare for exam day",
    weeks: "9-10",
    duration: "2 weeks",
    modules: ["practice-exams-review", "exam-day-prep"],
    color: "#f59e0b",
  },
];

export const examDomains = [
  {
    id: 1,
    name: "Foundation Model Integration, Data Management, and Compliance",
    weight: 31,
    keyServices: "Bedrock Knowledge Bases, OpenSearch, Titan Embeddings",
    description: "FM selection, data pipelines, vector stores, RAG pipeline, embeddings",
  },
  {
    id: 2,
    name: "Implementation and Integration",
    weight: 26,
    keyServices: "Bedrock Agents, Step Functions, API Gateway, Lambda",
    description: "Agents, action groups, MCP, deployment strategies, enterprise integration",
  },
  {
    id: 3,
    name: "AI Safety, Security, and Governance",
    weight: 20,
    keyServices: "Bedrock Guardrails, IAM, VPC, CloudTrail",
    description: "Guardrails, content filters, PII, prompt injection defense, governance",
  },
  {
    id: 4,
    name: "Operational Efficiency and Optimization",
    weight: 12,
    keyServices: "CloudWatch, Caching, Provisioned Throughput",
    description: "Token efficiency, caching, cost optimization, monitoring dashboards",
  },
  {
    id: 5,
    name: "Testing, Validation, and Troubleshooting",
    weight: 11,
    keyServices: "Bedrock Model Evaluations, X-Ray, Logs Insights",
    description: "Evaluation frameworks, LLM-as-a-Judge, golden datasets, troubleshooting",
  },
];

export const tips = [
  { title: "The Holy Trinity is Everything", text: "Bedrock Knowledge Bases + Agents + Guardrails appear in nearly every question across all domains. Master them deeply." },
  { title: "Hands-on is Non-Negotiable", text: "You cannot pass by watching videos alone. Build real things in the AWS Console." },
  { title: "Read AWS Documentation", text: "Courses summarize, but the exam tests specific details found only in official docs." },
  { title: "Understand the Why", text: "Don't just memorize services — understand why you'd choose one architecture over another." },
  { title: "Think AWS-Native", text: "When two answers seem correct, prefer the more AWS-managed/serverless option." },
  { title: "No Penalty for Guessing", text: "Never leave a question unanswered. Flag difficult ones and return later." },
  { title: "Build Flashcards Early", text: "Start creating Anki/Quizlet cards in Week 1. Review daily for 10-15 minutes." },
  { title: "Join Communities", text: "Reddit r/AWSCertifications, Discord AWS Study Groups — learn from people who've passed." },
  { title: "Stay Current", text: "The GenAI landscape on AWS evolves rapidly. Follow the AWS Machine Learning Blog." },
  { title: "Pair Learning with Building", text: "Every concept should result in something running in your AWS account within 24 hours." },
];

export const holyTrinity = {
  knowledgeBases: {
    name: "Knowledge Bases",
    points: [
      "Data sources: S3, Confluence, SharePoint, Salesforce, Web",
      "Chunking: fixed-size, semantic, hierarchical, none (pre-chunked)",
      "Embedding models: Titan Embeddings, Cohere embed",
      "Vector stores: OpenSearch Serverless, Aurora pgvector, managed",
      "Sync: automatic on schedule, incremental, full re-ingestion",
      "Metadata: automatic extraction, custom metadata attributes",
    ],
  },
  agents: {
    name: "Agents",
    points: [
      "Components: instruction prompt, FM, action groups, Knowledge Bases, memory",
      "Reasoning: ReAct, chain-of-thought",
      "Action groups: Lambda functions, API destinations",
      "Multi-agent: supervisor pattern with Step Functions",
      "Tracing: CloudWatch integration showing reasoning chain",
      "Guardrails: applied to agent inputs and outputs",
    ],
  },
  guardrails: {
    name: "Guardrails",
    points: [
      "Content filters: hate, violence, sexual, misconduct (configurable thresholds)",
      "Denied topics: prevent discussion of specific subjects",
      "Word policy: block specific words/patterns",
      "PII: detect and redact/mask/block PII in inputs and outputs",
      "Contextual grounding: verify output is supported by context",
      "Prompt injection & jailbreak detection",
    ],
  },
};

export const videoCourses = [
  { name: "Ultimate AWS Certified Generative AI Developer Professional", instructor: "Stephane Maarek", platform: "Udemy", duration: "~20 hours", recommended: true },
  { name: "AWS Certified Generative AI Developer Professional (AIP-C01)", instructor: "Frank Kane", platform: "Udemy", duration: "~15 hours", recommended: false },
];

export const githubRepos = [
  { name: "aws-samples/amazon-bedrock-workshop", url: "https://github.com/aws-samples/amazon-bedrock-workshop", description: "Official AWS Bedrock workshop — hands-on exercises covering models, Knowledge Bases, Agents, Guardrails, and Prompt Flows", category: "Official AWS" },
  { name: "aws-samples/build-scale-generative-ai-apps", url: "https://github.com/aws-samples/build-scale-generative-ai-applications-with-amazon-bedrock-workshop", description: "Building and scaling production GenAI apps with Bedrock", category: "Official AWS" },
  { name: "aws-samples/sample-gen-ai-evaluations-workshop", url: "https://github.com/aws-samples/sample-gen-ai-evaluations-workshop", description: "Systematic approaches to evaluating GenAI outputs", category: "Official AWS" },
  { name: "awslabs/strands-agents", url: "https://github.com/awslabs/strands-agents", description: "Strands Agents SDK — Python-native agent building framework", category: "Tools & Frameworks" },
  { name: "aws-samples/amazon-bedrock-examples", url: "https://github.com/aws-samples/amazon-bedrock-examples", description: "Official code examples for Bedrock API usage", category: "Official AWS" },
  { name: "modelcontextprotocol", url: "https://github.com/modelcontextprotocol", description: "MCP specification, reference implementations, and community servers", category: "Tools & Frameworks" },
  { name: "boto3", url: "https://github.com/boto/boto3", description: "AWS SDK for Python — essential for Bedrock API interaction", category: "Tools & Frameworks" },
  { name: "mlabonne/llm-course", url: "https://github.com/mlabonne/llm-course", description: "Comprehensive LLM learning roadmap (general, not AWS-specific)", category: "Community" },
];

export const youtubeChannels = [
  { name: "AWS Online Tech Talks", focus: "Search for Bedrock, Generative AI, Agents deep dives", category: "Official" },
  { name: "AWS re:Invent Sessions", focus: "Search BED or AI session codes for latest Bedrock deep dives", category: "Official" },
  { name: "AWS Training and Certification", focus: "Official certification prep webinars", category: "Official" },
  { name: "Stephane Maarek", focus: "AWS certification courses, exam walkthroughs", category: "Community" },
  { name: "Tutorials Dojo", focus: "Practice exam walkthroughs, AWS service deep dives", category: "Community" },
  { name: "Adrian Cantrill", focus: "AWS architecture deep dives (great for prerequisites)", category: "Community" },
  { name: "freeCodeCamp", focus: "Long-form AWS certification courses", category: "Community" },
];

export const timeCommitment = [
  { schedule: "Part-time (recommended)", hoursPerDay: "2-3 hours", weeklyTotal: "14-21 hours", notes: "Sustainable for working professionals" },
  { schedule: "Intensive", hoursPerDay: "4-5 hours", weeklyTotal: "28-35 hours", notes: "Faster progress, higher burnout risk" },
  { schedule: "Weekend-heavy", hoursPerDay: "1 hr weekdays + 4-5 hr weekends", weeklyTotal: "13-15 hours", notes: "Minimum viable pace" },
];
