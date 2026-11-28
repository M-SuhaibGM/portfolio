import { useMediaQuery, REDUCED_MOTION_QUERY } from "@/lib/media";
import hasWebGL from "./webgl";

// True on viewports >= minWidth px without a reduced-motion preference, and only if WebGL works.
// False on SSR/first paint and small screens, so they never load three.js.
export default function useShow3D(minWidth = 768) {
  const wide = useMediaQuery(`(min-width: ${minWidth}px)`);
  const reduced = useMediaQuery(REDUCED_MOTION_QUERY);
  return wide && !reduced && hasWebGL();
}
