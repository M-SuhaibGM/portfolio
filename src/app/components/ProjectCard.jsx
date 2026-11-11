"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import GithubIcon from "../../../public/github-icon.svg";
import {
  ArrowTopRightOnSquareIcon,
  CheckBadgeIcon,
  TrophyIcon,
  CommandLineIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";

const TECH_PREVIEW_COUNT = 8;

// "Real-time Multiplayer: Create a room..." -> { label, text }
const splitLabel = (str) => {
  const match = str.match(/^([^:]{2,40}):\s+(.+)$/);
  return match ? { label: match[1], text: match[2] } : { label: null, text: str };
};

const ProjectCard = ({ project, index }) => {
  const {
    title,
    description,
    role,
    image,
    gitUrl,
    previewUrl,
    tech = [],
    features = [],
    achievements = [],
    challenges = [],
  } = project;

  const reduceMotion = useReducedMotion();
  const isEven = index % 2 === 0;
  const hasLive = Boolean(previewUrl) && previewUrl !== "/";
  const hasRepo = Boolean(gitUrl);

  // Only show tabs that actually have content
  const tabs = [
    { id: "features", label: "Features", items: features, Icon: CheckBadgeIcon, color: "emerald" },
    { id: "impact", label: "Impact & Learning", items: achievements, Icon: TrophyIcon, color: "amber" },
    { id: "challenges", label: "Challenges", items: challenges, Icon: WrenchScrewdriverIcon, color: "rose" },
  ].filter((t) => t.items.length > 0);

  const [activeTab, setActiveTab] = useState(tabs[0]?.id);
  const [showAllTech, setShowAllTech] = useState(false);

  const current = tabs.find((t) => t.id === activeTab) ?? tabs[0];
  const visibleTech = showAllTech ? tech : tech.slice(0, TECH_PREVIEW_COUNT);
  const hiddenCount = tech.length - TECH_PREVIEW_COUNT;

  const colorClasses = {
    emerald: {
      active: "bg-emerald-500 text-white border-emerald-500",
      icon: "bg-emerald-500/10 border-emerald-500/20 text-emerald-500",
    },
    amber: {
      active: "bg-amber-500 text-white border-amber-500",
      icon: "bg-amber-500/10 border-amber-500/20 text-amber-500",
    },
    rose: {
      active: "bg-rose-500 text-white border-rose-500",
      icon: "bg-rose-500/10 border-rose-500/20 text-rose-500",
    },
  };

  const Thumbnail = (
    <motion.div
      whileHover={reduceMotion ? undefined : { scale: 1.05 }}
      className="relative group rounded-[2rem] overflow-hidden bg-slate-900 shadow-2xl"
    >
      {/* Animated border glow */}
      <motion.div
        className="absolute inset-0 rounded-[2rem] border-2 border-transparent bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-pink-500/50 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur"
        animate={{
          backgroundPosition: ["0%", "100%", "0%"],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <div className="relative border-2 border-white/10 rounded-[2rem] overflow-hidden">
        <Image
          src={image}
          alt={`${title} screenshot`}
          width={1200}
          height={800}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="w-full h-auto aspect-video object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Gradient overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          initial={{ opacity: 0.4 }}
          whileHover={{ opacity: 0.2 }}
          transition={{ duration: 0.3 }}
        />

        {/* Light effect on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={{ x: -100, y: -100 }}
          whileHover={{ x: 0, y: 0 }}
          transition={{ duration: 0.5 }}
        />

        {hasLive && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
            initial={{ scale: 0.8 }}
            whileHover={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.span
              className="bg-white text-black px-8 py-4 rounded-full font-black text-sm shadow-2xl backdrop-blur-sm"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              VIEW LIVE
            </motion.span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );

  return (
    <article className="relative mb-32 lg:mb-48" aria-labelledby={`project-${project.id}-title`}>
      {/* TOP SECTION: Image + Title (Split 50/50) */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
        className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-10 lg:gap-24 items-start`}
      >
        {/* STICKY THUMBNAIL */}
        <div className="w-full md:w-1/2">
          {hasLive ? (
            <Link
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} live`}
              className="block rounded-[2rem] focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50"
            >
              {Thumbnail}
            </Link>
          ) : (
            Thumbnail
          )}
        </div>

        {/* RIGHT SIDE: Title, Description, Tech Stack */}
        <div className="w-full md:w-1/2 py-4">
          <div className="space-y-8">
            {/* Role + links */}
            <motion.div
              className="flex flex-wrap items-center justify-between gap-4"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <motion.span
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)" }}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] border border-blue-500/40 backdrop-blur-sm transition-all"
              >
                {role}
              </motion.span>
              <motion.div
                className="flex gap-4"
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                {hasRepo && (
                  <motion.div whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.9 }}>
                    <Link
                      href={gitUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${title} source code on GitHub`}
                      className="hover:text-blue-500 transition-all opacity-70 hover:opacity-100"
                    >
                      <Image src={GithubIcon} alt="" width={24} height={24} className="invert dark:invert-0" />
                    </Link>
                  </motion.div>
                )}
                {hasLive && (
                  <motion.div whileHover={{ scale: 1.2, x: 3 }} whileTap={{ scale: 0.9 }}>
                    <Link
                      href={previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${title} live demo`}
                      className="text-blue-500 hover:text-blue-400 transition-all"
                    >
                      <ArrowTopRightOnSquareIcon className="w-6 h-6" />
                    </Link>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>

            {/* Title + description */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3
                id={`project-${project.id}-title`}
                className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tighter leading-tight"
              >
                {title}
              </h3>
              <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                {description}
              </p>
            </motion.div>

            {/* Tech stack */}
            <motion.div
              className="space-y-4 pt-2"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 text-blue-500">
                <CommandLineIcon className="w-5 h-5" />
                <p className="text-xs font-black uppercase tracking-widest">Core Stack</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {visibleTech.map((item, idx) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 bg-gradient-to-br from-slate-100 to-slate-50 dark:from-white/10 dark:to-white/5 border border-slate-300 dark:border-white/20 rounded-lg text-sm text-slate-700 dark:text-slate-300 font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all cursor-default"
                  >
                    {item}
                  </motion.li>
                ))}
                {hiddenCount > 0 && (
                  <motion.li
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: visibleTech.length * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => setShowAllTech((v) => !v)}
                      aria-expanded={showAllTech}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 rounded-lg text-sm font-bold text-blue-500 border-2 border-blue-500/40 hover:bg-blue-500/10 hover:border-blue-500/70 transition-all"
                    >
                      {showAllTech ? "Show less" : `+${hiddenCount} more`}
                    </motion.button>
                  </motion.li>
                )}
              </ul>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* BOTTOM SECTION: Tabbed Details (Full Width) */}
      {current && (
        <motion.div
          className="w-full mt-16 pt-8 border-t border-slate-200 dark:border-white/10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {/* Tab buttons */}
          <div role="tablist" aria-label={`${title} details`} className="flex flex-wrap gap-3 mb-8">
            {tabs.map((t) => (
              <motion.button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={t.id === current.id}
                onClick={() => setActiveTab(t.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                animate={{
                  boxShadow:
                    t.id === current.id
                      ? `0 10px 30px -5px rgba(${t.color === "emerald" ? "16, 185, 129" : t.color === "amber" ? "217, 119, 6" : "244, 63, 94"
                      }, 0.4)`
                      : "0 0 0 rgba(0, 0, 0, 0)",
                }}
                className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest border-2 transition-all duration-300 relative overflow-hidden group ${t.id === current.id
                    ? colorClasses[t.color].active
                    : "border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-current"
                  }`}
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10"
                  initial={false}
                />
                <span className="relative flex items-center gap-2">
                  {t.label}
                  <motion.span
                    className="bg-white/30 px-2 rounded-full text-[10px]"
                    initial={false}
                    animate={{ scale: t.id === current.id ? 1 : 0.8 }}
                  >
                    {t.items.length}
                  </motion.span>
                </span>
              </motion.button>
            ))}
          </div>

          {/* Tab content - Grid filling the full width */}
          <motion.ul
            role="tabpanel"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {current.items.map((entry, idx) => {
              const { label, text } = splitLabel(entry);
              return (
                <motion.li
                  key={entry}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="flex items-start gap-4 text-slate-600 dark:text-slate-400"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`mt-1 p-2 rounded-lg border-2 flex-shrink-0 ${colorClasses[current.color].icon}`}
                  >
                    <current.Icon className="w-5 h-5" />
                  </motion.div>
                  <span className="text-base font-medium leading-relaxed pt-0.5">
                    {label && (
                      <strong className="text-slate-900 dark:text-white font-black block mb-1">{label}</strong>
                    )}
                    {text}
                  </span>
                </motion.li>
              );
            })}
          </motion.ul>
        </motion.div>
      )}
    </article>
  );
};

export default ProjectCard;