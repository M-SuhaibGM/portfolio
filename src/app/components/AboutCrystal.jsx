"use client";
import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshTransmissionMaterial, Sparkles, Stars } from "@react-three/drei";
import { useQualityStore } from "@/lib/store";
import { useTilt } from "@/lib/useTilt";
import QualityMonitor from "@/lib/QualityMonitor";

const GLASS_RADIUS = 2.2;
// How far the core leans toward the mouse / with the phone tilt (radians at the screen edges).
const TILT_X = 0.3;
const TILT_Y = 0.45;
// Mobile glass has no transmission, so it is partly transparent to keep the particles visible.
const LOW_GLASS_OPACITY = 0.35;
// Half-width / half-height the crystal and chrome ring need; the scene shrinks to fit narrower cards.
const FIT_W = 4.1;
const FIT_H = 3.4;

const DEFAULT_CHROME = [
  { shape: "octahedron", position: [-3.6, 1.6, -0.5], scale: 0.42 },
  { shape: "torus", position: [3.5, 1.9, -1], scale: 0.38 },
  { shape: "tetrahedron", position: [-3.1, -1.9, 0.6], scale: 0.45 },
  { shape: "icosahedron", position: [3.3, -1.5, 0.8], scale: 0.36 },
  { shape: "torus", position: [-1.6, 2.9, -1.4], scale: 0.3 },
  { shape: "octahedron", position: [2, -2.9, -0.8], scale: 0.32 },
  { shape: "icosahedron", position: [-2.4, -0.2, 2.2], scale: 0.25 },
  { shape: "tetrahedron", position: [1.6, 2.6, 1.6], scale: 0.28 },
];

