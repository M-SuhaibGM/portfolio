"use client";
import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import useFinePointer from "./useFinePointer";

const spring = { stiffness: 220, damping: 18, mass: 0.4 };

// Wrapper that pulls its child toward the pointer while hovered, then springs back.
// Inert on touch devices and with reduced motion. `strength` is the fraction of the
// pointer's offset from the centre that the child follows.
const Magnetic = ({ children, strength = 0.3, className }) => {
  const enabled = useFinePointer();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    // rect includes the current translation; subtract it to get the resting centre,
    // otherwise the pull feeds back on itself
    const cx = rect.left + rect.width / 2 - sx.get();
    const cy = rect.top + rect.height / 2 - sy.get();
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy }}
      onMouseMove={enabled ? onMove : undefined}
      onMouseLeave={enabled ? reset : undefined}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
