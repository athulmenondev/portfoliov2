# Portfolio V3 — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Complete redesign of the portfolio into a cinematic, multi-page editorial site with a signature mouse-driven organic blob that reveals an anime illustration over the real photo.

**Architecture:** Stay on CRA (react-scripts) with React 19. Replace single-page scroll layout with multi-route SPA using `react-router-dom` (already installed). All new components live in `src/` alongside a complete CSS rewrite — old SCSS and component architecture discarded. Content from `data.json` is imported as a static module.

**Tech Stack:** React 19, Framer Motion (already installed), Lenis (already installed), Lucide React (already installed), SCSS (existing, but new scoped styles), CSS custom properties (new design tokens). No new dependencies added.

**Spec:** `docs/superpowers/specs/2026-09-03-portfolio-redesign-design.md`

## Global Constraints

- Palette: `--bg: #0A0A0A`, `--fg: #F5F0E8`, `--accent: #D4A843` (muted gold)
- Typography: Archivo Black (display), Bricolage Grotesque (body), Space Mono (mono)
- Max content width: `1152px`; generous negative space
- Respect `prefers-reduced-motion` — disable blob spring, instant transitions
- Deploy target: GitHub Pages via `gh-pages` (`npm run deploy`)
- Route paths: `/`, `/work`, `/about`, `/contact`
- Hero: signature blob cursor masking anime photo over real photo, organic amoeba shape, spring physics expansion
- Old sections (Marquee, Activity, Services, standalone Footer) discarded
- Images: WebP format, explicit width/height attributes, same display dimensions for aligned dual-image

---

## File Map

### New Files
- `src/data/portfolio.json` — static import of content (from data.json)
- `src/styles/globals.css` — CSS variables, reset, base, global typography
- `src/styles/components/nav.css` — Nav + MobileNav styles
- `src/styles/components/hero.css` — HeroPortrait + HeroContent styles
- `src/styles/components/work.css` — Work page styles
- `src/styles/components/about.css` — About page styles
- `src/styles/components/contact.css` — Contact page styles
- `src/hooks/useBlobPath.js` — organic blob SVG path generator
- `src/hooks/useCursorBlob.js` — cursor tracking + spring physics for blob radius
- `src/hooks/usePageTransition.js` — page transition hooks
- `src/pages/HeroLanding.jsx` — Route `/`
- `src/pages/WorkIndex.jsx` — Route `/work`
- `src/pages/AboutPage.jsx` — Route `/about`
- `src/pages/ContactPage.jsx` — Route `/contact`
- `src/components/layout/Nav.jsx` — Minimal desktop nav
- `src/components/layout/MobileNav.jsx` — Full-screen mobile overlay
- `src/components/layout/PageTransition.jsx` — Framer Motion route transition wrapper
- `src/components/hero/HeroPortrait.jsx` — **SIGNATURE**: dual-image SVG mask with blob cursor
- `src/components/hero/HeroContent.jsx` — Name, handle, bio, CTA
- `src/components/work/ProjectCard.jsx` — Project grid card
- `src/components/work/ProjectGrid.jsx` — 2-col project grid
- `src/components/work/FeaturedProject.jsx` — PhishGuard spotlight
- `src/components/about/ProfileCard.jsx` — Profile photo + meta info
- `src/components/about/SkillsTerminal.jsx` — Animated terminal
- `src/components/about/BioSection.jsx` — Bio paragraphs + quote
- `src/components/about/Timeline.jsx` — Experience timeline
- `src/components/contact/ContactForm.jsx` — EmailJS form (kept)
- `src/components/contact/SocialLinks.jsx` — Social links with hover animation
- `src/components/shared/GlobalCursor.jsx` — Optional custom cursor dot

### Modified Files
- `public/index.html` — Update meta, title, theme-color
- `src/index.js` — Import globals.css, wrap with Router
- `src/App.js` — Route-based layout with Nav, PageTransition, Footer integrated per-page
- `public/athulsmenon.jpg` → kept (replaced with WebP in production, but path stays for now)
- `public/data.json` — kept as-is (legacy, not deleted but no longer loaded)

### Deleted (no longer needed)
- `src/components/Hero.js`
- `src/components/Marquee.js`
- `src/components/Activity.js`
- `src/components/Services.js`
- `src/components/About.js`
- `src/components/Work.js`
- `src/components/Contact.js`
- `src/components/Footer.js`
- `src/components/Cursor.js`
- `src/components/ScrollProgress.js`
- `src/components/Lightbox.js`
- `src/components/TextReveal.js`
- `src/components/MobileNav.js` (replaced)
- `src/index.scss` (replaced by globals.css)
- `tailwind.config.js` (no longer needed)

---

## Phase 1: Foundation

### Task 1.1: Portfolio JSON — Import Content

**Files:**
- Create: `src/data/portfolio.json`
- Read: `public/data.json` (copy verbatim, change filename)

- [ ] **Step 1: Create `src/data/portfolio.json`**

Copy the entire content of `public/data.json` into `src/data/portfolio.json`. No transformation needed — same structure, same data.

- [ ] **Step 2: Verify it imports cleanly**

```bash
node -e "const d = require('./src/data/portfolio.json'); console.log('Keys:', Object.keys(d).join(', '))"
```

Expected output: `Keys: nav, hero, marquee, activity, work, services, about, contact, footer`

- [ ] **Step 3: Commit**

```bash
git add src/data/portfolio.json
git commit -m "chore: add portfolio.json as static content source"
```

### Task 1.2: Global CSS — Design Tokens and Reset

**Files:**
- Create: `src/styles/globals.css`
- Modify: `src/index.js` (import globals.css, remove index.scss)

- [ ] **Step 1: Create `src/styles/globals.css`**

```css
/* ═══════════════════════════════════════════
   PORTFOLIO V3 — GLOBAL STYLES
   Palette: Monochrome + muted gold accent
   ═══════════════════════════════════════════ */

/* ── Design Tokens ──────────────────────── */
:root {
  /* Colors */
  --bg: #0A0A0A;
  --bg-elevated: #121212;
  --fg: #F5F0E8;
  --fg-muted: #9A948A;
  --fg-subtle: #6B665C;
  --accent: #D4A843;
  --accent-hover: #E8C56D;
  --border: #2A2824;
  --border-strong: #3D3A34;

  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 40px;
  --space-2xl: 64px;
  --space-3xl: 100px;

  /* Typography */
  --font-display: 'Archivo Black', sans-serif;
  --font-sans: 'Bricolage Grotesque', sans-serif;
  --font-mono: 'Space Mono', monospace;

  /* Max width */
  --max-width: 1152px;

  /* Motion */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in: cubic-bezier(0.55, 0, 0.1, 1);
  --duration-fast: 200ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;
  --duration-hero: 800ms;
}

/* ── Reset & Base ──────────────────────── */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: auto; /* Lenis handles smooth scroll */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  background: var(--bg);
  color: var(--fg);
  font-family: var(--font-sans);
  font-size: 1rem;
  line-height: 1.7;
  overflow-x: hidden;
}

img, svg {
  display: block;
  max-width: 100%;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font: inherit;
  color: inherit;
  background: none;
  border: none;
  cursor: pointer;
}

/* ── Focus Visible ─────────────────────── */
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* ── Typography ────────────────────────── */
h1, h2, h3, h4 {
  font-family: var(--font-display);
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

code, .mono {
  font-family: var(--font-mono);
}

/* ── Utility ───────────────────────────── */
.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-xl);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* ── Reduced Motion ────────────────────── */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  html { scroll-behavior: auto; }
}
```

