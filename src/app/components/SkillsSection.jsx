"use client";
import React from "react";
import ScrollLetters from "./ScrollLetters";
import SectionLabel from "./SectionLabel";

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

const ALL_SKILL_NAMES = SKILLS_DATA.flatMap((group) => group.skills.map((s) => s.name));

const SkillsSection = () => (
    <div className="bg-theme-surface/60 backdrop-blur-md rounded-3xl">
        <ScrollLetters
            text="NEXT.JS · TYPESCRIPT · REACT · NODE.JS"
            chips={ALL_SKILL_NAMES}
            label={<SectionLabel index="02" title="Skills" />}
        />
    </div>
);

export default SkillsSection;
