# Portfolio — 3D upgrade
Reuse code from ../synapse when possible; keep components generic (props for shapes, colors, text).
Rules: one task at a time, minimal code, no new deps without asking.
Every 3D scene: lazy-loaded, mounted only near viewport, max 2 canvases alive, dpr ≤1.5 (1 on mobile).
Gate quality with useDevice() (isMobile, isTouch, lowPower). Custom cursor only on (hover:hover) and (pointer:fine).
Respect prefers-reduced-motion. Tap targets ≥44px, text ≥11px on mobile.