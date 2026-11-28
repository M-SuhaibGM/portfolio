"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { easing } from "maath";
import { AdditiveBlending, Color, NormalBlending, Vector2 } from "three";
import { useTheme } from "next-themes";
import hasWebGL from "./webgl";
import { useMediaQuery, REDUCED_MOTION_QUERY } from "@/lib/media";
import { useFxStore, useQualityStore } from "@/lib/store";
import QualityMonitor from "@/lib/QualityMonitor";

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

const DESKTOP_COUNT = 15000;
const MOBILE_COUNT = 5000;

// Sections in page order. The shape follows whichever one is on screen.
const SECTION_IDS = ["home", "about", "skills", "experience", "projects", "contact"];
// Shape per section: 0 sphere, 1 sine-wave plane, 2 torus knot, 3 DNA helix, 4 cube grid.
const SECTION_SHAPE = [0, 1, 2, 3, 4, 0];
const LAST = SECTION_IDS.length - 1;

const BURST_SECONDS = 1.6; // intro: particles fly out from the centre into the hero shape
const RING_SECONDS = 0.45; // menu: damping time toward / away from the ring

const FALLBACK_ACCENT = "rgb(194, 101, 61)";
const FALLBACK_TEXT = "rgb(28, 25, 23)";

/* ------------------------------------------------------------------ */
/* Shapes                                                              */
/* ------------------------------------------------------------------ */

