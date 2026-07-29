import type {
  Experience,
  Education,
  Project,
  Publication,
  PersonalEvent,
} from "../types";

export const experienceData: Experience[] = [
  {
    role: "Turning Machine Specs into Sales Leads",
    company: "Contract Engineering — Startup Client",
    period: "Jun 2026 -- Present",
    location: "Remote",
    note: "Building an intent-based lead-generation pipeline as an independent contract engineer: multi-engine search orchestration, LLM-based lead qualification, immutable audit logs, and human-in-the-loop verification. Same system as the project card on the home page — this is the day job it grew into.",
    details: [],
  },
  {
    role: "Making AI Explain Its Dark Secrets",
    company: "Rochester Institute of Technology",
    period: "Oct 2024 -- Dec 2025",
    location: "Rochester, NY",
    note: "Built PROVEX — an XAI framework that makes intrusion detection systems explain WHY they flagged something as suspicious. Because 'trust me bro' isn't a valid security protocol. Crunched 65M+ security events from DARPA's dataset, cut alert triage from hours to sub-seconds, and published two peer-reviewed papers to prove it.",
    details: [],
  },
  {
    role: "Cloud Whisperer & Security Guardian",
    company: "Netwoven Inc.",
    period: "Aug 2020 -- Jun 2023",
    location: "Kolkata, India",
    note: "Spent 3 years making sure 20,000+ users across 10+ enterprise clients couldn't accidentally (or intentionally) break things. Built zero-trust architectures, migrated companies to Azure, turned a 48-hour approval process into a 5-second one, and became the person everyone called at 2 AM when something went wrong. Spoiler: It was usually DNS.",
    details: [],
  },
];

export const educationData: Education[] = [
  {
    degree: "Mastering Build, Deploy, Scale!",
    school: "Rochester Institute of Technology",
    period: "Aug 2023 -- Dec 2025",
    location: "Rochester, NY",
    note: "Where I learned that 'data science' is 80% cleaning data and 20% convincing people that your model isn't just guessing. Survived Rochester winters while building AI that explains itself. GPA: Caffeinated.",
  },
  {
    degree: "Hello World!",
    school: "Amity University",
    period: "Jul 2017 -- Jun 2020",
    location: "Noida, India",
    note: "Where Hello World became Hello Career. Three years of algorithms, all-night hackathons, and discovering that Stack Overflow is a developer's best friend. First encountered Python here and never looked back.",
  },
];

export const projectsData: Project[] = [
  {
    title: "Lead Search Framework — Contract Engineering",
    tech: "Python, Search APIs, LLM Classification, HITL",
    period: "Jun 2026 -- Present",
    isPrivate: true,
    desc: "Intent-based lead-generation pipeline for a startup client, replacing static keyword search: multi-engine orchestration (Tavily, Exa, Brave) across geo-tiers, LLM-based 6-category lead qualification, immutable per-run audit logs, human-in-the-loop lead verification, and board-grade PDF/Excel deliverables — 320+ deduplicated leads per run.",
  },
  {
    title: "Deep Research — On-Device Agentic AI",
    tech: "Python, LangGraph, vLLM-Metal, SearXNG",
    period: "Jun 2026 -- Present",
    link: "https://github.com/devang1304/deep-research-agentic-ai",
    desc: "Rebuilding frontier deep-research architecture fully on-device (Apple Silicon): a ReAct loop with renewable context, parallel subagent orchestration, test-time scaling, citation validation, and local RAG — zero cloud calls, zero data egress, backed by 66 unit tests and CI.",
  },
  {
    title: "minimal-gpt — GPT-2 From Scratch",
    tech: "Python, PyTorch, CUDA, DDP",
    period: "Jan 2026 -- Present",
    link: "https://github.com/devang1304/minimal-gpt",
    desc: "Building a 124M-parameter GPT-2-class transformer from scratch — tokenizer, self-attention, transformer blocks, and the full pretraining loop — then scaling it with a multi-GPU pipeline (PyTorch DDP, Flash Attention, mixed precision).",
  },
  {
    title: "PROVEX — Explainable Intrusion Detection",
    tech: "PyTorch, PyG, Streamlit",
    period: "Oct 2024 -- Dec 2025",
    link: "https://github.com/devang1304/provex",
    desc: "XAI framework for temporal graph-based IDS, adapting GNNExplainer, GraphMask, and VA-TGExplainer to provenance graphs with 3-5s explanation overhead per event.",
  },
  {
    title: "Threat Synthesis — Multi-LLM Security Benchmark",
    tech: "LiteLLM, Vertex AI, Streamlit",
    period: "Sep 2025 -- Dec 2025",
    link: "https://github.com/devang1304/threat-synthesis",
    desc: "Built a model-agnostic evaluation framework benchmarking 6+ LLMs across 1,000+ security prompt scenarios — MITRE ATT&CK mapping, IOC extraction, CVSS scoring — with an interactive executive dashboard that cut model selection from weeks to hours.",
  },
  {
    title: "sec-llm-bench — CTI Benchmark for LLMs",
    tech: "Python, CTIBench, OpenAI, Vertex AI, Bedrock",
    period: "Aug 2025 -- Present",
    link: "https://github.com/devang1304/sec-llm-bench",
    desc: "Provider-agnostic harness running the CTIBench (NeurIPS 2024) threat-intelligence suite against hosted LLMs — 8 models and ~36 hours of inference so far across knowledge MCQs, CVE→CWE mapping, CVSS scoring, and ATT&CK technique extraction, scored with the paper's own metrics.",
  },
  {
    title: "FiscAI — Serverless Personal Finance",
    tech: "AWS Lambda, Terraform, Plaid, Textract, Lex, Bedrock",
    period: "Feb 2025 -- May 2025",
    link: "https://github.com/fiscai-labs/FiscAI",
    isPrivate: true,
    desc: "AI-enhanced serverless personal-finance platform on AWS: Plaid bank linking, Textract receipt OCR, a Lex chatbot, and Bedrock (Claude) financial insights over Lambda + DynamoDB + Cognito, deployed one-click via Terraform and GitHub Actions — with a white paper and user guide.",
  },
];

