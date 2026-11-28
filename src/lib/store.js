import { create } from "zustand";
import { getDevice, subscribeDevice } from "./useDevice";

// Shared state read inside useFrame via getState(); React context can't cross the R3F canvas boundary.

// Page position as a float over the sections (0 = home ... n-1 = last), published by the scroll provider.
// activeSection is the id of the section nearest the top of the screen.
export const useScrollStore = create((set) => ({
  progress: 0,
  activeSection: "home",
  setProgress: (progress, activeSection) =>
    set((state) => ({ progress, activeSection: activeSection ?? state.activeSection })),
}));

// Cross-component cues for the particle scene. intro: "pending" (preloader running, particles collapsed
// at the centre) -> "playing" (burst into the hero) -> "done". menuOpen: the mobile menu is up, so the
// particles gather into a ring around the links.
export const useFxStore = create(() => ({ intro: "pending", menuOpen: false }));

// An opaque section fills the screen, so the scene behind it can stop rendering.
export const useSceneStore = create(() => ({ covered: false }));

// "low" = fewer particles, dpr 1, no bloom / transmission. Low on mobile, touch or low-power
// devices, or once the frame rate has proven too slow (markSlowDevice).
const deriveQuality = (slowDevice) => {
  const { isMobile, isTouch, lowPower } = getDevice();
  return isMobile || isTouch || lowPower || slowDevice ? "low" : "high";
};

export const useQualityStore = create((set, get) => {
  // Client: read the device up front so the first frame uses the right quality, and follow changes.
  // Server: stays "high"; only the client-only canvas reads it, so no hydration mismatch.
  if (typeof window !== "undefined") {
    subscribeDevice(() => set({ quality: deriveQuality(get().slowDevice) }));
  }
  return { slowDevice: false, quality: deriveQuality(false) };
});

// Called by a PerformanceMonitor when the frame rate stays too low. Set once, never reset.
export function markSlowDevice() {
  useQualityStore.setState({ slowDevice: true, quality: "low" });
}