// Small seeded PRNG so a given particle count always produces the same shapes.
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sphereShape(n, rand) {
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const radius = 3.6 * (0.94 + rand() * 0.12);
    out[i * 3] = Math.cos(theta) * r * radius;
    out[i * 3 + 1] = y * radius;
    out[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return out;
}

function wavePlaneShape(n, rand) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const x = (rand() - 0.5) * 14;
    const z = (rand() - 0.5) * 9;
    const y = Math.sin(x * 0.7) * 0.7 + Math.cos(z * 0.9 + x * 0.25) * 0.55 - 0.6;
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

function torusKnotShape(n, rand) {
  const out = new Float32Array(n * 3);
  const p = 2;
  const q = 3;
  for (let i = 0; i < n; i++) {
    const t = rand() * Math.PI * 2;
    const r = Math.cos(q * t) + 2;
    const x = r * Math.cos(p * t);
    const y = r * Math.sin(p * t);
    const z = -Math.sin(q * t);
    // Thicken the curve into a tube.
    const a = rand() * Math.PI * 2;
    const rr = Math.sqrt(rand()) * 0.32;
    out[i * 3] = x * 1.25 + Math.cos(a) * rr;
    out[i * 3 + 1] = y * 1.25 + Math.sin(a) * rr;
    out[i * 3 + 2] = z * 1.25 + (rand() - 0.5) * rr;
  }
  return out;
}

function dnaShape(n, rand) {
  const out = new Float32Array(n * 3);
  const height = 9;
  const radius = 1.7;
  const turns = 2.2; // full rotations over the height
  for (let i = 0; i < n; i++) {
    const y = (rand() - 0.5) * height;
    const phase = (y / height) * turns * Math.PI * 2;
    let x;
    let z;
    if (rand() < 0.78) {
      // Two backbone strands, half a turn apart.
      const a = phase + (rand() < 0.5 ? 0 : Math.PI);
      x = Math.cos(a) * radius + (rand() - 0.5) * 0.28;
      z = Math.sin(a) * radius + (rand() - 0.5) * 0.28;
    } else {
      // Base-pair rungs between the strands, at fixed intervals along y.
      const rung = Math.round(y * 2.4) / 2.4;
      const ra = (rung / height) * turns * Math.PI * 2;
      const k = rand() * 2 - 1;
      x = Math.cos(ra) * radius * k;
      z = Math.sin(ra) * radius * k;
      out[i * 3 + 1] = rung + (rand() - 0.5) * 0.06;
      out[i * 3] = x;
      out[i * 3 + 2] = z;
      continue;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

function cubeGridShape(n, rand) {
  const out = new Float32Array(n * 3);
  const half = 3;
  const divisions = 14; // lattice nodes per face edge
  for (let i = 0; i < n; i++) {
    const face = Math.floor(rand() * 6);
    const u = (Math.round(rand() * divisions) / divisions) * 2 - 1;
    const v = (Math.round(rand() * divisions) / divisions) * 2 - 1;
    const s = face % 2 === 0 ? 1 : -1;
    const axis = Math.floor(face / 2);
    const c = [u, v];
    const p = [0, 0, 0];
    p[axis] = s;
    p[(axis + 1) % 3] = c[0];
    p[(axis + 2) % 3] = c[1];
    out[i * 3] = p[0] * half;
    out[i * 3 + 1] = p[1] * half;
    out[i * 3 + 2] = p[2] * half;
  }
  return out;
}

function buildShapes(count) {
  const rand = mulberry32(1337 + count);
  const fns = [sphereShape, wavePlaneShape, torusKnotShape, dnaShape, cubeGridShape];
  const shapes = fns.map((fn) => fn(count, rand));
  const randoms = new Float32Array(count * 2);
  for (let i = 0; i < randoms.length; i++) randoms[i] = rand();
  return { shapes, randoms };
}

/* ------------------------------------------------------------------ */
/* Shaders                                                             */
/* ------------------------------------------------------------------ */

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uFrom;
  uniform float uTo;
  uniform float uMorph;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uBurst;
  uniform float uMenu;
  uniform vec2 uRing;
  uniform vec3 uAccent;
  uniform vec3 uText;

  attribute vec3 aShape1;
  attribute vec3 aShape2;
  attribute vec3 aShape3;
  attribute vec3 aShape4;
  attribute vec2 aRand;

  varying vec3 vColor;
  varying float vAlpha;

  // Simplex noise (Ashima Arts / Ian McEwan, MIT)
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  // 'position' holds shape 0; the others are custom attributes.
  vec3 shapeAt(float i) {
    if (i < 0.5) return position;
    if (i < 1.5) return aShape1;
    if (i < 2.5) return aShape2;
    if (i < 3.5) return aShape3;
    return aShape4;
  }

  void main() {
    vec3 base = mix(shapeAt(uFrom), shapeAt(uTo), uMorph);

    // Menu ring: a rotating elliptical band in the screen plane (uRing = its half-size), derived from
    // the two per-particle randoms so it needs no extra attribute.
    float ra = aRand.x * 6.2831853 + uTime * 0.15;
    float rj = fract(aRand.x * 7.31 + aRand.y * 13.7);
    vec3 ring = vec3(cos(ra) * (uRing.x + (aRand.y - 0.5) * 0.7), sin(ra) * (uRing.y + (aRand.y - 0.5) * 0.7), (rj - 0.5) * 1.2);
    base = mix(base, ring, smoothstep(0.0, 1.0, uMenu));

    // Per-particle noise drift. Extra scatter while mid-morph, so shapes dissolve
    // and re-form instead of sliding rigidly.
    float scatter = max(sin(3.14159265 * uMorph), sin(3.14159265 * uMenu));
    vec3 np = base * 0.32 + vec3(0.0, 0.0, uTime * 0.12);
    vec3 drift = vec3(
      snoise(np),
      snoise(np + vec3(17.3, 3.1, 0.0)),
      snoise(np + vec3(0.0, 41.7, 9.2))
    );
    vec3 pos = base + drift * (0.22 + scatter * (0.9 + aRand.x * 1.6));

    // Intro burst: every particle starts at the centre and flies out, staggered by its random.
    float bt = clamp(uBurst * 1.5 - aRand.x * 0.5, 0.0, 1.0);
    pos *= 1.0 - pow(1.0 - bt, 3.0);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    gl_PointSize = uSize * (0.55 + aRand.y * 0.9) * uPixelRatio * (9.0 / -mv.z);

    // Mostly accent, with the odd text-coloured spark.
    vColor = mix(uAccent, uText, smoothstep(0.78, 1.0, aRand.y) * 0.75);
    vAlpha = (0.6 + 0.4 * sin(uTime * 1.1 + aRand.x * 40.0)) * smoothstep(0.0, 0.15, bt);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uOpacity;
  uniform float uFade;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    // Soft glow: bright core with a smooth, long falloff.
    float glow = pow(1.0 - d * 2.0, 1.5);
    gl_FragColor = vec4(vColor, glow * vAlpha * uOpacity * uFade);
    #include <colorspace_fragment>
  }
`;

/* ------------------------------------------------------------------ */
/* Helpers / hooks                                                     */
/* ------------------------------------------------------------------ */

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// Reads a space-separated RGB triplet CSS var (e.g. "194 101 61") as a CSS colour string.
function readThemeColor(name, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const parts = raw.split(/\s+/).map(Number);
  if (parts.length < 3 || parts.some(Number.isNaN)) return fallback;
  return `rgb(${parts[0]}, ${parts[1]}, ${parts[2]})`;
}

function usePageVisible() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const update = () => setVisible(document.visibilityState !== "hidden");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return visible;
}

// Where the page is, as a float over SECTION_IDS: 0 = home ... 5 = contact.
// Section centres are measured on resize / layout change; the scroll handler only does maths.
function useSectionTarget() {
  const target = useRef(0);

  useEffect(() => {
    let centers = null; // document-space centre of each section, or null if they're absent
    let frame = 0;

    const measure = () => {
      const els = SECTION_IDS.map((id) => document.getElementById(id));
      if (els.some((el) => !el)) {
        centers = null;
        return;
      }
      centers = els.map((el) => {
        const r = el.getBoundingClientRect();
        return r.top + window.scrollY + r.height / 2;
      });
    };

    const update = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = clamp(window.scrollY / max, 0, 1);
      if (!centers) {
        // No sections on this page (e.g. a project page): spread the shapes over the scroll.
        target.current = progress * LAST;
        return;
      }
      // The probe slides from the top of the viewport (scroll 0) to the bottom (scroll max),
      // so the first and last sections are reached even though they can't reach mid-screen.
      const probe = window.scrollY + window.innerHeight * progress;
      let idx = 0;
      if (probe >= centers[LAST]) idx = LAST;
      else if (probe > centers[0]) {
        let i = 0;
        while (i < LAST - 1 && probe > centers[i + 1]) i++;
        idx = i + (probe - centers[i]) / Math.max(1, centers[i + 1] - centers[i]);
      }
      target.current = clamp(idx, 0, LAST);
    };

    const remeasure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        measure();
        update();
      });
    };

    measure();
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", remeasure);
    // Images, fonts and reveal animations change the page height after mount.
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", remeasure);
      ro.disconnect();
    };
  }, []);

  return target;
}

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

function Particles({ count, animated }) {
  const { resolvedTheme } = useTheme();
  const invalidate = useThree((s) => s.invalidate);
  const viewport = useThree((s) => s.viewport);

  const tilt = useRef(); // follows the mouse
  const spin = useRef(); // constant slow rotation
  const material = useRef();
  const sectionTarget = useSectionTarget();
  const mouse = useRef({ x: 0, y: 0 });
  const progress = useRef({ value: sectionTarget.current });
  const menu = useRef({ value: 0 });
  const burst = useRef({ start: null, value: useFxStore.getState().intro === "done" ? 1 : 0 });

  const { shapes, randoms } = useMemo(() => buildShapes(count), [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uFrom: { value: 0 },
      uTo: { value: 0 },
      uMorph: { value: 0 },
      uSize: { value: 3 },
      uPixelRatio: { value: 1 },
      uBurst: { value: 0 },
      uMenu: { value: 0 },
      uRing: { value: new Vector2(3.5, 5) },
      uOpacity: { value: 0.9 },
      uFade: { value: 1 },
      uAccent: { value: new Color(FALLBACK_ACCENT) },
      uText: { value: new Color(FALLBACK_TEXT) },
    }),
    []
  );

  // Theme -> colour uniforms, blending and opacity. next-themes applies the .dark class in an
  // effect that can run after ours, so a class observer makes sure we end on the final value.
  useEffect(() => {
    const apply = () => {
      const mat = material.current;
      if (!mat) return;
      const dark = document.documentElement.classList.contains("dark");
      uniforms.uAccent.value.set(readThemeColor("--theme-accent", FALLBACK_ACCENT));
      uniforms.uText.value.set(readThemeColor("--theme-text", FALLBACK_TEXT));
      // Dark: additive glow. Light: normal blending at lower opacity so it doesn't muddy the page.
      mat.blending = dark ? AdditiveBlending : NormalBlending;
      uniforms.uOpacity.value = dark ? 0.75 : 0.6;
      uniforms.uSize.value = dark ? 3.6 : 3.4;
      invalidate();
    };
    apply();
    const frame = requestAnimationFrame(apply);
    const observer = new MutationObserver(apply);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [resolvedTheme, uniforms, invalidate]);

  // With frameloop="demand" (reduced motion) nothing redraws on its own, so cue changes ask for a frame.
  useEffect(() => useFxStore.subscribe(() => invalidate()), [invalidate]);

  // Mouse tilt (the canvas is pointer-events:none, so listen on the window).
  useEffect(() => {
    if (!animated) return;
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [animated]);

  useFrame((state, rawDelta) => {
    const delta = animated ? Math.min(rawDelta, 0.05) : 0;

    // Section index -> eased float -> (from, to, morph).
    if (animated) easing.damp(progress.current, "value", sectionTarget.current, 0.55, delta);
    else progress.current.value = sectionTarget.current;
    const s = clamp(progress.current.value, 0, LAST - 1e-4);
    const i = Math.floor(s);
    // Hold each shape for most of its section; morph in the stretch between two sections.
    uniforms.uFrom.value = SECTION_SHAPE[i];
    uniforms.uTo.value = SECTION_SHAPE[i + 1];
    uniforms.uMorph.value = smoothstep(0.25, 0.75, s - i);
    // The contact section has its own globe, so the particles fade out as it arrives.
    uniforms.uFade.value = 1 - smoothstep(LAST - 0.7, LAST - 0.2, progress.current.value);

    // Intro: collapsed while the preloader runs, then a timed burst; reduced motion skips straight to 1.
    const fx = useFxStore.getState();
    const b = burst.current;
    if (!animated || fx.intro === "done") b.value = 1;
    else if (fx.intro === "playing") {
      b.start ??= state.clock.elapsedTime;
      b.value = clamp((state.clock.elapsedTime - b.start) / BURST_SECONDS, 0, 1);
      if (b.value === 1) useFxStore.setState({ intro: "done" });
    }
    uniforms.uBurst.value = b.value;

    // Menu: ring weight follows the store.
    if (animated) easing.damp(menu.current, "value", fx.menuOpen ? 1 : 0, RING_SECONDS, rawDelta);
    else menu.current.value = fx.menuOpen ? 1 : 0;
    uniforms.uMenu.value = menu.current.value;

    uniforms.uTime.value += delta;
    uniforms.uPixelRatio.value = state.gl.getPixelRatio();

    const ringWeight = menu.current.value;
    if (spin.current) spin.current.rotation.y += delta * 0.06 * (1 - ringWeight);
    if (tilt.current) {
      // The ring faces the screen, so tilt and sideways offset fade out while it is up.
      const free = 1 - ringWeight;
      easing.damp(tilt.current.rotation, "x", -mouse.current.y * 0.14 * free, 0.5, delta);
      easing.damp(tilt.current.rotation, "y", mouse.current.x * 0.2 * free, 0.5, delta);
      // Keep shapes inside narrow (portrait) viewports.
      const scale = clamp(viewport.width / 11, 0.5, 1);
      tilt.current.scale.setScalar(scale);
      // On wide screens sit right of centre, clear of the left-aligned hero copy.
      tilt.current.position.x = (viewport.width > 11 ? viewport.width * 0.18 : 0) * free;
      // Ring size in local units, so it encloses the link list whatever the screen (scale cancels out).
      uniforms.uRing.value.set(
        Math.min(viewport.width * 0.46, 4.2) / scale,
        Math.min(viewport.height * 0.4, 5) / scale
      );
    }
    // Face the ring forward: ease the spin back to the nearest whole turn while the menu is up.
    if (spin.current && ringWeight > 0.01) {
      const turn = Math.PI * 2;
      const nearest = Math.round(spin.current.rotation.y / turn) * turn;
      spin.current.rotation.y += (nearest - spin.current.rotation.y) * Math.min(1, ringWeight * rawDelta * 6);
    }
  });

  return (
    <group ref={tilt}>
      <group ref={spin}>
        <points key={count} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" array={shapes[0]} count={count} itemSize={3} />
            <bufferAttribute attach="attributes-aShape1" array={shapes[1]} count={count} itemSize={3} />
            <bufferAttribute attach="attributes-aShape2" array={shapes[2]} count={count} itemSize={3} />
            <bufferAttribute attach="attributes-aShape3" array={shapes[3]} count={count} itemSize={3} />
            <bufferAttribute attach="attributes-aShape4" array={shapes[4]} count={count} itemSize={3} />
            <bufferAttribute attach="attributes-aRand" array={randoms} count={count} itemSize={2} />
          </bufferGeometry>
          <shaderMaterial
            ref={material}
            vertexShader={vertexShader}
            fragmentShader={fragmentShader}
            uniforms={uniforms}
            transparent
            depthWrite={false}
            depthTest={false}
          />
        </points>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Fallback + export                                                   */
/* ------------------------------------------------------------------ */

// No WebGL: a static glow built from the theme tokens (follows light/dark automatically).
function GradientFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0"
      style={{
        zIndex: -1,
        background: [
          "radial-gradient(ellipse 60% 50% at 18% 12%, rgb(var(--theme-accent) / 0.16), transparent 70%)",
          "radial-gradient(ellipse 55% 45% at 85% 78%, rgb(var(--theme-accent) / 0.10), transparent 70%)",
          "radial-gradient(ellipse 80% 60% at 50% 50%, rgb(var(--theme-muted-bg) / 0.5), transparent 80%)",
        ].join(", "),
      }}
    />
  );
}

export default function Background3D() {
  // null until mounted: the server HTML has nothing here, so the first client render must match
  // it even when the lazy chunk is already loaded during hydration.
  const [supported, setSupported] = useState(null);
  useEffect(() => setSupported(hasWebGL()), []);
  const [contextLost, setContextLost] = useState(false);
  const reducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);
  const small = useMediaQuery("(max-width: 767px)");
  const low = useQualityStore((s) => s.quality === "low");
  const visible = usePageVisible();
  const menuOpen = useFxStore((s) => s.menuOpen);

  if (supported === null) return null;
  if (!supported || contextLost) return <GradientFallback />;

  const animated = !reducedMotion;
  // Reduced motion: "demand" renders one frame (plus one per theme/resize change) and stops.
  // Hidden tab: "never" pauses the loop entirely.
  const frameloop = !animated ? "demand" : visible ? "always" : "never";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0"
      // While the mobile menu is open the canvas rises above its backdrop (but below its links).
      style={{ zIndex: menuOpen ? 55 : -1 }}
    >
      <Canvas
        frameloop={frameloop}
        dpr={low ? 1 : [1, 1.5]}
        gl={{ alpha: true, antialias: false }}
        camera={{ position: [0, 0, 9], fov: 50, near: 0.1, far: 60 }}
        style={{ background: "transparent" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        {animated && <QualityMonitor />}
        <Particles count={small || low ? MOBILE_COUNT : DESKTOP_COUNT} animated={animated} />
      </Canvas>
    </div>
  );
}