export const publicationsData: Publication[] = [
  {
    title:
      "PROVEX: Enhancing SOC Analyst Trust with Explainable Provenance-Based IDS",
    authors: "Devang Dhanuka, Nidhi Rastogi",
    link: "https://arxiv.org/abs/2512.18199",
    desc: "XAI framework for temporal graph-based IDS with 3-5s average explanation overhead per event.",
  },
  {
    title:
      "Too Much to Trust? Measuring the Security and Cognitive Impacts of Explainability in AI-Driven SOCs",
    authors: "Nidhi Rastogi, Shirid Pant, Devang Dhanuka, Amulya Saxena, Pranjal Mairal",
    link: "https://arxiv.org/abs/2503.02065",
    desc: "Mixed-methods study (248 analysts, 24 interviews) on how explanation types affect analyst trust, triage efficiency, and cognitive load in AI-driven SOCs.",
  },
  {
    title: "Impact of LLMs on Team Collaboration in Software Development",
    authors: "Devang Dhanuka",
    link: "https://arxiv.org/abs/2510.08612",
    desc: "Investigates how LLMs affect team dynamics and code quality in software development.",
  },
];

export const personalData: PersonalEvent[] = [
  {
    title: "Living the F1 Dream at Silverstone",
    category: "Motorsports",
    date: "Sep 2025",
    location: "Milton Keynes & Silverstone, UK",
    note: "Walked through the RedBull Racing factory where championship-winning cars are born, then strapped into a Formula 4 car at Silverstone. Hit speeds that made my heart race faster than the engine. The helmet hair was worth every second!",
    media: {
      type: "image",
      src: "/factory.jpeg",
    },
  },
  {
    title: "100,000 Stars at Wembley",
    category: "Concert",
    date: "Aug 2025",
    location: "Wembley Stadium, London",
    note: "Coldplay's Music of the Spheres tour at the legendary Wembley Stadium. When 'A Sky Full of Stars' played and 100,000 wristbands lit up in sync, I forgot how to breathe. Bucket list: checked.",
    media: {
      type: "image",
      src: "/coldplay.jpeg",
    },
  },
  {
    title: "Into the World's Largest Cave",
    category: "Adventure",
    date: "Jul 2023",
    location: "Quang Binh, Vietnam",
    note: "4-day expedition into Hang Son Doong — a cave so massive it has its own weather system and jungle. Rappelled cliffs, crossed underground rivers, and camped in cathedral-sized chambers. Met bats. Lots of bats.",
    media: {
      type: "image",
      src: "/cave.jpeg",
    },
  },
  {
    title: "THAT Abu Dhabi GP Final Lap",
    category: "Event",
    date: "Dec 2021",
    location: "Yas Marina Circuit, UAE",
    note: "Witnessed THE most controversial F1 finale in history. That last lap, those emotions, the roar of the crowd when Max crossed the line — whether you're Team Lewis or Team Max, you can't deny: we watched history being made. Still get goosebumps.",
    media: {
      type: "image",
      src: "/f1.jpeg",
    },
  },
];