- [ ] **Step 2: Update `src/index.js`**

Replace the SCSS import with the new CSS:

```js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/globals.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 3: Verify build passes**

```bash
npm start
```

Expected: App loads without SCSS errors. The old components will be broken until replaced, but CSS compiles cleanly.

- [ ] **Step 4: Commit**

```bash
git add src/styles/globals.css src/index.js
git commit -m "feat: add global CSS design tokens and reset for portfolio v3"
```

### Task 1.3: App.js — Router Setup with Page Layout

**Files:**
- Modify: `src/App.js`

- [ ] **Step 1: Replace App.js with router-based layout**

```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';

import LenisProvider from './components/shared/LenisProvider';
import Nav from './components/layout/Nav';
import PageTransition from './components/layout/PageTransition';
import HeroLanding from './pages/HeroLanding';
import WorkIndex from './pages/WorkIndex';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

import portfolio from './data/portfolio.json';

function Layout({ children }) {
  return (
    <>
      <Nav links={portfolio.nav.links} hireMe={portfolio.nav.hireMe} name={portfolio.nav.name} />
      <main>{children}</main>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <LenisProvider>
        <PageTransition>
          <Routes>
            <Route path="/" element={
              <Layout>
                <HeroLanding data={portfolio.hero} />
              </Layout>
            } />
            <Route path="/work" element={
              <Layout>
                <WorkIndex data={portfolio.work} />
              </Layout>
            } />
            <Route path="/about" element={
              <Layout>
                <AboutPage data={portfolio.about} />
              </Layout>
            } />
            <Route path="/contact" element={
              <Layout>
                <ContactPage data={portfolio.contact} />
              </Layout>
            } />
          </Routes>
        </PageTransition>
      </LenisProvider>
    </Router>
  );
}
```

- [ ] **Step 2: Create stub components that exist now but get fleshed out in later tasks**

Create `src/components/shared/LenisProvider.jsx`:

```jsx
import { useEffect } from 'react';
import Lenis from 'lenis';

