# Exam Day Preparation

Final-day strategies, logistics, and quick-reference material for exam day success.

---

## 1. Pre-Exam Checklist

### One Week Before

- [ ] Schedule your exam at a Pearson VUE testing center (recommended over online proctoring)
- [ ] Verify your AWS Certification account is set up at https://www.aws.training/certification
- [ ] Take your final full-length practice exam — confirm you're scoring 85%+
- [ ] Review your weakest domain one more time
- [ ] Ensure you have two forms of valid ID (government-issued photo ID + secondary ID)

### Day Before

- [ ] Light review only — flashcards, key concept summaries, pass experience blogs
- [ ] Do NOT cram new material the day before
- [ ] Prepare your outfit and items for the testing center
- [ ] Get 7-8 hours of sleep
- [ ] Eat a nutritious meal
- [ ] Hydrate well
- [ ] Know the testing center location and plan your route (arrive 15-30 min early)

### Day Of

- [ ] Eat a good breakfast/lunch (the exam is 3 hours)
- [ ] Bring your two forms of ID
- [ ] Arrive 15-30 minutes early
- [ ] Use the restroom before the exam starts
- [ ] Take deep breaths — you've prepared for this

---

## 2. Exam Strategy

### Time Management

- **Total time**: 180 minutes for 75 questions
- **Per question**: 2.4 minutes average
- **Strategy**: First pass — answer all questions you know immediately. Flag difficult ones. Second pass — return to flagged questions with remaining time.

### Question Approach

1. **Read the question stem carefully** — identify what's being asked
2. **Note key constraints** — "MOST cost-effective", "LEAST operational overhead", "BEST security"
3. **Eliminate obviously wrong answers** first
4. **For multiple-response** — select all that apply; you need ALL correct to get credit
5. **If unsure** — make your best guess, flag it, and move on
6. **Never leave blank** — no penalty for guessing

### Common Traps to Avoid

| Trap | How to Avoid |
|------|-------------|
| "Select TWO" but you pick one | Read the question type carefully — multiple response vs. multiple choice |
| Distractors that sound right | Look for the AWS-native/managed solution when two options seem equal |
| Questions about model training | Model training/development is OUT of scope for this exam |
| Overly complex solutions | The simplest AWS-managed solution is usually correct |
| Service names that don't exist | AWS may include fictional service names as distractors |

### When in Doubt, Choose:

- The **more managed** option (Bedrock > SageMaker > EC2 self-hosted)
- The **more secure** option (VPC endpoints > internet, IAM least-privilege > broad access)
- The **more cost-effective** option for the described workload
- The option that uses **AWS-native services** over custom/third-party solutions

---

## 3. Quick Reference — Domain Weightings

Keep these in mind to allocate your mental energy:

| Domain | Weight | Mental Priority |
|--------|--------|----------------|
| Domain 1: FM Integration, Data Management, Compliance | 31% | Highest — expect ~20 questions |
| Domain 2: Implementation & Integration | 26% | High — expect ~17 questions |
| Domain 3: Safety, Security, Governance | 20% | Medium-High — expect ~13 questions |
| Domain 4: Optimization | 12% | Medium — expect ~8 questions |
| Domain 5: Testing & Troubleshooting | 11% | Medium — expect ~7 questions |

**Remember:** The compensatory scoring model means you don't need to pass every domain individually — just the overall exam. But Domains 1+2 (57%) carry the most weight.

---

## 4. Quick Reference — The Holy Trinity

### Knowledge Bases

- **Data sources**: S3, Confluence, SharePoint, Salesforce, Web
- **Chunking**: fixed-size, semantic, hierarchical, none
- **Embeddings**: Titan, Cohere embed
- **Vector stores**: OpenSearch Serverless, Aurora pgvector, managed
- **Sync**: scheduled, incremental, full

### Agents

- **Reasoning**: ReAct, chain-of-thought
- **Action groups**: Lambda functions, API destinations
- **Knowledge**: connected Knowledge Bases
- **Tracing**: CloudWatch reasoning chain
- **Multi-agent**: Step Functions orchestration

### Guardrails

- **Filters**: content (hate/violence/sexual/misconduct), denied topics, words
- **PII**: detect, mask, redact, block
- **Grounding**: contextual grounding, relevance check
- **Threats**: prompt injection, jailbreak detection

---

## 5. Post-Exam

### If You Pass

- Celebrate — you earned it!
- Your digital badge will appear in your AWS Certification account within 5 business days
- Share on LinkedIn with the Credly badge link
- Consider your next certification: AWS ML Specialty or Solutions Architect Professional

### If You Don't Pass

- Review your score report — it shows performance by domain
- Wait 14 days before retaking (AWS policy)
- Use the waiting period to:
  1. Deep-dive into your weakest domains with hands-on labs
  2. Take 2-3 more practice exams
  3. Review AWS documentation for the specific services you struggled with
- Many excellent engineers don't pass on their first attempt — it's a learning experience

---

## 6. After Certification — What's Next?

### Apply Your Knowledge

- Build a real GenAI project at work using Bedrock
- Contribute to open-source AWS GenAI projects
- Write a blog post about your certification journey
- Mentor others preparing for the exam

### Continue Learning

- [AWS Certified Machine Learning - Specialty](https://aws.amazon.com/certification/certified-machine-learning-specialty/) — deeper ML knowledge
- [AWS Certified Solutions Architect - Professional](https://aws.amazon.com/certification/certified-solutions-architect-professional/) — broader architecture expertise
- Stay current with the [AWS Machine Learning Blog](https://aws.amazon.com/blogs/machine-learning/)
- Follow new Bedrock features in the [What's New feed](https://aws.amazon.com/about-aws/whats-new/)

---

*Good luck on your exam! You've put in the work — now trust your preparation.*
