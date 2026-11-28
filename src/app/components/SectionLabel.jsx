import React from "react";

// Mono section marker, e.g. <SectionLabel index="01" title="About" /> -> "01 / ABOUT".
// font-mono is the system monospace stack, so it adds nothing to the page weight.
const SectionLabel = ({ index, title, className = "" }) => (
  <p className={`font-mono text-xs font-medium uppercase tracking-[0.2em] text-theme-accent ${className}`}>
    {index} <span className="text-theme-subtext">/</span> {title}
  </p>
);

export default SectionLabel;
