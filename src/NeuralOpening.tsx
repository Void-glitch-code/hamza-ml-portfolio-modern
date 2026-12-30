import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, SkipForward } from "lucide-react";

const pages = [
  {
    chapter: "VOL. 01 / THE OPENING",
    title: <>THE ANATOMY OF <span>LEARNING MACHINES.</span></>,
    copy: "A field journal on building, understanding and improving intelligent systems.",
    footer: "HAMZA UZZAMAN · MACHINE LEARNING / SYSTEMS",
    kind: "cover",
  },
  {
    chapter: "CHAPTER 01",
    title: <>THE <span>ENGINEER.</span></>,
    copy: "I'm Hamza Uzzaman. I build machine learning systems and the backend foundations that help turn experiments into useful software.",
    footer: "CURIOSITY → EXPERIMENT → ENGINEERING",
    kind: "profile",
  },
  {
    chapter: "CHAPTER 02",
    title: <>THE <span>WORK.</span></>,
    copy: "Computer vision, deep learning, retrieval systems and thoughtful product engineering. Explore the projects, decisions and lessons behind the work.",
    footer: "THE WORK IS THE EVIDENCE.",
    kind: "work",
  },
];

export function OpeningIntro({ onEnter }: { onEnter: () => void }) {
  const [page, setPage] = useState(0);
  const reduceMotion = useReducedMotion();
  const current = pages[page];
  const isLast = page === pages.length - 1;

  function nextPage() {
    if (isLast) {
      onEnter();
      return;
    }
    setPage((value) => Math.min(value + 1, pages.length - 1));
  }

  return (
    <motion.div
      className="book-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.025 }}
      transition={{ duration: 0.35 }}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
    >
      <div className="opening-speedlines" aria-hidden="true" />
      <div className="opening-topline mono">
        <span>AN INDEPENDENT PORTFOLIO</span>
        <span>ISSUE 001 / 2027</span>
      </div>

      <div className="book-stage">
        <div className="book-spread" aria-live="polite">
          <div className="book-gutter" aria-hidden="true" />
          <motion.section
            key={current.kind}
            className={`book-page book-page-${current.kind}`}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, rotateY: -72, x: 18 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, rotateY: 0, x: 0 }}
            style={{ transformPerspective: 1400, transformOrigin: "left center" }}
            transition={{ duration: reduceMotion ? 0.01 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="book-page-kicker mono">
              <span>{current.chapter}</span>
              <span>{String(page + 1).padStart(2, "0")} / 03</span>
            </div>

            <div className="book-page-content">
              <div className="book-page-copy">
                <h1>{current.title}</h1>
                <p>{current.copy}</p>
              </div>
              {current.kind === "cover" && (
                <div className="book-art book-art-cover">
                  <img
                    src="/images/profile-art-upscaled.webp"
                    alt="Monochrome manga artwork from the portfolio cover"
                  />
                  <span className="book-art-stamp">HU / 01</span>
                </div>
              )}
              {current.kind === "profile" && (
                <div className="book-panel-note">
                  <span className="book-panel-number">01</span>
                  <span>Build with intent.<br />Understand the details.</span>
                </div>
              )}
              {current.kind === "work" && (
                <div className="book-work-list mono">
                  <span>01 / MACHINE LEARNING</span>
                  <span>02 / COMPUTER VISION</span>
                  <span>03 / SYSTEMS ENGINEERING</span>
                </div>
              )}
            </div>

            <div className="book-page-footer mono">
              <span>{current.footer}</span>
              <span>HU<span className="book-red">.</span></span>
            </div>
          </motion.section>
        </div>
      </div>

      <div className="book-controls">
        <div className="book-progress" aria-label={`Page ${page + 1} of ${pages.length}`}>
          {pages.map((item, index) => (
            <span
              key={item.kind}
              className={index <= page ? "active" : ""}
            />
          ))}
        </div>
        <div className="book-control-actions">
          <button type="button" className="book-skip" onClick={onEnter}>
            <SkipForward size={14} /> SKIP INTRO
          </button>
          <button type="button" className="book-next" onClick={nextPage}>
            {isLast ? "ENTER PORTFOLIO" : "TURN THE PAGE"}
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
      <p className="book-hint mono">A SHORT INTRODUCTION · {isLast ? "READY WHEN YOU ARE" : "TURN TO CONTINUE"}</p>
    </motion.div>
  );
}
