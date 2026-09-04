# Portfolio V3 — Complete Redesign Specification

**Date:** 2026-09-03  
**Branch:** `branch-v3`  
**Status:** Design Phase — Awaiting Implementation Plan

---

## 1. Executive Summary

A complete visual and structural redesign of the existing portfolio. The existing CRA codebase serves as **content database + asset library only**. All components, styling, page structure, and interaction patterns are rebuilt from scratch around a **signature mouse-driven spotlight interaction** that reveals an anime illustration over the profile photo.

**Core Concept:** Editorial, cinematic, sophisticated — monochrome with subtle warmth. The Hero is a standalone cinematic landing page; content lives on separate routes.

---

## 2. Signature Interaction: The Anime Reveal

### 2.1 Behavior Specification

| State | Visual | Technical |
|-------|--------|-----------|
| **Cursor at rest** | Tiny point (2–4px) at cursor position | `radius: 2px`, centered on `clientX/clientY` |
| **Cursor moving** | Organic blob expands to ~3–4cm radius (120–160px) | Radius lerps toward target based on velocity; spring physics (`stiffness: 180, damping: 18`) |
| **Blob shape** | Organic, slightly morphing amoeba — not a perfect circle | SVG `<path>` with noise-based perimeter distortion; 8–12 control points with Perlin noise offset |
| **Reveal mechanism** | The blob acts as a **mask** — inside the blob shows the anime image; outside shows the real photo | CSS `mask-image` / `clip-path` on the anime layer, or dual `<img>` with SVG `<mask>` |
| **Image alignment** | Both images **pixel-perfect aligned** — same dimensions, same aspect ratio, same facial feature positions | Images pre-processed to match; CSS `object-fit: cover` with identical `width/height` |

### 2.2 Technical Implementation

```tsx
// HeroPortrait.tsx concept
const HeroPortrait = ({ realPhoto, animePhoto }) => {
  const [cursor, setCursor] = useState({ x: 0, y: 0, velocity: 0 });
  const [blobRadius, setBlobRadius] = useState(2);
  const blobPath = useMemo(() => generateOrganicBlob(cursor.x, cursor.y, blobRadius), [cursor, blobRadius]);

  return (
    <div className="relative aspect-[4/5] max-w-[400px] mx-auto">
      {/* Base layer: real photo */}
      <img src={realPhoto} alt="Athul Menon" className="absolute inset-0 w-full h-full object-cover" />

      {/* Reveal layer: anime photo, masked by organic blob */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 500">
        <defs>
          <mask id="anime-mask">
            <rect width="100%" height="100%" fill="white" />
            <path d={blobPath} fill="black" /> // black = transparent in mask
          </mask>
        </defs>
        <image
          href={animePhoto}
          width="400"
          height="500"
          preserveAspectRatio="xMidYMid slice"
          mask="url(#anime-mask)"
        />
      </svg>
    </div>
  );
};
```

### 2.3 Asset Requirements

- **Real photo:** Existing `/public/athulsmenon.jpg` (2.2 MB) → optimize to ~200 KB WebP
- **Anime photo:** **New asset required** — same pose, same crop, same dimensions, anime style
- Both images served at **identical display dimensions** (e.g., 400×500px) for perfect mask alignment

---

## 3. Page Architecture (Multi-Page)

### 3.1 Route Map

| Route | Purpose | Components |
|-------|---------|------------|
| `/` | **Cinematic Hero Landing** — signature interaction, name, handle, minimal CTA | `HeroLanding`, `Nav`, `CursorBlob` |
| `/work` | Featured project (PhishGuard) + project grid | `WorkIndex`, `ProjectCard`, `ProjectDetail` (optional modal) |
| `/about` | Profile, bio, skills terminal, experience timeline | `AboutPage`, `SkillsTerminal`, `Timeline` |
| `/contact` | Email, socials, minimal form | `ContactPage`, `ContactForm` |

**No:** Marquee, Activity/heatmap, Services section, Footer as separate component (integrated into each page)

### 3.2 Navigation

