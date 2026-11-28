"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import TabButton from "./TabButton";
import TechTicker from "./TechTicker";
import RevealText from "./RevealText";
import RevealLines from "./RevealLines";
import SectionLabel from "./SectionLabel";
import MotionButton from "./MotionButton";
import SceneMount from "@/lib/SceneMount";
import useShow3D from "./useShow3D";
import dynamic from "next/dynamic";
import {
  AcademicCapIcon,
  MapPinIcon,
  SparklesIcon,
  BriefcaseIcon
} from "@heroicons/react/24/outline";

// Client-only; the three.js chunk is only fetched when the card is near the viewport.
const AboutCrystal = dynamic(() => import("./AboutCrystal"), { ssr: false });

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
            <p className="text-[11px] font-mono mt-2 uppercase tracking-tighter text-theme-muted">{edu.year}</p>
          </div>
        ))}
      </motion.div>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("education");
  const [isPending, startTransition] = useTransition();
  // False on SSR, without WebGL and for reduced-motion users: they keep the photo.
  const show3D = useShow3D(0);

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <div className="py-20 text-theme-text">
      <div className="md:grid md:grid-cols-2 gap-12 items-start xl:gap-24">

        {/* LEFT SIDE: Identity & Status */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            className="relative rounded-3xl overflow-hidden border border-theme-border dark:border-white/10 h-[450px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] group bg-[#05060a]"
          >
            {/* The photo is the fallback until (or instead of) the 3D scene. */}
            <Image
              src="/images/bg.jpg"
              alt="Work Setup"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {show3D && (
              <>
                <SceneMount margin="25%" className="absolute inset-0" aria-hidden="true">
                  <AboutCrystal text="ZI" />
                </SceneMount>
                <MotionButton className="absolute right-4 top-4 z-10" />
              </>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-theme-text/80 via-black/20 to-transparent" />

            <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white">
              <div className="p-3 bg-theme-accent rounded-xl shadow-lg">
                <MapPinIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] opacity-70 uppercase font-black tracking-widest">Current Location</p>
                <span className="text-base font-bold">Islamabad, Pakistan</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-5 rounded-3xl bg-theme-surface/60 backdrop-blur-md dark:bg-white/5 border border-theme-border dark:border-white/10 shadow-sm hover:border-theme-border-h transition-all group hover-warm-lift">
              <SparklesIcon className="w-6 h-6 text-theme-muted mb-3 group-hover:rotate-12 transition-transform" />
              <p className="text-[11px] font-black uppercase text-theme-muted mb-1">Currently Learning</p>
              <p className="text-sm font-bold leading-tight text-theme-subtext dark:text-theme-text">React Native</p>
            </div>
            <div className="p-5 rounded-3xl bg-theme-surface/60 backdrop-blur-md dark:bg-white/5 border border-theme-border dark:border-white/10 shadow-sm hover:border-theme-border-h transition-all group hover-warm-lift">
              <BriefcaseIcon className="w-6 h-6 text-theme-subtext mb-3 group-hover:scale-110 transition-transform" />
              <p className="text-[11px] font-black uppercase text-theme-muted mb-1">Status</p>
              <p className="text-sm font-bold leading-tight text-theme-subtext dark:text-theme-text">Open for Web Development Roles</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Narrative & Education */}
        <div className="mt-8 md:mt-0 flex flex-col h-full">
          <div className="mb-8">
            <SectionLabel index="01" title="About" className="mb-4" />
            <RevealText as="h2" className="text-5xl font-black mb-6 tracking-tighter text-theme-text">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-theme-accent to-theme-muted">Me</span>
            </RevealText>
            <RevealLines className="text-lg lg:text-xl text-theme-muted leading-relaxed">
              Full-Stack Developer with hands-on experience building and deploying 6
              production applications. Skilled in Next.js, TypeScript, Docker, and CI/CD
              pipelines.{" "}
              <span className="text-theme-subtext font-bold">Bachelor&apos;s in Computer Science</span> at the University of Okara.
            </RevealLines>
            <RevealLines className="mt-4 text-base text-theme-muted leading-relaxed">
              I thrive in the intersection of logic and creativity, building tools that are as powerful under the hood as they are beautiful to the user.
            </RevealLines>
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

      {/* BACKGROUND TECH MARQUEE (scroll-velocity reactive) */}
      <TechTicker />
    </div>
  );
};

export default AboutSection;
