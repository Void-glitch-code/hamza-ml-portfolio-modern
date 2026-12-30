export const projects = [
  {
    "number": "01",
    "slug": "visual-search",
    "title": "Visual Search",
    "category": "COMPUTER VISION · SEMANTIC RETRIEVAL",
    "status": "BUILT",
    "href": "https://github.com/Void-glitch-code/Visual_search",
    "accent": "ink",
    "description": "Image-led footwear discovery across 50,025 UT Zappos50K images, using CLIP embeddings and vector search.",
    "highlight": "HNSW reached 100% Recall@10 against exact search at 1.45 ms mean query time, versus 112 ms (100 queries, ef_search=80).",
    "stack": [
      "PyTorch",
      "CLIP",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "React"
    ],
    "overview": "A query image becomes a semantic embedding, is searched against an indexed catalogue and returns ranked matches in a web interface.",
    "challenge": "Text catalogues struggle to capture shape, colour, material and style across 50,025 products.",
    "approach": "CLIP ViT-B/32 turns images into 512-dimensional embeddings. PostgreSQL with pgvector stores them, HNSW finds nearest neighbours, FastAPI serves requests, Redis rate-limits protected endpoints and React shows results.",
    "highlights": [
      "Image ingestion and embedding pipeline",
      "pgvector index with HNSW tuning",
      "FastAPI endpoints with Redis rate limiting",
      "React query and results interface"
    ],
    "architecture": [
      "Query image",
      "CLIP encoder",
      "512-D embedding",
      "HNSW search",
      "Ranked results"
    ],
    "outcome": "Recall@10 measures overlap with exact search, not how relevant matches look to people. Timings are not production guarantees."
  },
  {
    "number": "02",
    "slug": "capitra",
    "title": "CAPITRA",
    "category": "FINANCIAL EDUCATION · VIRTUAL INVESTING",
    "status": "IN PROGRESS",
    "href": "https://github.com/Void-glitch-code/CAPITRA",
    "accent": "ink",
    "description": "A financial education and virtual investing platform designed to help beginners understand financial markets, investment decisions, portfolio management and risk.",
    "highlight": "A modular financial platform combining market intelligence, asset exploration, virtual investing, portfolio intelligence and financial learning.",
    "stack": [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker"
    ],
    "overview": "CAPITRA guides beginners through financial markets and investment concepts using market intelligence, asset discovery, simulated investing, portfolio insights and structured financial education.",
    "challenge": "Financial information is fragmented and overwhelming. Beginners struggle to understand markets, evaluate investment decisions and manage financial risk.",
    "approach": "A modular monolith architecture separates business domains while sharing a unified backend. React and TypeScript power the frontend, FastAPI handles backend operations, PostgreSQL manages application data and Docker supports infrastructure.",
    "highlights": [
      "Market intelligence",
      "Asset explorer",
      "Virtual investing simulation",
      "Portfolio intelligence",
      "Financial learning centre",
      "Decision intelligence"
    ],
    "architecture": [
      "React + TypeScript",
      "FastAPI backend",
      "Modular business domains",
      "PostgreSQL",
      "Docker infrastructure"
    ],
    "outcome": "Currently in Phase 0: architecture and foundation. CAPITRA is an educational simulation platform. It does not execute real-money transactions or provide personalised financial advice."
  },
  {
    "number": "03",
    "slug": "gpt-lab",
    "title": "GPT-Lab",
    "category": "DEEP LEARNING · TRANSFORMERS",
    "status": "IN PROGRESS",
    "href": "https://github.com/Void-glitch-code/gpt-lab",
    "accent": "ink",
    "description": "A from-scratch study of decoder-only language models. The tokenizer and embedding layers are built so far.",
    "highlight": "Built to expose the mechanics that high-level LLM APIs hide.",
    "stack": [
      "Python",
      "PyTorch"
    ],
    "overview": "The repository is laid out for tokenizer, embeddings, attention, transformer, training, inference and evaluation. Tokenizer and embeddings are implemented.",
    "challenge": "Calling an LLM API teaches little about tensor shapes, attention or training objectives.",
    "approach": "Each component is written and examined on its own, starting with tokenisation and embeddings.",
    "highlights": [
      "Simple tokenizer with tests",
      "Token embeddings",
      "Positional embeddings",
      "Combined input embeddings"
    ],
    "architecture": [
      "Text",
      "Tokens",
      "Token + position embeddings",
      "Attention (planned)",
      "Next token (planned)"
    ],
    "outcome": "Attention, transformer blocks, training, generation and evaluation are not implemented yet."
  },
  {
    "number": "04",
    "slug": "agentic-ai-course-pathway",
    "title": "Agentic AI Course Pathway",
    "category": "GENERATIVE AI · PERSONALISED LEARNING",
    "status": "IN PROGRESS",
    "href": "https://github.com/Void-glitch-code/Autonomous-AI-helper",
    "accent": "ink",
    "description": "An AI-powered learning workspace that builds personalised roadmaps, assesses learner progress, recommends resources and supports adaptive interview practice.",
    "highlight": "An integrated learning workspace connecting roadmap planning, diagnostic assessments, interview practice and a retrieval-backed AI tutor.",
    "stack": [
      "Python",
      "Groq API",
      "LangGraph",
      "FAISS",
      "Sentence-Transformers",
      "FastAPI",
      "React",
      "Vite"
    ],
    "overview": "A learning workflow uses learner context and progress to support roadmap planning, diagnostic assessments, grading, next-step suggestions, interview practice and AI tutor conversations.",
    "challenge": "Generic course lists ignore existing knowledge, diagnosed gaps and changing learner goals. Learners need structured guidance with continuous feedback.",
    "approach": "A FastAPI backend exposes planning, assessment, grading, next-action, interview and tutor operations. The tutor uses LangGraph, Sentence-Transformers and FAISS for retrieval, with Groq powering model responses. React and Vite provide the frontend workspace.",
    "highlights": [
      "Learner roadmap and progress dashboard",
      "Diagnostic assessments and answer evaluation",
      "Retrieval-backed AI tutor and co-pilot",
      "Curated learning resource recommendations",
      "Adaptive interview practice and readiness reports",
      "Execution log based on actual user-triggered actions"
    ],
    "architecture": [
      "Learner profile and progress",
      "FastAPI learning operations",
      "Planner and assessment workflows",
      "LangGraph + FAISS tutor retrieval",
      "Groq model responses",
      "React learning workspace"
    ],
    "outcome": "The current system uses request/response operations rather than a persistent background agent. Broader model-quality evaluation and failure-handling validation remain necessary."
  }
];