- **Desktop:** Minimal fixed top bar — `athul_menon` + 4 links (Work, About, Contact, Hire Me)
- **Mobile:** Hamburger → full-screen overlay (same links)
- **Active state:** Subtle underline or color shift on current route
- **Transition:** Framer Motion `AnimatePresence` page transitions (fade + slight slide)

---

## 4. Visual Design System

### 4.1 Color Palette (Monochrome + Subtle Warmth)

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#0A0A0A` (off-black) | Page background |
| `--bg-elevated` | `#121212` | Cards, modals |
| `--fg` | `#F5F0E8` (warm off-white) | Primary text |
| `--fg-muted` | `#9A948A` | Secondary text, meta |
| `--fg-subtle` | `#6B665C` | Disabled, timestamps |
| `--accent` | `#D4A843` (muted gold) | **Single accent** — hover, active link, CTA border |
| `--accent-hover` | `#E8C56D` | Accent hover state |
| `--border` | `#2A2824` | Hairline borders, dividers |
| `--border-strong` | `#3D3A34` | Focus rings, input borders |

**No bright colors.** The anime reveal provides the only chromatic moment.

### 4.2 Typography

| Role | Font | Scale |
|------|------|-------|
| **Display** | `Archivo Black` (kept) | `clamp(3rem, 8vw, 8rem)` — Hero name |
| **Heading** | `Bricolage Grotesque` (kept) | `clamp(1.5rem, 3vw, 3rem)` — Section titles |
| **Body** | `Bricolage Grotesque` | `1rem / 1.7` — Paragraphs |
| **Small** | `Bricolage Grotesque` | `0.875rem / 1.6` — Meta, captions |
| **Mono/Code** | `Space Mono` (kept) | `0.875rem` — Terminal, code snippets |

**Typographic personality:** Generous line height, wide measures on desktop, tight tracking on display text. Editorial hierarchy through scale + weight, not color.

### 4.3 Spacing System

| Token | Value |
|-------|-------|
| `--space-xs` | `4px` |
| `--space-sm` | `8px` |
| `--space-md` | `16px` |
| `--space-lg` | `24px` |
| `--space-xl` | `40px` |
| `--space-2xl` | `64px` |
| `--space-3xl` | `100px` |

**Layout:** CSS Grid + Flexbox. Max content width: `72ch` (approx 1152px). Generous negative space — sections breathe.

### 4.4 Motion Principles

| Principle | Spec |
|-----------|------|
| **Easing** | `cubic-bezier(0.22, 1, 0.36, 1)` (Framer `easeOut`) for entrances; `cubic-bezier(0.55, 0, 0.1, 1)` for exits |
| **Duration** | `300ms` default; `500ms` for page transitions; `800ms` for Hero entrance |
| **Stagger** | `0.08s` per item for lists/grids |
| **Reduced motion** | Respect `prefers-reduced-motion` — disable blob spring, instant page transitions |

---

## 5. Component Architecture

### 5.1 New Component Tree

```
src/
├── app/                    # (CRA doesn't have app/ — using pages/ or routes/)
│   ├── index.js            # Entry
│   ├── routes/
│   │   ├── HeroLanding.jsx
│   │   ├── WorkIndex.jsx
│   │   ├── AboutPage.jsx
│   │   └── ContactPage.jsx
├── components/
│   ├── layout/
│   │   ├── Nav.jsx
│   │   ├── MobileNav.jsx
│   │   └── PageTransition.jsx
│   ├── hero/
│   │   ├── HeroPortrait.jsx        # SIGNATURE COMPONENT
│   │   ├── HeroContent.jsx
│   │   └── BlobCursor.jsx
│   ├── work/
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectGrid.jsx
│   │   └── FeaturedProject.jsx
│   ├── about/
│   │   ├── ProfileCard.jsx
│   │   ├── SkillsTerminal.jsx
│   │   ├── BioSection.jsx
│   │   └── Timeline.jsx
│   ├── contact/
│   │   ├── ContactForm.jsx
│   │   └── SocialLinks.jsx
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Link.jsx
│   │   ├── Input.jsx
│   │   └── Image.jsx
│   └── shared/
│       ├── CursorProvider.jsx      # Global cursor tracking
│       └── LenisProvider.jsx       # Smooth scroll
├── styles/
│   ├── globals.css                 # CSS variables, reset, base
│   ├── components/                 # Component-scoped CSS modules
│   └── utilities.css
├── hooks/
│   ├── useCursorBlob.ts
│   ├── usePageTransition.ts
│   └── useInView.ts
├── utils/
│   ├── blobGenerator.ts            # Organic blob SVG path generator
│   ├── imageLoader.ts
│   └── data.ts                     # data.json parser
└── data/
    └── portfolio.json              # Renamed from data.json, same content
```

