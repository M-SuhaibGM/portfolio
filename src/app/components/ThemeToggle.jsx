"use client";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";

const options = [
  { value: "light", label: "Light", Icon: SunIcon },
  { value: "dark",  label: "Dark",  Icon: MoonIcon },
];

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (!mounted) {
    return <div className="w-8 h-8 rounded-full bg-theme-muted-bg/40 border border-theme-border/50" />;
  }

  const current = resolvedTheme === "dark" ? options[1] : options[0];
  const CurrentIcon = current.Icon;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle theme"
        className="flex items-center gap-1.5 p-2 rounded-full text-theme-subtext hover:text-theme-text hover:bg-theme-muted-bg/60 border border-theme-border/50 hover:border-theme-border-h/50 transition-all duration-200 active:scale-90"
      >
        <CurrentIcon className="w-4 h-4" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -6 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 top-full mt-2 min-w-[110px] bg-theme-bg/95 backdrop-blur-xl border border-theme-border rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] overflow-hidden z-50"
          >
            {options.map(({ value, label, Icon }) => {
              const active = resolvedTheme === value;
              return (
                <button
                  key={value}
                  onClick={() => { setTheme(value); setOpen(false); }}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? "bg-theme-muted-bg/60 text-theme-accent"
                      : "text-theme-subtext hover:bg-theme-muted-bg/40 hover:text-theme-text"
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {label}
                  {active && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-theme-accent" />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
