"use client";
import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Sparkles,
  MeshDistortMaterial,
  Environment,
  Lightformer,
} from "@react-three/drei";
import { easing } from "maath";
import { useTheme } from "next-themes";

const FALLBACK_ACCENT = "rgb(194, 101, 61)";

// Reads a space-separated RGB triplet CSS var (e.g. "194 101 61") and returns
// a string three.js can parse ("rgb(194, 101, 61)").
function readThemeColor(name, fallback) {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  const parts = raw.split(/\s+/).map(Number);
  if (parts.length < 3 || parts.some(Number.isNaN)) return fallback;
  return `rgb(${parts[0]}, ${parts[1]}, ${parts[2]})`;
}

// Tracks --theme-accent. Re-reads when next-themes changes the theme, and also
// when the <html> class changes (next-themes applies the class in an effect that
// can run after ours, so the class observer guarantees we see the final value).
function useAccentColor() {
  const { resolvedTheme } = useTheme();
  const [accent, setAccent] = useState(FALLBACK_ACCENT);

  useEffect(() => {
    const update = () => setAccent(readThemeColor("--theme-accent", FALLBACK_ACCENT));
    update();
    const frame = requestAnimationFrame(update);
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [resolvedTheme]);

  return accent;
}

function Blob({ color, mouse }) {
  const tilt = useRef();

  useFrame((_, delta) => {
    if (!tilt.current) return;
    // Tilt toward the cursor (x/y are -1..1), smoothed with maath damping.
    easing.dampE(
      tilt.current.rotation,
      [-mouse.current.y * 0.45, mouse.current.x * 0.6, 0],
      0.3,
      delta
    );
  });

  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.1}>
      <group ref={tilt}>
        <mesh scale={1.75}>
          <sphereGeometry args={[1, 96, 96]} />
          <MeshDistortMaterial
            color={color}
            distort={0.42}
            speed={1.6}
            roughness={0.12}
            metalness={0.15}
            envMapIntensity={1.2}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene() {
  const accent = useAccentColor();
  const containerRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);

  // Stop rendering entirely when the hero is scrolled out of view.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The canvas sits behind the avatar and ignores pointer events, so track the
  // cursor on the window instead of relying on r3f's own pointer.
  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-[-12%] z-0 pointer-events-none"
    >
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 5], fov: 45 }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 4, 5]} intensity={1.4} />
        <pointLight position={[-4, -2, 3]} intensity={18} color={accent} />

        {/* Procedural studio reflections: gives the glossy look with no HDRI download */}
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2.5} position={[0, 4, 3]} scale={[8, 2, 1]} />
          <Lightformer form="rect" intensity={1.5} position={[-5, 0, 2]} scale={[2, 6, 1]} />
          <Lightformer form="ring" intensity={1.5} position={[4, -1, 3]} scale={3} />
        </Environment>

        <Blob color={accent} mouse={mouse} />

        <Sparkles
          count={36}
          scale={[6, 6, 3]}
          size={2.2}
          speed={0.3}
          opacity={0.7}
          color={accent}
        />
      </Canvas>
    </div>
  );
}
