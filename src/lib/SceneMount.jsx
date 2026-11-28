"use client";
import { useEffect, useId, useRef, useState } from "react";
import { create } from "zustand";

// Budget is 2 live canvases; the fixed Background3D always holds one, so scenes mounted here get the other.
const MAX_SCENES = 1;
const useSlots = create(() => ({ ids: [] }));
const claim = (id) =>
  useSlots.setState((s) => (s.ids.includes(id) || s.ids.length >= MAX_SCENES ? s : { ids: [...s.ids, id] }));
const release = (id) => useSlots.setState((s) => (s.ids.includes(id) ? { ids: s.ids.filter((x) => x !== id) } : s));

// Mounts children (a lazy <Canvas> scene) only while this box is within `margin` of the viewport
// (default 1 viewport, on every side) and a canvas slot is free; unmounts them when it scrolls away,
// freeing the GL context. Size the box with className/style so the layout doesn't jump.
export default function SceneMount({ children, margin = "100%", className, style, ...rest }) {
  const id = useId();
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  const canClaim = useSlots((s) => s.ids.includes(id) || s.ids.length < MAX_SCENES);
  const active = useSlots((s) => s.ids.includes(id));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: margin });
    observer.observe(el);
    return () => observer.disconnect();
  }, [margin]);

  useEffect(() => {
    if (near) claim(id);
    else release(id);
  }, [near, canClaim, id]);
  useEffect(() => () => release(id), [id]);

  return (
    <div ref={ref} className={className} style={style} {...rest}>
      {near && active ? children : null}
    </div>
  );
}
