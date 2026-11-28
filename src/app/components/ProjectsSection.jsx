"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import ProjectsShowcase from "./ProjectsShowcase";
import { projects } from "@/data/projects";
import RevealText from "./RevealText";
import RevealLines from "./RevealLines";
import SectionLabel from "./SectionLabel";

const ProjectsSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative py-32 px-6 max-w-7xl mx-auto overflow-x-clip">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -20, 0], opacity: [0.3, 0.2, 0.3] }}
          transition={reduceMotion ? undefined : { duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-theme-muted/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, 20, 0], opacity: [0.3, 0.2, 0.3] }}
          transition={reduceMotion ? undefined : { duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-theme-muted-bg/25 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        className="mb-20 text-center space-y-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <SectionLabel index="04" title="Projects" />
        <RevealText
          as="h2"
          className="text-5xl md:text-7xl font-black text-theme-text tracking-tighter leading-tight"
        >
          Case{" "}
          <motion.span
            className="inline-block bg-gradient-to-r from-theme-accent via-theme-muted to-theme-accent bg-clip-text text-transparent"
            animate={reduceMotion ? undefined : { backgroundPosition: ["0%", "100%", "0%"] }}
            transition={reduceMotion ? undefined : { duration: 8, repeat: Infinity }}
            style={{ backgroundSize: "200% 100%" }}
          >
            Studies
          </motion.span>
        </RevealText>

        <RevealLines className="max-w-2xl mx-auto text-lg text-theme-muted font-medium leading-relaxed">
          {projects.length} full-stack projects, from AI products to real-time apps. Explore innovative solutions I&apos;ve built.
        </RevealLines>
      </motion.div>

      <ProjectsShowcase projects={projects} />
    </div>
  );
};

export default ProjectsSection;
