"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  HomeIcon,
  Bars3Icon,
  XMarkIcon,
  UserIcon,
  CodeBracketIcon,
  AcademicCapIcon,
  EnvelopeIcon,
  CommandLineIcon,
  SparklesIcon,
  BriefcaseIcon,
} from "@heroicons/react/24/outline";
import NavLink from "./NavLink";
import MenuOverlay from "./MenuOverlay";
import ThemeToggle from "./ThemeToggle";
import Magnetic from "./Magnetic";

// Order matches the on-page section order in page.jsx
const navLinks = [
  { title: "Home", path: "#home", icon: <HomeIcon className="w-4 h-4" /> },
  { title: "About", path: "#about", icon: <UserIcon className="w-4 h-4" /> },
  { title: "Skills", path: "#skills", icon: <CommandLineIcon className="w-4 h-4" /> },
  { title: "Experience", path: "#experience", icon: <BriefcaseIcon className="w-4 h-4" /> },
  { title: "Projects", path: "#projects", icon: <CodeBracketIcon className="w-4 h-4" /> },
  { title: "Achievements", path: "#achievements", icon: <SparklesIcon className="w-4 h-4" /> },
  { title: "Certificates", path: "#certificates", icon: <AcademicCapIcon className="w-4 h-4" /> },
  { title: "Contact", path: "#contact", icon: <EnvelopeIcon className="w-4 h-4" /> },
];

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 30);
      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        setIsVisible(false);
        setNavbarOpen(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: isVisible ? 0 : -100, opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-5 left-0 right-0 z-50 mx-auto w-[96%] sm:w-[94%] lg:w-[90%] xl:w-[84%] max-w-7xl"
    >
      <div className="relative group">
        <div
          className={`absolute -inset-0.5 bg-gradient-to-r from-theme-muted via-theme-muted-bg to-theme-accent rounded-full blur-md transition duration-500 ${isScrolled ? "opacity-30 blur-lg" : "opacity-15 group-hover:opacity-25"
            }`}
        />

        <div
          className={`relative rounded-full transition-all duration-300 ease-out px-4 sm:px-6 py-2.5 flex items-center justify-between border backdrop-blur-xl ${isScrolled
              ? "bg-theme-bg/90 border-theme-border shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
              : "bg-theme-bg/70 border-theme-border/60 shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
            }`}
        >
          <Link href="/" className="flex items-center gap-2.5 group/logo py-1">
            <div className="relative">
              <motion.div
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={reduceMotion ? undefined : { duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-1 rounded-full bg-gradient-to-r from-theme-muted via-theme-muted-bg to-theme-accent opacity-50 blur-sm group-hover/logo:opacity-80 transition duration-300"
              />
              <Image
                src="/images/LOGO.png"
                alt="Muhammad Suhaib Logo"
                width={36}
                height={36}
                className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-theme-border object-cover transform group-hover/logo:scale-105 transition duration-300"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xs sm:text-sm tracking-tight text-theme-subtext flex items-center gap-1">
                Muhammad
                <span className="text-theme-muted">Suhaib</span>
              </span>
              <span className="text-[10px] text-theme-muted font-medium tracking-wider uppercase -mt-1 hidden sm:block">
                Portfolio
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-2">
            <ul className="flex items-center space-x-1" onMouseLeave={() => setHoveredIdx(null)}>
              {navLinks.map((link, index) => (
                <li
                  key={index}
                  className="relative px-2.5 xl:px-3.5 py-1.5"
                  onMouseEnter={() => setHoveredIdx(index)}
                >
                  {hoveredIdx === index && (
                    <motion.div
                      layoutId="hoverBg"
                      className="absolute inset-0 bg-theme-muted-bg/60 rounded-full border border-theme-border-h/30"
                      initial={false}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Magnetic strength={0.25}>
                    <NavLink href={link.path} title={link.title} icon={link.icon} />
                  </Magnetic>
                </li>
              ))}
            </ul>

            {/* Theme toggle — desktop */}
            <div className="ml-1 pl-2 border-l border-theme-border/50">
              <ThemeToggle />
            </div>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            {/* Theme toggle — mobile */}
            <ThemeToggle />
            <button
              onClick={() => setNavbarOpen(!navbarOpen)}
              aria-label="Toggle Navigation"
              className="p-2 rounded-full text-theme-subtext hover:text-theme-text hover:bg-theme-muted-bg/60 transition-all border border-theme-border/50 active:scale-90"
            >
              {navbarOpen ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {navbarOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-16 left-0 right-0 p-2 lg:hidden"
          >
            <div className="bg-theme-bg/95 backdrop-blur-2xl border border-theme-border rounded-3xl p-5 shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
              <MenuOverlay links={navLinks} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
