"use client";
import React from "react";
import { motion } from "framer-motion";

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

const ADDITIONAL_SKILLS = [];

const SkillsSection = () => {
    return (
        <section id="skills" className="py-24 px-4 bg-theme-surface rounded-3xl">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-black text-theme-text tracking-tighter mb-4"
                    >
                        TECHNICAL <span className="text-theme-muted italic">ARSENAL</span>
                    </motion.h2>
                    <p className="text-theme-muted max-w-2xl mx-auto text-base">
                        Categorized proficiency in modern web architecture and cloud solutions.
                    </p>
                </div>

                {/* Main 3-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SKILLS_DATA.map((group, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-6 rounded-[2rem] bg-theme-bg dark:bg-white/5 border border-theme-border dark:border-white/10 hover:border-theme-border-h transition-all duration-500 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
                        >
                            <h3 className="text-xl font-black text-theme-subtext dark:text-theme-text mb-6 flex items-center gap-2">
                                <span className="w-6 h-px bg-theme-muted" />
                                {group.category}
                            </h3>

                            <div className="space-y-6">
                                {group.skills.map((skill, sIdx) => (
                                    <div key={sIdx} className="space-y-2">
                                        <div className="flex justify-between items-end">
                                            <span className="text-theme-subtext text-[10px] font-black uppercase tracking-[0.15em]">
                                                {skill.name}
                                            </span>
                                            <span className="text-theme-muted font-mono text-[10px]">
                                                {skill.level}%
                                            </span>
                                        </div>

                                        <div className="h-1.5 w-full bg-theme-muted-bg/50 dark:bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                transition={{ duration: 1.5, ease: "easeOut" }}
                                                className="h-full bg-gradient-to-r from-theme-accent to-theme-muted rounded-full relative"
                                            >
                                                <div className="absolute right-0 top-0 h-full w-4 bg-white/20 blur-sm" />
                                            </motion.div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* ADDITIONAL SKILLS */}
                {ADDITIONAL_SKILLS.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="mt-24 text-center"
                    >
                        <div className="inline-block mb-10">
                            <h4 className="text-theme-subtext dark:text-theme-text font-black text-2xl uppercase tracking-[0.3em]">
                                Additional <span className="text-theme-muted">Toolkit</span>
                            </h4>
                            <div className="h-1 w-1/3 bg-theme-muted mx-auto mt-2 rounded-full" />
                        </div>

                        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                            {ADDITIONAL_SKILLS.map((skill, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.05 }}
                                    whileHover={{ scale: 1.1 }}
                                    className="px-5 py-2.5 rounded-2xl bg-theme-muted-bg/30 dark:bg-white/5 border border-theme-border dark:border-white/10 text-theme-subtext text-xs font-black uppercase tracking-widest hover:border-theme-border-h hover:text-theme-text transition-all cursor-default"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default SkillsSection;
