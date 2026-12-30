import { Code2 as Github, ExternalLink as Linkedin, Mail } from "lucide-react";
import { profile } from "../../content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-identity">
        <span className="footer-name">HAMZA UZZAMAN</span>
        <span className="footer-tagline">MACHINE LEARNING / SYSTEMS ENGINEERING</span>
      </div>
      <div className="footer-meta mono">
        <span>© {new Date().getFullYear()} HAMZA UZZAMAN</span>
        <span>BUILT WITH CURIOSITY.</span>
      </div>
      <div className="footer-social" aria-label="Social links">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Github size={17} /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={17} /></a>
        <a href={`mailto:${profile.email}`} aria-label="Email" title="Email"><Mail size={17} /></a>
      </div>
    </footer>
  );
}
