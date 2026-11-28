"use client";
import React, { Children, Fragment, isValidElement } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { viewport, stagger, revealWord } from "./motion";

const container = stagger(0.06);

const cx = (...parts) => parts.filter(Boolean).join(" ") || undefined;

// Flatten children into word / space / br / node tokens. Plain <span>s are unwrapped and their
// className is pushed down onto each word, so styles like `bg-clip-text` sit on the same
// element that is animated (a transformed child inside a clipped parent can render blank).
// Any other element (e.g. a motion.span with its own animation) is revealed whole.
export function tokenize(children, inheritedClass, out) {
  Children.forEach(children, (child) => {
    if (child == null || typeof child === "boolean") return;

    if (typeof child === "string" || typeof child === "number") {
      String(child)
        .split(/(\s+)/)
        .forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) out.push({ type: "space" });
          else out.push({ type: "word", text: part, className: inheritedClass });
        });
      return;
    }

    if (!isValidElement(child)) return;
    if (child.type === "br") out.push({ type: "br" });
    else if (child.type === "span")
      tokenize(child.props.children, cx(inheritedClass, child.props.className), out);
    else out.push({ type: "node", element: child });
  });
}

// Word-by-word heading reveal (rise + opacity + blur) when scrolled into view.
// <RevealText as="h2" className="...">PROFESSIONAL<br /><span className="italic">JOURNEY</span></RevealText>
const RevealText = ({ as = "h2", className, children }) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return React.createElement(as, { className }, children);

  const tokens = [];
  tokenize(children, undefined, tokens);

  const Tag = motion[as] ?? motion.h2;

  return (
    <Tag
      className={className}
      variants={container}
      initial="initial"
      whileInView="whileInView"
      viewport={viewport}
    >
      {tokens.map((t, i) => {
        if (t.type === "br") return <br key={i} />;
        if (t.type === "space") {
          const prev = tokens[i - 1];
          // drop leading and doubled spaces
          return !prev || prev.type === "space" || prev.type === "br" ? null : (
            <Fragment key={i}>{" "}</Fragment>
          );
        }
        if (t.type === "node")
          return (
            <motion.span key={i} variants={revealWord} className="inline-block">
              {t.element}
            </motion.span>
          );
        return (
          <motion.span
            key={i}
            variants={revealWord}
            // padding/negative margin cancel out; they stop italic overhang being clipped
            className={cx("inline-block", t.className && "pr-[0.1em] -mr-[0.1em]", t.className)}
          >
            {t.text}
          </motion.span>
        );
      })}
    </Tag>
  );
};

export default RevealText;
