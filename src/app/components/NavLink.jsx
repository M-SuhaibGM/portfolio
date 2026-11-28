"use client";
import { forwardRef } from "react";
import Link from "next/link";
import { useLenis } from "./SmoothScroll";

const HEADER_OFFSET = -80;
const DEFAULT_CLASS =
  "flex items-center gap-2 px-2 py-2 text-theme-subtext hover:text-theme-text font-medium transition-colors";

// `index` adds a mono "01" prefix; `onNavigate` runs on click (the mobile menu uses it to close);
// `className` replaces the default desktop styling.
const NavLink = forwardRef(function NavLink({ href, title, icon, index, onNavigate, className }, ref) {
  const lenis = useLenis();

  const handleClick = (e) => {
    onNavigate?.();
    // Only same-page anchors, only when Lenis is active (otherwise native scrolling handles it)
    if (!lenis || !href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    // force: the menu may have just stopped Lenis to lock scrolling; it restarts in the same tick
    lenis.scrollTo(target, { offset: HEADER_OFFSET, force: true });
    window.history.pushState(null, "", href);
  };

  return (
    <Link ref={ref} href={href} onClick={handleClick} className={className ?? DEFAULT_CLASS}>
      {index && <span className="font-mono text-xs font-medium text-theme-accent">{index}</span>}
      <span className={className ? undefined : "text-sm"}>{title}</span>
    </Link>
  );
});

export default NavLink;
