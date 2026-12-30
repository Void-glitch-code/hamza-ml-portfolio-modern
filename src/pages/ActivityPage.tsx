import { ArrowUpRight, BookOpen } from "lucide-react";
import { PageTransition } from "../components/layout/PageTransition";
import { SectionLabel } from "../components/layout/SectionLabel";
import { Footer } from "../components/layout/Footer";
import { GithubActivity } from "../components/activity/GithubActivity";

const readingLinks = [
  {
    topic: "LLM ENGINEERING",
    title: "The Illustrated Transformer",
    source: "Jay Alammar",
    url: "https://jalammar.github.io/illustrated-transformer/",
  },
  {
    topic: "MACHINE LEARNING",
    title: "Distill — research explained visually",
    source: "Distill",
    url: "https://distill.pub/",
  },
  {
    topic: "AI RESEARCH",
    title: "Google DeepMind — latest research",
    source: "DeepMind",
    url: "https://deepmind.google/discover/blog/",
  },
  {
    topic: "ML SYSTEMS",
    title: "Chip Huyen — machine learning systems",
    source: "Personal blog",
    url: "https://huyenchip.com/blog/",
  },
  {
    topic: "OPEN SOURCE AI",
    title: "Hugging Face — blog and papers",
    source: "Hugging Face",
    url: "https://huggingface.co/blog",
  },
];
export function ActivityPage() {
  return (
    <PageTransition>
      <main className="page-shell inner-page">
        <SectionLabel
          n="03"
          text="ACTIVITY & READING"
          right="LIVE FROM GITHUB"
        />
        <div className="page-intro">
          <h1>
            ALWAYS
            <br />
            <span className="gradient-text">BUILDING.</span>
          </h1>
          <p>
            A window into the repositories I work on, public GitHub events and
            the AI/ML ideas I keep learning from.
          </p>
        </div>
        <GithubActivity />
        <section className="reading-section">
          <SectionLabel
            n="01"
            text="KEEPING UP WITH AI"
            right="CURATED TECHNICAL READING"
          />
          <div className="reading-heading">
            <h2>
              READ. TEST.
              <br />
              <span className="gradient-text">UNDERSTAND.</span>
            </h2>
            <BookOpen size={30} />
          </div>
          <div className="reading-grid">
            {readingLinks.map((r, i) => (
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="reading-card glass"
                key={r.title}
              >
                <span className="mono">
                  {r.topic} / 0{i + 1}
                </span>
                <h3>{r.title}</h3>
                <div>
                  <span>{r.source}</span>
                  <ArrowUpRight size={16} />
                </div>
              </a>
            ))}
          </div>
          <p className="reading-disclaimer mono">
            LINKS OPEN THE PUBLISHER'S SITE. ARTICLES ARE NOT REPRODUCED HERE.
          </p>
        </section>
      </main>
      <Footer />
    </PageTransition>
  );
}
