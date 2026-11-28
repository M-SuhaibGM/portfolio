"use client";
import { useEffect, useLayoutEffect, useState } from "react";
import { motion } from "framer-motion";
import { ease } from "./components/motion";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

// True once a template has mounted in this page load. Client-side module state, so the very first
// render (the initial page load, which the preloader already covers) never plays the transition;
// every later navigation does.
let hasMounted = false;

// Unlike layout.jsx, template.jsx remounts on every navigation (e.g. / <-> /projects/[slug]).
// The App Router can't animate the outgoing page, so the transition is a theme-coloured curtain that
// covers the incoming page and wipes upward (clip-path) to reveal it.
export default function Template({ children }) {
  const [wipe, setWipe] = useState(false);

  // Layout effect: the curtain must be in place before the new page's first paint.
  useIsoLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (hasMounted && !reduce) setWipe(true);
    // Deferred so React StrictMode's dev double-run of effects doesn't count the first load as a navigation.
    const t = setTimeout(() => {
      hasMounted = true;
    }, 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {children}
      {wipe && (
        <motion.div
          aria-hidden
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.55, ease, delay: 0.05 }}
          onAnimationComplete={() => setWipe(false)}
          className="pointer-events-none fixed inset-0 z-[90] bg-theme-bg"
        />
      )}
    </>
  );
}
