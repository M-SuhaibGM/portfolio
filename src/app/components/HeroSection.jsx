"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";
import {
  MapPinIcon,
  ArrowDownTrayIcon,
  CodeBracketIcon,
  RocketLaunchIcon,
  CloudIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

const badges = [
  {
    icon: CodeBracketIcon,
    label: "React Development",
    position: "top-6 -left-4 lg:-left-8",
    delay: 0,
    color: "from-theme-muted-bg/50 to-theme-muted/30",
  },
  {
    icon: RocketLaunchIcon,
    label: "Next.js",
    position: "top-1/2 -right-4 lg:-right-15 -translate-y-1/2",
    delay: 0.4,
    color: "from-theme-muted/40 to-theme-accent/20",
  },
  {
    icon: CloudIcon,
    label: "AWS / Cloud",
    position: "bottom-8 -left-3 lg:-left-6",
    delay: 0.8,
    color: "from-theme-muted-bg/60 to-theme-muted/40",
  },
];

const stats = [
  { value: "1+", label: "Year Experience" },
  { value: "30+", label: "Projects Completed" },
];

const HeroSection = () => {
  return (
    <section className="relative py-12 md:py-20 lg:py-28 xl:py-32 overflow-hidden w-full">
      {/* Warm Ambient Glows */}
      <div className="absolute top-[-120px] left-[-80px] w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-theme-muted/15 blur-[100px] sm:blur-[130px] rounded-full z-0 animate-warm-pulse" />
      <div className="absolute bottom-[-100px] right-[5%] w-[280px] sm:w-[350px] h-[280px] sm:h-[350px] bg-theme-muted-bg/25 blur-[90px] sm:blur-[120px] rounded-full z-0 animate-warm-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-theme-muted/5 blur-[150px] rounded-full z-0" />
      <div className="absolute top-[20%] right-[10%] w-[200px] h-[200px] bg-theme-muted-bg/20 blur-[100px] rounded-full z-0 animate-warm-pulse" style={{ animationDelay: '4s' }} />

      <div className="container mx-auto px-4 max-w-7xl grid grid-cols-1 lg:grid-cols-12 relative z-10 gap-8 lg:gap-6 xl:gap-12 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="col-span-1 lg:col-span-7 xl:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-1 lg:order-1"
        >
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 mb-4 bg-theme-muted-bg/60 border border-theme-border-h/40 px-3 py-1 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-theme-accent opacity-50" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-theme-accent" />
            </span>
            <span className="text-theme-subtext text-[10px] font-black uppercase tracking-[0.2em]">
              Available for Work
            </span>
          </div>

          {/* Headline */}
          <h1 className="mb-3">
            <span className="block text-lg sm:text-xl font-semibold text-theme-subtext mb-1">
              Hi, I&apos;m M. Suhaib
            </span>
            <span className="block text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-black text-theme-text leading-[1.1] tracking-tight">
              Let&apos;s Build{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-theme-accent via-theme-muted to-theme-accent">
                Modern Web
              </span>{" "}
              Experiences Together
            </span>
          </h1>

          {/* Paragraph */}
          <p className=" text-theme-muted text-base md:text-lg max-w-xl mb-3 leading-relaxed">
            I build fast, responsive, and scalable web applications using
            React, Next.js, and AWS — turning ideas into products that
            actually ship.
          </p>

          {/* Typing animation */}
          <div className="flex items-center gap-2 mb-4 text-base md:text-xl font-bold min-h-[32px]">
            <span className="w-2 h-2 rounded-full bg-theme-muted animate-pulse flex-shrink-0" />
            <span className="text-theme-muted font-medium">Currently:</span>
            <TypeAnimation
              sequence={[
                "Building with Next.js", 2000,
                "Crafting React Apps", 2000,
                "Deploying on AWS", 2000,
                "Designing Responsive UI", 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="bg-gradient-to-r from-theme-accent to-theme-muted bg-clip-text text-transparent"
            />
          </div>

          {/* Location */}
          <div className="flex items-center gap-1.5 text-theme-muted text-sm mb-6">
            <MapPinIcon className="w-4 h-4 text-theme-subtext flex-shrink-0" />
            <span>Based in Islamabad, Punjab — available remotely</span>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-8">
            <Link
              href="#contact"
              className="px-8 md:px-10 py-3.5 md:py-4 rounded-full bg-theme-accent text-white font-black hover:bg-theme-text transition-all text-center shadow-lg shadow-theme-accent/20 hover:shadow-theme-accent/40 hover:scale-105 transform duration-300 group"
            >
              <span className="flex items-center gap-2 justify-center">
                Let&apos;s Talk
                <SparklesIcon className="w-4 h-4 group-hover:animate-spin" />
              </span>
            </Link>
            <a
              href="/Resume.pdf"
              download
              className="px-8 md:px-10 py-3.5 md:py-4 rounded-full border border-theme-border hover:bg-theme-muted-bg/30 text-theme-subtext font-bold flex items-center justify-center gap-2 transition-all hover:border-theme-border-h hover:shadow-lg"
            >
              <ArrowDownTrayIcon className="w-5 h-5" />
              Download CV
            </a>
          </div>

          {/* Stats row */}
          <div className="flex items-center gap-8">
            {stats.map((stat, i) => (
              <React.Fragment key={stat.label}>
                {i > 0 && <div className="w-px h-12 bg-theme-muted-bg" />}
                <div className="text-center lg:text-left">
                  <p className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-theme-accent via-theme-muted to-theme-accent bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="text-sm text-theme-muted mt-1">{stat.label}</p>
                </div>
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="col-span-1 lg:col-span-5 xl:col-span-5 flex items-center justify-center lg:justify-center relative order-2 lg:order-2"
        >
          <div className="relative flex items-center justify-center w-full">

            <div className="relative flex items-center justify-center w-[75%] sm:w-[70%] lg:w-[85%] xl:w-[80%] aspect-square">

              {/* Multiple animated ring effects */}
              <div className="absolute inset-0 -z-10 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-theme-muted/20 via-theme-muted-bg/15 to-theme-accent/10 blur-2xl animate-warm-pulse" />
                <div className="absolute inset-0 rounded-full border-2 border-theme-border-h/20 animate-spin-slow" />
                <div className="absolute inset-[-5%] rounded-full border border-theme-border/20 animate-spin-slower" />
                <div className="absolute inset-[-10%] rounded-full border border-theme-accent/10 animate-spin-slow-reverse" />

                <div className="absolute inset-[-15%] rounded-full animate-spin-slower">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-theme-accent shadow-lg shadow-theme-accent/30" />
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-theme-muted shadow-lg shadow-theme-muted/40" />
                  <div className="absolute top-1/2 left-0 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-theme-muted-bg shadow-lg shadow-theme-muted-bg/50" />
                  <div className="absolute top-1/2 right-0 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-theme-accent/60 shadow-lg" />
                </div>

                <div className="absolute inset-[-20%] rounded-full border border-dashed border-theme-border-h/10 animate-spin-slow" />
              </div>

              {/* Soft circular glow */}
              <div
                className="absolute inset-[-10%] rounded-full blur-[60px] lg:blur-[80px]"
                style={{
                  background: `
                    radial-gradient(circle at 40% 40%, rgb(var(--theme-muted) / 0.3) 0%, rgb(var(--theme-muted-bg) / 0.2) 30%, rgb(var(--theme-muted) / 0.15) 50%, rgb(var(--theme-accent) / 0.05) 70%, transparent 100%)
                  `,
                  transform: "scale(1.3)",
                }}
              />

              {/* Circular frame with warm gradient border */}
              <div
                className="relative w-full aspect-square rounded-full p-[3px] m-6"
                style={{
                  background: "conic-gradient(from 0deg, rgb(var(--theme-muted-bg)), rgb(var(--theme-muted)), rgb(var(--theme-accent)), rgb(var(--theme-muted)), rgb(var(--theme-muted-bg)), rgb(var(--theme-muted)), rgb(var(--theme-accent)), rgb(var(--theme-muted-bg)))"
                }}
              >
                <div className="absolute inset-[3px] rounded-full bg-gradient-to-br from-theme-bg/90 via-theme-surface/70 to-theme-bg/90 z-0" />

                <div className="relative w-full aspect-square rounded-full overflow-hidden z-10">
                  <Image
                    src="/images/mypic.jpeg"
                    alt="M Suhaib"
                    fill
                    className="object-cover"
                    priority
                    style={{ objectPosition: '50% 50%' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-theme-accent/20 via-transparent to-transparent z-20" />
                  <div className="absolute inset-0 bg-gradient-to-br from-theme-muted-bg/5 via-transparent to-theme-muted/5 z-20" />
                </div>
              </div>
            </div>

            {/* Floating skill badges */}
            {badges.map(({ icon: Icon, label, position, delay, color }) => (
              <motion.div
                key={label}
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay,
                }}
                className={`absolute ${position} z-30 flex items-center gap-1.5 bg-theme-bg/95 backdrop-blur border border-theme-border rounded-xl px-2 py-1.5 sm:px-2.5 sm:py-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:border-theme-border-h transition-all duration-300 group`}
              >
                <span className={`flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br ${color}`}>
                  <Icon className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-theme-subtext" />
                </span>
                <span className="text-theme-subtext text-[9px] sm:text-[10px] font-bold whitespace-nowrap pr-0.5 group-hover:text-theme-text transition-all duration-300">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slower {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-slower {
          animation: spin-slower 30s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 25s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
