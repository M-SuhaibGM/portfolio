"use client";
import Link from "next/link";
import { useLenis } from "./SmoothScroll";

const HEADER_OFFSET = -80;

const NavLink = ({ href, title, icon }) => {
  const lenis = useLenis();

  const handleClick = (e) => {
    // Only same-page anchors, only when Lenis is active (otherwise native scrolling handles it)
    if (!lenis || !href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    lenis.scrollTo(target, { offset: HEADER_OFFSET });
    window.history.pushState(null, "", href);
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className="flex items-center gap-2 px-2 py-2 text-theme-subtext    hover:text-theme-text font-medium transition-colors"
    >
      <span className="text-sm">{title}</span>
    </Link>
  );
};

export default NavLink;
