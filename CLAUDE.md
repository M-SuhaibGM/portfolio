# CLAUDE.md

Single-page developer portfolio (M. Suhaib). Next.js 13.4 App Router, React 18, **plain JavaScript/JSX** (no TS source files, despite a `tsconfig.json` and `@types/*` deps), Tailwind 3.3, Framer Motion 10.

> The README is stale: it says Next 15, TypeScript, Zustand, etc. Trust `package.json` and the code instead.

## Commands

```bash
npm run dev     # next dev
npm run build   # next build
npm run start   # next start
npm run lint    # next lint (extends next/core-web-vitals)
```

No test suite. Verify UI changes by running the dev server. `npm run lint` and `npm run build` are both warning-free; keep them that way.

Don't run `npm run build` while `next dev` is running: they share `.next` and the build fails with a missing `pages-manifest.json` (and can break the dev server). Build from a copy of the repo instead.

## Folder structure

```
src/app/
  layout.jsx            Root layout: metadata/OG/JSON-LD; ThemeProvider > SmoothScroll > children, plus <CustomCursor />
  page.jsx              The ONLY page. Composes every section (see map below)
  globals.css           Theme tokens (CSS vars) + a few utility classes
  icon.png              Favicon
  api/send/route.js     POST endpoint for the contact form (nodemailer)
  components/           ALL components live here, flat, one file per component
    Data.jsx            Content data: projectsData[], EXPERIENCE_DATA[]
    motion.js           Shared Framer Motion presets (see "Motion system")
    use*.js             Shared hooks (useShow3D, useFinePointer), not components
public/
  background.mp4        Background video (3.4 MB)
  background-poster.jpg Poster frame for the video
  images/               bg.jpg, LOGO.png, mypic.jpeg, projects/*.png
  *.jpg                 Certificate thumbnails (pic1, udamy, sololearn, ...)
  Resume.pdf            Linked from Hero "Download CV"
tailwind.config.js      Maps theme-* colors to CSS vars; custom keyframes/animations
```

Path alias `@/*` -> `src/*` exists in `jsconfig.json` but components use relative imports.

## Section map (where each lives)

`src/app/page.jsx` renders, in order: `VideoBackground`, `Navbar`, then one `<main>` containing `<section id="home">` (Hero) and each other section wrapped in `<section id="..." className="scroll-mt-20">`, then `Footer`. The section components themselves render plain `<div>`s, so each id appears once.

| Section | Component file | Anchor in page.jsx | Notes |
|---|---|---|---|
| Hero | `HeroSection.jsx` (+ `HeroScene.jsx`) | `#home` | `react-type-animation` typing line, avatar (`next/image`, `/images/mypic.jpeg`) with CSS-spinning rings, 3 floating badges, stats row, "Download CV" -> `/Resume.pdf`. On md+ (no reduced motion) a 3D distorted blob renders behind the avatar (see "3D (three.js)") |
| **Ticker** | `TechTicker.jsx` | n/a (rendered at the bottom of `AboutSection.jsx`) | Outlined tech names + `react-icons/si` logos in a looping marquee. Idle drift via `useAnimationFrame`; scroll velocity (`useScroll` + `useVelocity`) speeds it up and skews it. Paused offscreen (`useInView`) and static with reduced motion. Edit the `TECHS` array at the top |
| About | `AboutSection.jsx` | `#about` | Photo card + status cards + bio + tabbed "Education" (`TAB_DATA` array holds JSX; `TabButton.jsx`), then `<TechTicker />` |
| Skills | `SkillsSection.jsx` (+ `SkillSphere.jsx`) | `#skills` | `SKILLS_DATA` inline (6 categories, `{name, level}`); **only `name` is used, `level` is dead data** (the % bars were removed). Renders category cards of tag chips; on lg+ (no reduced motion) a draggable 3D tag sphere of every skill name sits beside them (see "3D (three.js)") |
| Experience | `ExperienceSection.jsx` | `#experience` | Reads `EXPERIENCE_DATA` from `Data.jsx` |
| Projects | `ProjectsSection.jsx` + `ProjectCard.jsx` | `#projects` | Reads `projectsData` from `Data.jsx`; category filter chips, `featured` sorted first; each card has Features / Impact / Challenges tabs |
| Achievements | `AchievementsSection.jsx` | `#achievements` | Not in the requested list but present; uses `lucide-react` icons (everything else uses `@heroicons/react`) |
| Certificates | `Certificates.jsx` (default export is named `CertificatesPage` in page.jsx; component is `CertificatesSection`) | `#certificates` | `certs` array inline, thumbnails from `public/`, click opens an `AnimatePresence` modal |
| Contact | `EmailSection.jsx` | `#contact` | Form -> `fetch("/api/send")`; GitHub/LinkedIn icons from `public/*.svg` |
| (chrome) | `Navbar.jsx`, `NavLink.jsx`, `MenuOverlay.jsx`, `ThemeToggle.jsx`, `Footer.jsx` | n/a | Navbar `navLinks` array (Home -> Contact, same order as the page) drives both desktop and mobile menus |
| (global effects) | `SmoothScroll.jsx`, `CustomCursor.jsx` | n/a | Mounted once in `layout.jsx`; see "Motion system" |

