"use client";
import { useEffect, useState, useSyncExternalStore } from "react";

// requestPermission exists only on iOS Safari. A fixed fact, so nothing to subscribe to.
const noSubscribe = () => () => {};
const isIOSMotion = () => typeof window.DeviceOrientationEvent?.requestPermission === "function";

// "Enable motion" pill on iOS, where motion events only flow after a tap grants access, so a
// scene using useTilt can follow the phone's tilt. Renders nothing elsewhere, and hides once
// motion data arrives or the prompt is answered. Position it with className. (Ported from Synapse.)
export default function MotionButton({ className = "" }) {
  // false on the server and during hydration, then the real value.
  const supported = useSyncExternalStore(noSubscribe, isIOSMotion, () => false);
  const [done, setDone] = useState(false);

  // Already granted earlier in this session: events arrive on their own, hide the pill.
  useEffect(() => {
    if (!supported) return;
    const onOrientation = (event) => {
      if (event.beta !== null) setDone(true);
    };
    window.addEventListener("deviceorientation", onOrientation);
    return () => window.removeEventListener("deviceorientation", onOrientation);
  }, [supported]);

  if (!supported || done) return null;

  const enable = async () => {
    try {
      await window.DeviceOrientationEvent.requestPermission();
    } catch {
      // Denied or not allowed here: the scene keeps following touch instead.
    }
    setDone(true);
  };

  return (
    <button
      type="button"
      onClick={enable}
      className={`flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-4 text-xs text-white backdrop-blur ${className}`}
    >
      Enable motion <span aria-hidden="true">✦</span>
    </button>
  );
}
