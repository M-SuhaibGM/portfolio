"use client";
import { PerformanceMonitor } from "@react-three/drei";
import { markSlowDevice, useQualityStore } from "./store";

// Render inside a <Canvas>. Averages the frame rate and, if it stays under 50 fps, drops quality to
// "low" for the rest of the session (the upper bound is Infinity, so it never asks to go back up).
// Nothing is mounted once quality is already low.
export default function QualityMonitor() {
  const low = useQualityStore((s) => s.quality === "low");
  if (low) return null;
  return <PerformanceMonitor bounds={() => [50, Infinity]} onDecline={markSlowDevice} />;
}