### Where to edit content
- Projects / experience: `Data.jsx`. Project shape: `id, title, description, role, image, gitUrl, previewUrl, tech[], features[], achievements[], challenges[]` (+ optional `category`, `featured`).
- Skills, certificates, achievements, about-tabs, hero stats/badges, nav links: **inline constants at the top of each component file**, not in `Data.jsx`.
- Page metadata / JSON-LD: `layout.jsx` (URLs there are placeholders like `https://portfolio.com`; `/images/og-image.png` does not exist).

## Background video

- Component: `VideoBackground.jsx` (client component), mounted once in `page.jsx` as `<VideoBackground src="/background.mp4" />`. Not in `layout.jsx`.
- Rendering: a `fixed inset-0` wrapper with `style={{ zIndex: -1 }}` and `aria-hidden`, containing a `<video autoPlay loop muted playsInline>` with `object-cover`, so it stays put while sections scroll over it.
- A `useEffect` calls `video.play().catch(() => {})` as an autoplay fallback.
- On top is a theme-aware scrim: `background: rgb(var(--theme-bg) / 0.70)`, transitioning with the theme. Section backgrounds (`bg-theme-surface`, etc.) are mostly opaque, so the video only shows in the gaps.
- Has `poster="/background-poster.jpg"` and `preload="metadata"`, and a single mp4 `<source>`.
- Gaps / quirks: no `prefers-reduced-motion` handling (the video always plays), no lazy/low-bandwidth handling.

## Theming and styling conventions

