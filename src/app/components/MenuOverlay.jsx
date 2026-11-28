"use client";
import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import NavLink from "./NavLink";
import { ease } from "./motion";

// Full-screen mobile menu. Two layers so the particle canvas (Background3D, raised to z-55 while
// the menu is open) can sit between them: an opaque backdrop below it, the links above it.
// The navbar (z-60) stays on top and keeps the toggle button.
const MenuOverlay = ({ links, open, onClose }) => {
  const first = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    first.current?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[54] bg-theme-bg lg:hidden"
          />
          <motion.div
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[56] flex items-center justify-center overflow-y-auto lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}
              className="flex flex-col items-start py-24"
            >
              {links.map((link, i) => (
                <motion.li
                  key={link.path}
                  variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
                >
                  <NavLink
                    ref={i === 0 ? first : undefined}
                    href={link.path}
                    title={link.title}
                    index={String(i + 1).padStart(2, "0")}
                    onNavigate={onClose}
                    className="flex min-h-[44px] items-baseline gap-4 py-1.5 text-3xl font-black tracking-tighter text-theme-text hover:text-theme-accent"
                  />
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MenuOverlay;
