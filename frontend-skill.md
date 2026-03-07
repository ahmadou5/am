---
name: frontend-design
description: Create distinctive, production-grade frontend interfaces that avoid generic AI aesthetics. Use this skill EVERY TIME the user asks to build, create, design, or improve any UI — including components, pages, landing pages, dashboards, forms, layouts, or any visual element. Also trigger for "make it look better", "style this", "design a…", or any request touching visual output. Invoke this before writing a single line of frontend code, no exceptions.
---

# Frontend Design Skill

This skill produces visually striking, production-grade UIs with a clear aesthetic point-of-view. It exists to prevent generic "AI slop" output and enforce intentional, high-craft design decisions across every session.

## Step 1 — Design Thinking (do this before any code)

Before writing a single line, answer these internally:

1. **Purpose** — What problem does this UI solve? Who uses it?
2. **Tone** — Pick ONE extreme and commit: brutally minimal / maximalist chaos / retro-futuristic / organic & natural / luxury & refined / playful & toy-like / editorial & magazine / brutalist & raw / art deco & geometric / soft & pastel / cyberpunk / glassmorphism dark / etc.
3. **Differentiation** — What is the ONE thing a user will remember about this UI?
4. **Constraints** — Framework (Next.js, React, HTML), accessibility needs, performance budget

> **CRITICAL**: Commit fully to the chosen direction. Half-measures produce forgettable UIs. Bold minimalism and dense maximalism both work — intentionality is everything.

---

## Step 2 — Design Token Decisions

Decide these BEFORE writing components:

### Typography

- **Never** pair the same font family for headings and body
- **Never** use: Inter, Roboto, Arial, system-ui as a primary display font
- Pair a **distinctive display font** (serif, slab, condensed, variable) with a **refined body font**
- Apply `letter-spacing: -0.03em` on large headings
- Apply `line-height: 1.7` on body text
- Use Google Fonts or `next/font` — never CSS `@import` in Next.js

### Color

- **Never** use default Tailwind blue/indigo as primary color
- **Never** use more than 3 hue families
- Pick ONE brand hue → derive: tints, shades, complementary accent, neutral base
- Define as CSS custom properties (`--color-brand`, `--color-accent`, etc.)
- Dark themes: use `hsl()` with low-lightness values, not flat `#000000`

### Shadows

- **Never** use flat `shadow-md` or `box-shadow: 0 4px 6px rgba(0,0,0,0.1)`
- Use **layered shadows**: combine 2–3 shadow layers at different offsets + opacities
- Tint shadows with the brand color at low opacity (e.g., `rgba(124, 58, 237, 0.15)`)

### Spacing

- Use a consistent spacing scale — not random Tailwind steps
- Define intentional spacing tokens: `--space-xs`, `--space-sm`, `--space-md`, `--space-lg`, `--space-xl`
- Generous whitespace in minimal designs; deliberate density in maximalist ones

### Depth & Layering

- Surfaces must have a z-plane system: base → elevated → floating
- Never have all elements at the same visual depth

---

## Step 3 — Visual Effects Toolkit

Use these to avoid flat, lifeless UIs:

### Gradients

- Layer **multiple radial gradients** at different positions/sizes
- Add **SVG noise/grain filter** for texture and depth:

```html
<svg style="position:fixed;width:0;height:0">
  <filter id="grain">
    <feTurbulence
      type="fractalNoise"
      baseFrequency="0.65"
      numOctaves="3"
      stitchTiles="stitch"
    />
    <feColorMatrix type="saturate" values="0" />
  </filter>
</svg>
<div
  style="position:fixed;inset:0;filter:url(#grain);opacity:0.035;pointer-events:none;z-index:999"
/>
```

### Images

- Always add gradient overlay: `bg-gradient-to-t from-black/60 to-transparent`
- Add color treatment layer with `mix-blend-multiply` for brand cohesion

### Backgrounds

- Avoid solid color backgrounds — use subtle gradients, mesh gradients, or pattern overlays
- Mesh gradient example (CSS):