### 5.2 Key Components Detail

#### `HeroPortrait` (Signature)
- Mounts `CursorProvider` context
- Renders dual-image stack with SVG mask
- `useCursorBlob` hook handles position + velocity + spring radius
- `blobGenerator.ts` creates organic path via noise-distorted circle

#### `HeroLanding` (`/`)
- Full viewport height (minus nav)
- Centered composition: Portrait left, Content right (desktop) / stacked (mobile)
- Content: Name (`athul_menon`), handle (`@athulmenondev`), bio one-liner, CTA → `/work`
- Entrance animation: Portrait fades up, content staggers in, blob activates on first mouse move

#### `Nav` + `MobileNav`
- Minimal: logo/name + links + "Hire Me" (mailto:)
- Background: `rgba(10,10,10,0.8)` + `backdrop-filter: blur(8px)` on scroll
- Active route indicator: 2px bottom border in `--accent`

#### `WorkIndex` (`/work`)
- **Featured section:** PhishGuard — large, editorial layout with image, description, tech stack, highlights
- **Grid section:** 5 project cards (2-col desktop, 1-col mobile)
- Card: Image, title, year, tag, tech pills, link(s)
- Click card → modal/detail view (or navigate to `/work/[slug]` if future-proofing)

#### `AboutPage` (`/about`)
- Profile photo (small, static) + name/handle/status
- Bio paragraphs (from data.json)
- `SkillsTerminal` — animated terminal typing: `cat languages.txt`, `cat tools.txt`, `whoami`
- `Timeline` — vertical line with experience nodes

#### `ContactPage` (`/contact`)
- Large heading: "Let's Ship Something Great."
- Email link (mailto:, styled as button)
- Social links (GitHub, LinkedIn, Instagram) with hover animation
- Optional: EmailJS form (keep if functional, else remove)

---

## 6. Content Migration Strategy

**Source:** `/public/data.json` → rename to `/src/data/portfolio.json` (imported directly, no fetch needed)

| Data Section | New Location |
|--------------|--------------|
| `nav` | `Nav` component (static config) |
| `hero` | `HeroLanding` — `badge`, `titleParts`, `tagline`, `buttons`, `stack` |
| `marquee` | **Discard** |
| `activity` | **Discard** |
| `work.featured` | `FeaturedProject` on `/work` |
| `work.projects` | `ProjectGrid` on `/work` |
| `services` | **Discard** (fold skills into About) |
| `about.profile` | `ProfileCard` on `/about` |
| `about.info` | `ProfileCard` meta list |
| `about.quote` | `BioSection` pull quote |
| `about.paragraphs` | `BioSection` body |
| `about.skills` | `SkillsTerminal` |
| `about.experience` | `Timeline` |
| `contact` | `ContactPage` |
| `footer` | Integrated into each page bottom |

---

## 7. Asset Optimization

| Asset | Action |
|-------|--------|
| `athulsmenon.jpg` | Convert to WebP (200 KB), generate 2x/3x variants |
| `anime-photo.jpg` | **New** — same dimensions, WebP optimized |
| Project screenshots | Convert to WebP, generate responsive sizes (400w, 800w, 1200w) |
| `hero.svg` | **Discard** (replaced by signature interaction) |
| `icon-logo.svg` | Keep as favicon; refine if needed |
| Unused assets (hacknova, praganya, revup, school.jpg) | Archive or delete |

