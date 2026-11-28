"use client";
import React from "react";
import { motion } from "framer-motion";
import { SparklesIcon, ArrowTrendingUpIcon } from "@heroicons/react/24/outline";
import { experience } from "@/data/experience";
import { ease, viewport, fadeUp } from "./motion";
import RevealText from "./RevealText";
import SectionLabel from "./SectionLabel";
import ExperienceTimeline from "./ExperienceTimeline";

const ExperienceSection = () => {
  return (
    <div className="relative py-28 px-4 bg-theme-surface/60 backdrop-blur-md overflow-hidden">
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
              <SectionLabel index="03" title="Experience" />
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
            className="relative p-6 rounded-3xl bg-gradient-to-br from-white/[0.10] to-white/[0.03] backdrop-blur-xl backdrop-saturate-150 border border-white/15 dark:border-white/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_8px_32px_rgb(0_0_0/0.25)] overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-theme-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-1.5 w-1.5 rounded-full bg-theme-accent motion-safe:animate-pulse" />
                <p className="text-theme-muted font-black text-[11px] uppercase tracking-[0.22em]">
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
            <div className="p-4 rounded-2xl bg-gradient-to-br from-white/[0.10] to-white/[0.03] backdrop-blur-xl border border-white/15 dark:border-white/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.18)]">
              <p className="text-3xl font-black text-theme-text">
                {experience.length}
              </p>
              <p className="text-[11px] font-black uppercase tracking-widest text-theme-muted mt-1">
                Roles
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-gradient-to-br from-white/[0.10] to-white/[0.03] backdrop-blur-xl border border-white/15 dark:border-white/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.18)]">
              <ArrowTrendingUpIcon className="w-6 h-6 text-theme-accent mb-2" />
              <p className="text-[11px] font-black uppercase tracking-widest text-theme-muted">
                Always growing
              </p>
            </div>
          </motion.div>
        </div>

        {/* ---------- Timeline ---------- */}
        <ExperienceTimeline items={experience} />
      </div>
    </div>
  );
};

export default ExperienceSection;