// Deterministic 0-1 "random" per index, so the same text always gives the same particles.
const hash = (n) => {
  const value = Math.sin(n * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

// `count` points that trace `text`, centered, `width` world units wide. Draws the text to a
// 2D canvas and picks lit pixels. Short text only (it must fit the 512px canvas).
function textPositions(text, count, width) {
  const W = 512;
  const H = 256;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.font = `900 200px ${getComputedStyle(document.body).fontFamily}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, W / 2, H / 2);
  const { data } = ctx.getImageData(0, 0, W, H);

  const lit = [];
  let minX = W, maxX = 0, minY = H, maxY = 0;
  for (let i = 0; i < W * H; i += 1) {
    if (data[i * 4 + 3] < 128) continue;
    const x = i % W;
    const y = (i - x) / W;
    lit.push(x, y);
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }
  const out = new Float32Array(count * 3);
  const total = lit.length / 2;
  if (!total) return out;
  const scale = width / (maxX - minX || 1);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  for (let i = 0; i < count; i += 1) {
    const p = Math.floor(hash(i) * total) * 2;
    out[i * 3] = (lit[p] - cx) * scale + (hash(i + 7) - 0.5) * 0.03;
    out[i * 3 + 1] = -(lit[p + 1] - cy) * scale + (hash(i + 13) - 0.5) * 0.03;
    out[i * 3 + 2] = (hash(i + 29) - 0.5) * 0.3;
  }
  return out;
}

function TextParticles({ text, count, color }) {
  const positions = useMemo(() => textPositions(text, count, 2.6), [text, count]);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.11} sizeAttenuation transparent depthWrite={false} />
    </points>
  );
}

function ChromeGeometry({ shape }) {
  if (shape === "torus") return <torusGeometry args={[0.8, 0.28, 24, 64]} />;
  if (shape === "octahedron") return <octahedronGeometry args={[1, 0]} />;
  if (shape === "tetrahedron") return <tetrahedronGeometry args={[1, 0]} />;
  return <icosahedronGeometry args={[1, 0]} />;
}

function Scene({ text, accent, chrome, low }) {
  const tiltGroup = useRef();
  const tilt = useTilt(); // mouse on desktop, gyroscope on phones; -1..1, already smoothed
  const { viewport } = useThree();
  const fit = Math.min(1, viewport.width / (2 * FIT_W), viewport.height / (2 * FIT_H));

  useFrame(() => {
    const group = tiltGroup.current;
    if (!group) return;
    // +y turns the front toward the right, +x turns it down.
    group.rotation.y = tilt.current.x * TILT_Y;
    group.rotation.x = -tilt.current.y * TILT_X;
  });

  return (
    <>
      <color attach="background" args={["#05060a"]} />
      {/* The environment lights the glass and chrome: lightformers are glowing panels, like
          softboxes in a photo studio, rendered once into the reflections. */}
      <Environment resolution={low ? 128 : 256}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -6]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={2.5} color="#4cc9f0" position={[-6, 1, 2]} scale={[8, 2, 1]} />
        <Lightformer form="ring" intensity={3} color={accent} position={[5, -1, 3]} scale={4} />
      </Environment>
      <Stars radius={60} depth={40} count={low ? 600 : 1200} factor={3} saturation={0} fade speed={0.6} />

      <group scale={fit}>
        {/* renderOrder 2: drawn after the glass, so sparkles in front of it aren't covered. */}
        <Sparkles count={low ? 40 : 80} color={accent} scale={[9, 6, 4]} size={2} speed={0.3} opacity={0.6} renderOrder={2} />

        <group ref={tiltGroup}>
          <TextParticles text={text} count={low ? 500 : 1000} color={accent} />

          {/* renderOrder 1: drawn after the particles, so the glass covers them and they're
              seen through it. Flat normals (computeVertexNormals on the non-indexed geometry)
              give crisp crystal facets. */}
          <mesh renderOrder={1}>
            <icosahedronGeometry args={[GLASS_RADIUS, 1]} onUpdate={(g) => g.computeVertexNormals()} />
            {low ? (
              <meshPhysicalMaterial roughness={0.1} metalness={0.2} iridescence={1} transparent opacity={LOW_GLASS_OPACITY} />
            ) : (
              <MeshTransmissionMaterial
                transmission={1}
                thickness={1.5}
                roughness={0.12}
                ior={1.42}
                iridescence={1}
                clearcoat={0.6}
                chromaticAberration={0.05}
                samples={8}
                resolution={512}
                transparent
              />
            )}
          </mesh>

          {chrome.map((item, index) => (
            <group key={index} position={item.position} scale={item.scale}>
              <Float speed={1.4} rotationIntensity={1.2} floatIntensity={1.1} floatingRange={[-0.25, 0.25]}>
                {/* High metalness + low roughness = mirror-like chrome, shine from the environment. */}
                <mesh>
                  <ChromeGeometry shape={item.shape} />
                  <meshStandardMaterial color="#e8ecf4" metalness={0.92} roughness={0.14} />
                </mesh>
              </Float>
            </group>
          ))}
        </group>
      </group>
    </>
  );
}

// Glass icosahedron with a particle `text` inside, ringed by floating chrome shapes, stars and
// sparkles. Fills its parent (give that a size). Client-only and lazy; mount through SceneMount.
// Quality follows the quality store: mobile, touch, low-power or slow devices get a physical
// (non-transmission) glass and half the stars.
export default function AboutCrystal({ text = "ZI", accent = "#e88d62", chrome = DEFAULT_CHROME }) {
  const low = useQualityStore((s) => s.quality === "low");
  // Fades in once the first frame exists, and back out if the GL context is lost (the parent's
  // fallback image shows through).
  const [ready, setReady] = useState(false);

  return (
    <div className={`h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
      <Canvas
        dpr={low ? 1 : [1, 1.5]}
        gl={{ antialias: !low }}
        camera={{ position: [0, 0, 9], fov: 45 }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setReady(false);
          });
          setReady(true);
        }}
      >
        <QualityMonitor />
        <Scene text={text} accent={accent} chrome={chrome} low={low} />
      </Canvas>
    </div>
  );
}