```css
background:
  radial-gradient(
    ellipse at 20% 50%,
    hsl(280 80% 20% / 0.4) 0%,
    transparent 60%
  ),
  radial-gradient(
    ellipse at 80% 20%,
    hsl(200 80% 15% / 0.3) 0%,
    transparent 50%
  ),
  hsl(240 15% 8%);
```

---

## Step 4 — Animation Rules

- **Only** animate `transform` and `opacity` — never layout properties
- **Never** use `transition-all` — always specify the exact property
- Use spring-style easing: `cubic-bezier(0.34, 1.56, 0.64, 1)` for bouncy, `cubic-bezier(0.16, 1, 0.3, 1)` for smooth
- Stagger entrance animations with `animation-delay` for sequential reveals
- Scroll-triggered animations via `IntersectionObserver`
- Hover states should feel instant: `transition: transform 150ms ease, opacity 150ms ease`

---

## Step 5 — Interactive States (no exceptions)

Every clickable/focusable element must have ALL three:

- **hover**: scale, color shift, shadow change, or underline reveal
- **focus-visible**: custom outline (never remove outlines — restyle them)
- **active**: slight scale-down (`scale(0.97)`) or color deepen

---

## Step 6 — Next.js Specific

When building for Next.js App Router:

- Load fonts via `next/font/google` in `layout.tsx`
- Use `<Image>` from `next/image` — never `<img>`
- Use `<Link>` from `next/link` — never `<a>` for internal routes
- Keep visual components as Server Components by default
- Only add `"use client"` for animation hooks, scroll listeners, or interactive state

---

## Step 7 — Component Patterns

### Cards

```tsx
// Layered shadow + subtle border + hover lift
className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm
           shadow-[0_2px_4px_rgba(0,0,0,0.1),0_8px_24px_rgba(0,0,0,0.15),0_16px_48px_rgba(0,0,0,0.1)]
           hover:shadow-[0_4px_8px_rgba(0,0,0,0.12),0_16px_32px_rgba(0,0,0,0.2),0_32px_64px_rgba(0,0,0,0.15)]
           hover:-translate-y-1 transition-[transform,shadow] duration-300 ease-out"
```

### Buttons

```tsx
// Primary: brand fill + color-tinted shadow + hover lift
className="px-6 py-3 rounded-xl font-semibold tracking-tight
           bg-[var(--color-brand)] text-white
           shadow-[0_2px_8px_var(--color-brand-shadow)]
           hover:brightness-110 hover:-translate-y-0.5
           active:translate-y-0 active:brightness-95
           transition-[transform,filter] duration-150 ease-out
           focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)]"
```

### Inputs

```tsx
className="w-full px-4 py-3 rounded-xl
           bg-white/5 border border-white/10
           text-white placeholder:text-white/30
           focus:outline-none focus:border-[var(--color-brand)] focus:bg-white/8
           transition-[border-color,background] duration-200"
```

---

## Hard Rules

| Rule                             | Detail                                    |
| -------------------------------- | ----------------------------------------- |
| No `transition-all`              | Always specify exact properties           |
| No default Tailwind blue/indigo  | Always define custom brand color          |
| No flat shadows                  | Always layer 2–3 shadow values            |
| No same font for heading + body  | Always pair a display with a body font    |
| No Inter/Roboto/Arial as display | Choose distinctive, characterful fonts    |
| No solid color backgrounds       | Use gradients, mesh, or texture overlays  |
| No missing interactive states    | Hover + focus-visible + active, always    |
| No `<img>` in Next.js            | Use `next/image`                          |
| No `<a>` for internal links      | Use `next/link`                           |
| No two identical designs         | Every output must have a unique aesthetic |

---

## Reference Files

- `references/color-systems.md` — Brand color derivation patterns and CSS variable systems
- `references/typography-pairs.md` — Curated font pairings by aesthetic category
- `references/animation-recipes.md` — Copy-paste animation patterns for common interactions
