"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Magnetic from './Magnetic';
import { EnvelopeIcon, PhoneIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative mt-20 border-t border-theme-border bg-theme-surface/60 backdrop-blur-md transition-colors duration-300">
      <div className="container mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Brand */}
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex min-h-[44px] items-center text-2xl font-black tracking-tighter text-theme-subtext dark:text-theme-text">
              Muhammad <span className="text-theme-muted">Suhaib</span>
            </Link>
            <p className="text-theme-muted max-w-xs leading-relaxed">
              Crafting high-performance web experiences with modern tech stacks.
              Based in Islamabad, Pakistan.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h5 className="text-sm font-bold uppercase tracking-widest text-theme-subtext dark:text-theme-text">Connect</h5>
            <div className="flex flex-col space-y-2">
              {[
                { name: "GitHub", href: "https://github.com/M-SuhaibGM" },
                { name: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-suhaib-811452326/" },
              ].map((link) => (
                <Magnetic key={link.name} className="w-fit" strength={0.3}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center text-theme-muted hover:text-theme-subtext dark:hover:text-theme-text transition-colors"
                  >
                    {link.name}
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col space-y-4">
            <h5 className="text-sm font-bold uppercase tracking-widest text-theme-subtext dark:text-theme-text">Contact</h5>
            <div className="space-y-3">
              <a
                href="mailto:mmsohaib617@gmail.com"
                className="flex min-h-[44px] items-center gap-3 text-theme-muted hover:text-theme-subtext dark:hover:text-theme-text transition-colors"
              >
                <EnvelopeIcon className="w-5 h-5" />
                <span>mmsohaib617@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 text-theme-muted">
                <PhoneIcon className="w-5 h-5 text-theme-subtext dark:text-theme-muted" />
                <span>0325-3903723</span>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <Image
                  src="https://img.icons8.com/ios-filled/50/ACA59B/whatsapp.png"
                  alt="WhatsApp"
                  width={20}
                  height={20}
                  className="w-5 h-5 opacity-70"
                />
                <span className="text-sm font-medium text-theme-muted">Active on WhatsApp</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-theme-border/60 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-theme-muted">
            &copy; {new Date().getFullYear()} M. Suhaib. Built with Next.js &amp; Tailwind.
          </p>

          <motion.button
            whileHover={{ y: -5 }}
            onClick={scrollToTop}
            className="p-3 rounded-full bg-theme-bg border border-theme-border shadow-sm hover:shadow-[0_8px_24px_rgb(var(--theme-accent)/0.08)] transition-all"
          >
            <ChevronUpIcon className="w-5 h-5 text-theme-subtext dark:text-theme-text" />
          </motion.button>
        </div>
      </div>

      {/* Warm decorative line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-theme-muted/50 to-transparent" />
    </footer>
  );
};

export default Footer;
