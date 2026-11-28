"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import GithubIcon from "../../../public/github-icon.svg";
import LinkedinIcon from "../../../public/linkedin-icon.svg";
import { EnvelopeIcon, ChatBubbleBottomCenterTextIcon } from "@heroicons/react/24/outline";
import RevealText from "./RevealText";
import Magnetic from "./Magnetic";

const EmailSection = () => {
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: "", subject: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setEmailSubmitted(true);
        setFormData({ email: "", subject: "", message: "" });
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative py-24 grid md:grid-cols-2 gap-12 items-center">
      {/* Background Warm Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-72 h-72 bg-theme-muted/15 blur-[120px] rounded-full z-0 pointer-events-none" />

      <div className="z-10">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}>
          <RevealText as="h2" className="text-4xl font-black text-theme-text mb-4 tracking-tighter">
            Let&apos;s <span className="text-theme-muted">Connect</span>
          </RevealText>
          <p className="text-theme-muted mb-8 max-w-md leading-relaxed">
            I&apos;m currently open to new opportunities and collaborations.
            Whether you have a specific project in mind or just want to network,
            don&apos;t hesitate to reach out!
          </p>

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
        className="z-10 bg-theme-bg border border-theme-border p-8 rounded-3xl shadow-[0_8px_40px_rgb(var(--theme-accent)/0.06)] backdrop-blur-sm"
      >
        {emailSubmitted ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-theme-muted-bg/50 text-theme-subtext rounded-full flex items-center justify-center mx-auto mb-4">
              <ChatBubbleBottomCenterTextIcon className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-theme-text mb-2">Message Sent!</h3>
            <p className="text-theme-muted text-sm">Thanks for reaching out. I&apos;ll get back to you soon.</p>
            <button
              onClick={() => setEmailSubmitted(false)}
              className="mt-6 text-theme-subtext dark:text-theme-muted text-sm font-bold hover:underline"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="text-theme-subtext block mb-2 text-sm font-bold uppercase tracking-wider">
                Your Email
              </label>
              <input
                name="email"
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="bg-theme-surface border border-theme-border placeholder-theme-muted text-theme-text text-sm rounded-xl block w-full p-3 focus:ring-2 focus:ring-theme-accent outline-none transition-all"
                placeholder="name@company.com"
              />
            </div>
            <div>
              <label htmlFor="subject" className="text-theme-subtext block mb-2 text-sm font-bold uppercase tracking-wider">
                Subject
              </label>
              <input
                name="subject"
                type="text"
                id="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="bg-theme-surface border border-theme-border placeholder-theme-muted text-theme-text text-sm rounded-xl block w-full p-3 focus:ring-2 focus:ring-theme-accent outline-none transition-all"
                placeholder="Let's build something!"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-theme-subtext block mb-2 text-sm font-bold uppercase tracking-wider">
                Message
              </label>
              <textarea
                name="message"
                id="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="bg-theme-surface border border-theme-border placeholder-theme-muted text-theme-text text-sm rounded-xl block w-full p-3 focus:ring-2 focus:ring-theme-accent outline-none transition-all resize-none"
                placeholder="Describe your project..."
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="relative group overflow-hidden bg-theme-accent text-white font-bold py-3 px-6 rounded-xl transition-all active:scale-95 disabled:opacity-50 hover:bg-theme-text"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? "Sending..." : "Shoot Message"}
              </span>
              <div className="absolute inset-0 bg-theme-text translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default EmailSection;
