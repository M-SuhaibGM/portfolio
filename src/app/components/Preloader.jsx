"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { ease } from "./motion";
import { useFxStore } from "@/lib/store";

const NAME = ["MUHAMMAD", "SUHAIB"];
const KEY = "preloader-seen";
const COUNT_SECONDS = 0.7; // counter + letter reveal
const EXIT_SECONDS = 0.35; // curtain wipe; total stays under 1.2s

// Runs while the HTML is parsed, before hydration, so a visitor who has already seen the preloader
// (or prefers reduced motion) never gets a flash of the overlay. The overlay opts out of
// hydration warnings because of the style this sets.
const SKIP_SCRIPT = `try{if(sessionStorage.getItem("${KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){var p=document.getElementById("preloader");if(p)p.style.display="none"}}catch(e){}`;

const letters = {
  hidden: {},
  show: { transition: { staggerChildren: 0.025 } },
};
const letter = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.35, ease } },
};

// Short intro: name letters rise into place while a 0-100 counter runs, then the overlay wipes
// away and the particle background bursts out from the centre (see Background3D). Shown once per browser session; never shown with prefers-reduced-motion.
const Preloader = () => {
  const [show, setShow] = useState(true);
  const count = useMotionValue(0);
  const label = useTransform(count, (v) => Math.round(v));
  const progress = useTransform(count, (v) => v / 100);

  useEffect(() => {
    let skip = false;
    try {
      skip = window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean(sessionStorage.getItem(KEY));
    } catch {
      /* storage blocked: just play it */
    }
    if (skip) {
      useFxStore.setState({ intro: "done" }); // no intro: the particles are simply there
      setShow(false);
      return;
    }

    document.documentElement.style.overflow = "hidden";
    count.set(0);
    // The flag is written on completion, not on start, so React StrictMode's dev double-mount
    // (mount, cleanup, mount) doesn't see it and skip the animation.
    const controls = animate(count, 100, {
      duration: COUNT_SECONDS,
      ease: "easeInOut",
      onComplete: () => {
        try {
          sessionStorage.setItem(KEY, "1");
        } catch {}
        useFxStore.setState({ intro: "playing" }); // particles burst out as the curtain lifts
        setShow(false);
      },
    });
    return () => {
      controls.stop();
      document.documentElement.style.overflow = "";
    };
  }, [count]);

  return (
    <>
      <AnimatePresence onExitComplete={() => (document.documentElement.style.overflow = "")}>
        {show && (
          <motion.div
            id="preloader"
            role="status"
            aria-label="Loading"
            suppressHydrationWarning
            initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: EXIT_SECONDS, ease } }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-theme-bg text-theme-text"
          >
            <motion.h1
              aria-hidden
              variants={letters}
              initial="hidden"
              animate="show"
              className="flex flex-wrap justify-center gap-x-[0.3em] px-6 text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-none"
            >
              {NAME.map((word) => (
                <span key={word} className="flex">
                  {word.split("").map((ch, i) => (
                    <span key={i} className="overflow-hidden pb-[0.1em] -mb-[0.1em]">
                      <motion.span variants={letter} className="inline-block">
                        {ch}
                      </motion.span>
                    </span>
                  ))}
                </span>
              ))}
            </motion.h1>

            <div className="absolute bottom-0 inset-x-0 px-6 pb-8 md:px-12 md:pb-12">
              <div className="flex items-end justify-between">
                <span className="text-xs font-black uppercase tracking-widest text-theme-muted">Portfolio</span>
                <span className="text-5xl md:text-7xl font-black tracking-tighter tabular-nums text-theme-accent">
                  <motion.span>{label}</motion.span>
                </span>
              </div>
              <div className="mt-4 h-px w-full bg-theme-border">
                <motion.div className="h-full origin-left bg-theme-accent" style={{ scaleX: progress }} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <script dangerouslySetInnerHTML={{ __html: SKIP_SCRIPT }} />
      {/* Without JS the overlay could never leave */}
      <noscript>
        <style>{"#preloader{display:none!important}"}</style>
      </noscript>
    </>
  );
};

export default Preloader;
