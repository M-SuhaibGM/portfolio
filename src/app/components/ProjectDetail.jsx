"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  CheckBadgeIcon,
  CommandLineIcon,
  TrophyIcon,
  WrenchScrewdriverIcon,
  LightBulbIcon,
} from "@heroicons/react/24/outline";
import GithubIcon from "../../../public/github-icon.svg";
import RevealText from "./RevealText";
import Magnetic from "./Magnetic";
import splitLabel from "./splitLabel";
import { ease, fadeUp, stagger, viewport } from "./motion";

const panel = "rounded-3xl border border-theme-border bg-theme-surface/60 backdrop-blur-md p-8 md:p-12";
const iconBox = "mt-1 p-2 rounded-lg border-2 flex-shrink-0 bg-theme-accent/10 border-theme-accent/20 text-theme-accent";

function useReveal() {
  const reduce = useReducedMotion();
  return reduce
    ? {}
    : {
        variants: fadeUp,
        initial: "initial",
        whileInView: "whileInView",
        viewport,
        transition: { duration: 0.6, ease },
      };
}

const Eyebrow = ({ icon: Icon, children }) => (
  <div className="flex items-center gap-2 text-theme-subtext">
    <Icon className="w-5 h-5" />
    <p className="text-xs font-black uppercase tracking-widest">{children}</p>
  </div>
);

const Section = ({ icon, eyebrow, title, children }) => {
  const reveal = useReveal();
  return (
    <section className={panel} aria-label={eyebrow}>
      <div className="mb-8 space-y-3">
        <Eyebrow icon={icon}>{eyebrow}</Eyebrow>
        <RevealText as="h2" className="text-3xl md:text-5xl font-black text-theme-text tracking-tighter leading-tight">
          {title}
        </RevealText>
      </div>
      <motion.div {...reveal}>{children}</motion.div>
    </section>
  );
};

const LinkButtons = ({ project }) => {
  const { title, gitUrl, previewUrl } = project;
  const hasLive = Boolean(previewUrl) && previewUrl !== "/";
  const hasRepo = Boolean(gitUrl);
  if (!hasLive && !hasRepo) return null;

  return (
    <div className="flex flex-wrap gap-4">
      {hasLive && (
        <Magnetic>
          <Link
            href={previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} live demo`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-theme-accent text-theme-bg text-xs font-black uppercase tracking-widest shadow-lg hover:shadow-xl transition-shadow focus:outline-none focus-visible:ring-4 focus-visible:ring-theme-border-h/50"
          >
            Live demo
            <ArrowTopRightOnSquareIcon className="w-4 h-4" />
          </Link>
        </Magnetic>
      )}
      {hasRepo && (
        <Magnetic>
          <Link
            href={gitUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} source code on GitHub`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-theme-border text-theme-subtext hover:border-theme-border-h hover:text-theme-text text-xs font-black uppercase tracking-widest transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-theme-border-h/50"
          >
            <Image src={GithubIcon} alt="" width={16} height={16} className="dark:invert-0 invert opacity-70" />
            GitHub
          </Link>
        </Magnetic>
      )}
    </div>
  );
};

