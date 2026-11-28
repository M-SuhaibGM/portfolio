"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import {
  BriefcaseIcon,
  CalendarIcon,
  MapPinIcon,
  CheckCircleIcon,
  SparklesIcon,
  ArrowTrendingUpIcon,
} from "@heroicons/react/24/outline";
import { EXPERIENCE_DATA } from "./Data";
import { ease, viewport, fadeUp, fadeInLeft, stagger } from "./motion";
import RevealText from "./RevealText";

const achievementsStagger = stagger(0.05, 0.1);

// True at >= 1024px (the breakpoint where timeline cards alternate sides)
const useIsLg = () => {
  const [isLg, setIsLg] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsLg(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);
  return isLg;
};

const ExperienceSection = () => {
  const timelineRef = useRef(null);
  const isLg = useIsLg();
  const reduceMotion = useReducedMotion();

  // 0 when the timeline top reaches 75% down the viewport, 1 when its bottom reaches mid-screen
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.75", "end 0.5"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const lineProgress = reduceMotion ? 1 : smoothProgress;

  return (
    <div className="relative py-28 px-4 bg-theme-surface overflow-hidden">
      {/* ambient background accents */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-theme-muted/10 blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-theme-muted/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.15]"
          style={{
            backgroundImage:
              "radial-gradient(rgb(var(--theme-text) / 0.06) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* ---------- Section Header ---------- */}
        <motion.div
          initial="initial"
          whileInView="whileInView"
          viewport={viewport}
          variants={fadeUp}
          transition={{ duration: 0.7, ease }}
          className="mb-20 flex items-start gap-6"
        >
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-theme-accent/10 border border-theme-accent/20 text-theme-accent text-[10px] font-black uppercase tracking-[0.18em]">
                <SparklesIcon className="w-3.5 h-3.5" />
                Experience
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-theme-border to-transparent" />
            </div>
            <RevealText
              as="h2"
              className="text-5xl md:text-6xl font-black text-theme-text tracking-tighter leading-[0.95]"
            >
              PROFESSIONAL
              <br />
              <span className="text-gradient-warm italic">JOURNEY</span>
            </RevealText>
          </div>
        </motion.div>

        {/* ---------- Summary / Philosophy ---------- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 items-start">
          <motion.p
            initial="initial"
            whileInView="whileInView"
            viewport={viewport}
            variants={fadeUp}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
            className="text-theme-subtext text-lg leading-relaxed"
          >
            My professional background is rooted in building efficient,
            user-centric applications. I focus on bridging the gap between
            complex backend logic and seamless frontend experiences.
          </motion.p>

          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={viewport}
            variants={fadeUp}
            transition={{ duration: 0.6, ease, delay: 0.2 }}
            className="relative p-6 rounded-3xl bg-theme-bg/60 backdrop-blur-sm border border-theme-border overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-theme-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-1.5 w-1.5 rounded-full bg-theme-accent motion-safe:animate-pulse" />
                <p className="text-theme-muted font-black text-[10px] uppercase tracking-[0.22em]">
                  Philosophy
                </p>
              </div>
              <p className="text-theme-text text-base italic font-medium leading-relaxed">
                &ldquo;Code is not just about solving problems; it&apos;s
                about creating scalable systems that empower users.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* little stat strip */}
          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={viewport}
            variants={fadeUp}
            transition={{ duration: 0.6, ease, delay: 0.3 }}
            className="grid grid-cols-2 gap-3"
          >
            <div className="p-4 rounded-2xl border border-theme-border bg-theme-bg/40">
              <p className="text-3xl font-black text-theme-text">
                {EXPERIENCE_DATA.length}
              </p>
              <p className="text-[10px] font-black uppercase tracking-widest text-theme-muted mt-1">
                Roles
              </p>
            </div>
            <div className="p-4 rounded-2xl border border-theme-border bg-theme-bg/40">
              <ArrowTrendingUpIcon className="w-6 h-6 text-theme-accent mb-2" />
              <p className="text-[10px] font-black uppercase tracking-widest text-theme-muted">
                Always growing
              </p>
            </div>
          </motion.div>
        </div>

        {/* ---------- Timeline ---------- */}
        <div ref={timelineRef} className="relative">
          {/* vertical spine: faint track + accent line that draws with scroll */}
          <div
            className="hidden md:block absolute left-[14px] lg:left-1/2 lg:-translate-x-1/2 top-3 bottom-3 w-0.5"
            aria-hidden="true"
          >
            <div className="absolute inset-0 rounded-full bg-theme-border/60" />
            <motion.div
              style={{ scaleY: lineProgress }}
              className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-theme-accent to-theme-muted"
            />
          </div>

          <div className="space-y-10 lg:space-y-16">
            {EXPERIENCE_DATA.map((exp, idx) => {
              const right = idx % 2 === 1; // desktop: even cards left of the spine, odd right
              return (
                <motion.article
                  key={`${idx}-${isLg ? "lg" : "sm"}`} // remount once the breakpoint is known so the entrance direction matches
                  initial={{ opacity: 0, x: isLg ? (right ? 48 : -48) : 0, y: isLg ? 0 : 50 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={viewport}
                  transition={{ duration: 0.6, ease, delay: isLg ? 0 : idx * 0.05 }}
                  className="relative md:pl-14 lg:pl-0 group"
                >
                  {/* timeline node */}
                  <div className="hidden md:flex absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-6 h-7 w-7 items-center justify-center">
                    <span className="absolute inset-0 rounded-full bg-theme-accent/20 motion-safe:animate-ping opacity-60" />
                    <span className="relative h-4 w-4 rounded-full bg-theme-accent ring-4 ring-theme-surface" />
                  </div>

                  {/* card */}
                  <div className={`relative lg:w-[calc(50%-3.5rem)] ${right ? "lg:ml-auto" : ""} rounded-[2rem] border border-theme-border bg-theme-bg/70 backdrop-blur-md p-8 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-theme-accent/40 hover:shadow-[0_24px_60px_-20px_rgb(var(--theme-accent)/0.35)]`}>
                    {/* shimmer top edge */}
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-theme-accent/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    {/* corner glow */}
                    <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-theme-accent/10 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    {/* header */}
                    <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                      <div>
                        <div className="flex items-center gap-2 mb-2 text-theme-muted">
                          <BriefcaseIcon className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase tracking-[0.18em]">
                            {exp.role}
                          </span>
                        </div>
                        <h3 className="text-3xl font-black text-theme-text tracking-tight leading-none">
                          {exp.company}
                        </h3>
                      </div>

                      <div className="flex flex-col gap-1.5 text-theme-muted text-xs font-bold md:items-end">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-theme-muted-bg/40 border border-theme-border">
                          <CalendarIcon className="w-3.5 h-3.5" />
                          {exp.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-theme-muted-bg/40 border border-theme-border">
                          <MapPinIcon className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* description */}
                    <p className="relative text-theme-subtext leading-relaxed mb-7 max-w-2xl">
                      {exp.description}
                    </p>

                    {/* achievements */}
                    <motion.div
                      variants={achievementsStagger}
                      initial="initial"
                      whileInView="whileInView"
                      viewport={viewport}
                      className="relative grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 mb-7"
                    >
                      {exp.achievements.map((item, i) => (
                        <motion.div
                          key={i}
                          variants={fadeInLeft}
                          className="flex items-start gap-3"
                        >
                          <CheckCircleIcon className="w-5 h-5 text-theme-accent shrink-0 mt-0.5" />
                          <span className="text-theme-subtext text-sm font-medium leading-snug">
                            {item}
                          </span>
                        </motion.div>
                      ))}
                    </motion.div>

                    {/* tech tags */}
                    <div className="relative flex flex-wrap gap-2 pt-6 border-t border-theme-border">
                      {exp.tech.map((t, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full bg-theme-muted-bg/40 border border-theme-border text-[10px] font-black text-theme-subtext uppercase tracking-tighter transition-colors duration-300 hover:bg-theme-accent hover:text-theme-bg hover:border-theme-accent cursor-default"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* index number, decorative */}
                    <span className="pointer-events-none absolute bottom-4 right-6 text-[80px] font-black leading-none text-theme-text/[0.03] select-none">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceSection;