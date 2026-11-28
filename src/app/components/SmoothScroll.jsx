"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Holds the active Lenis instance, or null while it is disabled (SSR, reduced motion).
const LenisContext = createContext(null);

export const useLenis = () => useContext(LenisContext);

const SmoothScroll = ({ children }) => {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    let instance = null;
    let rafId = 0;

    const raf = (time) => {
      instance?.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    const start = () => {
      if (instance) return;
      instance = new Lenis();
      rafId = requestAnimationFrame(raf);
      setLenis(instance);
    };

    const stop = () => {
      cancelAnimationFrame(rafId);
      instance?.destroy();
      instance = null;
      setLenis(null);
    };

    // Follow the OS setting live, not just on first load
    const sync = () => (mql.matches ? stop() : start());
    sync();
    mql.addEventListener("change", sync);

    return () => {
      mql.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
};

export default SmoothScroll;
