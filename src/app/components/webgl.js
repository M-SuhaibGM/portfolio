let cached;

// True if this browser can create a WebGL context. Probed once, then cached.
// Client-only: call it from effects/handlers, never during SSR.
export default function hasWebGL() {
  if (cached !== undefined) return cached;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    cached = !!gl;
    // Release the probe context right away; browsers cap how many can be alive.
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    cached = false;
  }
  return cached;
}
