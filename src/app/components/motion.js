// Shared Framer Motion presets. Import from here instead of re-declaring variants per component.
//
// Usage:
//   <motion.div
//     variants={fadeUp}
//     initial="initial"
//     whileInView="whileInView"
//     viewport={viewport}
//     transition={{ duration: 0.6, ease, delay: 0.1 }}
//   />

// Shared easing curve (easeOutExpo-ish)
export const ease = [0.22, 1, 0.36, 1];

// Scroll-reveal viewport: animate once, slightly before the element is fully in view
export const viewport = { once: true, margin: "-80px" };

// Variants: fade in while moving up
export const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
};

// Variants: fade in while sliding in from the left (small offset, for list items)
export const fadeInLeft = {
  initial: { opacity: 0, x: -10 },
  whileInView: { opacity: 1, x: 0, transition: { duration: 0.4, ease } },
};

// Parent variants that stagger their children's "initial" -> "whileInView" transition
export const stagger = (staggerChildren = 0.08, delayChildren = 0) => ({
  initial: {},
  whileInView: { transition: { staggerChildren, delayChildren } },
});

// Variants: one word of a RevealText heading (rise + un-blur). Parent staggers these.
export const revealWord = {
  initial: { opacity: 0, y: "0.5em", filter: "blur(8px)" },
  whileInView: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease },
  },
};