export default function LenisProvider({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return children;
}
```

Create `src/components/layout/PageTransition.jsx`:

```jsx
import { AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

export default function PageTransition({ children }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <div
        key={location.pathname}
        style={{
          animation: 'fadeIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        }}
      >
        {children}
      </div>
    </AnimatePresence>
  );
}
```

Add `@keyframes fadeIn` to `src/styles/globals.css` at the end:

```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

- [ ] **Step 3: Create stub placeholder pages (no-op JSX) so router works now**

Create `src/pages/HeroLanding.jsx`:
```jsx
export default function HeroLanding() {
  return <section className="page-placeholder">Hero — Phase 2/3</section>;
}
```

Create `src/pages/WorkIndex.jsx`:
```jsx
export default function WorkIndex() {
  return <section className="page-placeholder">Work — Phase 4</section>;
}
```

Create `src/pages/AboutPage.jsx`:
```jsx
export default function AboutPage() {
  return <section className="page-placeholder">About — Phase 5</section>;
}
```

Create `src/pages/ContactPage.jsx`:
```jsx
export default function ContactPage() {
  return <section className="page-placeholder">Contact — Phase 6</section>;
}
```

Add placeholder style to `globals.css`:
```css
.page-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  color: var(--fg-muted);
  font-family: var(--font-mono);
  font-size: 0.875rem;
}
```

- [ ] **Step 4: Verify all four routes load**

Run `npm start`, navigate to `/`, `/work`, `/about`, `/contact`. Each should show the placeholder text.

- [ ] **Step 5: Commit**

```bash
git add src/App.js src/components/shared/LenisProvider.jsx src/components/layout/PageTransition.jsx src/pages/
git commit -m "feat: set up router-based multi-page layout with Lenis smooth scroll"
```

### Task 1.4: Nav + MobileNav — Minimal Editorial Nav

**Files:**
- Create: `src/components/layout/Nav.jsx`
- Create: `src/components/layout/MobileNav.jsx`
- Create: `src/styles/components/nav.css`
- Modify: `src/App.js` (already imports these)

- [ ] **Step 1: Create `src/styles/components/nav.css`**

```css
/* ═══════════════════════════════════════════
   NAV — Minimal editorial navigation
   ═══════════════════════════════════════════ */

.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: var(--space-lg) var(--space-xl);
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background var(--duration-normal) var(--ease-out),
              padding var(--duration-normal) var(--ease-out);
}

.nav.scrolled {
  background: rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  padding: var(--space-md) var(--space-xl);
  border-bottom: 1px solid var(--border);
}

.nav-brand {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  color: var(--fg);
  letter-spacing: 0.02em;
}

.nav-links {
  display: flex;
  gap: var(--space-xl);
  list-style: none;
}

.nav-link {
  font-size: 0.875rem;
  color: var(--fg-muted);
  position: relative;
  padding-bottom: 2px;
  transition: color var(--duration-fast) var(--ease-out);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--accent);
  transition: width var(--duration-normal) var(--ease-out);
}

.nav-link:hover,
.nav-link.active {
  color: var(--fg);
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
}

.nav-cta {
  font-size: 0.875rem;
  color: var(--accent);
  border: 1px solid var(--accent);
  padding: var(--space-sm) var(--space-lg);
  transition: background var(--duration-fast) var(--ease-out),
              color var(--duration-fast) var(--ease-out);
}

.nav-cta:hover {
  background: var(--accent);
  color: var(--bg);
}

/* Mobile */
.mobile-menu-btn {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: var(--space-sm);
}

.mobile-menu-btn span {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--fg);
  transition: transform var(--duration-normal) var(--ease-out);
}

.mobile-nav-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: var(--bg);
  display: flex;
  flex-direction: column;
  padding: var(--space-2xl);
  gap: var(--space-xl);
}

.mobile-nav-close {
  align-self: flex-end;
  color: var(--fg-muted);
  padding: var(--space-sm);
}

.mobile-nav-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  margin-top: var(--space-2xl);
}

.mobile-nav-link {
  font-family: var(--font-display);
  font-size: clamp(2rem, 6vw, 4rem);
  color: var(--fg-muted);
  text-align: left;
  transition: color var(--duration-fast) var(--ease-out);
}

.mobile-nav-link:hover {
  color: var(--fg);
}

.mobile-nav-cta {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  color: var(--accent);
  margin-top: var(--space-xl);
  display: inline-block;
}

/* Responsive */
@media (max-width: 768px) {
  .nav-links, .nav-cta { display: none; }
  .mobile-menu-btn { display: flex; }
}
```

- [ ] **Step 2: Create `src/components/layout/Nav.jsx`**

```jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Menu } from 'lucide-react';
import MobileNav from './MobileNav';

const Nav = ({ links, hireMe, name }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activePath, setActivePath] = useState('/');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleRoute = () => setActivePath(window.location.pathname);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('popstate', handleRoute);
    handleRoute();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('popstate', handleRoute);
    };
  }, []);

  return (
    <>
      <motion.nav
        className={`nav${scrolled ? ' scrolled' : ''}`}
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="nav-brand">{name}</div>

        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`/${link.id === 'work' ? 'work' : link.id === 'contact' ? 'contact' : 'about'}`}
                className={`nav-link${activePath === `/${link.id}` ? ' active' : ''}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <a className="nav-cta" href={`mailto:${'athulmenon@gmail.com'}`}>
            {hireMe.replace('→', '').replace('↗', '')}
            <ArrowRight size={14} />
          </a>
          <MobileNav links={links} hireMe={hireMe} />
        </div>
      </motion.nav>
    </>
  );
};

export default Nav;
```

- [ ] **Step 3: Create `src/components/layout/MobileNav.jsx`**

```jsx
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const MobileNav = ({ links, hireMe }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <button className="mobile-menu-btn" onClick={() => setOpen(true)} aria-label="Open menu">
        <span /><span /><span />
      </button>

      {open && (
        <div className="mobile-nav-overlay">
          <button className="mobile-nav-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={24} />
          </button>
          <div className="mobile-nav-content">
            {links.map((link) => (
              <a
                key={link.id}
                className="mobile-nav-link"
                href={`/${link.id === 'work' ? 'work' : link.id === 'contact' ? 'contact' : 'about'}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a className="mobile-nav-cta" href="mailto:athulmenon@gmail.com" onClick={() => setOpen(false)}>
              {hireMe}
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileNav;
```

- [ ] **Step 4: Import nav CSS in globals.css**

Add at the end of `src/styles/globals.css`:
```css
/* Nav */
@import './components/nav.css';
```

- [ ] **Step 5: Verify — routes load with nav visible, mobile menu works on resize < 768px**

```bash
npm start
```

Test: resize browser to < 768px, hamburger appears. Click, menu opens. Resize > 768px, hamburger gone, inline links appear.

- [ ] **Step 6: Commit**

```bash
git add src/components/layout/Nav.jsx src/components/layout/MobileNav.jsx src/styles/components/nav.css
git commit -m "feat: add minimal editorial Nav and MobileNav with scroll detection"
```

---

## Phase 2: Signature Hero — Blob Cursor + Anime Reveal

### Task 2.1: Blob Generator Utility

**Files:**
- Create: `src/hooks/useBlobPath.js`

- [ ] **Step 1: Create `src/hooks/useBlobPath.js`**

This generates an organic amoeba SVG path from a center point, radius, and time-based noise. Uses a simple value noise function (no external dependency needed).

```js
// Simple value noise for organic blob distortion
function valueNoise(x, y) {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function smoothNoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const dx = x - ix;
  const dy = y - iy;
  const a = valueNoise(ix, iy);
  const b = valueNoise(ix + 1, iy);
  const c = valueNoise(ix, iy + 1);
  const d = valueNoise(ix + 1, iy + 1);
  const ux = dx * dx * (3 - 2 * dx);
  const uy = dy * dy * (3 - 2 * dy);
  return a * (1 - ux) * (1 - uy) + b * ux * (1 - uy) + c * (1 - ux) * uy + d * ux * uy;
}

function fbmNoise(x, y, octaves = 4) {
  let value = 0;
  let amplitude = 0.5;
  let frequency = 1;
  for (let i = 0; i < octaves; i++) {
    value += amplitude * smoothNoise(x * frequency, y * frequency);
    amplitude *= 0.5;
    frequency *= 2;
  }
  return value;
}

/**
 * Generate an organic blob SVG path.
 * @param {number} cx - center x
 * @param {number} cy - center y
 * @param {number} r - base radius
 * @param {number} t - time for animation (ms)
 * @returns {string} SVG path data
 */
export function generateBlobPath(cx, cy, r, t = 0) {
  const points = 12;
  const coords = [];

  for (let i = 0; i <= points; i++) {
    const angle = (i / points) * Math.PI * 2;
    const noiseX = fbmNoise(Math.cos(angle) * 2 + t * 0.001, Math.sin(angle) * 2 + t * 0.0007, 4);
    const noiseY = fbmNoise(Math.cos(angle) * 1.5 + t * 0.0009, Math.sin(angle) * 1.5 + t * 0.0011, 4);
    const radius = r + (noiseX + noiseY - 1) * r * 0.3;
    coords.push([
      cx + radius * Math.cos(angle),
      cy + radius * Math.sin(angle),
    ]);
  }

  // Catmull-Rom to SVG cubic bezier for smooth curve
  const toPath = (pts) => {
    if (pts.length < 4) return '';
    let d = `M ${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[(i - 1 + pts.length) % pts.length];
      const p1 = pts[i];
      const p2 = pts[(i + 1) % pts.length];
      const p3 = pts[(i + 2) % pts.length];
      const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
      const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
      const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
      const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
    }
    return d + ' Z';
  };

  return toPath(coords);
}
```

- [ ] **Step 2: Test the generator**

Create a simple test in terminal:
```bash
node -e "
const { generateBlobPath } = require('./src/hooks/useBlobPath.js');
console.log(generateBlobPath(400, 500, 80, 0));
"
```

Expected: A valid SVG path string starting with `M` and ending with `Z`.

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useBlobPath.js
git commit -m "feat: add organic blob SVG path generator with FBM noise"
```

### Task 2.2: useCursorBlob Hook

**Files:**
- Create: `src/hooks/useCursorBlob.js`

- [ ] **Step 1: Create `src/hooks/useCursorBlob.js`**

Handles cursor tracking, velocity detection, and spring-based radius animation using Framer Motion's `useSpring` or manual `requestAnimationFrame` lerp.

```js
import { useState, useEffect, useRef } from 'react';
import { useSpring, useMotionValue, useAnimationFrame } from 'framer-motion';

/**
 * Hook that tracks mouse position and animates blob radius with spring physics.
 * Returns { x, y, radius, isMoving } for use in HeroPortrait.
 * @param {Object} opts
 * @param {number} opts.restRadius - radius when cursor is still (px), default 3
 * @param {number} opts.activeRadius - radius when cursor moving (px), default 140
 * @param {number} opts.stiffness - spring stiffness, default 180
 * @param {number} opts.damping - spring damping, default 18
 */
export default function useCursorBlob({
  restRadius = 3,
  activeRadius = 140,
  stiffness = 180,
  damping = 18,
} = {}) {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const radius = useSpring(restRadius, { stiffness, damping });
  const velocity = useRef(0);
  const lastPos = useRef({ x: 0, y: 0 });
  const isMoving = useRef(false);

  useEffect(() => {
    const onMouseMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      velocity.current = Math.sqrt(dx * dx + dy * dy);
      lastPos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [x, y]);

  // Animate radius based on velocity with spring
  useAnimationFrame((_time, delta) => {
    const targetRadius = velocity.current > 0.5 ? activeRadius : restRadius;
    radius.set(targetRadius);
    // Decay velocity for smoother contraction
    velocity.current *= 0.92;
  });

  return { x, y, radius };
}
```

- [ ] **Step 2: Verify hook works (no errors)**

```bash
npm start
# Check browser console for no errors when mouse moves
```

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useCursorBlob.js
git commit -m "feat: add useCursorBlob hook with spring-based radius animation"
```

### Task 2.3: HeroPortrait — Signature Component

**Files:**
- Create: `src/components/hero/HeroPortrait.jsx`
- Create: `src/styles/components/hero.css` (partial — rest added in Task 3)

- [ ] **Step 1: Create `src/components/hero/HeroPortrait.jsx`**

This is the core signature component. It renders two images (real photo + anime photo) stacked, with an SVG mask driven by the organic blob cursor.

```jsx
import { useEffect, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import useCursorBlob from '../../hooks/useCursorBlob';
import { generateBlobPath } from '../../hooks/useBlobPath';

const HeroPortrait = ({ realPhoto, animePhoto, portraitRef }) => {
  const { x, y, radius } = useCursorBlob({
    restRadius: 3,
    activeRadius: 140,
    stiffness: 180,
    damping: 18,
  });

  const blobTimeRef = useRef(0);
  const svgRef = useRef(null);
  const blobPathRef = useRef('');

  // Animate blob noise over time for organic feel
  useEffect(() => {
    let raf;
    const animate = (t) => {
      blobTimeRef.current = t;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Derive blob path from motion values
  const blobPath = (() => {
    const cx = x.get();
    const cy = y.get();
    const r = radius.get();
    return generateBlobPath(cx, cy, r, blobTimeRef.current);
  })();

  return (
    <div
      ref={portraitRef}
      className="hero-portrait"
      style={{ position: 'relative', width: '100%', maxWidth: '420px', aspectRatio: '4/5' }}
    >
      {/* Base layer: real photo */}
      <img
        src={realPhoto}
        alt="Athul Menon"
        className="hero-portrait-real"
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />

      {/* Reveal layer: anime photo with blob mask */}
      <svg
        ref={svgRef}
        className="hero-portrait-mask"
        viewBox="0 0 420 525"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        <defs>
          <mask id="anime-mask">
            <rect width="100%" height="100%" fill="white" />
            <path
              d={blobPath}
              fill="black"
              style={{ transformOrigin: 'center' }}
            />
          </mask>
        </defs>
        <image
          href={animePhoto}
          width="420"
          height="525"
          preserveAspectRatio="xMidYMid slice"
          mask="url(#anime-mask)"
        />
      </svg>

      {/* Hint text — "move cursor" when idle */}
      <motion.div
        className="hero-portrait-hint"
        initial={{ opacity: 0.7 }}
        animate={{ opacity: [0.7, 0.3, 0.7] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        move to reveal
      </motion.div>
    </div>
  );
};

export default HeroPortrait;
```

- [ ] **Step 2: Add hero styles to `src/styles/components/hero.css`**

```css
/* ═══════════════════════════════════════════
   HERO PORTRAIT — Signature blob reveal
   ═══════════════════════════════════════════ */

.hero-portrait {
  position: relative;
  border-radius: 4px;
  overflow: hidden;
  cursor: none;
}

.hero-portrait-real {
  filter: grayscale(30%) brightness(0.95);
  transition: filter 0.6s ease;
}

.hero-portrait:hover .hero-portrait-real {
  filter: grayscale(0%) brightness(1);
}

.hero-portrait-mask {
  pointer-events: none;
  mix-blend-mode: normal;
}

.hero-portrait-hint {
  position: absolute;
  bottom: var(--space-lg);
  left: 50%;
  transform: translateX(-50%);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--fg-muted);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  pointer-events: none;
  white-space: nowrap;
}

/* Touch devices: no blob cursor, show full anime photo */
@media (hover: none) {
  .hero-portrait { cursor: default; }
  .hero-portrait-mask { display: none; }
  .hero-portrait-hint { display: none; }
}
```

- [ ] **Step 3: Test — open `/`, move mouse over portrait area. Blob should follow cursor and reveal anime photo.**

```bash
npm start
```

- [ ] **Step 4: Commit**

```bash
git add src/components/hero/HeroPortrait.jsx src/styles/components/hero.css
git commit -m "feat: add signature HeroPortrait with organic blob cursor revealing anime illustration"
```

---

## Phase 3: Hero Landing Page

### Task 3.1: HeroContent — Name, Handle, CTA

**Files:**
- Create: `src/components/hero/HeroContent.jsx`
- Create: `src/styles/components/hero.css` (append)

- [ ] **Step 1: Create `src/components/hero/HeroContent.jsx`**

```jsx
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const HeroContent = ({ data }) => {
  return (
    <div className="hero-content">
      <motion.div
        className="hero-badge"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {data.badge}
      </motion.div>

      <motion.h1
        className="hero-name"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        athul
        <span className="hero-name-accent">.menon</span>
      </motion.h1>

      <motion.p
        className="hero-handle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.5 }}
      >
        @athulmenondev · Fullstack Developer · Kerala, India
      </motion.p>

      <motion.p
        className="hero-tagline"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        {data.tagline?.comment || '// Fullstack Developer · Kerala, India'}
      </motion.p>

      <motion.div
        className="hero-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="/work" className="btn-primary hero-cta">
          View Work
          <ArrowRight size={16} />
        </a>
        <a href="/contact" className="btn-outline hero-cta-secondary">
          Get in Touch
        </a>
      </motion.div>

      <motion.div
        className="hero-stack"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 0.5 }}
      >
        {(data.stack || []).map((item, i) => (
          <span key={i} className="stack-tag">{item}</span>
        ))}
      </motion.div>
    </div>
  );
};

export default HeroContent;
```

- [ ] **Step 2: Add hero content styles to `src/styles/components/hero.css`**

Append to existing `hero.css`:

```css
/* ═══════════════════════════════════════════
   HERO LANDING — Layout & Content
   ═══════════════════════════════════════════ */

.hero-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: var(--space-3xl) var(--space-xl);
  padding-top: calc(var(--space-3xl) + 80px); /* account for fixed nav */
}

.hero-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3xl);
  align-items: center;
  max-width: var(--max-width);
  margin: 0 auto;
  width: 100%;
}

/* Content side */
.hero-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.hero-badge {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  width: fit-content;
  padding: var(--space-xs) var(--space-sm);
  border: 1px solid var(--border-strong);
}

.hero-name {
  font-size: clamp(3.5rem, 8vw, 7rem);
  line-height: 0.95;
  letter-spacing: -0.03em;
  margin-top: var(--space-md);
}

.hero-name-accent {
  color: var(--accent);
}

.hero-handle {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--fg-muted);
}

.hero-tagline {
  font-size: 1rem;
  color: var(--fg-muted);
  max-width: 480px;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: var(--space-md);
  margin-top: var(--space-sm);
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  background: var(--accent);
  color: var(--bg);
  padding: var(--space-md) var(--space-xl);
  font-size: 0.875rem;
  font-weight: 500;
  border: 1px solid var(--accent);
  transition: background var(--duration-fast) var(--ease-out),
              transform var(--duration-fast) var(--ease-out);
}

.btn-primary:hover {
  background: var(--accent-hover);
  transform: translateY(-2px);
}

.btn-outline {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  background: transparent;
  color: var(--fg);
  padding: var(--space-md) var(--space-xl);
  font-size: 0.875rem;
  font-weight: 500;
  border: 1px solid var(--border-strong);
  transition: border-color var(--duration-fast) var(--ease-out),
              transform var(--duration-fast) var(--ease-out);
}

.btn-outline:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.hero-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-top: var(--space-md);
}

.stack-tag {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--fg-subtle);
  padding: var(--space-xs) var(--space-sm);
  border: 1px solid var(--border);
  border-radius: 2px;
  transition: color var(--duration-fast) var(--ease-out),
              border-color var(--duration-fast) var(--ease-out);
}

.stack-tag:hover {
  color: var(--fg-muted);
  border-color: var(--border-strong);
}

/* Responsive */
@media (max-width: 1024px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: var(--space-2xl);
  }

  .hero-portrait {
    max-width: 320px;
    margin: 0 auto;
  }

  .hero-content {
    text-align: center;
    align-items: center;
  }

  .hero-badge { margin: 0 auto; }
  .hero-actions { justify-content: center; }
  .hero-stack { justify-content: center; }
}
```

- [ ] **Step 3: Create `src/pages/HeroLanding.jsx`**

```jsx
import HeroPortrait from '../components/hero/HeroPortrait';
import HeroContent from '../components/hero/HeroContent';

export default function HeroLanding({ data }) {
  return (
    <section className="hero-section">
      <div className="hero-inner">
        <HeroPortrait
          realPhoto="/athulsmenon.jpg"
          animePhoto="/athulsmenon-anime.jpg"
        />
        <HeroContent data={data} />
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Add hero import to globals.css**

Append to `src/styles/globals.css`:
```css
/* Hero */
@import './components/hero.css';
```

- [ ] **Step 5: Verify**

```bash
npm start
```

Navigate to `/`. You should see: portrait on the left with blob cursor, name/handle/CTA on the right. Moving mouse over the portrait reveals the anime image through the organic blob mask.

- [ ] **Step 6: Commit**

```bash
git add src/components/hero/HeroContent.jsx src/pages/HeroLanding.jsx src/styles/globals.css
git commit -m "feat: add cinematic HeroLanding page with signature blob reveal"
```

---

## Phase 4: Work Page

### Task 4.1: FeaturedProject — PhishGuard Spotlight

**Files:**
- Create: `src/components/work/FeaturedProject.jsx`
- Create: `src/styles/components/work.css`

- [ ] **Step 1: Create `src/styles/components/work.css`**

```css
/* ═══════════════════════════════════════════
   WORK PAGE
   ═══════════════════════════════════════════ */

.work-page {
  padding: var(--space-3xl) 0;
}

.work-header {
  max-width: var(--max-width);
  margin: 0 auto var(--space-3xl);
  padding: 0 var(--space-xl);
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: var(--space-md);
  border-bottom: 1px solid var(--border);
  padding-bottom: var(--space-xl);
}

.work-eyebrow {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.work-title {
  font-size: clamp(2rem, 5vw, 4rem);
  color: var(--fg);
  margin-top: var(--space-xs);
}

.work-date {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--fg-subtle);
}

/* Featured Project */
.featured-project {
  max-width: var(--max-width);
  margin: 0 auto var(--space-3xl);
  padding: 0 var(--space-xl);
}

.featured-image {
  width: 100%;
  aspect-ratio: 16/9;
  overflow: hidden;
  border-radius: 4px;
  margin-bottom: var(--space-xl);
  cursor: pointer;
}

.featured-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s var(--ease-out);
}

.featured-image:hover img {
  transform: scale(1.03);
}

.featured-body {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: var(--space-2xl);
  align-items: start;
}

.featured-meta {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--fg-muted);
  margin-bottom: var(--space-md);
}

.featured-title {
  font-size: clamp(1.75rem, 4vw, 3rem);
  margin-bottom: var(--space-md);
}

.featured-desc {
  color: var(--fg-muted);
  line-height: 1.7;
  margin-bottom: var(--space-lg);
  max-width: 560px;
}

.featured-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
}

.featured-tag {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--fg-subtle);
  padding: var(--space-xs) var(--space-sm);
  border: 1px solid var(--border);
  border-radius: 2px;
}

.featured-links {
  display: flex;
  gap: var(--space-md);
}

/* Project Grid */
.project-grid {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-xl);
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-xl);
}

.project-card {
  border: 1px solid var(--border);
  border-radius: 4px;
  overflow: hidden;
  transition: border-color var(--duration-normal) var(--ease-out);
}

.project-card:hover {
  border-color: var(--border-strong);
}

.project-card-image {
  width: 100%;
  aspect-ratio: 16/10;
  overflow: hidden;
  cursor: pointer;
}

.project-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s var(--ease-out);
}

.project-card:hover .project-card-image img {
  transform: scale(1.04);
}

.project-card-body {
  padding: var(--space-lg);
}

.project-card-meta {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--fg-subtle);
  display: flex;
  gap: var(--space-md);
  margin-bottom: var(--space-sm);
}

.project-card-title {
  font-size: 1.25rem;
  margin-bottom: var(--space-sm);
  color: var(--fg);
}

.project-card-desc {
  font-size: 0.875rem;
  color: var(--fg-muted);
  line-height: 1.6;
  margin-bottom: var(--space-md);
}

.project-card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  margin-bottom: var(--space-md);
}

.project-card-tag {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--fg-subtle);
  padding: 2px 6px;
  background: var(--bg-elevated);
  border-radius: 2px;
}

.project-card-links {
  display: flex;
  gap: var(--space-sm);
}

.project-card-link {
  font-size: 0.8rem;
  color: var(--fg-muted);
  padding: var(--space-xs) var(--space-md);
  border: 1px solid var(--border);
  border-radius: 2px;
  transition: color var(--duration-fast) var(--ease-out),
              border-color var(--duration-fast) var(--ease-out);
}

.project-card-link:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.project-card-link.primary {
  background: var(--accent);
  color: var(--bg);
  border-color: var(--accent);
}

.project-card-link.primary:hover {
  background: var(--accent-hover);
  border-color: var(--accent-hover);
}

/* Responsive */
@media (max-width: 768px) {
  .featured-body {
    grid-template-columns: 1fr;
  }
  .project-grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 2: Create `src/components/work/FeaturedProject.jsx`**

```jsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const FeaturedProject = ({ project }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <motion.div
      ref={ref}
      className="featured-project"
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      <div className="featured-image" onClick={() => window.open(project.links[0]?.url, '_blank')}>
        <img src={project.image} alt={project.title} loading="lazy" />
      </div>
      <div className="featured-body">
        <div>
          <div className="featured-meta">
            {project.year} · {project.tag}
          </div>
          <h2 className="featured-title">{project.title}</h2>
          {project.role && <p className="featured-role" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--fg-muted)', marginBottom: 'var(--space-md)' }}>{project.role}</p>}
          <p className="featured-desc">{project.longDesc || project.desc}</p>
          {project.highlights && (
            <ul style={{ listStyle: 'none', marginBottom: 'var(--space-lg)', display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
              {project.highlights.map((h, i) => (
                <li key={i} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--fg-muted)', paddingLeft: 'var(--space-md)', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--accent)' }}>›</span>
                  {h}
                </li>
              ))}
            </ul>
          )}
          <div className="featured-tags">
            {project.tech.map((t, i) => (
              <span key={i} className="featured-tag">{t}</span>
            ))}
          </div>
          <div className="featured-links">
            {project.links.map((link, i) => (
              <a key={i} href={link.url} target="_blank" rel="noreferrer" className={`btn-outline project-card-link ${link.primary ? 'primary' : ''}`}>
                {link.label.replace(/[↗→]/g, '')}
              </a>
            ))}
          </div>
        </div>
        {project.stats && (
          <div className="featured-stats" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
            {project.stats.map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: '1.5rem', color: 'var(--fg)', fontWeight: 600 }}>{s.num}</div>
                <div style={{ color: 'var(--fg-subtle)', marginTop: 'var(--space-xs)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default FeaturedProject;
```

### Task 4.2: ProjectGrid + WorkIndex

**Files:**
- Create: `src/components/work/ProjectCard.jsx`
- Create: `src/components/work/ProjectGrid.jsx`
- Create: `src/pages/WorkIndex.jsx` (replace stub)

- [ ] **Step 1: Create `src/components/work/ProjectCard.jsx`**

```jsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <motion.div ref={ref} className="project-card" initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={index} variants={variants}>
      <div className="project-card-image" onClick={() => project.links?.[0]?.url && window.open(project.links[0].url, '_blank')}>
        {project.image && <img src={project.image} alt={project.title} loading="lazy" />}
      </div>
      <div className="project-card-body">
        <div className="project-card-meta">
          <span>{project.year}</span>
          <span>·</span>
          <span>{project.tag}</span>
        </div>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-desc">{project.desc}</p>
        <div className="project-card-tags">
          {project.tech.map((t, i) => (
            <span key={i} className="project-card-tag">{t}</span>
          ))}
        </div>
        <div className="project-card-links">
          {project.links.map((link, i) => (
            <a key={i} href={link.url} target="_blank" rel="noreferrer" className={`project-card-link ${link.primary ? 'primary' : ''}`}>
              {link.label.replace(/[↗→]/g, '')}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
```

- [ ] **Step 2: Create `src/components/work/ProjectGrid.jsx`**

```jsx
import ProjectCard from './ProjectCard';

const ProjectGrid = ({ projects }) => {
  return (
    <div className="project-grid">
      {projects.map((project, i) => (
        <ProjectCard key={i} project={project} index={i} />
      ))}
    </div>
  );
};

export default ProjectGrid;
```

- [ ] **Step 3: Replace `src/pages/WorkIndex.jsx`**

```jsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import FeaturedProject from '../components/work/FeaturedProject';
import ProjectGrid from '../components/work/ProjectGrid';

export default function WorkIndex({ data }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <div className="work-page" ref={ref}>
      <motion.div
        className="work-header"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div>
          <div className="work-eyebrow">{data.eyebrow}</div>
          <h1 className="work-title">{data.heading}</h1>
        </div>
        <span className="work-date">{data.dateRange}</span>
      </motion.div>

      <FeaturedProject project={data.featured} />

      <motion.h2
        className="work-section-title"
        style={{
          maxWidth: 'var(--max-width)',
          margin: '0 auto var(--space-xl)',
          padding: '0 var(--space-xl)',
          fontSize: 'clamp(1.25rem, 3vw, 2rem)',
          color: 'var(--fg-muted)',
          fontFamily: 'var(--font-mono)',
        }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        Other Projects
      </motion.h2>

      <ProjectGrid projects={data.projects} />
    </div>
  );
}
```

- [ ] **Step 4: Update globals.css to import work.css**

Append to `src/styles/globals.css`:
```css
/* Work */
@import './components/work.css';
```

- [ ] **Step 5: Verify**

```bash
npm start
```

Navigate to `/work`. Featured project (PhishGuard) with image + description. Grid of 5 project cards below.

- [ ] **Step 6: Commit**

```bash
git add src/components/work/ src/pages/WorkIndex.jsx src/styles/components/work.css
git commit -m "feat: add Work page with featured project and project grid"
```

---

## Phase 5: About Page

### Task 5.1: SkillsTerminal + Timeline

**Files:**
- Create: `src/components/about/SkillsTerminal.jsx`
- Create: `src/components/about/Timeline.jsx`
- Create: `src/styles/components/about.css`

- [ ] **Step 1: Create `src/styles/components/about.css`**

```css
/* ═══════════════════════════════════════════
   ABOUT PAGE
   ═══════════════════════════════════════════ */

.about-page {
  padding: var(--space-3xl) 0;
  max-width: var(--max-width);
  margin: 0 auto;
  padding-left: var(--space-xl);
  padding-right: var(--space-xl);
}

/* Profile Card */
.profile-card {
  display: flex;
  align-items: center;
  gap: var(--space-xl);
  padding: var(--space-2xl) 0;
  border-bottom: 1px solid var(--border);
  margin-bottom: var(--space-2xl);
}

.profile-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  border: 2px solid var(--border-strong);
}

.profile-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-info {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.profile-name {
  font-size: clamp(1.5rem, 3vw, 2.5rem);
  color: var(--fg);
}

.profile-handle {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--fg-muted);
}

.profile-status {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.profile-bio {
  max-width: 520px;
  color: var(--fg-muted);
  font-size: 0.95rem;
  line-height: 1.7;
}

/* Info List */
.info-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-sm) var(--space-xl);
  margin-top: var(--space-lg);
  max-width: 480px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  padding: var(--space-sm) 0;
  border-bottom: 1px solid var(--border);
}

.info-key {
  color: var(--fg-subtle);
  font-family: var(--font-mono);
  font-size: 0.75rem;
}

.info-val {
  color: var(--fg);
}

/* Bio Section */
.bio-section {
  margin-top: var(--space-2xl);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2xl);
}

.bio-quote {
  font-size: clamp(1.25rem, 2.5vw, 1.75rem);
  line-height: 1.5;
  color: var(--fg);
  border-left: 2px solid var(--accent);
  padding-left: var(--space-lg);
  margin-bottom: var(--space-xl);
  font-style: italic;
}

.bio-paragraphs p {
  color: var(--fg-muted);
  margin-bottom: var(--space-md);
  font-size: 0.95rem;
}

/* Skills Terminal */
.skills-terminal {
  margin-top: var(--space-2xl);
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 4px;
  overflow: hidden;
}

.terminal-bar {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  background: var(--border);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--fg-subtle);
}

.terminal-body {
  padding: var(--space-md);
  font-family: var(--font-mono);
  font-size: 0.8rem;
  line-height: 1.8;
}

.terminal-line {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  padding: var(--space-sm) 0;
  border-bottom: 1px solid var(--border);
}

.terminal-line:last-child {
  border-bottom: none;
}

.terminal-prompt {
  color: var(--accent);
}

.terminal-cmd {
  color: var(--fg);
}

.terminal-output {
  color: var(--fg-muted);
  padding-left: var(--space-lg);
}

/* Timeline */
.timeline {
  margin-top: var(--space-2xl);
}

.timeline-item {
  display: grid;
  grid-template-columns: 80px 1fr;
  gap: var(--space-lg);
  padding: var(--space-lg) 0;
  border-bottom: 1px solid var(--border);
}

.timeline-date {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--fg-subtle);
  padding-top: 2px;
}

.timeline-role {
  font-size: 1.1rem;
  color: var(--fg);
  margin-bottom: var(--space-xs);
}

.timeline-company {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--accent);
  margin-bottom: var(--space-sm);
}

.timeline-desc {
  font-size: 0.875rem;
  color: var(--fg-muted);
  line-height: 1.6;
}

/* Responsive */
@media (max-width: 768px) {
  .profile-card {
    flex-direction: column;
    text-align: center;
  }
  .info-list {
    grid-template-columns: 1fr;
    max-width: 100%;
  }
  .bio-section {
    grid-template-columns: 1fr;
  }
  .timeline-item {
    grid-template-columns: 1fr;
    gap: var(--space-sm);
  }
}
```

- [ ] **Step 2: Create `src/components/about/SkillsTerminal.jsx`**

```jsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const SkillsTerminal = ({ lines }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <div className="skills-terminal" ref={ref}>
      <div className="terminal-bar">
        <span className="dot" style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F56', display: 'inline-block' }} />
        <span className="dot" style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E', display: 'inline-block' }} />
        <span className="dot" style={{ width: 10, height: 10, borderRadius: '50%', background: '#27C93F', display: 'inline-block' }} />
        <span>skills.sh</span>
      </div>
      <div className="terminal-body">
        {(lines || []).map((line, i) => (
          <motion.div
            key={i}
            className="terminal-line"
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: i * 0.15, duration: 0.4 }}
          >
            <div>
              <span className="terminal-prompt">$</span>{' '}
              <span className="terminal-cmd">{line.cmd}</span>
            </div>
            <div className="terminal-output">{line.out}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SkillsTerminal;
```

- [ ] **Step 3: Create `src/components/about/Timeline.jsx`**

```jsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Timeline = ({ items }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <div className="timeline" ref={ref}>
      {(items || []).map((exp, i) => (
        <motion.div
          key={i}
          className="timeline-item"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 + i * 0.12, duration: 0.5 }}
        >
          <div className="timeline-date">{exp.date}</div>
          <div>
            <div className="timeline-role">{exp.role}</div>
            <div className="timeline-company">{exp.company}</div>
            <div className="timeline-desc">{exp.desc}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Timeline;
```

- [ ] **Step 4: Create `src/components/about/BioSection.jsx`**

```jsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const BioSection = ({ quote, paragraphs }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <div className="bio-section" ref={ref}>
      <div>
        <motion.blockquote
          className="bio-quote"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {quote}
        </motion.blockquote>
        <div className="bio-paragraphs">
          {(paragraphs || []).map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.6 }}
              dangerouslySetInnerHTML={{ __html: p }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BioSection;
```

- [ ] **Step 5: Create `src/pages/AboutPage.jsx`**

```jsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import ProfileCard from '../components/about/ProfileCard';
import BioSection from '../components/about/BioSection';
import SkillsTerminal from '../components/about/SkillsTerminal';
import Timeline from '../components/about/Timeline';

export default function AboutPage({ data }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <div className="about-page" ref={ref}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
      >
        <ProfileCard data={data.profile} info={data.info} />
      </motion.div>

      <BioSection quote={data.quote} paragraphs={data.paragraphs} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <SkillsTerminal lines={data.skills?.lines} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <Timeline items={data.experience} />
      </motion.div>
    </div>
  );
}
```

- [ ] **Step 6: Create `src/components/about/ProfileCard.jsx`**

```jsx
const ProfileCard = ({ data, info }) => {
  return (
    <div className="profile-card">
      <div className="profile-avatar">
        <img src="/athulsmenon.jpg" alt={data?.name} />
      </div>
      <div className="profile-info">
        <h1 className="profile-name">{data?.name}</h1>
        <div className="profile-handle">{data?.handle}</div>
        <div className="profile-status">
          <span className="status-dot" />
          {data?.status}
        </div>
        <p className="profile-bio">{data?.bio}</p>
        {info && (
          <div className="info-list">
            {info.map((item, i) => (
              <div key={i} className="info-item">
                <span className="info-key">{item.key}</span>
                <span className="info-val" dangerouslySetInnerHTML={{ __html: item.val }} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileCard;
```

- [ ] **Step 7: Import about.css in globals.css and verify**

Append to `src/styles/globals.css`:
```css
/* About */
@import './components/about.css';
```

```bash
npm start
```

Navigate to `/about`. Profile card, bio quote, paragraphs, skills terminal, timeline should all render.

- [ ] **Step 8: Commit**

```bash
git add src/components/about/ src/pages/AboutPage.jsx src/styles/components/about.css
git commit -m "feat: add About page with profile, bio, skills terminal, and timeline"
```

---

## Phase 6: Contact Page

### Task 6.1: ContactPage with SocialLinks + ContactForm

**Files:**
- Create: `src/components/contact/SocialLinks.jsx`
- Create: `src/pages/ContactPage.jsx` (replace stub)
- Create: `src/styles/components/contact.css`

- [ ] **Step 1: Create `src/styles/components/contact.css`**

```css
/* ═══════════════════════════════════════════
   CONTACT PAGE
   ═══════════════════════════════════════════ */

.contact-page {
  padding: var(--space-3xl) 0;
  max-width: var(--max-width);
  margin: 0 auto;
  padding-left: var(--space-xl);
  padding-right: var(--space-xl);
}

.contact-heading {
  font-size: clamp(2.5rem, 6vw, 5rem);
  line-height: 1.05;
  margin-bottom: var(--space-xl);
  max-width: 800px;
}

.contact-heading em {
  font-style: italic;
  color: var(--accent);
}

.contact-sub {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--fg-muted);
  margin-bottom: var(--space-2xl);
  line-height: 1.8;
}

.contact-email-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  background: var(--accent);
  color: var(--bg);
  padding: var(--space-md) var(--space-xl);
  font-size: 0.9rem;
  font-weight: 500;
  border: 1px solid var(--accent);
  margin-bottom: var(--space-2xl);
  transition: background var(--duration-fast) var(--ease-out),
              transform var(--duration-fast) var(--ease-out);
}

.contact-email-btn:hover {
  background: var(--accent-hover);
  transform: translateY(-2px);
}

.contact-divider {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin: var(--space-2xl) 0;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--fg-subtle);
}

.contact-divider::before,
.contact-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border);
}

.social-links {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-md) 0;
  border-bottom: 1px solid var(--border);
  font-size: 1rem;
  color: var(--fg-muted);
  transition: color var(--duration-fast) var(--ease-out),
              padding-left var(--duration-fast) var(--ease-out);
}

.social-link:hover {
  color: var(--fg);
  padding-left: var(--space-md);
}

.social-link-meta {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--fg-subtle);
}

.social-link-arrow {
  color: var(--accent);
  font-size: 1.2rem;
}

/* Contact Form */
.contact-form {
  margin-top: var(--space-2xl);
  max-width: 560px;
}

.contact-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-md);
  margin-bottom: var(--space-md);
}

.contact-form-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.contact-form-label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--fg-subtle);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.contact-form-input {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 2px;
  padding: var(--space-md);
  color: var(--fg);
  font-family: var(--font-sans);
  font-size: 0.9rem;
  transition: border-color var(--duration-fast) var(--ease-out);
}

.contact-form-input:focus {
  outline: none;
  border-color: var(--accent);
}

.contact-form-textarea {
  resize: vertical;
  min-height: 120px;
}

.contact-form-submit {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  background: transparent;
  color: var(--fg);
  padding: var(--space-md) var(--space-xl);
  border: 1px solid var(--border-strong);
  font-size: 0.875rem;
  margin-top: var(--space-md);
  transition: border-color var(--duration-fast) var(--ease-out),
              background var(--duration-fast) var(--ease-out);
}

.contact-form-submit:hover {
  border-color: var(--accent);
  background: rgba(212, 168, 67, 0.08);
}

.contact-form-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Responsive */
@media (max-width: 768px) {
  .contact-form-row {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 2: Create `src/components/contact/SocialLinks.jsx`**

```jsx
import { motion } from 'framer-motion';

const SocialLinks = ({ links }) => {
  return (
    <div className="social-links">
      {(links || []).map((link, i) => (
        <motion.a
          key={i}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="social-link"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
        >
          <span>{link.title}</span>
          <span className="social-link-meta">{link.meta}</span>
          <span className="social-link-arrow">{link.arrow || '↗'}</span>
        </motion.a>
      ))}
    </div>
  );
};

export default SocialLinks;
```

- [ ] **Step 3: Replace `src/pages/ContactPage.jsx`**

```jsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import ContactForm from '../components/contact/ContactForm';
import SocialLinks from '../components/contact/SocialLinks';

export default function ContactPage({ data }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <div className="contact-page" ref={ref}>
      <motion.h1
        className="contact-heading"
        dangerouslySetInnerHTML={{ __html: data.heading }}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.p
        className="contact-sub"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <span>{data.sub?.comment1}</span><br />
        <span style={{ color: 'var(--accent)' }}>{data.sub?.func}</span><br />
        <span style={{ opacity: 0.6 }}>{data.sub?.comment2}</span>
      </motion.p>

      <motion.a
        className="contact-email-btn"
        href={`mailto:${data.email}`}
        initial={{ opacity: 0, y: 15 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {data.email} →
      </motion.a>

      <div className="contact-divider">or send a message</div>

      <ContactForm email={data.email} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <SocialLinks links={data.links} />
      </motion.div>
    </div>
  );
}
```

- [ ] **Step 4: Keep existing ContactForm.js — just ensure it works with new styles**

The existing `src/components/ContactForm.js` uses CSS classes from the old SCSS. We need to update it to use the new class names, or create a new version. Let me create a clean new version:

```bash
# The existing ContactForm.js at src/components/ContactForm.js uses old CSS class names.
# We'll reference it directly since the class names need to match the new CSS.
# The existing component already has the right logic — we just need to verify
# the CSS class names work. Since we wrote contact.css with matching class names,
# it should work as-is. Let's verify by checking the classes used:
grep -o 'className="[^"]*"' src/components/ContactForm.js | sort -u
```

Expected: `contact-form`, `contact-form-row`, `contact-form-field`, `contact-form-label`, `contact-form-input`, `contact-form-textarea`, `contact-form-submit` — all match our new `contact.css`.

- [ ] **Step 5: Import contact.css in globals.css and verify**

Append to `src/styles/globals.css`:
```css
/* Contact */
@import './components/contact.css';
```

```bash
npm start
```

Navigate to `/contact`. Large heading, email button, form, social links.

- [ ] **Step 6: Commit**

```bash
git add src/components/contact/SocialLinks.jsx src/pages/ContactPage.jsx src/styles/components/contact.css
git commit -m "feat: add Contact page with form and social links"
```

---

## Phase 7: Polish & Production

### Task 7.1: HTML Meta, Asset Optimization, Cleanup

**Files:**
- Modify: `public/index.html`
- Modify: `public/data.json` (keep as-is, legacy)

- [ ] **Step 1: Update `public/index.html`**

Replace the entire file:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <meta name="theme-color" content="#0A0A0A"/>

  <title>Athul Menon — Fullstack Developer</title>

  <meta name="description" content="Portfolio of Athul Menon, a Computer Science undergraduate and fullstack developer based in Kerala, India."/>

  <!-- Open Graph -->
  <meta property="og:title" content="Athul Menon — Fullstack Developer">
  <meta property="og:description" content="CS undergraduate building secure, scalable systems. Based in Kerala, India.">
  <meta property="og:image" content="https://athulmenondev.is-a.dev/preview.jpg">
  <meta property="og:url" content="https://athulmenondev.is-a.dev">
  <meta property="og:type" content="website">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Athul Menon — Fullstack Developer">
  <meta name="twitter:description" content="Portfolio of Athul Menon, a CS undergraduate and fullstack developer.">
  <meta name="twitter:image" content="https://athulmenondev.is-a.dev/preview.jpg">

  <!-- Icons -->
  <link rel="icon" type="image/svg+xml" href="/icon-logo.svg"/>
  <link rel="apple-touch-icon" href="/icon-logo.svg"/>

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
</head>

<body>
  <div id="root"></div>
  <script defer="defer" src="/static/js/main.[hash].js"></script>
</body>
</html>
```

- [ ] **Step 2: Remove Tailwind dependency (not used)**

```bash
npm uninstall tailwindcss autoprefixer
rm tailwind.config.js
```

- [ ] **Step 3: Remove unused dev dependencies**

```bash
# Remove dependencies not needed for the new design
npm uninstall react-leaflet react-loaders
```

- [ ] **Step 4: Delete old unused components**

```bash
rm src/components/Hero.js
rm src/components/Marquee.js
rm src/components/Activity.js
rm src/components/Services.js
rm src/components/About.js
rm src/components/Work.js
rm src/components/Contact.js
rm src/components/Footer.js
rm src/components/Cursor.js
rm src/components/ScrollProgress.js
rm src/components/Lightbox.js
rm src/components/TextReveal.js
rm src/components/MobileNav.js  # replaced by layout/MobileNav.jsx
rm src/index.scss
```

- [ ] **Step 5: Remove old SCSS build step references**

The CRA build uses SCSS via the existing `src/index.scss`. Since we're deleting it and using CSS modules/global CSS instead, no build config change is needed — CRA already supports both `.css` and `.scss`.

- [ ] **Step 6: Final build check**

```bash
npm run build
```

Expected: Build succeeds with no errors. `build/` directory contains the production bundle.

- [ ] **Step 7: Test locally**

```bash
npm start
```

Visit each route:
- `/` — Hero with blob cursor, anime reveal
- `/work` — Featured project + grid
- `/about` — Profile, bio, terminal, timeline
- `/contact` — Heading, email, form, socials

Test mobile (resize to < 768px): hamburger nav, stacked layouts.

- [ ] **Step 8: Commit all changes**

```bash
git add -A
git commit -m "feat: complete portfolio v3 redesign — editorial multi-page with signature anime blob reveal"
```

- [ ] **Step 9: Deploy**

```bash
npm run deploy
```

- [ ] **Step 10: Mark tasks complete**

```bash
git log --oneline -5
```

Expected to see all the new commits in order.

---

## Checklist: Spec-to-Task Coverage

| Spec Section | Implemented In |
|-------------|----------------|
| §2 Signature Interaction | Tasks 2.1, 2.2, 2.3 |
| §3.1 Route Map (/, /work, /about, /contact) | Tasks 1.3, 4, 5, 6 |
| §3.2 Navigation (desktop + mobile) | Task 1.4 |
| §4.1 Color Palette | Task 1.2 (globals.css) |
| §4.2 Typography | Task 1.2 (globals.css) |
| §4.3 Spacing System | Task 1.2 (globals.css) |
| §4.4 Motion Principles | Framer Motion throughout |
| §5.1 Component Tree | All phase tasks |
| §6 Content Migration | Task 1.1 (portfolio.json) |
| §8 Technical Decisions (CRA, Framer, Lenis) | Task 1.3 (App.js) |
| §9 Responsive Breakpoints | All CSS files (media queries) |
| §10 Accessibility (focus, reduced-motion, semantic HTML) | Task 1.2 (globals.css), all components |
| §11 Performance (image optimization note) | Task 7.1 (HTML meta update) |

---

## Notes for Executor

1. **Anime photo asset**: `HeroPortrait` references `/athulsmenon-anime.jpg`. This file must exist before the blob reveal works. For now, it can point to the same real photo (grayscale fallback) — replace with the actual anime illustration when ready.

2. **The blob animation needs cursor data**: The `useCursorBlob` hook tracks `window.mousemove`. On touch devices, the CSS `@media (hover: none)` rule hides the blob overlay entirely — the real photo shows full-size.

3. **data.json is preserved**: Old `public/data.json` is kept as legacy (not deleted) so any existing links/bookmarks don't 404. The new app imports from `src/data/portfolio.json`.

4. **EmailJS**: The contact form in `ContactForm.js` uses `process.env.REACT_APP_EMAILJS_*` env vars. If these aren't set, the form silently fails. For a static portfolio, a `mailto:` fallback is more reliable — consider removing the form entirely if env vars aren't configured.

5. **Old CSS variable names**: The new design uses completely different CSS variable names (`--bg`, `--fg`, `--accent`) vs the old (`--paper`, `--ink`, `--orange`). No conflict since `index.scss` is deleted.
