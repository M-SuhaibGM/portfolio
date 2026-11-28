import { useSyncExternalStore } from "react";

// Media queries behind the device flags. CSS that gates on the same thing should use the same queries.
export const MOBILE_QUERY = "(max-width: 768px)";
export const TOUCH_QUERY = "(hover: none)";
// A mouse or trackpad: hover-only effects (custom cursor, magnetic links) only run when this matches.
export const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

// Server render and the first client render (hydration): assume a capable desktop. Components only
// act on these flags after mount, so the real values take over before anything is drawn.
const SERVER_DEVICE = { isMobile: false, isTouch: false, lowPower: false, finePointer: false };

function detectLowPower() {
  // deviceMemory is Chromium-only (GB, capped at 8); elsewhere only the core count decides.
  const { deviceMemory } = navigator;
  const cores = navigator.hardwareConcurrency;
  return (deviceMemory !== undefined && deviceMemory <= 4) || (cores > 0 && cores <= 4);
}

let current;
const listeners = new Set();
// Kept referenced so the change listeners stay attached for the whole session.
let queries;

const read = (lowPower) => ({
  isMobile: queries.mobile.matches,
  isTouch: queries.touch.matches,
  lowPower,
  finePointer: queries.fine.matches,
});

// Current flags: { isMobile, isTouch, lowPower, finePointer }. Outside React (stores) call this;
// inside components use useDevice() so they re-render on change.
export function getDevice() {
  if (typeof window === "undefined") return SERVER_DEVICE;
  if (!current) {
    queries = {
      mobile: window.matchMedia(MOBILE_QUERY),
      touch: window.matchMedia(TOUCH_QUERY),
      fine: window.matchMedia(FINE_POINTER_QUERY),
    };
    const lowPower = detectLowPower();
    current = read(lowPower);
    // A new object only on change, so useSyncExternalStore sees a stable snapshot.
    const onChange = () => {
      current = read(lowPower);
      listeners.forEach((listener) => listener());
    };
    Object.values(queries).forEach((query) => query.addEventListener("change", onChange));
  }
  return current;
}

export function subscribeDevice(listener) {
  getDevice(); // make sure the media listeners are attached
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useDevice() {
  return useSyncExternalStore(subscribeDevice, getDevice, () => SERVER_DEVICE);
}

export default useDevice;
