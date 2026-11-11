"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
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

const navLinks = [
  { title: "About", path: "#about", icon: <UserIcon className="w-4 h-4" /> },
  { title: "Skills", path: "#skills", icon: <CommandLineIcon className="w-4 h-4" /> },
  { title: "Projects", path: "#projects", icon: <CodeBracketIcon className="w-4 h-4" /> },
  { title: "Experience", path: "#experience", icon: <BriefcaseIcon className="w-4 h-4" /> },
  { title: "Certificates", path: "#certificates", icon: <AcademicCapIcon className="w-4 h-4" /> },
  { title: "Achievements", path: "#achievements", icon: <SparklesIcon className="w-4 h-4" /> },
  { title: "Contact", path: "#contact", icon: <EnvelopeIcon className="w-4 h-4" /> },
];

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);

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
      // Increased width percentages and max-width below to prevent crowding
      className="fixed top-5 left-0 right-0 z-50 mx-auto w-[96%] sm:w-[94%] lg:w-[90%] xl:w-[84%] max-w-7xl"
    >
      {/* Outer Glowing Border wrapper */}
      <div className="relative group">
        <div
          className={`absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 rounded-full blur-md opacity-40 transition duration-500 ${
            isScrolled ? "opacity-70 blur-lg" : "group-hover:opacity-60"
          }`}
        />

        {/* Main Navbar Pill Container */}
        <div
          className={`relative rounded-full transition-all duration-300 ease-out px-4 sm:px-6 py-2.5 flex items-center justify-between border backdrop-blur-xl ${
            isScrolled
              ? "bg-slate-950/80 border-cyan-500/30 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
              : "bg-slate-900/60 border-white/10 shadow-lg"
          }`}
        >
          {/* Brand/Logo Section */}
          <Link href="/" className="flex items-center gap-2.5 group/logo py-1">
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 opacity-70 blur-sm group-hover/logo:opacity-100 transition duration-300"
              />
              <img
                src="images/LOGO.png"
                alt="Muhammad Suhaib Logo"
                className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/20 object-cover transform group-hover/logo:scale-105 transition duration-300"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xs sm:text-sm tracking-tight text-white flex items-center gap-1">
                Muhammad
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
                  Suhaib
                </span>
              </span>
              <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase -mt-1 hidden sm:block">
                Portfolio
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center">
            <ul className="flex items-center space-x-1" onMouseLeave={() => setHoveredIdx(null)}>
              {navLinks.map((link, index) => (
                <li
                  key={index}
                  className="relative px-2.5 xl:px-3.5 py-1.5"
                  onMouseEnter={() => setHoveredIdx(index)}
                >
                  {/* Sliding Hover Pill */}
                  {hoveredIdx === index && (
                    <motion.div
                      layoutId="hoverBg"
                      className="absolute inset-0 bg-white/10 dark:bg-cyan-500/15 rounded-full border border-cyan-400/20"
                      initial={false}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}

                  <NavLink href={link.path} title={link.title} icon={link.icon} />
                </li>
              ))}
            </ul>
          </div>

          {/* CTA & Mobile Controls */}
          <div className="flex items-center gap-2">
            {/* Quick Contact CTA Button */}
           
            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setNavbarOpen(!navbarOpen)}
                aria-label="Toggle Navigation"
                className="p-2 rounded-full text-slate-200 hover:text-white hover:bg-white/10 transition-all border border-white/5 active:scale-90"
              >
                {navbarOpen ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {navbarOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-16 left-0 right-0 p-2 lg:hidden"
          >
            <div className="bg-slate-950/95 backdrop-blur-2xl border border-cyan-500/30 rounded-3xl p-5 shadow-2xl shadow-cyan-950/50">
              <MenuOverlay links={navLinks} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;