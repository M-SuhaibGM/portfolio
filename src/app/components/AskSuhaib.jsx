"use client";
import { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";

// The chat UI (framer-motion drag, markdown, streaming) loads only when the pill is first used.
const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });
const preload = () => import("./ChatPanel");

const DEFAULT_SUGGESTIONS = ["What has suhaib built with AI?", "What's his stack?", "Is he open to roles in the UAE?"];

// Floating "Ask suhaib" pill: bottom centre on mobile, bottom right on desktop. Text, endpoint and
// links are props so it can be reused for another person or site.
export default function AskSuhaib({
  label = "Ask suhaib",
  suggestions = DEFAULT_SUGGESTIONS,
  endpoint = "/api/chat",
  cvHref = "/Resume.pdf",
  ...panelProps
}) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const pillRef = useRef(null);
  const pathname = usePathname();

  const close = useCallback(() => {
    setOpen(false);
    pillRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      {!open && (
        <button
          ref={pillRef}
          type="button"
          onClick={() => setOpen(true)}
          onPointerEnter={preload}
          onFocus={preload}
          aria-haspopup="dialog"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-[70] flex min-h-[44px] -translate-x-1/2 items-center gap-2 rounded-full bg-theme-accent px-5 text-sm font-semibold text-theme-bg shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-theme-border-h/50 motion-reduce:transition-none motion-reduce:hover:scale-100 md:bottom-6 md:left-auto md:right-6 md:translate-x-0"
        >
          <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
          {label}
        </button>
      )}
      <AnimatePresence>
        {open && (
          <ChatPanel
            key="panel"
            suggestions={suggestions}
            endpoint={endpoint}
            cvHref={cvHref}
            // The contact section only exists on the home page
            contactHref={pathname === "/" ? "#contact" : "/#contact"}
            messages={messages}
            setMessages={setMessages}
            onClose={close}
            {...panelProps}
          />
        )}
      </AnimatePresence>
    </>
  );
}
