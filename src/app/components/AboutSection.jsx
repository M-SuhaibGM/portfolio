"use client";
import React, { useTransition, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TabButton from "./TabButton";
import {
  AcademicCapIcon,
  MapPinIcon,
  SparklesIcon,
  BriefcaseIcon
} from "@heroicons/react/24/outline";

const TAB_DATA = [
  {
    title: "Education",
    id: "education",
    content: (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="space-y-6"
      >
        {[
          {
            degree: "BS Computer Science",
            school: "University of Okara",
            year: "2022 - 2026",
            desc: "Focusing on Software Engineering and Modern Web Tech."
          },
          {
            degree: "ICS (Physics)",
            school: "Concordia College Ellah Abad",
            year: "2020 - 2022",
            desc: "Intermediate in Computer Science."
          },
          {
            degree: "Matriculation",
            school: "Govt. Higher Secondary School Kangan Pur",
            year: "2018 - 2020",
            desc: "Science Stream with Computer Science focus."
          },
        ].map((edu, idx) => (
          <div key={idx} className="relative pl-6 border-l-2 border-theme-border py-1">
            <div className="absolute w-3 h-3 bg-theme-accent rounded-full -left-[7.5px] top-2 shadow-[0_0_12px_rgba(0,0,0,0.2)]" />
            <h4 className="font-bold text-theme-text leading-tight">{edu.degree}</h4>
            <p className="text-sm font-medium text-theme-muted">{edu.school}</p>
            <p className="text-xs text-theme-muted mt-1 italic">{edu.desc}</p>
            <p className="text-[10px] font-mono mt-2 uppercase tracking-tighter text-theme-muted">{edu.year}</p>
          </div>
        ))}
      </motion.div>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("education");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="py-20 text-theme-text" id="about">
      <div className="md:grid md:grid-cols-2 gap-12 items-start xl:gap-24">

        {/* LEFT SIDE: Identity & Status */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative rounded-3xl overflow-hidden border border-theme-border dark:border-white/10 h-[450px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] group"
          >
            <img
              src="/images/bg.jpg"
              alt="Work Setup"
              className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-theme-text/80 via-black/20 to-transparent" />

            <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white">
              <div className="p-3 bg-theme-accent rounded-xl shadow-lg">
                <MapPinIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] opacity-70 uppercase font-black tracking-widest">Current Location</p>
                <span className="text-base font-bold">Lahore, Punjab, Pakistan</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-5 rounded-3xl bg-theme-bg dark:bg-white/5 border border-theme-border dark:border-white/10 shadow-sm hover:border-theme-border-h transition-all group hover-warm-lift">
              <SparklesIcon className="w-6 h-6 text-theme-muted mb-3 group-hover:rotate-12 transition-transform" />
              <p className="text-[10px] font-black uppercase text-theme-muted mb-1">Currently Learning</p>
              <p className="text-sm font-bold leading-tight text-theme-subtext dark:text-theme-text">React Native</p>
            </div>
            <div className="p-5 rounded-3xl bg-theme-bg dark:bg-white/5 border border-theme-border dark:border-white/10 shadow-sm hover:border-theme-border-h transition-all group hover-warm-lift">
              <BriefcaseIcon className="w-6 h-6 text-theme-subtext mb-3 group-hover:scale-110 transition-transform" />
              <p className="text-[10px] font-black uppercase text-theme-muted mb-1">Status</p>
              <p className="text-sm font-bold leading-tight text-theme-subtext dark:text-theme-text">Open for Web Development Roles</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Narrative & Education */}
        <div className="mt-8 md:mt-0 flex flex-col h-full">
          <div className="mb-8">
            <h2 className="text-5xl font-black mb-6 tracking-tighter text-theme-text">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-theme-accent to-theme-muted">Me</span>
            </h2>
            <p className="text-lg lg:text-xl text-theme-muted leading-relaxed">
              Full-Stack Developer with hands-on experience building and deploying 6
              production applications. Skilled in Next.js, TypeScript, Docker, and CI/CD
              pipelines.{" "}
              <span className="text-theme-subtext font-bold">Bachelor&apos;s in Computer Science</span> at the University of Okara.
            </p>
            <p className="mt-4 text-base text-theme-muted leading-relaxed">
              I thrive in the intersection of logic and creativity, building tools that are as powerful under the hood as they are beautiful to the user.
            </p>
          </div>

          {/* Tab Selection */}
          <div className="flex flex-row gap-8 mb-8 border-b border-theme-border dark:border-white/10">
            {TAB_DATA.map((t) => (
              <TabButton
                key={t.id}
                selectTab={() => handleTabChange(t.id)}
                active={tab === t.id}
              >
                {t.title}
              </TabButton>
            ))}
          </div>

          {/* Content Area */}
          <div className="min-h-[300px]">
            <AnimatePresence mode="wait">
              {TAB_DATA.find((t) => t.id === tab)?.content}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* BACKGROUND TECH MARQUEE */}
      <div className="mt-32 overflow-hidden relative opacity-20 dark:opacity-40 pointer-events-none">
        <motion.div
          animate={{ x: [0, -1200] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-16 whitespace-nowrap select-none"
        >
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-16 items-center">
              {["NEXT.JS", "REACT", "AWS", "PRISMA", "MONGODB", "TYPESCRIPT", "TAILWIND", "NODE.JS"].map((tech) => (
                <span
                  key={tech}
                  className="text-6xl md:text-8xl font-black text-transparent border-b-4 border-theme-border px-2 italic text-theme-subtext"
                  style={{ WebkitTextStroke: `1px rgb(var(--theme-muted))` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
