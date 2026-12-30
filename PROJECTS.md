# Selected Projects — Hamza Uzzaman

This document is the detailed companion to the portfolio. It describes the four projects currently selected for the site. PaperTrail is intentionally excluded from this edition.

> **Accuracy note:** Descriptions below distinguish implemented work, reported measurements, and active learning work. No result is presented as a production guarantee. Where the repository does not establish a metric, none is invented.

---

## 01 — Visual Search

**Category:** Computer Vision · Semantic Retrieval  
**Status:** Built  
**Repository:** [Void-glitch-code/Visual_search](https://github.com/Void-glitch-code/Visual_search)

### Summary

Visual Search is an image-led footwear retrieval system. A user supplies a query image; the system represents it as a vector and retrieves visually similar footwear from an indexed catalogue. The project is designed as an end-to-end retrieval workflow rather than a standalone embedding notebook.

### Problem

Browsing a large product catalogue manually is slow, and text metadata does not fully represent visual characteristics such as silhouette, colour, material, and style. The system explores image similarity as a more direct discovery interface.

### Data and representation

- Dataset: UT Zappos50K footwear images.
- Indexed corpus: 50,025 images.
- Encoder: CLIP ViT-B/32.
- Embedding size: 512 dimensions per image.

### System design

1. **Image ingestion:** catalogue image paths and metadata are prepared for indexing.
2. **Embedding generation:** CLIP ViT-B/32 encodes images into 512-dimensional vectors.
3. **Vector storage:** PostgreSQL with pgvector stores the embeddings.
4. **Nearest-neighbour retrieval:** an HNSW index supports approximate vector search.
5. **API layer:** FastAPI exposes retrieval functionality.
6. **Caching:** Redis is included in the serving architecture for caching.
7. **Interface:** a React application provides the image-query and ranked-results experience.

### Technical decisions

- CLIP provides a shared semantic image representation instead of relying on hand-designed visual features.
- pgvector keeps vector retrieval alongside relational data in PostgreSQL.
- HNSW makes approximate nearest-neighbour retrieval practical for the indexed catalogue.
- The retrieval benchmark is compared with exact search so the approximation trade-off can be inspected.

### Evaluation and reported result

The repository reports **100% Recall@10 across a 100-query benchmark at `ef_search=80` against exact search**. This indicates that the approximate index returned the same top-10 set as the exact-search reference for those benchmark queries. It does **not** establish that users judged every result visually relevant, and it should not be described as 100% product-search accuracy.

### Limitations and next improvements

- Recall against exact search measures index fidelity, not human-perceived relevance.
- A larger, labelled relevance set and human evaluation would provide a stronger quality assessment.
- Latency, throughput, memory use, and index-build cost should be reported alongside retrieval quality for deployment decisions.
- Evaluation should cover different footwear categories and difficult visual edge cases.

### Stack

Python, PyTorch, CLIP, FastAPI, PostgreSQL, pgvector, Redis, React.

---

## 02 — CAPITRA

**Category:** AI Product · Financial Education  
**Status:** In Progress · Phase 0 — Architecture and Foundation  
**Repository:** [Void-glitch-code/CAPITRA](https://github.com/Void-glitch-code/CAPITRA)

### Summary

CAPITRA is an AI-powered financial learning assistant designed for complete beginners in India. Its goal is to guide a learner from the question “How do I start investing?” through the foundations of money and finance, financial preparation, the Indian demat-account and broker ecosystem, and practical money and risk management. The intended outcome is better-informed, more independent financial decision-making—not automated investment decisions.

CAPITRA is an educational product, not a brokerage, trading platform, or source of personalized investment recommendations.

### Problem

Beginners often encounter financial information as disconnected articles, videos, and product explanations. They may not know what to learn first, which prerequisites matter, or how to distinguish basic financial readiness from choosing an investment product. CAPITRA aims to provide a structured learning experience that explains concepts in context and adapts the learning path to the learner's progress.

### Product direction

- **Audience:** complete beginners learning about personal finance and investing in India.
- **Learning scope:** money and finance fundamentals, financial readiness, the Indian demat-account and broker ecosystem, and money and risk management.
- **Guidance:** explain concepts and help learners build the knowledge needed to make informed decisions independently.
- **Boundaries:** educational guidance only; no guaranteed returns, trading execution, or unsupported investment recommendations.

### Planned system design

1. **Knowledge base:** organize domain-specific financial education material for retrieval.
2. **RAG knowledge engine:** retrieve relevant material to ground explanations in the knowledge base.
3. **Conversational learning assistant:** explain concepts and answer learner questions using the retrieved context.
4. **Personalized learning pathway:** organize topics into a progressive sequence based on learner context and learning progress.
5. **Progress tracking:** record learning progress so the experience can guide the learner through the pathway.

### Technical approach

- Use retrieval-augmented generation to ground financial explanations in a curated domain-specific knowledge base.
- Separate knowledge retrieval, conversational interaction, and learning-pathway responsibilities.
- Keep the product focused on financial literacy and learner understanding rather than prediction or trade execution.
- Design the experience around the Indian financial context, including demat accounts and the broker ecosystem.

### Current state

CAPITRA is currently in **Phase 0: architecture and foundation**. The product direction and core scope have been established; the project should not be presented as a completed or deployed financial-learning platform. No user-outcome, retrieval-quality, or model-performance benchmark is claimed at this stage.

### Limitations and next improvements

- Build and curate a reliable, clearly scoped financial education knowledge base.
- Establish source-quality and freshness checks for information that can change, such as broker processes and regulatory requirements.
- Define evaluation criteria for retrieval relevance, factual grounding, explanation quality, and pathway usefulness.
- Make clear which information is educational and when learners should consult qualified professionals.
- Add progress and pathway evaluation only after the corresponding features are implemented.

### Stack

Planned architecture: Python, FastAPI, domain-specific RAG, conversational AI, and a learning-pathway interface. The final implementation stack and evaluation results should be documented as they are established.

---

## 03 — GPT-Lab

**Category:** Deep Learning · Transformers  
**Status:** In Progress  
**Repository:** [Void-glitch-code/gpt-lab](https://github.com/Void-glitch-code/gpt-lab)

### Summary

GPT-Lab is an implementation-driven project for understanding decoder-only language models by building their components in PyTorch. The emphasis is on understanding tensor shapes, data flow, attention, and training mechanics rather than treating a high-level language-model API as a black box.

### Problem

High-level model libraries make it possible to use transformer models without understanding how tokenization, positional information, attention, transformer blocks, and training objectives fit together. GPT-Lab breaks these concerns into inspectable modules.

### Architecture and modules

The repository is organized around the following components:

1. **Tokenizer:** converts text into token IDs and supports the model's input representation.
2. **Embeddings:** maps token IDs into learned vector representations and incorporates positional information.
3. **Attention:** implements the attention mechanism used to mix information across preceding tokens.
4. **Transformer:** composes attention and feed-forward operations into decoder-style blocks.
5. **Training:** contains the model-training path and associated utilities.
6. **Inference:** separates text generation from training code.
7. **Evaluation:** provides a place to inspect model behaviour and results.

### Engineering approach

- Keep components modular so they can be tested and understood independently.
- Trace tensor dimensions through embeddings and attention operations.
- Use small, controlled experiments to validate each implementation step.
- Keep training, inference, and evaluation concerns separate.

### Current state and evaluation

GPT-Lab is **in progress**. The work to date includes repository structure, tokenizer work and tests, and early positional-embedding exploration. It should not be described as a fully trained or production-ready language model. No model-quality benchmark is claimed in this document.

### Limitations and next improvements

- Complete and test the full decoder-only forward path.
- Add repeatable training runs with documented configuration and loss curves.
- Evaluate generated text with clearly described qualitative and quantitative methods.
- Record dataset, parameter count, context length, compute requirements, and reproducibility details before making performance claims.

### Stack

Python, PyTorch.

---

## 04 — Agentic AI Course Pathway

**Category:** Agentic AI · Personalized Learning  
**Status:** Built  
**Repository:** [Void-glitch-code/Autonous-AI-helper](https://github.com/Void-glitch-code/Autonomous-AI-helper)

### Summary

Agentic AI Course Pathway explores a personalized learning assistant that uses learner context to shape a course pathway. Instead of returning the same generic sequence to every learner, the project separates agent responsibilities, orchestration, memory, model integration, and evaluation.

### Problem

A useful learning sequence depends on a learner's goals, existing knowledge, and constraints. A generic list of courses may ignore prerequisites or recommend material that is too basic or too advanced. The project explores how context and coordinated agent responsibilities can support a more relevant pathway.

### System design

The repository is organized around these responsibilities:

1. **Learner context:** represents information that can guide pathway generation.
2. **Agent components:** separate the work into focused responsibilities.
3. **Orchestration:** coordinates the agent workflow and its steps.
4. **Memory:** supports retaining relevant learner context across the workflow.
5. **Model integration:** provides the language-model integration layer.
6. **Evaluation:** provides a component for checking the generated pathway.

### Technical decisions

- Separate orchestration from individual agent responsibilities to make the workflow easier to inspect.
- Treat learner context as an input to pathway generation rather than generating a fixed recommendation for everyone.
- Keep model integration distinct so the model layer can evolve without rewriting every workflow component.
- Include an evaluation concern rather than treating generated output as automatically correct.

### Outcome

The project demonstrates an agent-oriented structure for personalized learning, with distinct components for orchestration, memory, model integration, and evaluation. The portfolio describes the architecture and intended workflow; it does not claim a measured improvement in learner outcomes without a corresponding user study or benchmark.

### Limitations and next improvements

- Define a repeatable evaluation set for pathway relevance, prerequisite ordering, and recommendation quality.
- Compare generated pathways with a baseline sequence and expert-reviewed examples.
- Test how the system handles incomplete, contradictory, or stale learner context.
- Make model, prompt, and evaluation configurations reproducible.

### Stack

Python, LLM APIs, agent orchestration, memory components.

---

## Portfolio presentation principles

- Project status is explicit: built work is separated from work in progress.
- Metrics are accompanied by what they actually measure.
- A repository link is provided for source inspection.
- No unverified user-impact, production-scale, or business-performance claims are made.
