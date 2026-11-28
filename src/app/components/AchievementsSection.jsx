"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Rocket,
  Globe2,
  Sparkles,
  Award,
  TrendingUp,
  Zap,
  ArrowUpRight
} from "lucide-react";

const achievements = [
  {
    id: 1,
    icon: Rocket,
    title: "Shipped 6+ Full-Stack SaaS Products",
    description:
      "End-to-end development of AI-powered systems, payment integrations, and analytics dashboards across personal and freelance projects.",
    stat: "+6 Applications",
    tag: "Product",
    color: "from-theme-accent to-theme-muted",
    bgColor: "bg-theme-muted-bg/30 dark:bg-theme-muted/10",
    borderColor: "border-theme-border dark:border-theme-border-h/20",
    metric: "",
    impact: "Revenue Growth",
  },
  {
    id: 2,
    icon: Globe2,
    title: "International Freelance Delivery",
    description:
      "Built a comprehensive car rental management system for an Australian client — full booking flow, admin dashboard, and payment processing.",
    stat: "2.5 Month Delivery",
    tag: "Client · Australia",
    color: "from-theme-muted to-theme-accent",
    bgColor: "bg-theme-muted-bg/30 dark:bg-theme-muted/10",
    borderColor: "border-theme-border dark:border-theme-border-h/20",
    metric: "4.8/5 Rating",
    impact: "Client Satisfaction",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const floatVariants = {
  initial: { y: 0 },
  animate: { y: [-10, 10, -10], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } },
};

export default function AchievementsSection({ className = "" }) {
  const reduceMotion = useReducedMotion();
  return (
    <div
      className={`w-full bg-gradient-to-b from-theme-surface via-theme-bg to-theme-surface text-theme-text px-4 py-24 sm:px-10 lg:px-16 relative overflow-hidden rounded-3xl ${className}`}
    >
      {/* Warm Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-theme-muted/10 rounded-full blur-3xl animate-warm-pulse" />
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-theme-muted-bg/20 rounded-full blur-3xl animate-warm-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-theme-muted/5 rounded-full blur-3xl" />

        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-theme-muted/40 rounded-full"
            style={{ left: `${(i * 13 + 7) % 100}%`, top: `${(i * 17 + 11) % 100}%` }}
            animate={reduceMotion ? undefined : { y: [0, -30, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={reduceMotion ? undefined : { duration: (i % 3) + 2, repeat: Infinity, ease: "easeInOut", delay: (i % 4) * 0.5 }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-theme-muted-bg/50 dark:bg-theme-muted/10 border border-theme-border-h/30 mb-6">
            <Sparkles className="w-4 h-4 text-theme-muted" />
            <span className="text-sm font-medium text-theme-subtext dark:text-theme-muted tracking-wide">
              Key Achievements
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-theme-accent via-theme-muted to-theme-accent dark:from-white dark:via-theme-muted dark:to-white bg-clip-text text-transparent">
            Impact &amp; Milestones
          </h2>
          <p className="mt-4 text-lg text-theme-muted max-w-2xl mx-auto">
            A track record of delivering exceptional results across products, performance, and people
          </p>
        </motion.div>

        {/* Achievement Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative"
              >
                {/* Warm Glow Effect */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${item.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

                {/* Card */}
                <div className={`relative bg-theme-bg dark:bg-gradient-to-br dark:from-theme-surface/80 dark:to-theme-bg/80 backdrop-blur-sm border ${item.borderColor} rounded-2xl p-6 h-full transition-all duration-300 shadow-[0_4px_20px_rgb(var(--theme-accent)/0.04)] group-hover:shadow-[0_16px_48px_rgb(var(--theme-accent)/0.10)]`}>
                  {/* Floating Icon */}
                  <motion.div
                    variants={floatVariants}
                    initial="initial"
                    animate={reduceMotion ? "initial" : "animate"}
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} p-3 mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-full h-full text-white" />
                  </motion.div>

                  {/* Content */}
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-bold text-theme-text group-hover:text-theme-subtext transition-colors">
                        {item.title}
                      </h3>
                      <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium ${item.bgColor} border ${item.borderColor} text-theme-muted`}>
                        {item.tag}
                      </span>
                    </div>

                    <p className="text-sm text-theme-muted leading-relaxed">
                      {item.description}
                    </p>

                    {/* Metrics Row */}
                    <div className="pt-4 mt-4 border-t border-theme-border dark:border-white/5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`px-3 py-1.5 rounded-lg ${item.bgColor} border ${item.borderColor}`}>
                            <span className={`text-sm font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                              {item.stat}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 text-theme-muted">
                            <TrendingUp className="w-4 h-4" />
                            <span className="text-xs font-medium">{item.metric}</span>
                          </div>
                        </div>

                        <motion.div
                          whileHover={{ x: 4 }}
                          className="flex items-center gap-1 text-theme-muted opacity-0 group-hover:opacity-100 transition-all duration-300"
                        >
                          <span className="text-xs font-medium">View Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </motion.div>
                      </div>
                    </div>

                    {/* Impact Badge */}
                    <div className="absolute top-4 right-4">
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-theme-muted-bg/40 dark:bg-theme-muted/10 border border-theme-border-h/30">
                        <Zap className="w-3 h-3 text-theme-muted" />
                        <span className="text-[10px] font-medium text-theme-subtext dark:text-theme-muted">
                          {item.impact}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4 h-0.5 w-full bg-theme-border/50 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.3 + index * 0.15 }}
                      className={`h-full bg-gradient-to-r ${item.color}`}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-theme-muted-bg/30 dark:bg-theme-muted/5 border border-theme-border-h/20 hover:bg-theme-muted-bg/50 dark:hover:bg-theme-muted/10 transition-all duration-300 group cursor-pointer">
            <Award className="w-5 h-5 text-theme-muted group-hover:scale-110 transition-transform" />
            <span className="text-sm text-theme-subtext dark:text-theme-subtext">
              View Complete Portfolio
            </span>
            <motion.div
              animate={reduceMotion ? undefined : { x: [0, 5, 0] }}
              transition={reduceMotion ? undefined : { duration: 1.5, repeat: Infinity }}
            >
              <ArrowUpRight className="w-4 h-4 text-theme-muted" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