const ProjectDetail = ({ project, next }) => {
  const reveal = useReveal();
  const {
    title,
    description,
    role,
    image,
    problem,
    tech = [],
    features = [],
    achievements = [],
    challenges = [],
  } = project;

  return (
    <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-24">
      {/* decorative glows, same recipe as the other sections */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-theme-muted/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-theme-muted-bg/25 rounded-full blur-3xl" />
      </div>

      <motion.div {...reveal}>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-theme-muted hover:text-theme-text transition-colors"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          All projects
        </Link>
      </motion.div>

      {/* Header */}
      <header className="mt-10 space-y-6">
        <motion.span
          {...reveal}
          className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-theme-muted-bg/40 to-theme-muted/20 text-theme-subtext text-[11px] font-black uppercase tracking-[0.2em] border border-theme-border-h/40"
        >
          {role}
        </motion.span>
        <RevealText as="h1" className="text-4xl md:text-6xl lg:text-7xl font-black text-theme-text tracking-tighter leading-[1.05]">
          {title}
        </RevealText>
        <motion.p {...reveal} className="max-w-3xl text-lg md:text-xl text-theme-muted font-medium leading-relaxed">
          {description}
        </motion.p>
        <motion.div {...reveal}>
          <LinkButtons project={project} />
        </motion.div>
      </header>

      {/* Hero image */}
      <motion.div
        {...reveal}
        className="relative mt-14 rounded-[2rem] overflow-hidden border-2 border-theme-border bg-theme-surface shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
      >
        <Image
          src={image}
          alt={`${title} screenshot`}
          width={1600}
          height={900}
          priority
          sizes="(min-width: 1152px) 1104px, 100vw"
          className="w-full h-auto aspect-video object-cover"
        />
      </motion.div>

      <div className="mt-16 space-y-10">
        {problem && (
          <Section icon={LightBulbIcon} eyebrow="The problem" title="What this solves">
            <p className="max-w-3xl text-lg md:text-xl text-theme-muted font-medium leading-relaxed">{problem}</p>
          </Section>
        )}

        {tech.length > 0 && (
          <Section icon={CommandLineIcon} eyebrow="Architecture & tech" title="Built with">
            <motion.ul
              className="flex flex-wrap gap-3"
              variants={stagger(0.04)}
              initial="initial"
              whileInView="whileInView"
              viewport={viewport}
            >
              {tech.map((item) => (
                <motion.li
                  key={item}
                  variants={fadeUp}
                  className="px-4 py-2 bg-theme-bg border border-theme-border rounded-lg text-sm text-theme-subtext font-bold hover:border-theme-border-h transition-colors cursor-default"
                >
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </Section>
        )}

        {features.length > 0 && (
          <Section icon={CheckBadgeIcon} eyebrow="Features" title="What it does">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
              {features.map((entry) => {
                const { label, text } = splitLabel(entry);
                return (
                  <li key={entry} className="flex items-start gap-4 text-theme-muted">
                    <div className={iconBox}>
                      <CheckBadgeIcon className="w-5 h-5" />
                    </div>
                    <span className="text-base font-medium leading-relaxed pt-0.5">
                      {label && <strong className="text-theme-text font-black block mb-1">{label}</strong>}
                      {text}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Section>
        )}

        {challenges.length > 0 && (
          <Section icon={WrenchScrewdriverIcon} eyebrow="Challenges" title="Problems I hit, and how I solved them">
            <ul className="space-y-6">
              {challenges.map((c, i) => {
                const challenge = typeof c === "string" ? c : c.challenge;
                const solution = typeof c === "string" ? null : c.solution;
                return (
                  <li
                    key={challenge}
                    className="grid gap-4 md:grid-cols-[1fr_1.4fr] md:gap-10 rounded-2xl border border-theme-border bg-theme-bg/60 p-6"
                  >
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-[0.2em] text-theme-muted mb-2">
                        Challenge {String(i + 1).padStart(2, "0")}
                      </p>
                      <p className="text-lg font-black text-theme-text tracking-tight leading-snug">{challenge}</p>
                    </div>
                    {solution && (
                      <div>
                        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-theme-accent mb-2">
                          How I solved it
                        </p>
                        <p className="text-base font-medium text-theme-muted leading-relaxed">{solution}</p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Section>
        )}

        {achievements.length > 0 && (
          <Section icon={TrophyIcon} eyebrow="Results" title="Impact & learning">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
              {achievements.map((entry) => (
                <li key={entry} className="flex items-start gap-4 text-theme-muted">
                  <div className={iconBox}>
                    <TrophyIcon className="w-5 h-5" />
                  </div>
                  <span className="text-base font-medium leading-relaxed pt-0.5">{entry}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>

      {/* Bottom: links + next project */}
      <motion.div {...reveal} className="mt-16 flex flex-col items-start gap-6 border-t border-theme-border pt-10">
        <p className="text-xs font-black uppercase tracking-widest text-theme-muted">See it for yourself</p>
        <LinkButtons project={project} />
      </motion.div>

      {next && (
        <motion.div {...reveal} className="mt-16">
          <Link
            href={`/projects/${next.slug}`}
            aria-label={`Next project: ${next.title}`}
            className="group block rounded-3xl border border-theme-border bg-theme-surface p-6 md:p-8 hover:border-theme-border-h transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-theme-border-h/50"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
              <div className="relative w-full md:w-72 shrink-0 rounded-2xl overflow-hidden border border-theme-border">
                <Image
                  src={next.image}
                  alt=""
                  width={600}
                  height={338}
                  sizes="(min-width: 768px) 288px, 100vw"
                  className="w-full h-auto aspect-video object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 space-y-3">
                <p className="text-xs font-black uppercase tracking-widest text-theme-muted">Next project</p>
                <p className="text-2xl md:text-4xl font-black text-theme-text tracking-tighter leading-tight">
                  {next.title}
                </p>
              </div>
              <ArrowRightIcon className="w-8 h-8 text-theme-accent transition-transform group-hover:translate-x-2 hidden md:block" />
            </div>
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default ProjectDetail;
