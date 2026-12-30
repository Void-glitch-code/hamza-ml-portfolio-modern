import { ArrowUpRight, Download } from "lucide-react";
import { NavLink } from "react-router-dom";

export { OpeningIntro } from "./NeuralOpening";

export function WelcomeIntro() {
  return (
    <section className="hero-copy welcome-intro" aria-labelledby="welcome-heading">
      <div className="eyebrow">
        <span className="live-dot" aria-hidden="true" />
        MACHINE LEARNING / SYSTEMS / ENGINEERING
      </div>

      <h1 id="welcome-heading">
        THE ANATOMY
        <br />
        <span className="muted-text">OF LEARNING</span>
        <br />
        MACHINES<span className="hero-period">.</span>
      </h1>

      <p className="hero-lead">
        I'm <strong>Hamza Uzzaman</strong> — a computer science graduate and aspiring ML engineer
        exploring how models learn, how intelligent systems behave, and how
        research becomes useful software.
      </p>

      <div className="hero-actions">
        <NavLink to="/projects" className="button button-primary">
          EXPLORE PROJECTS <ArrowUpRight size={16} />
        </NavLink>
        <a
          href="/Hamza_Uzzaman_Resume.pdf"
          download="Hamza-Uzzaman-Resume.pdf"
          className="button button-ghost"
        >
          <Download size={15} /> DOWNLOAD RESUME
        </a>
      </div>

      <div className="hero-meta mono">
        <span>INDIA · IST</span>
        <span>PYTHON / ML / BACKEND</span>
      </div>
    </section>
  );
}