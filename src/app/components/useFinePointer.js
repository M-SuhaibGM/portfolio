import { useEffect, useState } from "react";

// True only for devices with a real hovering pointer (mouse/trackpad) and no reduced-motion
// preference. Starts false so SSR, touch devices and reduced-motion users never get the
// cursor/magnetic effects.
export default function useFinePointer() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setOn(fine.matches && !reduced.matches);
    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);
  return on;
}
