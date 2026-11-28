"use client";
import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useDevice } from "@/lib/useDevice";

gsap.registerPlugin(ScrollTrigger);

const SEPARATOR = /^[·•|/]$/;

// Sticky scroll scene: `text` is split into letters that start at random 3D positions/rotations and
// lock into place as you scroll (GSAP scrub), then the `chips` fade up. Plain DOM + CSS 3D, no canvas.
// <ScrollLetters text="AI AGENTS · RAG" chips={["React", "Node"]} />
const ScrollLetters = ({ text, chips = [], label = null, className = "" }) => {
  const rootRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { isMobile } = useDevice();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const root = rootRef.current;
    const spread = isMobile ? 0.6 : 1;

    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray("[data-letter]");
      const chipEls = gsap.utils.toArray("[data-chip]");
      const { random } = gsap.utils;

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom", // the sticky stage is pinned for the whole (height - 100vh) of scroll
          scrub: 0.5,
        },
      });

      tl.from(
        letters,
        {
          x: () => random(-500, 500) * spread,
          y: () => random(-350, 350) * spread,
          z: () => random(-500, 250),
          rotationX: () => random(-180, 180),
          rotationY: () => random(-180, 180),
          rotationZ: () => random(-90, 90),
          opacity: 0,
          transformPerspective: 800,
          duration: 1,
          stagger: { amount: 1.4, from: "random" },
        },
        0
      )
        // chips start once the last letter has locked in
        .from(chipEls, { y: 28, opacity: 0, duration: 0.5, stagger: { amount: 0.7 } }, ">")
        // short hold so everything has settled before the stage unsticks
        .to({}, { duration: 0.4 });
    }, root);

    return () => ctx.revert();
  }, [reduceMotion, isMobile]);

  const words = text.split(/\s+/).filter(Boolean);

  return (
    // 150vh on mobile, 200vh on desktop (classes, not JS, so there is no layout shift on hydration)
    <div ref={rootRef} className={`relative ${reduceMotion ? "" : "h-[150vh] md:h-[200vh]"} ${className}`}>
      <div
        className={
          reduceMotion
            ? "flex flex-col items-center justify-center gap-10 py-24 px-4"
            : "sticky top-0 h-[100svh] flex flex-col items-center justify-center gap-8 md:gap-12 px-4 pt-20 pb-8 overflow-hidden"
        }
      >
        {label}
        <h2
          aria-label={text}
          className="flex flex-wrap justify-center gap-x-[0.35em] gap-y-1 max-w-6xl text-center font-black tracking-tighter leading-[1.05] text-theme-text text-[clamp(2rem,7.5vw,5.5rem)]"
        >
          {words.map((word, wi) => (
            <span key={wi} aria-hidden="true" className="inline-flex whitespace-nowrap">
              {[...word].map((char, ci) => (
                <span
                  key={ci}
                  data-letter
                  className={`inline-block will-change-transform ${SEPARATOR.test(char) ? "text-theme-muted" : ""}`}
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h2>

        {chips.length > 0 && (
          <ul className="flex flex-wrap justify-center gap-1.5 md:gap-2 max-w-4xl">
            {chips.map((chip) => (
              <li
                key={chip}
                data-chip
                className="px-3 py-1.5 rounded-xl bg-theme-muted-bg/30 dark:bg-white/5 border border-theme-border dark:border-white/10 text-theme-subtext text-[11px] md:text-xs font-bold"
              >
                {chip}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ScrollLetters;
