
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
    {
        "terms": ['visual search', 'clip', 'computer vision'],
        "answer": 'Visual Search finds similar footwear from a photo. It indexes 50,025 UT Zappos50K images with CLIP ViT-B/32 embeddings in PostgreSQL with pgvector and HNSW, served by FastAPI. In a 100-query benchmark it reached 100% Recall@10 against exact search at ef_search=80. That measures retrieval overlap, not human relevance.',
    },
    {
        "terms": ['stockley', 'stock market', 'stocks', 'finance'],
        "answer": 'Stockley is a stock market platform for beginners, not a trading signal generator. It covers 30 US and Indian stocks, and its walk-forward backtests show the models did not reliably beat a naive baseline. The learning section is still in progress.',
    },
    {
        "terms": ['gpt-lab', 'gpt lab', 'transformer', 'llm', 'language model'],
        "answer": "GPT-Lab is Hamza's from-scratch study of decoder-only language models. The tokenizer and embedding layers are built; attention, transformer blocks and training are not yet.",
    },
    {
        "terms": ['course pathway', 'agentic', 'personalized learning', 'autonomous helper'],
        "answer": 'The Agentic AI Course Pathway builds a staged roadmap, quizzes the learner and picks the next step, asking approval before changing the plan. It uses the Groq API, with LangGraph, FAISS and Sentence-Transformers for its tutor.',
    },
    {
        "terms": ['skills', 'tech stack', 'technologies', 'languages'],
        "answer": 'Hamza works with Python, Java, C and JavaScript; scikit-learn, PyTorch, TensorFlow, Keras, OpenCV and LangChain for ML; FastAPI, Django, Flask, Spring and React; and MySQL and PostgreSQL.',
    },
    {
        "terms": ['experience', 'internship', 'intern', 'excelr', 'work history'],
        "answer": 'Hamza was a Generative AI Intern at ExcelR (remote, July to August 2025). He built Generative AI applications with the Gemini API, LangChain and FastAPI, including a RAG pipeline, with Gradio and Streamlit interfaces.',
    },
    {
        "terms": ['contact', 'email', 'hire', 'reach'],
        "answer": f"You can reach Hamza at {PROFILE['email']} or on LinkedIn at linkedin.com/in/h-zaman-4465962a2/.",
    },
    {
        "terms": ['github', 'code', 'repositories'],
        "answer": "Hamza's GitHub is github.com/Void-glitch-code. Each project page links to its repository.",
    },
    {
        "terms": ['who are you', 'who is sumi'],
        "answer": "I'm Sumi, Hamza's portfolio assistant. Ask me about his projects, skills or experience.",
    },
    {
        "terms": ['who is hamza', 'about hamza', 'about you', 'tell me about hamza', 'your background', 'your biography', 'education'],
        "answer": 'Hamza Uzzaman is a computer science graduate and aspiring machine learning engineer based in India, interested in ML, computer vision, agentic systems and backend engineering.',
    },
]


def get_assistant_response(message: str) -> dict:
    query = message.lower().strip()

    if not query:
        return {
            "answer": "Please enter a question about Hamza's work or background.",
            "matched": False,
        }

    # Find the most specific matching term instead of returning
    # the first broad substring match.
    matches = []

    for fact in ASSISTANT_FACTS:
        matched_terms = [
            term for term in fact["terms"]
            if term in query
        ]

        if matched_terms:
            specificity = max(len(term) for term in matched_terms)
            matches.append((specificity, fact))

    if matches:
        _, best_fact = max(matches, key=lambda item: item[0])

        return {
            "answer": best_fact["answer"],
            "matched": True,
        }

    return {
        "answer": (
            "I don't have a specific answer for that yet. "
            "Try asking about Hamza's skills, projects, experience or contact details."
        ),
        "matched": False,
    }
