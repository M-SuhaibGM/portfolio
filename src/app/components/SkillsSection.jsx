"use client";
import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ease, viewport, fadeUp, fadeInLeft, stagger } from "./motion";
import useShow3D from "./useShow3D";
import RevealText from "./RevealText";

const SKILLS_DATA = [
    {
        category: "Frontend & UI",
        skills: [
            { name: "React / Next.js", level: 92 },
            { name: "TypeScript", level: 88 },
            { name: "Tailwind CSS", level: 90 },
            { name: "ShadCN UI", level: 85 },
            { name: "Framer Motion", level: 85 },
            { name: "React Query", level: 80 },
        ],
    },
    {
        category: "Backend & API Development",
        skills: [
            { name: "Node.js / Express", level: 85 },
            { name: "Nest.js", level: 85 },
            { name: "Next.js API Routes", level: 90 },
            { name: "Prisma ORM", level: 82 },
            { name: "RESTful APIs", level: 88 },
        ],
    },
    {
        category: "Database & Storage",
        skills: [
            { name: "MongoDB Atlas", level: 85 },
            { name: "MySQL", level: 80 },
            { name: "PostgreSQL", level: 78 },
            { name: "Amazon RDS", level: 75 },
            { name: "Supabase", level: 70 },
        ],
    },
    {
        category: "Cloud & DevOps",
        skills: [
            { name: "Amazon Web Services", level: 82 },
            { name: "CI/CD", level: 80 },
            { name: "Docker", level: 78 },
            { name: "Vercel", level: 90 },
        ],
    },
    {
        category: "AI & Real-time Features",
        skills: [
            { name: "Stability AI API", level: 80 },
            { name: "Vapi AI", level: 85 },
            { name: "Inngest", level: 82 },
            { name: "UploadThing", level: 90 },
            { name: "Socket.io", level: 85 },
        ],
    },
    {
        category: "Tools & Workflow",
        skills: [
            { name: "Git / GitHub", level: 88 },
            { name: "Postman", level: 85 },
            { name: "React Hook Form", level: 85 },
            { name: "Zod Validation", level: 82 },
            { name: "Redux Toolkit", level: 80 },
        ],
    },
];

// Client-only; the three.js chunk is only fetched when the sphere is rendered.
const SkillSphere = dynamic(() => import("./SkillSphere"), { ssr: false });

const ALL_SKILL_NAMES = SKILLS_DATA.flatMap((group) => group.skills.map((s) => s.name));

// Category card: fades up like fadeUp, then staggers its own chips (fadeInLeft).
const cardVariants = {
    initial: fadeUp.initial,
    whileInView: {
        ...fadeUp.whileInView,
        transition: { duration: 0.6, ease, staggerChildren: 0.04, delayChildren: 0.15 },
    },
};

const SkillsSection = () => {
    // Sphere is desktop-only (lg+), and skipped for reduced-motion users.
    const showSphere = useShow3D(1024);

    return (
        <div className="py-24 px-4 bg-theme-surface rounded-3xl">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <RevealText
                        as="h2"
                        className="text-5xl md:text-6xl font-black text-theme-text tracking-tighter mb-4"
                    >
                        TECHNICAL <span className="text-theme-muted italic">ARSENAL</span>
                    </RevealText>
                    <p className="text-theme-muted max-w-2xl mx-auto text-base">
                        The languages, frameworks and tools I build with, grouped by what they do.
                    </p>
                </div>

                <div
                    className={
                        showSphere
                            ? "grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 items-start"
                            : ""
                    }
                >
                    {showSphere && (
                        <div className="sticky top-28">
                            <SkillSphere words={ALL_SKILL_NAMES} />
                        </div>
                    )}

                    {/* Category cards */}
                    <motion.div
                        variants={stagger(0.1)}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewport}
                        className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${showSphere ? "" : "lg:grid-cols-3"}`}
                    >
                        {SKILLS_DATA.map((group) => (
                            <motion.div
                                key={group.category}
                                variants={cardVariants}
                                className="p-6 rounded-[2rem] bg-theme-bg dark:bg-white/5 border border-theme-border dark:border-white/10 hover:border-theme-border-h transition-all duration-500 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
                            >
                                <h3 className="text-xl font-black text-theme-subtext dark:text-theme-text mb-5 flex items-center gap-2">
                                    <span className="w-6 h-px bg-theme-muted" />
                                    {group.category}
                                </h3>

                                <div className="flex flex-wrap gap-2">
                                    {group.skills.map((skill) => (
                                        <motion.span
                                            key={skill.name}
                                            variants={fadeInLeft}
                                            className="px-3 py-1.5 rounded-xl bg-theme-muted-bg/30 dark:bg-white/5 border border-theme-border dark:border-white/10 text-theme-subtext text-xs font-bold hover:border-theme-border-h hover:text-theme-text transition-colors cursor-default"
                                        >
                                            {skill.name}
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default SkillsSection;
