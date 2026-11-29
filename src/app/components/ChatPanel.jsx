"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useDragControls, useReducedMotion } from "framer-motion";
import { ArrowDownTrayIcon, EnvelopeIcon, PaperAirplaneIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Markdown from "./Markdown";
import NavLink from "./NavLink";
import { useLenis } from "./SmoothScroll";
import { useDevice } from "@/lib/useDevice";

// The model ends a reply with [[CV]] and/or [[CONTACT]] when the buttons are relevant (see api/chat).
const MARKER = /\[\[(CV|CONTACT)\]\]/g;

function parseReply(raw) {
  const actions = new Set([...raw.matchAll(MARKER)].map((m) => m[1]));
  // Also hides a marker that is still arriving, e.g. "[[CO"
  const text = raw.replace(MARKER, "").replace(/\[{1,2}[A-Z]*\]?$/, "").trim();
  return { text, cv: actions.has("CV"), contact: actions.has("CONTACT") };
}

const ERRORS = {
  429: "That's a lot of questions in a short time. Try again in a few minutes, or contact suhaib directly.",
  503: "The assistant isn't available right now. Please contact suhaib directly.",
};
const GENERIC_ERROR = "Something went wrong. Please try again, or contact suhaib directly.";

const ACTION_CLASS =
  "inline-flex min-h-[44px] items-center gap-2 rounded-full border border-theme-border-h/60 px-4 text-sm font-semibold text-theme-text transition-colors hover:bg-theme-muted-bg focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent";

// Chat UI: a draggable bottom sheet (85vh) on mobile, a floating panel on desktop. Lazy-loaded by
// AskSuhaib. `messages` lives in the parent so a conversation survives closing the panel.
export default function ChatPanel({
  title = "Ask suhaib",
  intro = "Ask me anything about his work, stack and experience.",
  placeholder = "Ask a question…",
  suggestions = [],
  endpoint = "/api/chat",
  cvHref = "/Resume.pdf",
  contactHref = "#contact",
  messages,
  setMessages,
  onClose,
}) {
  const reduced = useReducedMotion();
  const { isMobile, isTouch } = useDevice();
  const lenis = useLenis();
  const controls = useDragControls();
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  // Esc closes; focus the field on desktop only (on phones it would open the keyboard over the sheet).
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    if (!isTouch) inputRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, isTouch]);

  // The sheet covers the page on mobile: lock the page scroll behind it.
  useEffect(() => {
    if (!isMobile) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [isMobile, lenis]);

  // Stop a reply that is still streaming when the panel closes.
  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  const patchLast = (patch) =>
    setMessages((all) => all.map((m, i) => (i === all.length - 1 ? { ...m, ...patch } : m)));

  async function send(question) {
    const text = question.trim();
    if (!text || busy) return;
    setInput("");
    setBusy(true);

    // History for the model: finished turns only, markers and failed replies removed.
    const history = messages
      .filter((m) => !m.error && m.content)
      .map((m) => ({ role: m.role, content: m.role === "assistant" ? parseReply(m.content).text : m.content }));
    setMessages([...messages, { role: "user", content: text }, { role: "assistant", content: "" }]);

    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...history, { role: "user", content: text }] }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        patchLast({ content: ERRORS[res.status] ?? GENERIC_ERROR, error: true, contactCta: true });
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        patchLast({ content: reply });
      }
      if (!reply.trim()) patchLast({ content: GENERIC_ERROR, error: true, contactCta: true });
    } catch (error) {
      if (error.name !== "AbortError") patchLast({ content: GENERIC_ERROR, error: true, contactCta: true });
    } finally {
      setBusy(false);
    }
  }

  const waiting = busy && messages[messages.length - 1]?.content === "";
  const duration = reduced ? 0 : 0.3;

  return (
    <>
      {isMobile && (
        <motion.div
          className="fixed inset-0 z-[79] bg-black/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration }}
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <motion.section
        role="dialog"
        aria-modal={isMobile}
        aria-label={title}
        className={`fixed z-[80] flex flex-col overflow-hidden border border-theme-border bg-theme-bg text-theme-text shadow-2xl ${
          isMobile
            ? "inset-x-0 bottom-0 h-[85vh] h-[85dvh] rounded-t-3xl"
            : "bottom-6 right-6 h-[min(85vh,640px)] w-[400px] rounded-2xl"
        }`}
        initial={isMobile ? { y: "100%" } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={isMobile ? { y: "100%" } : { opacity: 0, y: 16 }}
        transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
        drag={isMobile ? "y" : false}
        dragControls={controls}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.6 }}
        onDragEnd={(_, info) => (info.offset.y > 120 || info.velocity.y > 500) && onClose()}
      >
        {/* Header doubles as the drag handle on mobile */}
        <header
          className={`flex shrink-0 items-center justify-between gap-3 border-b border-theme-border px-4 pb-2 ${
            isMobile ? "touch-none pt-2" : "pt-3"
          }`}
          onPointerDown={(e) => isMobile && controls.start(e)}
        >
          <div className="min-w-0">
            {isMobile && <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-theme-border-h/60" aria-hidden="true" />}
            <h2 className="text-base font-bold">{title}</h2>
            <p className="truncate text-xs text-theme-subtext">AI answers from his resume and projects</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-theme-subtext transition-colors hover:bg-theme-muted-bg hover:text-theme-text focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </header>

        <div ref={listRef} data-lenis-prevent className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4">
          {messages.length === 0 && (
            <div className="space-y-4">
              <p className="text-sm text-theme-subtext">{intro}</p>
              <div className="flex flex-col items-start gap-2">
                {suggestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="min-h-[44px] rounded-2xl border border-theme-border-h/60 px-4 py-2 text-left text-sm font-medium transition-colors hover:bg-theme-muted-bg focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => {
            if (m.role === "user") {
              return (
                <div key={i} className="flex justify-end">
                  <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-theme-accent px-4 py-2 text-sm text-theme-bg">
                    {m.content}
                  </p>
                </div>
              );
            }
            const { text, cv, contact } = parseReply(m.content);
            const done = !(busy && i === messages.length - 1);
            if (!text && !m.error) return null; // still waiting: the typing indicator below stands in
            return (
              <div key={i} className="max-w-[92%] space-y-3">
                <Markdown className="text-sm leading-relaxed">{text}</Markdown>
                {done && (cv || contact || m.contactCta) && (
                  <div className="flex flex-wrap gap-2">
                    {cv && (
                      <a href={cvHref} download className={ACTION_CLASS}>
                        <ArrowDownTrayIcon className="h-4 w-4" /> Download CV
                      </a>
                    )}
                    {(contact || m.contactCta) && (
                      <NavLink
                        href={contactHref}
                        onNavigate={onClose}
                        className={ACTION_CLASS}
                        title={
                          <span className="inline-flex items-center gap-2">
                            <EnvelopeIcon className="h-4 w-4" /> Contact
                          </span>
                        }
                      />
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {waiting && (
            <div className="flex w-fit items-center gap-1.5 rounded-2xl bg-theme-muted-bg px-4 py-3" role="status" aria-label="suhaib's assistant is typing">
              {[0, 1, 2].map((n) => (
                <span
                  key={n}
                  className="h-2 w-2 rounded-full bg-theme-subtext motion-safe:animate-bounce"
                  style={{ animationDelay: `${n * 150}ms` }}
                />
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex shrink-0 items-center gap-2 border-t border-theme-border p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            placeholder={placeholder}
            aria-label="Your question"
            className="min-h-[44px] min-w-0 flex-1 rounded-full border border-theme-border bg-theme-surface px-4 text-base text-theme-text placeholder:text-theme-muted/60 focus:border-theme-border-h focus:outline-none md:text-sm"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-theme-accent text-theme-bg transition-opacity disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent focus-visible:ring-offset-2"
          >
            <PaperAirplaneIcon className="h-5 w-5" />
          </button>
        </form>
      </motion.section>
    </>
  );
}
