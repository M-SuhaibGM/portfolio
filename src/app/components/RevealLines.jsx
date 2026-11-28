"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { tokenize } from "./RevealText";
import { ease, stagger, viewport } from "./motion";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const container = stagger(0.09);
const line = {
  initial: { y: "105%" },
  whileInView: { y: 0, transition: { duration: 0.8, ease } },
};

// Paragraph reveal by line: each rendered line slides up out of a mask as it scrolls into view.
// Lines are found by measuring a hidden copy of the text at the paragraph's width (re-measured on
// resize), so it follows the real line breaks. Before measuring (SSR / first paint) and with
// reduced motion, the paragraph is plain text. Children: strings, <br/> and styled <span>s.
const RevealLines = ({ as = "p", className, children }) => {
  const reduceMotion = useReducedMotion();
  const probe = useRef(null);
  const root = useRef(null);
  const [lines, setLines] = useState(null); // [[firstToken, lastToken], ...]

  const tokens = [];
  tokenize(children, undefined, tokens);
  const signature = tokens.map((t) => t.text ?? t.type).join("|");

  useIsoLayoutEffect(() => {
    if (reduceMotion) return;
    let width = 0;
    const measure = () => {
      const out = [];
      let top = null;
      probe.current?.querySelectorAll("[data-t]").forEach((el) => {
        const i = Number(el.dataset.t);
        if (top === null || Math.abs(el.offsetTop - top) > 6) {
          out.push([i, i]);
          top = el.offsetTop;
        } else out[out.length - 1][1] = i;
      });
      setLines((prev) => (JSON.stringify(prev) === JSON.stringify(out) ? prev : out));
    };
    measure();
    const ro = new ResizeObserver(([entry]) => {
      // width only: the reveal itself changes the height
      if (Math.round(entry.contentRect.width) !== width) {
        width = Math.round(entry.contentRect.width);
        measure();
      }
    });
    ro.observe(root.current);
    return () => ro.disconnect();
  }, [signature, reduceMotion]);

  const renderToken = (t, i) => {
    if (t.type === "br") return null;
    if (t.type === "space") return " ";
    if (t.type === "node") return <React.Fragment key={i}>{t.element}</React.Fragment>;
    return (
      <span key={i} className={t.className}>
        {t.text}
      </span>
    );
  };

  if (reduceMotion) return React.createElement(as, { className }, children);

  const Tag = motion[as] ?? motion.p;
  return (
    <Tag
      ref={root}
      className={`relative ${className ?? ""}`}
      variants={container}
      initial="initial"
      whileInView="whileInView"
      viewport={viewport}
    >
      {lines
        ? lines.map(([from, to], n) => (
            <span key={n} className="-mb-[0.15em] block overflow-hidden pb-[0.15em]">
              <motion.span variants={line} className="block">
                {tokens.slice(from, to + 1).map(renderToken)}
              </motion.span>
            </span>
          ))
        : tokens.map(renderToken)}
      {/* hidden copy, same width and font, only used to read where the lines break */}
      <span ref={probe} aria-hidden="true" className="pointer-events-none invisible absolute inset-x-0 top-0">
        {tokens.map((t, i) =>
          t.type === "space" ? " " : t.type === "br" ? <br key={i} /> : (
            <span key={i} data-t={i} className={t.className}>
              {t.type === "node" ? t.element : t.text}
            </span>
          )
        )}
      </span>
    </Tag>
  );
};

export default RevealLines;
