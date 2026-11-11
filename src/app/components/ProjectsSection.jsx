"use client";
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projectsData } from "./Data";

const ProjectsSection = () => {
  const [active, setActive] = useState("All");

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
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="projects" className="relative py-32 px-6 max-w-7xl mx-auto overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.2, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            opacity: [0.3, 0.2, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        className="mb-20 text-center space-y-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Animated title */}
        <motion.h2
          className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter leading-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Case{" "}
          <motion.span
            className="inline-block bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 bg-clip-text text-transparent"
            animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
            transition={{ duration: 8, repeat: Infinity }}
            style={{
              backgroundSize: "200% 100%",
            }}
          >
            Studies
          </motion.span>
        </motion.h2>

        <motion.p
          className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {projectsData.length} full-stack projects, from AI products to real-time apps. Explore innovative solutions I've built.
        </motion.p>

        {/* Filter buttons with enhanced animations */}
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
                    ? "bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/50"
                    : "border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-blue-500 dark:hover:border-blue-400"
                }`}
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-10 transition-opacity"
                  initial={false}
                />
                <span className="relative">{cat}</span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </motion.div>

      {/* Project cards grid */}
      <motion.div
        className="flex flex-col"
        initial="hidden"
        whileInView="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.15,
              delayChildren: 0.2,
            },
          },
        }}
        viewport={{ once: true, margin: "-100px" }}
      >
        {projects.map((project, index) => (
          <motion.div key={project.title} variants={itemVariants}>
            <ProjectCard project={project} index={index} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default ProjectsSection;