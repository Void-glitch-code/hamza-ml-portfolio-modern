import { NavLink, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../data/projectData";
import { PageTransition } from "../components/layout/PageTransition";
import { SectionLabel } from "../components/layout/SectionLabel";
import { Footer } from "../components/layout/Footer";
import { ProjectVisual } from "../components/projects/ProjectCard";

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <PageTransition>
        <main className="page-shell inner-page project-detail-page">
          <div className="project-not-found glass">
            <span className="mono">PROJECT / NOT FOUND</span>
            <h1>That project isn't in the index.</h1>
            <NavLink to="/projects" className="button button-primary">
              <ArrowLeft size={15} /> BACK TO PROJECTS
            </NavLink>
          </div>
        </main>
        <Footer />
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <main className="page-shell inner-page project-detail-page">
        <NavLink to="/projects" className="back-link mono"><ArrowLeft size={14} /> BACK TO PROJECT ARCHIVE</NavLink>
        <SectionLabel n={project.number} text="ENGINEERING ARCHIVE" right={project.status} />
        <div className="project-detail-hero">
          <div>
            <span className="case-category mono">{project.category}</span>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
            <div className="case-tags mono">{project.stack.map((t) => <span key={t}>{t}</span>)}</div>
          </div>
          <ProjectVisual id={project.number} accent={project.accent} />
        </div>
        <div className="case-note"><span className="mono">ENGINEERING NOTE</span><strong>{project.highlight}</strong></div>
        <div className="case-grid">
          <article>
            <section><h2>Overview</h2><p>{project.overview}</p></section>
            <section><h2>The problem</h2><p>{project.challenge}</p></section>
            <section>
              <h2>Engineering approach</h2>
              <p>{project.approach}</p>
              <ol>{project.highlights.map((h) => <li key={h}>{h}</li>)}</ol>
            </section>
            <section><h2>Limitations and next steps</h2><p>{project.outcome}</p></section>
          </article>
          <aside className="glass">
            <h2>System flow</h2>
            <ol>{project.architecture.map((a) => <li key={a}>{a}</li>)}</ol>
            <small className="mono">CONCEPTUAL FLOW, NOT A DEPLOYMENT DIAGRAM</small>
            <a className="inline-link" href={project.href} target="_blank" rel="noreferrer">VIEW REPOSITORY <ArrowUpRight size={14} /></a>
          </aside>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}
