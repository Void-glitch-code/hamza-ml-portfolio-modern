import { NavLink } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Code2 as Github, Terminal } from "lucide-react";
import { projects } from "../data/projectData";
import { PageTransition } from "../components/layout/PageTransition";
import { SectionLabel } from "../components/layout/SectionLabel";
import { Footer } from "../components/layout/Footer";
import { ProjectCard } from "../components/projects/ProjectCard";

export function Projects() {
  return (
    <PageTransition>
      <main className="page-shell inner-page">
        <SectionLabel
          n="02"
          text="PROJECT INDEX"
          right="SELECTED BUILDS / 2026—27"
        />
        <div className="page-intro">
          <h1>
            THINGS I'VE
            <br />
            <span className="gradient-text">BUILT.</span>
          </h1>
          <p>
            Projects across machine learning, computer vision, language models
            and agentic systems. Each card links to its source repository.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((p) => (
            <ProjectCard key={p.number} project={p} />
          ))}
        </div>
        <div className="projects-note glass">
          <Terminal size={18} />
          <p>
            <strong>Engineering note</strong>
            <br />I prefer measurable outcomes over inflated claims. Benchmarks
            are labelled with what they actually measure, and works in progress
            are marked as such.
          </p>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}
