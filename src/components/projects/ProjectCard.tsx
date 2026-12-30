import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Bot, Code2 as Github, Sparkles } from "lucide-react";
import { projects } from "../../data/projectData";

export function ProjectVisual({ id, accent }: { id: string; accent: string }) {
  if (id === "01")
    return (
      <div className={`project-visual visual-${accent}`}>
        <div className="visual-top mono">
          <span>IMAGE → VECTOR</span>
          <span>512 DIMENSIONS</span>
        </div>
        <div className="vector-scene">
          <div className="vector-ring r1" />
          <div className="vector-ring r2" />
          <div className="vector-ring r3" />
          <div className="vector-center">
            <Sparkles size={27} />
            <span>CLIP</span>
          </div>
          <div className="vector-node node-a">IMG</div>
          <div className="vector-node node-b">KNN</div>
          <div className="vector-node node-c">DB</div>
        </div>
        <span className="visual-bottom mono">
          EMBEDDING / INDEX / RETRIEVAL
        </span>
      </div>
    );
  if (id === "02")
    return (
      <div className={`project-visual visual-${accent}`}>
        <div className="visual-top mono">
          <span>HISTORICAL DATA</span>
          <span>WALK-FORWARD EVAL</span>
        </div>
        <div className="market-visual">
          <div className="market-bars">
            {[
              24, 38, 30, 52, 42, 66, 48, 75, 59, 88, 65, 96, 73, 82, 57, 91,
              68, 100, 80, 92,
            ].map((v, i) => (
              <i key={i} style={{ height: `${v}%` }} />
            ))}
          </div>
          <svg viewBox="0 0 520 180" preserveAspectRatio="none">
            <path
              d="M0 145 C40 130 55 96 88 110 S132 128 165 88 S210 75 240 96 S280 40 320 55 S360 91 400 46 S455 48 520 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
        </div>
        <span className="visual-bottom mono">
          DATA / FORECAST / BASELINE
        </span>
      </div>
    );
  if (id === "03")
    return (
      <div className={`project-visual visual-${accent}`}>
        <div className="visual-top mono">
          <span>DECODER ONLY</span>
          <span>TRANSFORMER LAB</span>
        </div>
        <div className="transformer-visual">
          <div className="token-row">
            {["x₁", "x₂", "x₃", "x₄", "x₅"].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <div className="attention-block">
            <div className="attention-head">MULTI-HEAD ATTENTION</div>
            <div className="attention-lines">
              {Array.from({ length: 5 }).map((_, i) => (
                <i key={i} />
              ))}
            </div>
          </div>
          <div className="transformer-footer mono">
            EMBED → ATTEND → GENERATE
          </div>
        </div>
      </div>
    );
  if (id === "04")
    return (
      <div className={`project-visual visual-${accent}`}>
        <div className="visual-top mono">
          <span>LEARNER CONTEXT</span>
          <span>HUMAN APPROVAL</span>
        </div>
        <div className="agent-visual">
          <div className="agent-core">
            <Bot size={28} />
            <span>
              PATHWAY
              <br />
              AGENT
            </span>
          </div>
          {["GOALS", "QUIZ", "PLAN", "APPROVE"].map((v, i) => (
            <div key={v} className={`agent-node an-${i}`}>
              {v}
            </div>
          ))}
          <div className="agent-connect" />
        </div>
        <span className="visual-bottom mono">
          CONTEXT → PLAN → LEARNING PATH
        </span>
      </div>
    );
  return (
    <div className={`project-visual visual-${accent}`}>
      <div className="visual-top mono">
        <span>RESEARCH PIPELINE</span>
        <span>HUMAN IN THE LOOP</span>
      </div>
      <div className="paper-visual">
        <div>
          01 <span>DISCOVER</span>
        </div>
        <div>
          02 <span>EXTRACT</span>
        </div>
        <div>
          03 <span>SYNTHESIZE</span>
        </div>
        <div>
          04 <span>REVIEW</span>
        </div>
      </div>
      <span className="visual-bottom mono">
        AGENTIC RESEARCH / CONTROLLED EXECUTION
      </span>
    </div>
  );
}
const stackIcons: Record<string, string> = {
  Python: "python/python-original", PyTorch: "pytorch/pytorch-original", CLIP: "pytorch/pytorch-original",
  FastAPI: "fastapi/fastapi-original", PostgreSQL: "postgresql/postgresql-original", pgvector: "postgresql/postgresql-original",
  Redis: "redis/redis-original", React: "react/react-original", TypeScript: "typescript/typescript-original",
  "scikit-learn": "scikitlearn/scikitlearn-original", Docker: "docker/docker-original", "Alpha Vantage": "python/python-original",
  "LLM APIs": "openai/openai-original", Agents: "python/python-original", Memory: "redis/redis-original",
};
export function StackLogos({ stack }: { stack: string[] }) {
  return <div className="stack-logo-row">{stack.map((item) => {
    const icon = stackIcons[item];
    return <span className="stack-logo" key={item} title={item}>
      {icon ? <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg`} alt="" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} /> : <span className="stack-fallback">✳</span>}
      <small>{item}</small>
    </span>;
  })}</div>;
}
export function ProjectCard({ project }: { project: (typeof projects)[number]; compact?: boolean }) {
  return (
    <motion.article className="project-card case-card glass" whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <div className="case-top mono">
        <span>ENTRY / {project.number}</span>
        <span className="project-status">{project.status}</span>
      </div>
      <span className="case-category mono">{project.category}</span>
      <h3>{project.title}</h3>
      <ProjectVisual id={project.number} accent={project.accent} />
      <p className="case-description">{project.description}</p>
      <div className="case-note">
        <span className="mono">KEY NOTE</span>
        <strong>{project.highlight}</strong>
      </div>
      <div className="case-tags mono">{project.stack.map((t) => <span key={t}>{t}</span>)}</div>
      <div className="case-footer mono">
        <NavLink to={`/projects/${project.slug}`}>READ CASE STUDY <ArrowUpRight size={14} /></NavLink>
        <a href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.title} source code`}><Github size={16} /></a>
      </div>
    </motion.article>
  );
}
