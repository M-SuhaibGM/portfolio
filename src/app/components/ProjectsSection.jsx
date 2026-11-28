"use client";
import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projectsData } from "./Data";
import RevealText from "./RevealText";

const ProjectsSection = () => {
  const [active, setActive] = useState("All");
  const reduceMotion = useReducedMotion();

  const categories = useMemo(() => {
    const set = new Set(projectsData.map((p) => p.category).filter(Boolean));
    return set.size ? ["All", ...set] : [];
  }, []);

  const projects = useMemo(() => {
    const list = active === "All" ? projectsData : projectsData.filter((p) => p.category === active);
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [active]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="relative py-32 px-6 max-w-7xl mx-auto overflow-hidden">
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

        <motion.p
          className="max-w-2xl mx-auto text-lg text-theme-muted font-medium leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {projectsData.length} full-stack projects, from AI products to real-time apps. Explore innovative solutions I&apos;ve built.
        </motion.p>

        {categories.length > 0 && (
          <motion.div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap justify-center gap-3 pt-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {categories.map((cat) => (
              <motion.button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                aria-pressed={active === cat}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest border-2 transition-all duration-300 relative overflow-hidden group ${
                  active === cat
                    ? "bg-theme-accent text-white border-theme-accent shadow-lg"
                    : "border-theme-border dark:border-slate-700 text-theme-muted hover:border-theme-border-h hover:text-theme-subtext"
                }`}
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-theme-muted to-theme-muted-bg opacity-0 group-hover:opacity-20 transition-opacity"
                  initial={false}
                />
                <span className="relative">{cat}</span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </motion.div>

      <motion.div
        className="flex flex-col"
        initial="hidden"
        whileInView="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
        }}
        viewport={{ once: true, margin: "-100px" }}
      >
        {projects.map((project, index) => (
          <motion.div key={project.title} variants={itemVariants}>
            <ProjectCard project={project} index={index} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default ProjectsSection;
