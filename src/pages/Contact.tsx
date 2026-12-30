import { useState, type FormEvent } from "react";
import { ArrowUpRight, BriefcaseBusiness, Check, Code2 as Github, ExternalLink as Linkedin, Mail, Send } from "lucide-react";
import { profile } from "../content";
import { PageTransition } from "../components/layout/PageTransition";
import { SectionLabel } from "../components/layout/SectionLabel";
import { Footer } from "../components/layout/Footer";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);
    setError("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: `Portfolio enquiry from ${form.name.trim()}`,
            message: form.message.trim(),
          }),
        },
      );

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const detail = data.detail;
        const message = Array.isArray(detail)
          ? detail.map((item: { msg?: string }) => item.msg || "Invalid input").join("; ")
          : typeof detail === "string"
            ? detail
            : "Could not send your message. Please try again.";
        throw new Error(message);
      }

      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to reach the server. Please try again later.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageTransition>
      <main className="page-shell inner-page contact-page">
        <SectionLabel
          n="04"
          text="CONTACT"
          right="GOOD CONVERSATIONS START HERE"
        />
        <div className="page-intro">
          <h1>
            LET'S BUILD
            <br />
            <span className="gradient-text">SOMETHING.</span>
          </h1>
          <p>
            Have an ML problem, an opportunity or an interesting idea? Send a
            message. I usually prefer getting straight to the details.
          </p>
        </div>
        <div className="contact-layout">
          <div className="contact-info">
            <div className="contact-card glass">
              <span className="mono">DIRECT CHANNELS</span>
              <a href={`mailto:${profile.email}`}>
                <Mail size={17} />
                <span>
                  <small>EMAIL</small>
                  {profile.email}
                </span>
                <ArrowUpRight size={15} />
              </a>
              <a href="/Hamza_Uzzaman_Resume.pdf" download="Hamza-Uzzaman-Resume.pdf">
                <BriefcaseBusiness size={17} />
                <span>
                  <small>RESUME</small>DOWNLOAD PDF
                </span>
                <ArrowUpRight size={15} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} />
                <span>
                  <small>LINKEDIN</small>h-zaman-4465962a2
                </span>
                <ArrowUpRight size={15} />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={17} />
                <span>
                  <small>GITHUB</small>Void-glitch-code
                </span>
                <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="contact-card availability glass">
              <span className="live-dot" />{" "}
              <div>
                <strong>OPEN TO OPPORTUNITIES</strong>
                <p>
                  ML engineering · AI/ML internships · Backend roles ·
                  Collaborations
                </p>
              </div>
            </div>
          </div>
          <form className="message-form glass" onSubmit={submit}>
            <div className="form-heading">
              <span className="mono">SEND A MESSAGE</span>
              <Send size={18} />
            </div>
            <label>
              YOUR NAME
              <input
                required
                minLength={2}
                maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="What should I call you?"
                disabled={loading}
              />
            </label>
            <label>
              EMAIL ADDRESS
              <input
                required
                type="email"
                maxLength={255}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                disabled={loading}
              />
            </label>
            <label>
              MESSAGE
              <textarea
                required
                minLength={10}
                maxLength={5000}
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me what you're thinking..."
                disabled={loading}
              />
            </label>
            <button
              className="button button-primary"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                "SENDING..."
              ) : (
                <>
                  SEND MESSAGE <ArrowUpRight size={16} />
                </>
              )}
            </button>
            {submitted && (
              <p className="form-note" role="status">
                <Check size={14} /> Message sent successfully.
              </p>
            )}
            {error && (
              <p className="form-note" role="alert">
                {error}
              </p>
            )}
            <p className="form-note muted-copy">
              Your message is submitted to the portfolio backend.
            </p>
          </form>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}
