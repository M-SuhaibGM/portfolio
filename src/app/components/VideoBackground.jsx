"use client";
import { useRef, useEffect } from "react";

const VideoBackground = ({ src = "/background.mp4" }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  }, []);

  return (
    <div
      className="fixed inset-0 w-full h-full overflow-hidden"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={src} type="video/mp4" />
        <source src={src.replace(".mp4", ".webm")} type="video/webm" />
      </video>

      {/* Theme-aware overlay — reduces video intensity for readability */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{ background: "rgb(var(--theme-bg) / 0.70)" }}
      />
    </div>
  );
};

export default VideoBackground;
