"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useTheme } from "next-themes";
import { AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, Color, CanvasTexture, MathUtils, NormalBlending, SRGBColorSpace, DoubleSide } from "three";
import { REDUCED_MOTION_QUERY, useMediaQuery } from "@/lib/media";
import { useQualityStore } from "@/lib/store";
import { useDevice } from "@/lib/useDevice";
import QualityMonitor from "@/lib/QualityMonitor";

const RADIUS = 1.3;
const TILT = MathUtils.degToRad(20); // axial tilt toward the viewer
const START_LNG = 60; // which longitude faces the camera first
const AUTO_SPIN = 0.05; // radians per second
const CLOUD_SPIN = 0.012; // clouds drift on top of the Earth's spin
const MOBILE_SCALE = 0.8;
const FOCUS_SHIFT = 0.22; // fraction of the view width the Earth slides left when the focus section arrives
const FOCUS_TURN = 1.1; // extra radians it spins on the way
const SKY_TILT = 0.5; // radians: the Milky Way runs diagonally behind the Earth
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => t * t * (3 - 2 * t);

// Fixed "sun" in camera space (upper left, in front): the lit side always faces the viewer.
const SUN = /* glsl */ `const vec3 SUN = normalize(vec3(-0.6, 0.45, 0.75));`;

const surfaceVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Lambert lighting: brightness = how directly the surface faces the sun, plus ambient so night isn't black.
const earthFragment = /* glsl */ `
  uniform sampler2D uMap;
  varying vec2 vUv;
  varying vec3 vNormal;
  ${SUN}
  void main() {
    vec3 color = texture2D(uMap, vUv).rgb;
    float light = 0.18 + 0.82 * max(dot(normalize(vNormal), SUN), 0.0);
    gl_FragColor = vec4(color * light * vec3(1.2, 1.1, 0.95), 1.0); // warm sunlight
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// Clouds are white on black: brightness becomes opacity.
const cloudFragment = /* glsl */ `
  uniform sampler2D uMap;
  varying vec2 vUv;
  varying vec3 vNormal;
  ${SUN}
  void main() {
    vec4 tex = texture2D(uMap, vUv);
    float alpha = dot(tex.rgb, vec3(0.333)) * tex.a;
    float light = 0.15 + 0.85 * max(dot(normalize(vNormal), SUN), 0.0);
    gl_FragColor = vec4(vec3(light) * vec3(1.0, 0.93, 0.86), alpha * 0.85);
    #include <colorspace_fragment>
  }
`;

// Milky Way backdrop: a huge inside-out sphere painted with a bright, noisy band (galactic plane = y == 0)
// split by dark dust lanes, plus a warm glow toward the core.
const skyVertex = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const skyFragment = /* glsl */ `
  varying vec3 vDir;
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float vnoise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; }
    return v;
  }
  void main() {
    vec3 d = normalize(vDir);
    float lat = d.y;
    // Ragged band edge: warp the latitude with low-frequency noise so it isn't a perfect stripe.
    float warp = (fbm(d * 4.0) - 0.5) * 0.22;
    float l = lat + warp;
    float band = exp(-pow(l / 0.30, 2.0));
    float core = exp(-pow(l / 0.11, 2.0));
    float cloud = fbm(d * 11.0);            // star-cloud structure
    float fine = fbm(d * 34.0);             // grain
    float lanes = smoothstep(0.52, 0.72, fbm(d * 7.0 + 3.0)) * exp(-pow(l / 0.17, 2.0)); // dark dust
    vec3 cool = vec3(0.30, 0.20, 0.30);
    vec3 warm = vec3(0.85, 0.50, 0.28);
    vec3 col = mix(cool, warm, core * (0.4 + cloud)) * (0.25 + 1.1 * cloud) * (0.7 + 0.6 * fine);
    col *= band;
    col *= 1.0 - 0.85 * lanes;
    col += vec3(0.05, 0.06, 0.12) * band * 0.5; // faint diffuse haze
    gl_FragColor = vec4(vec3(0.0012, 0.0016, 0.004) + col * 0.11, 1.0);
    #include <colorspace_fragment>
  }
`;

// Individual stars: mostly crowded into the band (bell-shaped latitude), some scattered everywhere. Real
// star colours (blue-white to orange), a few bright ones, gentle twinkle. Points are generated inside the
// cone the camera can see, so none are wasted behind it.
const starVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aPhase;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vColor = aColor;
    vAlpha = 0.8 + 0.2 * sin(uTime * (0.6 + aPhase * 0.8) + aPhase * 40.0);
    gl_PointSize = aSize * uPixelRatio;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const starFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float core = pow(1.0 - d, 2.2);
    gl_FragColor = vec4(vColor, core * vAlpha);
    #include <colorspace_fragment>
  }
`;

