import { lazy, Suspense, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import { OpeningIntro } from "./WelcomeIntro";
import { Header } from "./Header";
import { usePageTop } from "./hooks/usePageTop";
import { Home } from "./pages/Home";
import { AskAboutMe } from "./components/chatbot/AskAboutMe";

const Projects = lazy(() => import("./pages/Projects").then((m) => ({ default: m.Projects })));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail").then((m) => ({ default: m.ProjectDetail })));
const ActivityPage = lazy(() => import("./pages/ActivityPage").then((m) => ({ default: m.ActivityPage })));
const Contact = lazy(() => import("./pages/Contact").then((m) => ({ default: m.Contact })));
const Experience = lazy(() => import("./pages/Experience").then((m) => ({ default: m.Experience })));

export default function App() {
  usePageTop();
  const location = useLocation();
  const [showOpeningIntro, setShowOpeningIntro] = useState(() => sessionStorage.getItem("portfolio-intro-seen") !== "true");

  function enterPortfolio() {
    sessionStorage.setItem("portfolio-intro-seen", "true");
    setShowOpeningIntro(false);
  }

  return (
    <div className="app">
      <AnimatePresence>
        {showOpeningIntro && <OpeningIntro onEnter={enterPortfolio} />}
      </AnimatePresence>
      <Header />
      <Suspense fallback={null}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/activity" element={<ActivityPage />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </AnimatePresence>
      </Suspense>
      <AskAboutMe />
    </div>
  );
}