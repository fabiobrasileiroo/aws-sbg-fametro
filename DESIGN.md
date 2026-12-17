# DESIGN.md — AWS Student Builder Group Fametro

Single-source visual contract for the website and presentation decks, combining the **AWS Builder Community Design System** (`awsbuildercommunitydesign.manyone.com`), **WCAG 2.2 AAA** contrast/target discipline across both **Dark** and **Light** themes, **Swiss architectural precision**, and **unslop-ui** rules.

## 1. Dual-Canvas Color Tokens (WCAG 2.2 AAA Verified)

### Dark Theme (`#000000` canvas) & Light Theme (`#FFFFFF` canvas)
| Role | Dark Value | Light Value | Minimum Contrast |
| :--- | :--- | :--- | :--- |
| Canvas (`--background`) | `#000000` | `#FFFFFF` | — |
| Surface (`--surface`) | `#0A0A0A` | `#F5F5F5` | — |
| Primary text (`--foreground`) | `#FFFFFF` | `#000000` | ≥ 19.3:1 (AAA) |
| Secondary text (`--foreground-secondary`) | `#BDBDBD` | `#3D3D3D` | ≥ 9.8:1 (AAA) |
| Muted meta text (`--foreground-muted`) | `#A6A6A6` | `#4D4D4D` | ≥ 7.7:1 (AAA) |
| Primary CTA (`--primary` / `--primary-foreground`) | `#FFFFFF` / `#000000` | `#000000` / `#FFFFFF` | 21.0:1 (AAA) |
| Interactive hover surface / accent | `#141118` / `#C994FF` | `#F3ECFF` / `#5B1AA6` | ≥ 8.1:1 (AAA) |
| Accent text (Green / Orange / Purple) | `#6EE750` / `#FF8533` / `#C994FF` | `#115E14` / `#8A2B00` / `#5B1AA6` | ≥ 7.5:1 (AAA) |
| Major / subtle hairlines | `rgba(255,255,255,0.22)` / `0.14` | `rgba(0,0,0,0.22)` / `0.14` | Structural rules |
| Focus ring (`--ring`) | `2px solid #FF6200` | `2px solid #C44300` | ≥ 5.4:1 |

### AWS Builder 5-Color Accent System
- **Glyph tiles & 5×5 checkerboard (textless art):** `#FF6200` (Orange), `#6EE750` (Green), `#0578FF` (Blue), `#B052FF` (Purple), `#FF4D8B` (Pink).
- **Text-bearing tag/lockup blocks (black `#000000` text, AAA ≥ 7.5:1):** `#FF7A26` (8.1:1), `#6EE750` (13.8:1), `#5CB3FF` (9.3:1), `#C994FF` (8.6:1), `#FF7AA8` (8.4:1).

## 2. Geometry & Typography
- **Radius:** Strictly `0px` (`--radius: 0rem`) on every card, button, badge, portrait, QR frame, and modal.
- **Display & UI labels:** `"Ember Modern Mono", "JetBrains Mono", ui-monospace, monospace`, weight `400`, tracking `-0.02em`, `font-variant-numeric: tabular-nums` for counters/dates.
- **Body:** `"Ember Modern Display", "Amazon Ember Display", "Inter", system-ui, sans-serif`, weight `400`–`500`.
- **Swiss registration marks (`┌ ┐ └ ┘`):** Used sparingly (`2px`) to frame interactive zones (`#builder-id`, `#apresentacoes`).

## 3. Motion & Scroll Choreography (Compositor-Only + Reduced-Motion Safe)
- Official curves: `--aws-arrive: cubic-bezier(0, 0.56, 0.46, 1)` and `--aws-move: cubic-bezier(0.9, 0, 0.1, 1)`.
- Native **CSS Scroll-Driven Animations** (`animation-timeline: scroll()` and `view()` with `@supports ((animation-timeline: view()) and (animation-range: entry))`) plus lightweight `IntersectionObserver` / rAF fallback in `scroll-choreography.tsx`:
  - Top 5-color AWS Builder scroll progress bar (`scroll(root block)`).
  - Horizontal AWS Builder geometric glyph ribbon translating 1:1 with page scroll.
  - Staggered section/grid reveals (`[data-scroll-reveal]`, `[data-scroll-stagger]`).
  - Safe-framed auditorium photo parallax (`[data-scroll-parallax]` inside `.parallax-frame`).
  - Certification badge spring pop-in (`[data-scroll-badge]`) and multi-depth mosaic drift (`[data-mosaic-tile]`).
- Strictly compositor-only (`transform`, `opacity`) and fully gated under `@media (prefers-reduced-motion: no-preference)`.

## 4. Accessibility & Theme Invariants
- Zero FOUC Dark/Light switching synced with `<meta name="color-scheme" content="light dark">` and `localStorage("color-scheme")`, respecting system preference by default and syncing across tabs.
- Zero decorative eyebrows (`U1`), zero emojis (`U11`), zero pulsing dots (`U10`), zero static flavor badges (`U9`), zero blurry glows (`U17`), zero em dashes.
- Every interactive target ≥ `28px` height (exceeds WCAG 2.2 AA 2.5.8 `24×24px` minimum).
- Zero `axe-core` violations across `wcag2a`, `wcag2aa`, `wcag2aaa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice` in both **Dark** and **Light** themes.
