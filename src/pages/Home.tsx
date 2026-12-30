import { NavLink } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Arsenal } from "../components/layout/Arsenal";
import { profile } from "../content";
import { projects } from "../data/projectData";
import { WelcomeIntro } from "../WelcomeIntro";
import { PageTransition } from "../components/layout/PageTransition";
import { SectionLabel } from "../components/layout/SectionLabel";
import { Footer } from "../components/layout/Footer";
import { ProjectCard } from "../components/projects/ProjectCard";

export function Home() {
  return (
    <PageTransition>
      <main className="page-shell home-page">
        <div className="hero-grid">
          <WelcomeIntro />
          <div className="hero-profile-wrap">
            <div className="hero-profile-frame">
              <img
                className="hero-profile-image"
                src="/images/profile-art-upscaled.webp"
                alt="Black and white manga artwork selected as Hamza's profile image"
              />
            </div>
            <div className="profile-caption mono">
              <span>HAMZA UZZAMAN</span>
              <span>ML / SYSTEMS / ENGINEERING</span>
            </div>
          </div>
        </div>
        <div className="marquee-strip">
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i}>
                MACHINE LEARNING <b>✳</b> DEEP LEARNING <b>✳</b> COMPUTER
                VISION <b>✳</b> AGENTIC SYSTEMS <b>✳</b> BACKEND ENGINEERING{" "}
                <b>✳</b>
              </span>
            ))}
          </div>
        </div>
        <section id="home-about" className="home-about">
          <SectionLabel
            n="01"
            text="A LITTLE ABOUT ME"
            right="ENGINEERING WITH INTENT"
          />
          <div className="about-layout">
            <h2>
              LESS HYPE.
              <br />
              <span className="muted-text">MORE</span>{" "}
              <span className="gradient-text">EVIDENCE.</span>
            </h2>
            <div className="about-copy">
              <p>{profile.bio}</p>
              <p>
                I care about understanding failure modes, evaluating systems
                honestly and building the infrastructure that makes machine
                learning usable.
              </p>
              <NavLink to="/contact" className="inline-link">
                MORE ABOUT MY APPROACH <ArrowUpRight size={14} />
              </NavLink>
            </div>
          </div>
        </section>
        <Arsenal />
        <section className="featured-section">
          <SectionLabel
            n="03"
            text="SELECTED WORK"
            right="A SMALL SAMPLE OF WHAT I BUILD"
          />
          <div className="featured-heading">
            <h2>
              WORK THAT
              <br />
              <span className="gradient-text">DOES SOMETHING.</span>
            </h2>
            <NavLink to="/projects" className="round-link">
              ALL PROJECTS <ArrowUpRight size={16} />
            </NavLink>
          </div>
          <div className="featured-projects">
            {projects.slice(0, 2).map((p) => (
              <ProjectCard key={p.number} project={p} />
            ))}
          </div>
        </section>
        <section className="bottom-cta glass">
          <div className="contact-speech mono" aria-hidden="true">
            GOT A PROBLEM WORTH SOLVING?
          </div>
          <div className="cta-copy">
            <span className="mono cta-eyebrow">HAVE A PROBLEM WORTH SOLVING?</span>
            <h2>
              LET'S MAKE <span className="gradient-text">IT REAL.</span>
            </h2>
            <p>
              Have an interesting ML problem, an opportunity or an idea?
              Let's talk through the details.
            </p>
          </div>
          <div className="cta-action-wrap">
            <span className="mono cta-index">04 / CONTACT</span>
            <NavLink to="/contact" className="button button-primary cta-action">
              START A CONVERSATION <ArrowUpRight size={16} />
            </NavLink>
          </div>
          <div className="cta-glow" aria-hidden="true" />
        </section>
      </main>
      <Footer />
    </PageTransition>
  );
}