- Theme tokens are space-separated RGB triplets in CSS vars in `globals.css` (`:root` = light "Sandstone & Terracotta", `.dark` = "Midnight Espresso"). Tailwind maps them in `tailwind.config.js` as `theme-bg`, `theme-surface`, `theme-muted-bg`, `theme-text`, `theme-subtext`, `theme-muted`, `theme-accent`, `theme-border`, `theme-border-h` using `rgb(var(--x) / <alpha-value>)`, so opacity modifiers work (`bg-theme-accent/20`).
- Use these `theme-*` classes, not raw hex or default Tailwind colors, so both themes work. In inline styles use `rgb(var(--theme-accent) / 0.3)`.
- `next-themes` runs in `layout.jsx` with `attribute="class" defaultTheme="light" enableSystem`; `ThemeToggle.jsx` offers Light/Dark.
- `tailwind.config.js` sets `darkMode: "class"`, so `dark:` utilities follow the same `.dark` class as the CSS-var theme (and the toggle). Still prefer the `theme-*` tokens over `dark:` pairs.
- `tailwind.config.js` **replaces** `theme.colors` (Tailwind's `colors` plus `primary`/`secondary`) rather than extending it, then adds `theme-*` under `extend`. The deprecated aliases (`lightBlue`, `warmGray`, `trueGray`, `coolGray`, `blueGray`) are filtered out via `Object.keys`, because merely reading them logs a Tailwind warning on every build. Don't switch this back to `...colors`.
- `globals.css` has a global `* { transition-property: background-color, border-color, color; }` and utilities `.text-gradient-warm`, `.text-gradient-reverse`, `.hover-warm-lift`.
- Custom Tailwind animations (`animate-spin-slow`, `animate-warm-pulse`, `animate-float`, `shimmer`, ...) are used for decorative CSS-only loops (Hero rings/glows, Achievements).
- Typography/layout pattern: section headings are `font-black tracking-tighter`; most sections are `max-w-7xl mx-auto` with blurred absolute "glow" divs as decoration; big radii (`rounded-3xl`).
- Components are client components (`"use client"` at top) written as arrow-function or function components with a default export. All images use `next/image` (no raw `<img>`, which lint flags): `fill` + `sizes` inside a `relative` parent for covers (About, Certificate cards), explicit `width`/`height` otherwise. Remote images need their host in `next.config.js`.

## Motion system

Framer Motion v10.16 is imported in 17 component files. Conventions:

- **Shared presets live in `components/motion.js`**: `ease`, `viewport` (`{ once: true, margin: "-80px" }`), variants `fadeUp`, `fadeInLeft`, `revealWord`, and `stagger(staggerChildren, delayChildren)`. Use them with variant labels `initial` / `whileInView`: put `variants={stagger(0.1)} initial="initial" whileInView="whileInView" viewport={viewport}` on a parent and `variants={fadeUp}` on children. A child can extend a preset (spread it and add its own `transition`, as the Skills cards do to stagger their chips). Currently imported by `ExperienceSection`, `SkillsSection`, `RevealText`; other sections still use inline `initial`/`whileInView` with `viewport={{ once: true, ... }}`.
- **Reduced motion**: gate decorative loops on `useReducedMotion()` (used in Hero, Navbar, Projects, ProjectCard, Experience, Achievements, RevealText, TechTicker). Non-Framer effects use the media query via the hooks below.
- **Infinite loops** still exist (Hero badge float, Achievements particles, Projects blobs, ProjectCard thumbnail, Navbar logo); they are skipped under reduced motion but not paused offscreen (TechTicker is).
- `AnimatePresence`: ThemeToggle dropdown, Navbar mobile menu, Certificates modal, About tab content (`mode="wait"`, but the child has no `key`, so exit animations likely do not fire).
- The Navbar desktop hover pill uses `layoutId="hoverBg"` (the only `layoutId`).
- Other motion: `react-type-animation` (Hero), CSS keyframes from `tailwind.config.js`, a `<style jsx>` block in `HeroSection.jsx`. `react-animated-numbers` is a dependency but is not imported anywhere.

### Motion components and hooks

| File | What it does |
|---|---|
| `RevealText.jsx` | Word-by-word heading reveal (rise + un-blur) on scroll. `<RevealText as="h2" className="...">TEXT<br /><span className="italic">MORE</span></RevealText>`. Unwraps plain `<span>`s and pushes their `className` onto each word; any other element is revealed whole. Used for section headings in About, Skills, Experience, Projects, Certificates, Contact. Static under reduced motion |
| `Magnetic.jsx` | Wrapper that springs its child toward the pointer on hover (`strength` prop, default 0.3). Used on buttons/links in Hero, Navbar, Footer, Contact. Inert unless `useFinePointer()` |
| `CustomCursor.jsx` | Dot + spring-lagged ring. Mounted in `layout.jsx`. Adds `html.has-custom-cursor` (which hides the native cursor via `globals.css`) only while active; switches mode over links (`a, button, summary, label, [role=button], [data-cursor=hover]`) and text fields. Renders nothing unless `useFinePointer()` |
| `SmoothScroll.jsx` | Lenis smooth scrolling, wraps `children` in `layout.jsx`. Exposes the instance through `useLenis()` (null when disabled). Turns itself off live under `prefers-reduced-motion` |
| `useFinePointer.js` | True for `(hover: hover) and (pointer: fine)` and no reduced motion. Gate for Magnetic/CustomCursor. False on SSR |
| `useShow3D.js` | `useShow3D(minWidth = 768)`: true at `>= minWidth` px and no reduced motion. Gate for the three.js scenes. False on SSR, so 3D never renders on first paint |

## 3D (three.js)

Deps: `three`, `@react-three/fiber` 8, `@react-three/drei` 9, `maath`. Both scenes are client-only and **lazy**: `dynamic(() => import("./X"), { ssr: false })` and only mounted when `useShow3D(...)` is true, so three.js is not in the initial bundle (verified: every chunk containing WebGL/troika code is a lazy chunk, absent from the page's build-manifest entries). Keep it that way: never import `HeroScene`/`SkillSphere` statically, and don't import three/drei from an always-loaded component.

- `HeroScene.jsx` (gate: `useShow3D()`, md+): distorted glossy blob (`MeshDistortMaterial`) tilting toward the cursor, plus sparkles, with a procedural `Environment`. Absolutely positioned behind the avatar, `pointer-events-none`.
- `SkillSphere.jsx` (gate: `useShow3D(1024)`, lg+): takes `words` (flat array of names, built from `SKILLS_DATA` in `SkillsSection`). Words are drei `<Text>` inside `<Billboard>` on a fibonacci sphere (radius 2, camera z=7); they fade/shrink toward the back. Drag (pointer events on the wrapper div, `touch-action: pan-y`) rotates about world axes, release coasts back to a slow idle spin. The DOM tag chips are the accessible copy, so the canvas is `aria-hidden`.
- Both stop rendering when scrolled out of view (`frameloop="never"` driven by an `IntersectionObserver`) and read theme colours from CSS vars (`--theme-accent` / `--theme-text`), re-reading on theme change via `next-themes` + a `<html>` class `MutationObserver`. The colour-reading helper is duplicated in the two files.
- drei `<Text>` loads troika's default font from a CDN at runtime. For offline/self-hosted use, put a `.woff` in `public/` and pass `font="/..."`.

## Contact API

`src/app/api/send/route.js` (POST) sends mail via `nodemailer` using Gmail with env vars `EMAIL_USER` and `EMAIL_PASS` (App Password), set in an untracked `.env`. The recipient address is hardcoded in the route. User-supplied `subject`, `email` and `message` are HTML-escaped before going into the body, CR/LF is stripped from the subject (header injection), and the response is just `{ success: true }` (or a generic 500). Don't commit `.env` (it is gitignored).

## Known quirks to be aware of before editing

- Content inconsistencies: `Data.jsx` lists some roles in "Lahore, Pakistan" and others in "Islamabad, Pakistan", while Hero/About/Footer say Islamabad. Contact details in `Footer.jsx` are hardcoded.
- `layout.jsx` URLs are placeholders (`https://portfolio.com`, also the fallback for `metadataBase`, overridable with `NEXT_PUBLIC_SITE_URL`) and `/images/og-image.png` does not exist.
- `next.config.js` allows remote images from `img.icons8.com` only (Footer's WhatsApp icon).
- `next-env.d.ts` is gitignored but present locally.

## Working agreements

- Keep new content data next to the component that renders it unless it is shared (then `Data.jsx`).
- New sections: add the component in `src/app/components/`, add a wrapped `<section id>` in `page.jsx`, and add an entry to `navLinks` in `Navbar.jsx`.
- Style with `theme-*` tokens; add new tokens as CSS vars in `globals.css` plus a mapping in `tailwind.config.js`.
- For new Framer Motion code, import `viewport`/`ease`/variants from `./motion` rather than re-declaring them, and gate decorative infinite loops on `useReducedMotion()`. Add new shared presets to `motion.js`.
- New WebGL/three.js code goes in its own file, loaded with `dynamic(..., { ssr: false })` behind `useShow3D()`.
- Before finishing, run `npm run lint` and `npm run build` (from a copy if `next dev` is running); both should be warning-free.
