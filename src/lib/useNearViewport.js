"use client";
import { useEffect, useState } from "react";

// True while the element matching `selector` is within `rootMargin` of the viewport. Mount WebGL
// scenes on this so they load just before scrolling into view and free their GL context far away.
// Starts false; the observer reports the real state right after it attaches.
export function useNearViewport(selector, rootMargin = "200px") {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const target = document.querySelector(selector);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin });
    observer.observe(target);
    return () => observer.disconnect();
  }, [selector, rootMargin]);

  return near;
}

export default useNearViewport;
