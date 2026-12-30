import { SectionLabel } from "./SectionLabel";

const groups = {
  "Languages": ["Python", "Java", "C", "JavaScript", "HTML / CSS"],
  "ML / AI": ["scikit-learn", "PyTorch", "TensorFlow", "Keras", "NumPy", "Pandas", "SciPy", "OpenCV", "Plotly", "MLflow", "LangChain", "Sentence-Transformers"],
  "Backend & frameworks": ["FastAPI", "Django / DRF", "Flask", "Spring", "React", "Streamlit", "GraphQL", "Gradio"],
  "Cloud & infra": ["Azure", "Vercel", "Nginx", "Git / GitHub"],
  "Databases": ["MySQL", "PostgreSQL"],
};

export function Arsenal() {
  return (
    <section className="character-sheet" aria-labelledby="character-sheet-title">
      <div className="character-sheet-heading">
        <SectionLabel n="02" text="CHARACTER PROFILE" right="CURRENT LOADOUT / SKILLS" />
        <h2 id="character-sheet-title">THE <span>ARSENAL.</span></h2>
      </div>
      <div className="arsenal-body">
        <img className="arsenal-art" src="/images/arsenal-art.webp" alt="" loading="lazy" decoding="async" />
        <div>
          {Object.entries(groups).map(([name, items]) => (
            <div key={name} className="arsenal-group">
              <h3>{name}</h3>
              <ul className="mono">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
