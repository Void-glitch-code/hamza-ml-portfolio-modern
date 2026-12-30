import os
import re

import httpx

from app.core.config import settings


PROFILE = {
    "name": "Hamza Uzzaman",
    "role": "CS Graduate · Aspiring ML Engineer",
    "location": "India",
    "email": settings.contact_email,
    "github": "https://github.com/Void-glitch-code",
    "linkedin": "https://www.linkedin.com/in/h-zaman-4465962a2/",
    "bio": (
        "I build machine learning systems that move beyond notebooks — "
        "from visual retrieval pipelines and model evaluation to "
        "agentic tools and practical APIs."
    ),
    "focus": [
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "LLM Systems",
        "Backend Engineering",
    ],
    "skills": [
        "Python", "Java", "C", "JavaScript", "scikit-learn", "PyTorch",
        "TensorFlow", "LangChain", "FastAPI", "Django", "Flask", "Spring",
        "React", "MySQL", "PostgreSQL",
    ],
}


ASSISTANT_FACTS = [
    {"terms": ["project", "portfolio", "work", "built"],
     "answer": "Hamza's projects are Visual Search (image-based footwear search), CAPITRA (financial education, in progress), GPT-Lab (a language model from scratch, in progress) and Agentic AI Course Pathway (personalised learning, in progress). Ask me about any of them."},
    {"terms": ["visual search", "clip", "computer vision"],
     "answer": "Visual Search finds similar footwear from a photo, using CLIP embeddings across 50,025 images with PostgreSQL, pgvector and FastAPI. In a 100-query test it reached 100% Recall@10 against exact search."},
    {"terms": ["capitra", "finance", "investing", "stock"],
     "answer": "CAPITRA is a financial education and virtual investing platform for beginners. It is in its foundation phase and uses no real money."},
    {"terms": ["gpt-lab", "gpt lab", "transformer", "llm", "language model"],
     "answer": "GPT-Lab is Hamza's from-scratch study of decoder-only language models. The tokenizer and embedding layers are built; attention and training are not yet."},
    {"terms": ["course pathway", "agentic", "personalized learning", "personalised learning"],
     "answer": "Agentic AI Course Pathway builds learning roadmaps, assesses progress and offers interview practice and an AI tutor, using Groq, LangGraph and FAISS."},
    {"terms": ["skill", "tech stack", "technology", "technologies", "language"],
     "answer": "Hamza works with Python, Java, C and JavaScript; PyTorch, TensorFlow, scikit-learn and LangChain; FastAPI, Django, Flask, Spring and React; MySQL and PostgreSQL."},
    {"terms": ["experience", "internship", "intern", "excelr", "work history"],
     "answer": "Hamza was a Generative AI Intern at ExcelR (remote, July to August 2025), building applications with the Gemini API, LangChain and FastAPI."},
    {"terms": ["contact", "email", "hire", "reach", "linkedin"],
     "answer": f"You can reach Hamza at {PROFILE['email']} or at {PROFILE['linkedin']}"},
    {"terms": ["github", "code", "repository", "repositories"],
     "answer": "Hamza's GitHub is github.com/Void-glitch-code."},
    {"terms": ["hi", "hello", "hey", "who are you", "who is sumi"],
     "answer": "Hi, I'm Sumi. Ask me about Hamza's projects, skills or experience."},
    {"terms": ["who is hamza", "about hamza", "about you", "your background", "education"],
     "answer": "Hamza Uzzaman is a computer science graduate and aspiring machine learning engineer based in India."},
]


def keyword_response(message: str) -> dict:
    query = message.lower().strip()
    matches = []

    for fact in ASSISTANT_FACTS:
        found = [t for t in fact["terms"]
                 if re.search(rf"\b{re.escape(t)}s?\b", query)]
        if found:
            matches.append((max(map(len, found)), fact))

    if matches:
        best = max(matches, key=lambda m: m[0])[1]
        return {"answer": best["answer"], "matched": True}

    return {
        "answer": "I don't have an answer for that yet. Try asking about projects, skills, experience or contact details.",
        "matched": False,
    }


def get_assistant_response(message: str) -> dict:
    message = message.strip()[:500]
    key = os.getenv("GROQ_API_KEY")

    if not key or not message:
        return keyword_response(message)

    facts = "\n".join(f["answer"] for f in ASSISTANT_FACTS)
    prompt = (
        "You are Sumi, the guide on Hamza Uzzaman's portfolio. "
        "Answer in 1-3 short sentences of plain text, using only the facts below. "
        "If the answer isn't there, say you don't know and suggest contacting Hamza.\n\n"
        f"Profile: {PROFILE}\n\n{facts}"
    )

    try:
        response = httpx.post(
            "https://api.groq.com/openai/v1/chat/completions",
            headers={"Authorization": f"Bearer {key}"},
            json={
                "model": "openai/gpt-oss-20b",
                "messages": [
                    {"role": "system", "content": prompt},
                    {"role": "user", "content": message},
                ],
                "reasoning_effort": "low",
                "max_completion_tokens": 600,
            },
            timeout=10,
        )
        response.raise_for_status()
        answer = response.json()["choices"][0]["message"]["content"]
        if answer:
            return {"answer": answer.strip(), "matched": True}
    except Exception as error:
        print("Groq error:", error, flush=True)

    return keyword_response(message)