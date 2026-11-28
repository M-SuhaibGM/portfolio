"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import SceneMount from "@/lib/SceneMount";
import hasWebGL from "./webgl";

const ContactGlobe = dynamic(() => import("./ContactGlobe"), { ssr: false });

// Place inside a relatively positioned wrapper around the sections the globe should accompany: the scene
// is only mounted while that wrapper is near the viewport. The globe itself is fixed and scroll-driven.
export default function GlobeBackground({ startId, focusId }) {
  const [webgl, setWebgl] = useState(false);
  useEffect(() => setWebgl(hasWebGL()), []);
  if (!webgl) return null;
  return (
    <SceneMount margin="25%" className="pointer-events-none absolute inset-0 !mt-0" aria-hidden="true">
      <ContactGlobe startId={startId} focusId={focusId} />
    </SceneMount>
  );
}
