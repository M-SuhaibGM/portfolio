"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollStore } from "@/lib/store";
import { SECTION_IDS } from "@/lib/sections";

gsap.registerPlugin(ScrollTrigger);

// Holds the active Lenis instance, or null while it is disabled (SSR, reduced motion).
const LenisContext = createContext(null);

export const useLenis = () => useContext(LenisContext);

const SmoothScroll = ({ children }) => {
  const [lenis, setLenis] = useState(null);
  const pathname = usePathname();

  // Lenis, driven by GSAP's ticker so ScrollTrigger and smooth scroll share one clock.
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    let instance = null;
    let tick = null;

    const start = () => {
      if (instance) return;
      instance = new Lenis({ autoRaf: false });
      const current = instance;
      instance.on("scroll", ScrollTrigger.update);
      tick = (time) => current.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
    };

    const stop = () => {
      if (tick) gsap.ticker.remove(tick);
      instance?.destroy();
      instance = null;
      tick = null;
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

  // Publishes scroll progress + active section to the store. Works with or without Lenis. Rebuilt per
  // route, since the sections only exist on the home page.
  useEffect(() => {
    const ids = SECTION_IDS.filter((id) => document.getElementById(id));
    if (!ids.length) return;
    const { setProgress } = useScrollStore.getState();

    // Each section after the first adds 0 -> 1 as it scrolls from the bottom of the screen until its
    // top reaches the top, so progress runs 0 (home) .. n-1 (last). clamp(): the last section may be
    // too short for its top to ever reach the top of the screen.
    const amounts = ids.map(() => 0);
    const publish = () => {
      const progress = amounts.reduce((sum, v) => sum + v, 0);
      setProgress(progress, ids[Math.round(progress)]);
    };
    const triggers = ids.slice(1).map((id, i) => {
      const trigger = ScrollTrigger.create({
        trigger: document.getElementById(id),
        start: "top bottom",
        end: "clamp(top top)",
        onUpdate: (self) => {
          amounts[i + 1] = self.progress;
          publish();
        },
      });
      amounts[i + 1] = trigger.progress;
      return trigger;
    });
    publish();

    // Images, fonts and reveal animations change the page height after mount.
    let frame = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      triggers.forEach((t) => t.kill());
    };
  }, [pathname]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
};

export default SmoothScroll;
