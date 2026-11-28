"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard, Text } from "@react-three/drei";
import { easing } from "maath";
import { Vector3 } from "three";
import { useTheme } from "next-themes";

const RADIUS = 2;
const AUTO_SPIN = 0.25; // rad/s around Y while idle
const DRAG_SENSITIVITY = 0.008; // rad per pixel

const AXIS_X = new Vector3(1, 0, 0);
const AXIS_Y = new Vector3(0, 1, 0);
const WORLD_POS = new Vector3();

const FALLBACK_TEXT = "rgb(43, 33, 28)";

// Reads a space-separated RGB triplet CSS var (e.g. "43 33 28") as a color three.js can parse.
function readThemeColor(name, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const parts = raw.split(/\s+/).map(Number);
  if (parts.length < 3 || parts.some(Number.isNaN)) return fallback;
  return `rgb(${parts[0]}, ${parts[1]}, ${parts[2]})`;
}

// Tracks --theme-text. next-themes applies the .dark class in an effect that can run after
// ours, so a class observer guarantees we end up with the final value.
function useTextColor() {
  const { resolvedTheme } = useTheme();
  const [color, setColor] = useState(FALLBACK_TEXT);

  useEffect(() => {
    const update = () => setColor(readThemeColor("--theme-text", FALLBACK_TEXT));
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

  return color;
}

// n points spread evenly over a sphere (fibonacci / golden-angle spiral).
function fibonacciSphere(n, radius) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    return [Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius];
  });
}

function Word({ text, position, color }) {
  const ref = useRef();

  // Fade and shrink words as they swing to the back of the sphere.
  useFrame(() => {
    const mesh = ref.current;
    if (!mesh) return;
    mesh.getWorldPosition(WORLD_POS);
    const t = (WORLD_POS.z / RADIUS + 1) / 2; // 0 = back, 1 = front
    mesh.fillOpacity = 0.15 + 0.85 * t;
    mesh.scale.setScalar(0.75 + 0.25 * t);
  });

  return (
    <Billboard position={position}>
      <Text ref={ref} fontSize={0.3} color={color} anchorX="center" anchorY="middle">
        {text}
      </Text>
    </Billboard>
  );
}

function Tags({ words, drag }) {
  const group = useRef();
  const velocity = useRef({ x: 0, y: AUTO_SPIN });
  const color = useTextColor();
  const positions = useMemo(() => fibonacciSphere(words.length, RADIUS), [words.length]);

  useFrame((_, rawDelta) => {
    const g = group.current;
    if (!g) return;
    const delta = Math.min(rawDelta, 0.05);
    const d = drag.current;
    const v = velocity.current;

    if (d.dx || d.dy) {
      // Follow the pointer; the last drag speed becomes the throw velocity on release.
      const dt = Math.max(delta, 0.001);
      v.y = (d.dx * DRAG_SENSITIVITY) / dt;
      v.x = (d.dy * DRAG_SENSITIVITY) / dt;
      d.dx = 0;
      d.dy = 0;
    } else if (d.active) {
      easing.damp(v, "x", 0, 0.08, delta);
      easing.damp(v, "y", 0, 0.08, delta);
    } else {
      // Released: coast, then settle back into the idle spin.
      easing.damp(v, "x", 0, 0.6, delta);
      easing.damp(v, "y", AUTO_SPIN, 0.6, delta);
    }

    // Rotate about world axes so a drag always moves the sphere the way the cursor moves.
    g.rotateOnWorldAxis(AXIS_Y, v.y * delta);
    g.rotateOnWorldAxis(AXIS_X, v.x * delta);
  });

  return (
    <group ref={group}>
      {words.map((word, i) => (
        <Word key={word} text={word} position={positions[i]} color={color} />
      ))}
    </group>
  );
}

// Rotating 3D tag sphere. `words` is a flat list of skill names. Drag to spin it.
export default function SkillSphere({ words }) {
  const containerRef = useRef(null);
  const drag = useRef({ active: false, dx: 0, dy: 0, lastX: 0, lastY: 0 });
  const [inView, setInView] = useState(true);
  const [grabbing, setGrabbing] = useState(false);

  // Stop rendering entirely when scrolled out of view.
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

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const d = drag.current;
    d.active = true;
    d.lastX = e.clientX;
    d.lastY = e.clientY;
    d.dx = 0;
    d.dy = 0;
    setGrabbing(true);
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.active) return;
    d.dx += e.clientX - d.lastX;
    d.dy += e.clientY - d.lastY;
    d.lastX = e.clientX;
    d.lastY = e.clientY;
  };

  const endDrag = () => {
    drag.current.active = false;
    setGrabbing(false);
  };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={`relative w-full aspect-square select-none ${grabbing ? "cursor-grabbing" : "cursor-grab"}`}
      style={{ touchAction: "pan-y" }}
    >
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0, 7], fov: 45 }}
        style={{ background: "transparent" }}
      >
        <Tags words={words} drag={drag} />
      </Canvas>
    </div>
  );
}
