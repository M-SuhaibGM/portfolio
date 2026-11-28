import { useEffect, useState } from "react";

// True on viewports >= minWidth px without a reduced-motion preference. Starts false so
// SSR/first paint and small screens never load three.js.
export default function useShow3D(minWidth = 768) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const wide = window.matchMedia(`(min-width: ${minWidth}px)`);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setShow(wide.matches && !reduced.matches);
    update();
    wide.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, [minWidth]);
  return show;
}