// Same points as above, but one flat colour (the theme accent) instead of per-star tints.
const accentStarFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    gl_FragColor = vec4(uColor, pow(1.0 - d, 2.2) * vAlpha);
    #include <colorspace_fragment>
  }
`;

const STAR_TINTS = [
  [0.68, 0.78, 1.0], // blue-white
  [0.85, 0.9, 1.0],
  [1.0, 1.0, 1.0],
  [1.0, 0.93, 0.78], // yellow
  [1.0, 0.78, 0.58], // orange
];

// Seeded so the same sky is drawn every visit.
function rng(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildStars(bandCount, fieldCount, spread = 1) {
  const rand = rng(2024);
  const n = bandCount + fieldCount;
  const position = new Float32Array(n * 3);
  const color = new Float32Array(n * 3);
  const size = new Float32Array(n);
  const phase = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const inBand = i < bandCount;
    let lat;
    let lon;
    if (inBand) {
      const g = Math.sqrt(-2 * Math.log(rand() || 1e-6)) * Math.cos(2 * Math.PI * rand()); // gaussian
      lat = g * 0.2;
      lon = (rand() - 0.5) * 2.4;
    } else {
      lat = (rand() - 0.5) * 1.5 * spread;
      lon = (rand() - 0.5) * 2.6 * spread;
    }
    // Looking down -z: lon 0 is straight ahead.
    const r = 80;
    position[i * 3] = r * Math.cos(lat) * Math.sin(lon);
    position[i * 3 + 1] = r * Math.sin(lat);
    position[i * 3 + 2] = -r * Math.cos(lat) * Math.cos(lon);
    const tint = STAR_TINTS[Math.floor(rand() * STAR_TINTS.length)];
    const dim = inBand ? 0.35 + rand() * 0.5 : 0.5 + rand() * 0.5;
    color.set([tint[0] * dim, tint[1] * dim, tint[2] * dim], i * 3);
    const bright = rand();
    size[i] = bright > 0.992 ? 4.5 + rand() * 2 : bright > 0.95 ? 2.4 + rand() : 0.9 + rand() * 1.1;
    phase[i] = rand();
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(position, 3));
  geometry.setAttribute("aColor", new BufferAttribute(color, 3));
  geometry.setAttribute("aSize", new BufferAttribute(size, 1));
  geometry.setAttribute("aPhase", new BufferAttribute(phase, 1));
  return geometry;
}

function Sky({ low, reduceMotion }) {
  const ref = useRef();
  const geometry = useMemo(() => (low ? buildStars(2500, 600) : buildStars(7000, 1500)), [low]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPixelRatio: { value: 1 } }), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame((state, delta) => {
    uniforms.uPixelRatio.value = state.gl.getPixelRatio();
    if (reduceMotion) return;
    uniforms.uTime.value += delta;
    ref.current.rotation.z += delta * 0.004; // the whole sky drifts very slowly
  });
  return (
    <group ref={ref} rotation-z={SKY_TILT}>
      <mesh renderOrder={-2}>
        <sphereGeometry args={[100, 32, 32]} />
        <shaderMaterial vertexShader={skyVertex} fragmentShader={skyFragment} side={BackSide} depthWrite={false} />
      </mesh>
      <points geometry={geometry} renderOrder={-1} frustumCulled={false}>
        <shaderMaterial
          vertexShader={starVertex}
          fragmentShader={starFragment}
          uniforms={uniforms}
          blending={AdditiveBlending}
          transparent
          depthWrite={false}
        />
      </points>
    </group>
  );
}

// Stars in the theme accent colour, scattered over the part of the sky the camera sees, around the Earth.
function AccentStars({ color, dark, low, reduceMotion }) {
  const ref = useRef();
  const invalidate = useThree((s) => s.invalidate);
  const geometry = useMemo(() => buildStars(0, low ? 120 : 260, 0.5), [low]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPixelRatio: { value: 1 }, uColor: { value: new Color() } }), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => {
    uniforms.uColor.value.set(color);
    invalidate();
  }, [color, uniforms, invalidate]);
  useFrame((state, delta) => {
    uniforms.uPixelRatio.value = state.gl.getPixelRatio();
    if (reduceMotion) return;
    uniforms.uTime.value += delta;
    ref.current.rotation.z += delta * 0.004;
  });
  return (
    <group ref={ref}>
      <points geometry={geometry} renderOrder={-1} frustumCulled={false}>
        <shaderMaterial
          key={dark ? "dark" : "light"}
          vertexShader={starVertex}
          fragmentShader={accentStarFragment}
          uniforms={uniforms}
          blending={dark ? AdditiveBlending : NormalBlending}
          transparent
          depthWrite={false}
        />
      </points>
    </group>
  );
}

// Contact-themed icons (24x24 stroke paths) that orbit the Earth: mail, chat, phone, pin, send, @.
const CONTACT_ICONS = [
  ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "m22 7-10 6L2 7"],
  ["M7.9 20A9 9 0 1 0 4 16.1L2 22Z"],
  ["M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"],
  ["M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z", "M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"],
  ["m22 2-7 20-4-9-9-4Z", "M22 2 11 13"],
  ["M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z", "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"],
];
const ORBIT_RADIUS = 2.05;

// An icon on a round, theme-coloured chip, drawn once to a canvas.
function iconTexture(paths, accent, bg) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  g.beginPath();
  g.arc(64, 64, 60, 0, Math.PI * 2);
  g.globalAlpha = 0.8;
  g.fillStyle = bg;
  g.fill();
  g.globalAlpha = 0.7;
  g.lineWidth = 3;
  g.strokeStyle = accent;
  g.stroke();
  g.globalAlpha = 1;
  g.translate(32, 32);
  g.scale(64 / 24, 64 / 24);
  g.lineWidth = 2;
  g.lineCap = g.lineJoin = "round";
  paths.forEach((d) => g.stroke(new Path2D(d)));
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

// Contact icons circling the Earth on a tilted, faint ring. The Earth hides the ones passing behind it.
function ContactOrbit({ accent, bg, low, reduceMotion }) {
  const ref = useRef();
  const invalidate = useThree((s) => s.invalidate);
  const textures = useMemo(
    () => (low ? CONTACT_ICONS.slice(0, 4) : CONTACT_ICONS).map((paths) => iconTexture(paths, accent, bg)),
    [low, accent, bg],
  );
  useEffect(() => {
    invalidate();
    return () => textures.forEach((t) => t.dispose());
  }, [textures, invalidate]);
  useFrame((_, delta) => {
    if (!reduceMotion) ref.current.rotation.y += delta * 0.12;
  });
  return (
    <group rotation-x={0.4} rotation-z={-0.25}>
      <group ref={ref}>
        <mesh rotation-x={-Math.PI / 2}>
          <ringGeometry args={[ORBIT_RADIUS - 0.006, ORBIT_RADIUS + 0.006, 128]} />
          <meshBasicMaterial color={accent} transparent opacity={0.25} side={DoubleSide} depthWrite={false} toneMapped={false} />
        </mesh>
        {textures.map((map, i) => {
          const a = (i / textures.length) * Math.PI * 2;
          return (
            <sprite key={i} position={[Math.cos(a) * ORBIT_RADIUS, 0, Math.sin(a) * ORBIT_RADIUS]} scale={0.42}>
              <spriteMaterial map={map} transparent depthWrite={false} toneMapped={false} />
            </sprite>
          );
        })}
      </group>
    </group>
  );
}

// Reads where the page is: `visible` fades the whole scene in at `startId` and out after `focusId`;
// `focus` (0 -> 1) is how far `focusId` has arrived. Cheap: two rect reads per scroll frame.
function useScrollState(startId, focusId, invalidate, setFrameloop, reduceMotion) {
  const target = useRef({ visible: 0, focus: 0 });
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const start = document.getElementById(startId);
      const focus = document.getElementById(focusId);
      if (!start || !focus) {
        target.current = { visible: 0, focus: 0 };
        return;
      }
      const vh = window.innerHeight;
      const enter = clamp01((vh - start.getBoundingClientRect().top) / (vh * 0.7));
      const rect = focus.getBoundingClientRect();
      const exit = clamp01(rect.bottom / (vh * 0.6));
      target.current = {
        visible: ease(Math.min(enter, exit)),
        focus: ease(clamp01((vh * 0.9 - rect.top) / (vh * 0.7))),
      };
      if (!reduceMotion && target.current.visible > 0) setFrameloop("always"); // wake from the idle pause
      invalidate();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [startId, focusId, invalidate, setFrameloop, reduceMotion]);
  return target;
}

function Globe({ colors, dark, startId, focusId, wrapRef, low, reduceMotion }) {
  const { isMobile } = useDevice();
  const viewport = useThree((s) => s.viewport);
  const invalidate = useThree((s) => s.invalidate);
  const setFrameloop = useThree((s) => s.setFrameloop);
  const [dayMap, cloudMap] = useTexture(["/textures/earth_day_2048.jpg", "/textures/earth_clouds_1024.png"], (textures) => {
    textures[0].colorSpace = SRGBColorSpace; // photos are sRGB; lets the GPU convert for lighting
    textures[0].anisotropy = 4;
  });
  const moveRef = useRef();
  const spinRef = useRef();
  const cloudsRef = useRef();
  const target = useScrollState(startId, focusId, invalidate, setFrameloop, reduceMotion);
  const frames = useRef(0);
  const shown = useRef({ visible: 0, focus: 0, spin: 0 }); // what is drawn; chases `target`

  const uniforms = useMemo(
    () => ({
      earth: { uMap: { value: dayMap } },
      clouds: { uMap: { value: cloudMap } },
    }),
    [dayMap, cloudMap],
  );

  useFrame((_, delta) => {
    const s = shown.current;
    const t = target.current;
    if (reduceMotion) {
      s.visible = t.visible;
      s.focus = t.focus;
    } else {
      s.visible = MathUtils.damp(s.visible, t.visible, 6, delta);
      s.focus = MathUtils.damp(s.focus, t.focus, 2.5, delta); // slower: the glide to the left is the show
      s.spin += delta * AUTO_SPIN;
      cloudsRef.current.rotation.y += delta * CLOUD_SPIN;
    }
    if (wrapRef.current) wrapRef.current.style.opacity = s.visible.toFixed(3);
    // Centre of the page in the start section; slides left (and turns a little) as the form arrives.
    const shift = isMobile ? 0 : FOCUS_SHIFT;
    moveRef.current.position.x = -viewport.width * shift * s.focus;
    moveRef.current.scale.setScalar((isMobile ? MOBILE_SCALE : 0.92) + 0.08 * s.focus);
    spinRef.current.rotation.y = -Math.PI / 2 - MathUtils.degToRad(START_LNG) + s.spin + FOCUS_TURN * s.focus;

    // Mounted early so textures load and shaders compile; once warmed up, stop drawing until it's needed.
    if (!reduceMotion && ++frames.current > 30 && t.visible === 0 && s.visible < 0.001) setFrameloop("never");
  });

  const segments = low ? 48 : 96;
  return (
    <>
      {dark && <Sky low={low} reduceMotion={reduceMotion} />}
      <AccentStars color={colors.accent} dark={dark} low={low} reduceMotion={reduceMotion} />
      <group ref={moveRef}>
        <ContactOrbit accent={colors.accent} bg={colors.bg} low={low} reduceMotion={reduceMotion} />

        <group rotation-x={TILT}>
          <group ref={spinRef}>
            <mesh>
              <sphereGeometry args={[RADIUS, segments, segments]} />
              <shaderMaterial vertexShader={surfaceVertex} fragmentShader={earthFragment} uniforms={uniforms.earth} />
            </mesh>
            <mesh ref={cloudsRef} scale={1.012}>
              <sphereGeometry args={[RADIUS, segments, segments]} />
              <shaderMaterial
                vertexShader={surfaceVertex}
                fragmentShader={cloudFragment}
                uniforms={uniforms.clouds}
                transparent
                depthWrite={false}
              />
            </mesh>
          </group>
        </group>
      </group>
    </>
  );
}

// A fixed, full-screen Earth in space behind the page. It fades in when `startId` scrolls into view, sits
// centred, then drifts left and turns as `focusId` arrives (make room for content on the right), and fades
// out after `focusId`. Accent-coloured stars always show; the Milky Way shows in dark theme only. Client-only and lazy; mount through SceneMount.
export default function ContactGlobe({ startId = "certificates", focusId = "contact" }) {
  const low = useQualityStore((s) => s.quality === "low");
  const reduceMotion = useMediaQuery(REDUCED_MOTION_QUERY);
  const { resolvedTheme } = useTheme();
  const [ready, setReady] = useState(false);
  const [colors, setColors] = useState({ accent: "#e88d62", bg: "#181615" });
  // Read the accent from the page's CSS variable; next-themes updates the class after children's effects, so wait a frame.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const style = getComputedStyle(document.documentElement);
      const rgb = (name) => {
        const [r, g, b] = style.getPropertyValue(name).trim().split(/\s+/).map(Number);
        return [r, g, b].some(Number.isNaN) || b === undefined ? null : `rgb(${r}, ${g}, ${b})`;
      };
      const accent = rgb("--theme-accent");
      const bg = rgb("--theme-bg");
      if (accent && bg) setColors({ accent, bg });
    });
    return () => cancelAnimationFrame(id);
  }, [resolvedTheme]);
  const wrapRef = useRef(null);

  return (
    <div ref={wrapRef} className="pointer-events-none fixed inset-0 -z-[1]" style={{ opacity: 0 }} aria-hidden="true">
      <div className={`h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
        <Canvas
          frameloop={reduceMotion ? "demand" : "always"}
          dpr={low ? 1 : [1, 1.5]}
          gl={{ antialias: !low, alpha: true }}
          camera={{ position: [0, 0, 5], fov: 40, near: 0.1, far: 300 }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setReady(false);
            });
            setReady(true);
          }}
        >
          <QualityMonitor />
          <Globe
            colors={colors}
            startId={startId}
            focusId={focusId}
            wrapRef={wrapRef}
            dark={resolvedTheme === "dark"}
            low={low}
            reduceMotion={reduceMotion}
          />
        </Canvas>
      </div>
    </div>
  );
}
