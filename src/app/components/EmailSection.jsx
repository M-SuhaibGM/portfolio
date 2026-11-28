"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import GithubIcon from "../../../public/github-icon.svg";
import LinkedinIcon from "../../../public/linkedin-icon.svg";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import RevealText from "./RevealText";
import RevealLines from "./RevealLines";
import SectionLabel from "./SectionLabel";
import Magnetic from "./Magnetic";
import ContactForm from "./ContactForm";

const EmailSection = () => {
  return (
    <div className="relative py-24 grid md:grid-cols-2 gap-12 items-center">
      {/* Background Warm Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-72 h-72 bg-theme-muted/15 blur-[120px] rounded-full z-0 pointer-events-none" />

      <div className="z-10 dark:[text-shadow:0_1px_14px_rgb(0_0_0/0.9)]">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}>
          <SectionLabel index="07" title="Contact" className="mb-4" />
          <RevealText as="h2" className="text-4xl font-black text-theme-text mb-4 tracking-tighter">
            Let&apos;s <span className="text-theme-muted">Connect</span>
          </RevealText>
          <RevealLines className="text-theme-muted mb-8 max-w-md leading-relaxed">
            I&apos;m currently open to new opportunities and collaborations.
            Whether you have a specific project in mind or just want to network,
            don&apos;t hesitate to reach out!
          </RevealLines>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-4 text-theme-subtext">
              <div className="p-3 bg-theme-muted-bg/50 dark:bg-theme-accent/10 rounded-lg">
                <EnvelopeIcon className="w-6 h-6 text-theme-subtext dark:text-theme-muted" />
              </div>
              <span className="font-medium">mmsohaib617@gmail.com</span>
            </div>
          </div>

          <div className="socials flex flex-row gap-4">
            {[
              { icon: GithubIcon, link: "https://github.com/M-SuhaibGM", label: "GitHub" },
              { icon: LinkedinIcon, link: "https://www.linkedin.com/in/muhammad-suhaib-811452326/", label: "LinkedIn" }
            ].map((social, i) => (
              <Magnetic key={i} strength={0.4}>
                <Link
                  href={social.link}
                  target="_blank"
                  className="block p-3 bg-theme-bg border border-theme-border rounded-xl hover:border-theme-accent transition-all group shadow-sm hover:shadow-[0_4px_20px_rgb(var(--theme-accent)/0.08)]"
                >
                  <Image
                    src={social.icon}
                    alt={social.label}
                    width={24}
                    height={24}
                    className="dark:invert-0 invert grayscale group-hover:grayscale-0 transition-all"
                  />
                </Link>
              </Magnetic>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        className="z-10 bg-theme-surface/35 backdrop-blur-[6px] border border-white/15 dark:border-white/10 p-8 rounded-3xl shadow-[0_8px_40px_rgb(var(--theme-accent)/0.06)]"
      >
        <ContactForm />
      </motion.div>
    </div>
  );
};

export default EmailSection;
