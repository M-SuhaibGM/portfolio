import { useDevice } from "@/lib/useDevice";
import { REDUCED_MOTION_QUERY, useMediaQuery } from "@/lib/media";

// True only for devices with a real hovering pointer (mouse/trackpad) and no reduced-motion
// preference. False on SSR, touch devices and for reduced-motion users, so they never get the
// cursor/magnetic effects.
export default function useFinePointer() {
  const { finePointer } = useDevice();
  const reduced = useMediaQuery(REDUCED_MOTION_QUERY);
  return finePointer && !reduced;
}
