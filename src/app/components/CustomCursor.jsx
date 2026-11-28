"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import useFinePointer from "./useFinePointer";

const TEXT_FIELD = "input, textarea";
const INTERACTIVE = "a, button, summary, label, [role='button'], [data-cursor='hover']";

// Dot (follows the pointer exactly) + ring (springs behind it). Desktop only: renders nothing
// on touch devices or with reduced motion, and the native cursor is only hidden while active.
export default function CustomCursor() {
  const enabled = useFinePointer();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ringX = useSpring(x, { stiffness: 160, damping: 18, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 160, damping: 18, mass: 0.5 });

  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState("default"); // default | link | text
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let seen = false;
    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!seen) {
        // first move: place the ring instantly instead of springing in from the corner
        seen = true;
        ringX.jump(e.clientX);
        ringY.jump(e.clientY);
      }
      setVisible(true);
    };
    const onOver = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      setMode(t.closest(TEXT_FIELD) ? "text" : t.closest(INTERACTIVE) ? "link" : "default");
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    root.addEventListener("mouseleave", onLeave);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      root.removeEventListener("mouseleave", onLeave);
      setVisible(false);
    };
  }, [enabled, x, y, ringX, ringY]);

  if (!enabled) return null;

  const show = visible && mode !== "text"; // native I-beam takes over in text fields
  const isLink = mode === "link";

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className={`-ml-5 -mt-5 h-10 w-10 rounded-full border border-theme-accent/60 ${
            isLink ? "bg-theme-accent/10" : ""
          }`}
          animate={{ opacity: show ? 1 : 0, scale: pressed ? 0.8 : isLink ? 1.5 : 1 }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        style={{ x, y }}
      >
        <motion.div
          className="-ml-1 -mt-1 h-2 w-2 rounded-full bg-theme-accent"
          animate={{ opacity: show ? 1 : 0, scale: isLink ? 0 : pressed ? 0.6 : 1 }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>
    </>
  );
}
