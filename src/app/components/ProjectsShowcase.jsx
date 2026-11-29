"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon, ArrowTopRightOnSquareIcon, CodeBracketIcon } from "@heroicons/react/24/outline";
import useFinePointer from "./useFinePointer";

const button =
  "inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-theme-border-h/50";

// Bento rhythm on desktop: project 1 is a full-width feature, the rest pair up 7/5 then 5/7.
// (Full class strings so Tailwind can see them.)
const SPAN = ["lg:col-span-12", "lg:col-span-7", "lg:col-span-5"];
function spanFor(i) {
  if (i === 0) return SPAN[0];
  const j = i - 1;
  const wideFirst = Math.floor(j / 2) % 2 === 0;
  return (j % 2 === 0) === wideFirst ? SPAN[1] : SPAN[2];
}

// One frosted-glass project card. Everything is visible at once: no hover or scroll needed to read it.
// The info plate overlaps the screenshot, so the glass really blurs the image underneath it.
function Card({ project, index, featured, spotlight }) {
  const { slug, title, tags, image, liveUrl, githubUrl, impact } = project;
  const reduceMotion = useReducedMotion();

  // Cursor-follow highlight: only wired up on devices with a real pointer.
  const onMove = spotlight
    ? (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
      }
    : undefined;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={onMove}
      className={`group relative flex flex-col overflow-hidden rounded-[2rem] border border-white/40 bg-white/10 p-2 shadow-[0_8px_40px_-12px_rgb(0_0_0/0.35),inset_0_1px_0_rgb(255_255_255/0.5)] backdrop-blur-md transition-[border-color,box-shadow] duration-500 hover:border-theme-border-h/60 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-[0_8px_40px_-12px_rgb(0_0_0/0.7),inset_0_1px_0_rgb(255_255_255/0.12)] ${
        featured ? "lg:flex-row" : ""
      } ${spanFor(index)}`}
    >
      {/* Spotlight that follows the cursor across the glass */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgb(255 255 255 / 0.22), transparent 60%)",
        }}
      />

      <div
        className={`relative shrink-0 overflow-hidden rounded-[1.5rem] border border-white/15 bg-theme-surface/30 backdrop-blur-[6px] dark:border-white/10 ${
          featured ? "aspect-[16/10] lg:aspect-auto lg:w-[62%]" : "aspect-[16/11]"
        }`}
      >
        <Image
          src={image}
          alt={`${title} screenshot`}
          fill
          sizes={featured ? "(max-width: 1024px) 92vw, 700px" : "(max-width: 1024px) 92vw, 600px"}
          className="object-cover object-top opacity-60 transition duration-500 group-hover:opacity-90 motion-safe:group-hover:scale-105"
        />
        {/* Glass sheen */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent"
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/40 bg-black/30 px-3 py-1 text-xs font-black tabular-nums tracking-widest text-white backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div
        className={`relative z-20 -mt-12 flex flex-1 flex-col gap-4 rounded-[1.5rem] border border-white/40 bg-theme-bg/60 p-5 backdrop-blur-md backdrop-saturate-150 dark:border-white/10 dark:bg-theme-bg/60 sm:mx-3 sm:p-6 ${
          featured ? "lg:-ml-20 lg:mt-0 lg:my-6 lg:mr-4 lg:justify-center" : "mx-1 mb-1"
        }`}
      >
        <h3 className={`font-black leading-tight tracking-tight text-theme-text ${featured ? "text-3xl lg:text-4xl" : "text-2xl"}`}>
          {title}
        </h3>
        <p className="text-sm font-medium leading-relaxed text-theme-subtext sm:text-base">{impact}</p>

        <ul className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/40 bg-white/20 px-3 py-1 text-xs font-bold text-theme-subtext dark:border-white/15 dark:bg-white/5"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
          {liveUrl && (
            <Link
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} live demo`}
              className={`${button} bg-theme-accent text-theme-bg hover:brightness-110`}
            >
              Live <ArrowTopRightOnSquareIcon className="h-4 w-4" />
            </Link>
          )}
          {githubUrl && (
            <Link
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} source code on GitHub`}
              className={`${button} border border-white/50 bg-white/20 text-theme-subtext hover:border-theme-border-h dark:border-white/20 dark:bg-white/5`}
            >
              Code <CodeBracketIcon className="h-4 w-4" />
            </Link>
          )}
          <Link
            href={`/projects/${slug}`}
            aria-label={`Read the ${title} case study`}
            className={`${button} ml-auto text-theme-muted hover:text-theme-text`}
          >
            Case study <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsShowcase({ projects }) {
  const finePointer = useFinePointer();

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {projects.map((project, i) => (
        <Card key={project.slug} project={project} index={i} featured={i === 0} spotlight={finePointer} />
      ))}
    </div>
  );
}
