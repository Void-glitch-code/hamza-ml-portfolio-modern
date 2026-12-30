import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { SumiAvatar } from "./SumiAvatar";

export function AskAboutMe() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<
    { role: "assistant" | "user"; text: string }[]
  >([
    {
      role: "assistant",
      text: "Hey, I'm Sumi — Hamza's portfolio assistant. Ask me about his projects, technical decisions, experience or what he's building.",
    },
  ]);
  const [typing, setTyping] = useState(false);
  const quick = [
    "Tell me about Hamza",
    "Explain Visual Search",
    "What is his tech stack?",
  ];

  async function ask(value: string) {
    const q = value.trim();
    if (!q || typing) return;

    setMessages((current) => [...current, { role: "user", text: q }]);
    setInput("");
    setTyping(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"}/api/assistant/chat`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: q }),
        },
      );

      const data: { answer?: string; matched?: boolean; detail?: string } =
        await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.detail || "The portfolio assistant is temporarily unavailable.",
        );
      }

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text:
            data.answer ||
            "I couldn't generate an answer. Please try asking another question.",
        },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text:
            error instanceof Error
              ? `I couldn't reach the portfolio assistant: ${error.message}`
              : "I couldn't reach the portfolio assistant. Please try again.",
        },
      ]);
    } finally {
      setTyping(false);
    }
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.aside
            className="chat-window glass"
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            aria-label="Ask Sumi about Hamza"
          >
            <div className="chat-header">
              <div className="chat-avatar">
                <SumiAvatar size={42} />
              </div>
              <div>
                <strong>SUMI / PORTFOLIO GUIDE</strong>
                <small>
                  <span className="live-dot" /> READY TO HELP
                </small>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close chatbot">
                <X size={18} />
              </button>
            </div>
            <div className="chat-context">
              <Sparkles size={13} /> Ask about the work, the thinking behind it, or the engineer.
            </div>
            <div className="chat-messages" aria-live="polite">
              {messages.map((message, index) => (
                <div key={index} className={`chat-message-row ${message.role}`}>
                  {message.role === "assistant" && (
                    <SumiAvatar size={27} />
                  )}
                  <div className={`chat-bubble ${message.role}`}>
                    {message.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="chat-message-row assistant">
                  <SumiAvatar size={27} thinking />
                  <div className="chat-bubble assistant typing" aria-label="Sumi is thinking">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              )}
            </div>
            {messages.length === 1 && (
              <div className="quick-questions">
                {quick.map((question) => (
                  <button
                    key={question}
                    onClick={() => ask(question)}
                    disabled={typing}
                  >
                    {question}
                    <ChevronRight size={12} />
                  </button>
                ))}
              </div>
            )}
            <form
              className="chat-input"
              onSubmit={(event) => {
                event.preventDefault();
                void ask(input);
              }}
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask Sumi something..."
                aria-label="Message Sumi"
                disabled={typing}
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </form>
            <div className="chat-foot mono">POWERED BY THE PORTFOLIO API</div>
          </motion.aside>
        )}
      </AnimatePresence>
      <button
        className={`chat-launcher ${open ? "chat-open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close Sumi" : "Chat with Sumi"}
        aria-expanded={open}
      >
        {open ? (
          <X size={20} />
        ) : (
          <>
            <SumiAvatar size={38} />
            <span>ASK SUMI</span>
            <MessageCircle size={16} />
          </>
        )}
      </button>
    </>
  );
}
