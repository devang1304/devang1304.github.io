# Resume Context — Devang Dhanuka

> **Purpose:** Use this document as context when tailoring resumes for specific job descriptions. Contains comprehensive details about experience, projects, publications, skills, and education.

---

## Personal Information

| Field         | Value                                                                 |
| ------------- | --------------------------------------------------------------------- |
| **Name**      | Devang Dhanuka                                                        |
| **Phone**     | +1 (908) 935-8654                                                     |
| **Email**     | [devangdhanuka@gmail.com](mailto:devangdhanuka@gmail.com)             |
| **Portfolio** | [devang1304.github.io](https://devang1304.github.io)                  |
| **LinkedIn**  | [linkedin.com/in/devang1304](https://www.linkedin.com/in/devang1304/) |
| **GitHub**    | [github.com/devang1304](https://github.com/devang1304)                |
| **Location**  | Atlanta, GA (open to relocation)                                      |

---

## Education

### Master of Science in Data Science

- **Institution:** Rochester Institute of Technology (RIT)
- **Location:** Rochester, NY
- **Duration:** August 2023 – December 2025
- **Key Coursework:** Machine Learning, Deep Learning, Natural Language Processing, Big Data Analytics, Statistical Learning, Database Design, Data Visualization
- **GPA:** Available upon request

### Bachelor of Computer Applications (BCA)

- **Institution:** Amity University
- **Location:** Noida, India
- **Duration:** July 2017 – June 2020
- **Key Coursework:** Data Structures, Algorithms, Database Management, Software Engineering, Computer Networks, Operating Systems

---

## Professional Experience

### Graduate Research Assistant — AI in Cybersecurity

**Rochester Institute of Technology** | Rochester, NY  
**Duration:** October 2024 – December 2025  
**Advisor:** Prof. Nidhi Rastogi

#### Key Responsibilities & Achievements:

- **Explainability Framework Development:** Developed a novel explainability framework for Temporal Graph Neural Networks (TGNNs) using DARPA Trusted Computing (TC) datasets (CADETS, THEIA, TRACE), improving transparency and trust in cybersecurity alert systems.
- **Explainer Implementation:** Implemented and benchmarked multiple explainability methods:
  - **GNNExplainer:** Gradient-based attribution for static graph explanations
  - **GraphMask:** Learned edge masking for interpretable predictions
  - **VA-TGExplainer (Proposed):** Variational Autoencoder-based Temporal Graph Explainer — a novel method handling temporal dynamics with uncertainty quantification
- **Metrics & Evaluation:** Analyzed explainer performance using fidelity, stability, sparsity, and accuracy metrics; evaluated out-of-distribution (OOD) robustness and attribution consistency.
- **SOC Dashboard:** Built interactive Streamlit dashboards for Security Operations Center (SOC) analysts, integrating real-time predictions, attribution maps, temporal visualizations, and LLM-generated narrative reports.
- **Research Output:** Co-authored 3 publications (see Publications section).

#### Technical Details:

- **Frameworks:** PyTorch, PyTorch Geometric (PyG), TensorFlow, Hugging Face Transformers
- **Data:** DARPA TC datasets (provenance graphs with millions of edges), temporal event sequences
- **Methods:** TGNNs (TGN, TGAT), attention mechanisms, variational inference, edge importance scoring
- **Advanced Techniques:** Multi-step temporal forecasting, context-slice modeling, attention trajectory analysis, uncertainty propagation for sequential predictions
- **Tools:** Streamlit, Plotly, NetworkX, LiteLLM, Vertex AI

---

### Senior Engineer — Cloud Infrastructure & Security

**Netwoven Inc.** | Kolkata, India  
**Duration:** August 2020 – June 2023

#### Key Responsibilities & Achievements:

##### Azure Cloud Infrastructure Management

- Managed Azure cloud infrastructure for enterprise-scale deployments across multiple global clients
- Implemented comprehensive **governance frameworks**: resource tagging, cost allocation, budget alerts, and policy enforcement
- Achieved **20-30% reduction in cloud spend** while maintaining performance through optimization strategies
- Designed and deployed hybrid cloud architectures integrating on-premises and Azure resources

##### Microsoft 365 Enterprise Migrations

- Advised **10+ enterprise clients** on M&A tenant consolidations, on-prem-to-Azure, and cross-cloud migrations for **1,000+ users per project**; sustained 99% uptime and <0.1% incident rate
- Directed Zero-Trust identity security strategies (Entra ID, MFA, Conditional Access) for **20,000+ global users**
- Modernized a **3M+ drawing IP database** for a Fortune 500 semiconductor leader; secured external supply chain access and automated a 48-hour approval process to <5 seconds
- Implemented enterprise security controls:
  - **Microsoft Information Protection (MIP):** Data classification and labeling
  - **Data Loss Prevention (DLP):** Policy enforcement for sensitive data
  - **Microsoft Intune MDM:** Mobile device management and compliance
  - **Conditional Access:** Context-aware access policies
  - **Multi-Factor Authentication (MFA):** Identity protection
- Established **zero-trust security posture** across global organizations

##### Automation & DevOps

- Developed **automation frameworks** using **PowerShell** and **Power Automate**
- Achieved **40% reduction in manual operations** through automation
- Automated workflows: identity provisioning, license management, compliance reporting, incident response

##### Govern365 Data Governance Platform

- Served as technical analyst for **Govern365** data governance platform
- Conducted Proof-of-Concepts (PoCs), production deployments, and client training
- Automated compliance reporting and data classification across Microsoft 365 environments

#### Technical Details:

- **Cloud Platforms:** Azure (primary), AWS, GCP
- **Identity & Security:** Azure AD, Conditional Access, MFA, PIM, DLP, MIP, Intune
- **Automation:** PowerShell, Power Automate, Azure Functions, Logic Apps
- **DevOps:** Azure DevOps, CI/CD pipelines, ARM templates, Terraform
- **Microsoft 365:** Exchange Online, SharePoint, Teams, OneDrive, Compliance Center

---

## Projects

### Threat Synthesis — Multi-LLM Security Benchmark

**Duration:** September 2025 – December 2025  
**Technologies:** Python, LiteLLM, Vertex AI, Streamlit, Google Cloud

#### Description:

Built a comprehensive evaluation framework benchmarking Large Language Models (LLMs) on cybersecurity analysis tasks.

#### Key Features:

- Benchmarked **Gemini, GPT-4, GPT-3.5, Llama 3** on 8 cybersecurity tasks:
  - MITRE ATT&CK technique mapping
  - Indicator of Compromise (IOC) extraction
  - CVSS scoring
  - Threat intelligence summarization
  - Vulnerability assessment
  - Malware classification
  - Attack chain reconstruction
  - Security recommendation generation
- **Multi-stage inference pipeline:** Parallel API calls, response normalization, majority voting, score averaging
- **Task-specific evaluation metrics:** F1 score, Mean Absolute Error (MAE), Jaccard similarity, BLEU, ROUGE
- **Extended metrics:** Accuracy, hallucination rates, information extraction quality, latency, cost analysis
- **Interactive Streamlit dashboard** for result visualization and model comparison
- Ground truth datasets curated from public threat intelligence sources
- **Multi-provider support:** OpenAI, Anthropic, Google, open-source models via unified API

#### Technical Details:

- **LLM Integration:** LiteLLM for unified API, Vertex AI for Gemini models
- **Evaluation:** Custom scoring functions, statistical significance testing, reproducible experiment tracking
- **Visualization:** Streamlit, Plotly, comparative charts and tables

---

### FiscAI — Serverless Personal Finance Platform

**Duration:** February 2025 – May 2025  
**Technologies:** AWS (Amplify, Lambda, DynamoDB, API Gateway, Cognito, Textract, Lex, Bedrock), Terraform, GitHub Actions, Plaid API  
**Repo:** `fiscai-labs/FiscAI` (private) — white paper + user guide included

#### Description:

AI-enhanced, fully-serverless personal-finance platform with receipt OCR, a conversational assistant, and LLM-generated financial insights.

#### Key Features:

- **Serverless architecture** using AWS Amplify, Lambda, and DynamoDB
- **Plaid API integration** for secure bank account linking and transaction retrieval
- **Amazon Textract** for receipt OCR and automated expense extraction
- **Amazon Lex** chatbot for natural-language spending queries
- **Amazon Bedrock (Claude)** for financial advice and expense insights
- **Infrastructure-as-Code** using Terraform with one-click GitHub Actions deploys

#### Technical Details:

- **AWS Services:** Amplify, Lambda, DynamoDB, API Gateway, CloudWatch, S3, Cognito, Textract, Lex, Bedrock
- **Authentication:** AWS Cognito
- **Infrastructure:** Terraform, GitHub Actions
- **APIs:** Plaid (financial data), Bedrock Claude (insights)

> Note: an "99.99% availability" figure appeared in earlier versions of this doc; it is unsubstantiated (no uptime monitoring was in place) and should not be used in resumes.

---

### Travel Itinerary Planner — Google ADK Multi-Agent System

_(Archived — removed from the portfolio site July 2026; commodity agent-framework demo. Kept here for tailoring only.)_

**Duration:** May 2025 – June 2025  
**Technologies:** Google ADK (Agent Development Kit), Vertex AI, BigQuery, LangChain

#### Description:

Built an intelligent multi-agent planning system for automated travel itinerary generation.

#### Key Features:

- **Multi-agent architecture** using Google ADK for agent orchestration
- **Specialized agents:**
  - **Preference Agent:** Ingests user preferences and constraints
  - **Attraction Ranker:** Ranks destinations based on interests and reviews
  - **Route Optimizer:** Generates optimal day-by-day itineraries
  - **Budget Tracker:** Monitors and optimizes trip costs
- **Serverless, event-driven architecture** for cost-efficiency and scalability
- **BigQuery integration** for historical travel data analysis
- **Vertex AI** for LLM-powered decision making
- **Modular orchestration:** Graph-based agent coordination for retrieval, ranking, inference, and planning
- **Dynamic constraint handling** and experiment loop management

#### Technical Details:

- **Agent Framework:** Google ADK, LangChain
- **LLM Backend:** Vertex AI (Gemini)
- **Data:** BigQuery, Google Places API
- **Architecture:** Event-driven, serverless, modular graph-based orchestration

---

### Lead Search Framework — Intent-Based Lead Generation (Contract)

**Duration:** June 2026 – Present  
**Technologies:** Python, Tavily / Exa / Brave search APIs, LLM classification, openpyxl, XeLaTeX, Airtable  
**Client:** startup contract engagement (private repo)

#### Description:

Intent-based lead-generation pipeline replacing static keyword search for a heavy/advanced industrial machinery manufacturer: turns technical machine specs into buyer-side search intent, qualifies discovered companies, and produces board-grade deliverables.

#### Key Features:

- **Multi-engine orchestration** across three search APIs, parameterized by geography tier and industry vertical (267-term curated query map)
- **LLM-based lead qualification** into a 6-category taxonomy; 320+ deduplicated leads per run
- **Immutable audit logging** — raw per-engine output plus a run manifest (term-map hash, providers, tiers) written before the first query, enabling versioning and re-processing
- **Human-in-the-loop verification** — reviewer workbook establishing ground truth before outreach
- **McKinsey-style reporting** — XeLaTeX PDF + Excel deliverables
- **CI discipline:** 27 test files, 93% coverage gate (measured 94.9%)

---

### Deep Research — On-Device Agentic AI

**Duration:** June 2026 – Present  
**Technologies:** Python, LangGraph, vLLM-Metal (Qwen2.5-7B MLX), SearXNG, ChromaDB, Playwright, FastAPI

#### Description:

Reproduction of frontier deep-research agent architecture running entirely on Apple Silicon — zero cloud API calls, zero data egress.

#### Key Features:

- **ReAct loop with renewable context** (workspace reconstruction between rounds) plus a legacy linear engine retained for A/B comparison
- **Parallel subagent orchestration** via LangGraph `Send` fan-out; test-time scaling ("heavy") mode
- **Deterministic citation validation** — strips links never actually retrieved
- **Local RAG** over a private document corpus (Chroma + sentence-transformers)
- **66 unit tests**, ruff/mypy/pytest CI on macOS runners

---

### sec-llm-bench — CTI Benchmark Harness for LLMs

**Duration:** August 2025 – Present  
**Technologies:** Python, pandas, CTIBench (NeurIPS 2024), OpenAI, Vertex AI, GCP AI Platform, Hugging Face, AWS Bedrock

#### Description:

Provider-agnostic harness that runs the CTIBench threat-intelligence suite against any hosted LLM and scores it with the paper's own metrics.

#### Key Features:

- **Five CTI task families:** knowledge MCQs, CVE→CWE mapping (RCM), CVSS severity estimation (VSP), ATT&CK technique extraction (ATE), threat-actor attribution (TAA)
- **Thin provider connectors** emitting response CSVs; one provider-blind evaluator does all scoring
- **8 models benchmarked**, ~36 hours of inference to date
- **Real findings:** e.g. extreme-conservatism behavior — one model scored ATE precision 0.71 with recall 0.04
- Metric implementations include CVSS v3 vector parsing and alias/related-graph resolution for attribution

---

### minimal-gpt — GPT-2-Class Transformer From Scratch

**Duration:** January 2026 – Present  
**Technologies:** Python, PyTorch, CUDA/MPS, DDP, Flash Attention

#### Description:

From-scratch implementation of a GPT-2-class decoder-only transformer, built to study LLM internals end to end rather than to use a library.

#### Key Features:

- Hand-implemented tokenizer, causal self-attention, MLP, transformer blocks, and full pretraining loop
- Multi-GPU pretraining pipeline (PyTorch DDP, Flash Attention via scaled dot-product attention, mixed precision)
- Test suite covering attention math and model construction

> Status note (July 2026): implementation is in progress — the repo is a structured scaffold with tests, not yet a trained model. Do not describe it as complete or cite performance metrics until a training run with retained artifacts exists.

---

## Publications

### 1. Too Much to Trust? Measuring the Security and Cognitive Impacts of Explainability in AI-Driven SOCs

- **Authors:** Nidhi Rastogi, Shirid Pant, Devang Dhanuka, Amulya Saxena, Pranjal Mairal
- **Link:** [arXiv:2503.02065](https://arxiv.org/abs/2503.02065)
- **Note:** v1 (Mar 2025) was titled "Survey Perspective: The Role of Explainable AI in Threat Intelligence"; the paper was retitled in v2 (Jul 2025). Same arXiv record — do NOT list them as two separate publications.
- **Summary:** Evaluates the impact of explainability methods on analyst trust, decision-making efficiency, and cognitive load in AI-driven Security Operations Centers. Presents empirical findings on how different explanation types affect human factors in cybersecurity.

### 2. Impact of LLMs on Team Collaboration in Software Development

- **Authors:** Devang Dhanuka
- **Link:** [arXiv:2510.08612](https://arxiv.org/abs/2510.08612)
- **Summary:** Investigates how Large Language Models affect team dynamics, code quality, and collaboration patterns in software development environments.

### 3. PROVEX: Enhancing SOC Analyst Trust with Explainable Provenance-Based IDS

- **Authors:** Devang Dhanuka, Nidhi Rastogi
- **Link:** [arXiv:2512.18199](https://arxiv.org/abs/2512.18199)
- **Code:** [github.com/devang1304/provex](https://github.com/devang1304/provex.git)
- **Summary:** Presents a comprehensive XAI framework for temporal graph-based intrusion detection systems (IDS), implementing post-hoc explanations on KAIROS. Adapts three GNN explanation methods (GraphMask, GNNExplainer, VA-TGExplainer) to temporal provenance context, producing human-interpretable representations of anomalous behavior with 3-5 seconds average explanation overhead per event.

---

## Technical Skills

### Machine Learning & AI

| Category            | Skills                                                                               |
| ------------------- | ------------------------------------------------------------------------------------ |
| **Deep Learning**   | Neural Networks, CNNs, RNNs, LSTMs, Transformers, Attention Mechanisms               |
| **Graph ML**        | Graph Neural Networks, Temporal GNNs (TGN, TGAT), Message Passing, PyTorch Geometric |
| **NLP**             | Transformers, BERT, GPT, LLMs, Text Classification, NER, Summarization               |
| **Explainability**  | GNNExplainer, GraphMask, SHAP, LIME, Attention Visualization, Attribution Methods    |
| **ML Ops**          | Model Training, Hyperparameter Tuning, Experiment Tracking, A/B Testing              |
| **Specializations** | Temporal Modeling, Sequence Learning, Uncertainty Quantification, OOD Detection      |

### Frameworks & Libraries

| Category            | Tools                                                           |
| ------------------- | --------------------------------------------------------------- |
| **ML Frameworks**   | PyTorch, TensorFlow, Keras, scikit-learn, PyTorch Geometric     |
| **LLM Tools**       | Hugging Face Transformers, LangChain, LiteLLM, vLLM, OpenAI API |
| **Data Processing** | Pandas, NumPy, Dask, Apache Spark                               |
| **Visualization**   | Matplotlib, Seaborn, Plotly, Streamlit, Power BI                |
| **Web Frameworks**  | FastAPI, Flask, React.js                                        |

### Cloud & Infrastructure

| Platform   | Services & Tools                                                           |
| ---------- | -------------------------------------------------------------------------- |
| **AWS**    | Lambda, DynamoDB, S3, API Gateway, Amplify, SageMaker, CloudWatch, Cognito |
| **GCP**    | Vertex AI, BigQuery, Cloud Functions, Cloud Run, GKE                       |
| **Azure**  | Azure AD, Functions, Logic Apps, DevOps, VMs, Storage, Blob                |
| **DevOps** | Docker, Kubernetes, Terraform, CI/CD (GitHub Actions, Azure DevOps), Helm  |

### Programming Languages

| Language                | Proficiency  | Use Cases                                    |
| ----------------------- | ------------ | -------------------------------------------- |
| **Python**              | Expert       | ML/AI, Data Science, Automation, Backend     |
| **PowerShell**          | Advanced     | Windows Automation, Azure/M365 Management    |
| **Java**                | Intermediate | Backend Development, Android                 |
| **JavaScript/React.js** | Intermediate | Frontend Development, Web Applications       |
| **SQL**                 | Advanced     | Database Design, Data Analysis, Optimization |

### Data Engineering & Databases

| Category          | Technologies                                   |
| ----------------- | ---------------------------------------------- |
| **Relational**    | MySQL, PostgreSQL, SQL Server                  |
| **NoSQL**         | MongoDB, DynamoDB, Redis                       |
| **Big Data**      | Apache Spark, Dask, BigQuery                   |
| **ETL/Pipelines** | Apache Airflow, Pandas, distributed processing |

---

## Certifications & Training

- **AWS Certified Cloud Practitioner**
- **Anthropic Academy** — Claude API, MCP
- **Anthropic CCA-F** _(in progress)_
- **AWS Solutions Architect Associate** _(in progress)_

---

## Key Strengths & Differentiators

### Research & Technical

- **End-to-end ML pipeline development** from data preprocessing to production deployment
- **Novel algorithm implementation** — developed VA-TGExplainer for temporal graph explainability
- **Cross-domain expertise** spanning ML research, cloud infrastructure, and security
- **Publication record** demonstrating ability to contribute to academic discourse

### Professional

- **Enterprise-scale experience** across 10+ enterprise clients and 20,000+ user environments
- **Proven cost optimization** achieving 20-30% cloud spend reduction
- **Automation mindset** reducing manual operations by 40%
- **Client-facing skills** through PoCs, deployments, and training

### Soft Skills

- Strong written and verbal communication (research publications, technical documentation)
- Cross-functional collaboration experience
- Project leadership and mentorship
- Adaptability across research and industry environments

---

## Tailoring Guidelines

When customizing for specific roles, emphasize:

| Role Type                  | Emphasize                                                             |
| -------------------------- | --------------------------------------------------------------------- |
| **ML Engineer**            | PyTorch/TensorFlow, model training, MLOps, production pipelines       |
| **Data Scientist**         | Statistical analysis, experimentation, visualization, business impact |
| **Research Scientist**     | Publications, novel methods, experimental design, benchmarking        |
| **Cloud/DevOps Engineer**  | Azure/AWS/GCP, Terraform, CI/CD, automation, infrastructure           |
| **Security/Cybersecurity** | DARPA TC datasets, threat detection, SOC dashboards, XAI in security  |
| **LLM/GenAI Engineer**     | LangChain, LiteLLM, Vertex AI, agent systems, evaluation frameworks   |

---

## Availability

- **Graduated:** December 2025 (MS in Data Science, RIT)
- **Current:** Contract engineering for a startup client (Lead Search Framework, Jun 2026 – present); seeking full-time AI & MLOps roles
- **Work Authorization:** F-1 OPT (STEM extension available)
- **Open to:** Full-time
- **Location Preference:** Atlanta, GA; open to relocation; remote-friendly

---

_Last Updated: July 2026_
