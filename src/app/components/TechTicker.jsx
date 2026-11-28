"use client";
import React, { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import {
  SiNextdotjs,
  SiReact,
  SiPrisma,
  SiMongodb,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
} from "react-icons/si";
import { FaAws } from "react-icons/fa"; // Simple Icons no longer ships the AWS logo

const TECHS = [
  { name: "NEXT.JS", Icon: SiNextdotjs },
  { name: "REACT", Icon: SiReact },
  { name: "AWS", Icon: FaAws },
  { name: "PRISMA", Icon: SiPrisma },
  { name: "MONGODB", Icon: SiMongodb },
  { name: "TYPESCRIPT", Icon: SiTypescript },
  { name: "TAILWIND", Icon: SiTailwindcss },
  { name: "NODE.JS", Icon: SiNodedotjs },
];

// Idle drift in % of one copy of the list per second (full loop = 100 / BASE_SPEED seconds)
const BASE_SPEED = 3;
// How strongly scroll velocity (px/s, smoothed) boosts the drift: +1000px/s => +VELOCITY_GAIN x
const VELOCITY_GAIN = 4 / 1000;
// Skew in degrees at +/- SKEW_VELOCITY px/s
const MAX_SKEW = 14;
const SKEW_VELOCITY = 2500;

// Wrap v into [min, max)
const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

const Group = ({ hidden }) => (
  // Trailing padding (not just gap) keeps both copies exactly the same width,
  // so a -50% shift of the track lands on an identical frame.
  <div className="flex shrink-0 items-center gap-16 pr-16" aria-hidden={hidden || undefined}>
    {TECHS.map(({ name, Icon }) => (
      <span key={name} className="flex items-center gap-5 md:gap-8 px-2">
        <Icon
          className="h-[0.8em] w-[0.8em] shrink-0 [&_path]:fill-transparent [&_path]:[stroke:rgb(var(--theme-muted))] [&_path]:[stroke-width:1px] [&_path]:[vector-effect:non-scaling-stroke]"
        />
        <span
          className="font-black text-transparent border-b-4 border-theme-border italic text-theme-subtext"
          style={{ WebkitTextStroke: "1px rgb(var(--theme-muted))" }}
        >
          {name}
        </span>
      </span>
    ))}
  </div>
);

const TechTicker = () => {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef(null);
  const inView = useInView(rootRef); // skip per-frame work while offscreen

  // Scroll velocity -> spring-smoothed -> speed boost + skew
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const skewX = useTransform(smoothVelocity, [-SKEW_VELOCITY, SKEW_VELOCITY], [-MAX_SKEW, MAX_SKEW], {
    clamp: true,
  });

  // Track position as % of one list copy; the track holds two copies, so it wraps over [-50, 0)
  const offset = useMotionValue(0);
  const x = useTransform(offset, (v) => `${wrap(-50, 0, v / 2)}%`);
  const direction = useRef(-1); // -1 = drifts left; flips when the user scrolls back up

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !inView) return;
    const velocity = smoothVelocity.get();
    if (velocity < -20) direction.current = 1;
    else if (velocity > 20) direction.current = -1;

    const boost = 1 + Math.abs(velocity) * VELOCITY_GAIN;
    const step = direction.current * BASE_SPEED * boost * (delta / 1000);
    offset.set(offset.get() + step);
  });

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="mt-32 overflow-hidden relative opacity-20 dark:opacity-40 pointer-events-none select-none text-6xl md:text-8xl"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      {reduceMotion ? (
        // Static, wrapped list: no looping, no skew
        <div className="flex flex-wrap justify-center gap-y-6">
          <Group />
        </div>
      ) : (
        <motion.div
          className="flex w-max whitespace-nowrap will-change-transform"
          style={{ x, skewX }}
        >
          <Group />
          <Group hidden />
        </motion.div>
      )}
    </div>
  );
};

export default TechTicker;
