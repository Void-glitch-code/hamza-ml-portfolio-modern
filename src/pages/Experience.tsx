import { PageTransition } from "../components/layout/PageTransition";
import { SectionLabel } from "../components/layout/SectionLabel";
import { Footer } from "../components/layout/Footer";

const responsibilities = [
  {
    number: "01",
    title: "Generative AI Applications",
    description:
      "Built 5+ Generative AI applications using Google Gemini API, LangChain and FastAPI, covering backend logic and user-facing interfaces.",
  },
  {
    number: "02",
    title: "Retrieval-Augmented Generation",
    description:
      "Developed a RAG pipeline with a FastAPI backend for context-aware querying across unstructured document collections.",
  },
  {
    number: "03",
    title: "Applied AI Tools",
    description:
      "Built a multilingual translator and an AI-powered resume checker using Gemini, automating language conversion and resume feedback.",
  },
  {
    number: "04",
    title: "Conversational AI",
    description:
      "Developed a Visual Question Answering system and a Study Buddy chatbot using LangChain agents and multimodal capabilities.",
  },
  {
    number: "05",
    title: "Interface Development",
    description:
      "Created interfaces using Gradio and Streamlit to make AI-powered tools accessible to non-technical users.",
  },
];

const tools = [
  "Python",
  "FastAPI",
  "Google Gemini",
  "LangChain",
  "RAG",
  "Gradio",
  "Streamlit",
];

export function Experience() {
  return (
    <PageTransition>
      <main className="page-shell inner-page">
        <SectionLabel n="03" text="PROFESSIONAL RECORD" right="JUL 2025 — AUG 2025" />
        <div className="page-intro">
          <h1>Experience <span className="gradient-text">&amp; practice</span></h1>
          <p>A record of professional work, experiments and engineering responsibilities.</p>
        </div>
        <article className="xp glass">
          <header>
            <div>
              <span className="mono">INTERNSHIP / GENERATIVE AI · REMOTE</span>
              <h2>Generative AI Intern</h2>
              <p>ExcelR</p>
            </div>
            <img src="/images/exceler-logo.png" alt="ExcelR, Raising Excellence" />
          </header>
          <p>Worked on Generative AI applications, backend integration and conversational systems, translating AI capabilities into usable software tools.</p>
          {responsibilities.map((r) => (
            <section key={r.number}>
              <span className="mono">{r.number}</span>
              <div><h3>{r.title}</h3><p>{r.description}</p></div>
            </section>
          ))}
          <div className="case-tags mono">{tools.map((t) => <span key={t}>{t}</span>)}</div>
        </article>
      </main>
      <Footer />
    </PageTransition>
  );
}
