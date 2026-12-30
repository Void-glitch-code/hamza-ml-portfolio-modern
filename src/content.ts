export const profile = {
  name: "Hamza Uzzaman",
  role: "CS Graduate · Aspiring ML Engineer",
  location: "India",
  email: "zaman.yushey@gmail.com",
  github: "https://github.com/Void-glitch-code",
  linkedin: "https://www.linkedin.com/in/h-zaman-4465962a2/",
  bio: "I build machine learning systems that move beyond notebooks — from visual retrieval pipelines and model evaluation to agentic tools and practical APIs.",
  focus: [
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "LLM Systems",
    "Backend Engineering",
  ],
  skills: [
    "Python", "PyTorch", "TensorFlow", "scikit-learn", "LangChain", "FastAPI", "Django", "PostgreSQL",
  ],
};

export const assistantFacts = [
  {
    terms: ["who are you", "about hamza", "about you", "tell me about"],
    answer:
      "I'm Hamza Uzzaman, a computer science graduate and aspiring machine learning engineer. I work across ML, deep learning, computer vision, agentic systems and backend engineering. My goal is to build systems that are measurable, reproducible and useful beyond a notebook.",
  },
  {
    terms: ["skills", "tech stack", "technologies", "languages"],
    answer:
      "I work with Python, Java, C and JavaScript; scikit-learn, PyTorch, TensorFlow, Keras, OpenCV and LangChain for ML; FastAPI, Django, Flask, Spring and React; and MySQL and PostgreSQL.",
  },
  {
    terms: ["visual search", "clip", "computer vision"],
    answer:
      "Visual Search is an image-based footwear retrieval system. It indexes 50,025 UT Zappos50K images using 512-dimensional CLIP ViT-B/32 embeddings, then uses PostgreSQL, pgvector and HNSW for nearest-neighbour search. The README records 100% Recall@10 in a 100-query benchmark at ef_search=80; that is retrieval overlap with exact search, not human relevance.",
  },
  {
    terms: ["stockley", "stock", "finance"],
    answer:
      "Stockley is a stock market platform for beginners, not a trading signal generator. It covers 30 US and Indian stocks, and its walk-forward backtests show the models did not reliably beat a naive baseline. The learning section is still in progress.",
  },
  {
    terms: ["gpt-lab", "transformer", "llm", "language model"],
    answer:
      "GPT-Lab is my from-scratch study of decoder-only language models. The tokenizer and embedding layers are built; attention, transformer blocks and training are not yet.",
  },
  {
    terms: [
      "course pathway",
      "agentic",
      "personalized learning",
      "autonomous helper",
    ],
    answer:
      "My Agentic AI Course Pathway builds a staged roadmap, quizzes the learner and picks the next step, asking approval before changing the plan. It uses the Groq API, with LangGraph, FAISS and Sentence-Transformers for its tutor.",
  },
  {
    terms: ["contact", "email", "hire", "reach"],
    answer:
      "You can reach me at zaman.yushey@gmail.com or connect through LinkedIn at linkedin.com/in/h-zaman-4465962a2/.",
  },
  {
    terms: ["github", "code", "repositories"],
    answer:
      "My GitHub is github.com/Void-glitch-code. The Projects page links directly to Visual Search, Stockley, GPT-Lab and the Agentic AI Course Pathway repository.",
  },
];
