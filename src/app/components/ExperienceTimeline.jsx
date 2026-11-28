"use client";
import React, { useEffect, useId, useRef } from "react";
import { BriefcaseIcon, CalendarIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Vertical timeline. A glowing SVG line draws itself as you scroll (stroke-dashoffset scrubbed by
// ScrollTrigger) and each entry slides in: alternating sides on desktop, from the left below 1024px.
// With prefers-reduced-motion nothing is animated: the line is fully drawn and entries are in place.
// <ExperienceTimeline items={[{ role, company, dates, bullets: [a, b] }]} />
const ExperienceTimeline = ({ items, className = "" }) => {
  const rootRef = useRef(null);
  const gradientId = useId().replace(/:/g, "");

  useEffect(() => {
    const mm = gsap.matchMedia(rootRef.current);

    mm.add(
      { desktop: "(min-width: 1024px)", motionOk: "(prefers-reduced-motion: no-preference)" },
      (context) => {
        const { desktop, motionOk } = context.conditions;
        if (!motionOk) return;

        gsap.fromTo(
          "[data-line]",
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: { trigger: rootRef.current, start: "top 75%", end: "bottom 50%", scrub: 0.5 },
          }
        );

        gsap.utils.toArray("[data-entry]").forEach((el, i) => {
          gsap.from(el, {
            x: desktop ? (i % 2 ? 80 : -80) : -40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
      }
    );

    return () => mm.revert();
  }, [items]);

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      {/* spine: faint track + glowing line that draws with scroll */}
      <svg
        aria-hidden="true"
        viewBox="0 0 2 100"
        preserveAspectRatio="none"
        className="absolute top-3 left-[11px] lg:left-1/2 h-[calc(100%-1.5rem)] w-[2px] -translate-x-1/2 overflow-visible"
      >
        <defs>
          {/* userSpaceOnUse: an objectBoundingBox gradient fails on a zero-width line */}
          <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
            <stop offset="0" style={{ stopColor: "rgb(var(--theme-accent))" }} />
            <stop offset="1" style={{ stopColor: "rgb(var(--theme-muted))" }} />
          </linearGradient>
        </defs>
        <line x1="1" y1="0" x2="1" y2="100" strokeWidth="2" style={{ stroke: "rgb(var(--theme-border) / 0.6)" }} />
        <line
          data-line
          x1="1"
          y1="0"
          x2="1"
          y2="100"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="0"
          strokeWidth="2"
          strokeLinecap="round"
          stroke={`url(#${gradientId})`}
          style={{ filter: "drop-shadow(0 0 6px rgb(var(--theme-accent) / 0.8))" }}
        />
      </svg>

      <ol className="space-y-10 lg:space-y-16">
        {items.map((item, idx) => {
          const right = idx % 2 === 1; // desktop: even entries left of the spine, odd right
          return (
            <li key={`${item.company}-${item.dates}`} data-entry className="relative pl-10 lg:pl-0 group">
              {/* node on the spine */}
              <div className="absolute left-[11px] lg:left-1/2 top-6 h-7 w-7 -translate-x-1/2 flex items-center justify-center">
                <span className="h-4 w-4 rounded-full bg-theme-accent ring-4 ring-theme-surface shadow-[0_0_14px_rgb(var(--theme-accent)/0.7)]" />
              </div>

              <div
                className={`relative lg:w-[calc(50%-3.5rem)] ${right ? "lg:ml-auto" : ""} rounded-[2rem] bg-gradient-to-br from-white/[0.10] to-white/[0.03] backdrop-blur-xl backdrop-saturate-150 border border-white/15 dark:border-white/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_8px_32px_rgb(0_0_0/0.25)] p-6 md:p-8 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-white/25 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_24px_60px_-20px_rgb(var(--theme-accent)/0.35)]`}
              >
                <div className="relative flex items-center gap-2 mb-2 text-theme-muted">
                  <BriefcaseIcon className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-black uppercase tracking-[0.18em]">{item.role}</span>
                </div>
                <h3 className="relative text-2xl md:text-3xl font-black text-theme-text tracking-tight leading-tight">
                  {item.company}
                </h3>
                <span className="relative inline-flex items-center gap-1.5 mt-3 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-theme-muted text-xs font-bold">
                  <CalendarIcon className="w-3.5 h-3.5" />
                  {item.dates}
                </span>

                <ul className="relative mt-6 space-y-3">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <CheckCircleIcon className="w-5 h-5 text-theme-accent shrink-0 mt-0.5" />
                      <span className="text-theme-subtext text-sm font-medium leading-snug">{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* index number, decorative */}
                <span className="pointer-events-none absolute bottom-4 right-6 text-[80px] font-black leading-none text-theme-text/[0.03] select-none">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default ExperienceTimeline;