---

## 8. Technical Decisions

| Decision | Rationale |
|----------|-----------|
| **Stay on CRA (react-scripts)** | User directive: "convert current one, not start from scratch" |
| **React 19** | Already in package.json — use new features (use, useOptimistic) where helpful |
| **Framer Motion** | Already installed — primary animation engine |
| **Lenis** | Already installed — smooth scroll |
| **SCSS → CSS Modules + CSS Variables** | Replace 2096 lines of SCSS with modular, maintainable CSS; variables for theming |
| **No Tailwind utility classes** | Tailwind config exists but unused — remove dependency to reduce bundle |
| **Static export for GitHub Pages** | `npm run build` → `build/` → `gh-pages -d build` (current deploy works) |
| **EmailJS** | Keep for contact form if functional; otherwise replace with mailto: |
| **data.json → portfolio.json** | Direct import eliminates async fetch waterfall on mount |

---

## 9. Responsive Breakpoints

| Breakpoint | Layout Changes |
|------------|----------------|
| `>1024px` (desktop) | Hero 2-col (portrait + content); Work 2-col grid; Nav inline |
| `768–1024px` (tablet) | Hero stacked; Work 2-col grid; Nav inline |
| `<768px` (mobile) | Hero stacked; Work 1-col grid; Hamburger menu; Reduced portrait size |

---

## 10. Accessibility

- Semantic HTML (`<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`)
- Focus visible outlines (`--accent` color)
- `prefers-reduced-motion` disables blob spring, page transitions
- Alt text on all images (real photo: "Athul Menon"; anime: "Anime illustration of Athul Menon")
- Color contrast: WCAG AA minimum (tested)
- Keyboard navigation: all interactive elements reachable

---

## 11. Performance Targets

| Metric | Target |
|--------|--------|
| **LCP** | < 2.5s (Hero portrait optimized, preloaded) |
| **CLS** | < 0.1 (explicit image dimensions, font display swap) |
| **TB** | < 150 KB JS gzipped (code-split routes, remove unused deps) |
| **Lighthouse** | 95+ Performance, 100 Accessibility, 95+ Best Practices, 100 SEO |

---

## 12. Implementation Phases

| Phase | Scope | Deliverable |
|-------|-------|-------------|
| **1. Foundation** | CSS variables, globals, reset, fonts, Nav, routing setup | Working multi-page shell |
| **2. Signature Hero** | `HeroPortrait`, `BlobCursor`, `useCursorBlob`, blob generator, image optimization | Working anime reveal on `/` |
| **3. Hero Landing** | `HeroLanding` content, entrance animations, CTA routing | Complete `/` page |
| **4. Work Page** | `WorkIndex`, `FeaturedProject`, `ProjectCard`, `ProjectGrid`, lightbox | Complete `/work` |
| **5. About Page** | `AboutPage`, `ProfileCard`, `SkillsTerminal`, `BioSection`, `Timeline` | Complete `/about` |
| **6. Contact Page** | `ContactPage`, `ContactForm`, `SocialLinks` | Complete `/contact` |
| **7. Polish** | Page transitions, reduced motion, accessibility audit, performance optimization | Production-ready |

---

## 13. Open Questions (Resolved in Brainstorming)

| Question | Decision |
|----------|----------|
| Framework | Stay CRA |
| Page model | Multi-page: `/`, `/work`, `/about`, `/contact` |
| Palette | Monochrome + subtle warmth (off-black, warm off-white, muted gold accent) |
| Signature interaction | Organic blob (spring physics) masking anime photo over real photo |
| Anime asset | New illustration required — same pose/crop/dimensions as real photo |
| Sections discarded | Marquee, Activity, Services, standalone Footer |

---

## 14. Next Steps

1. **User reviews this spec** → approve or request changes
2. **Invoke `writing-plans` skill** to create detailed implementation plan with tasks
3. **Begin Phase 1 implementation** (Foundation)

---

*End of Design Specification*