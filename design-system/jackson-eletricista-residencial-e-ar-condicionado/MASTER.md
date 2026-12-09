# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Jackson Eletricista Residencial e Ar Condicionado
**Generated:** 2026-12-09 12:37:03
**Category:** Home Services (Plumber/Electrician)

---

## Global Rules

### Color Palette (Soberano · `LAYOUT_BRIEF.md` · `pal-obsidian-amber`)

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#F59E0B` | `--primary` |
| On Primary | `#140E04` | `--primary-foreground` |
| Secondary | `#211D19` | `--secondary` |
| On Secondary | `#F7F3EC` | `--secondary-foreground` |
| Accent/CTA | `#FBBF24` | `--accent` |
| On Accent/CTA | `#140E04` | `--accent-foreground` |
| Background | `#0C0B0A` | `--background` |
| Foreground | `#F7F3EC` | `--foreground` |
| Card | `#161412` | `--card` |
| Card Foreground | `#F7F3EC` | `--card-foreground` |
| Muted | `#1B1815` | `--muted` |
| Muted Foreground | `#B5AA9A` | `--muted-foreground` |
| Border | `#2C2721` | `--border` |
| Destructive | `#EF4444` | `--destructive` |
| On Destructive | `#FFFFFF` | `--destructive-foreground` |
| Ring | `#F59E0B` | `--ring` |

**Color Notes:** Obsidiana Arquitetônica (`#0C0B0A`) + Filamento Âmbar (`#F59E0B`) + Marfim Filamento (`#F7F3EC`). Contraste > 16:1 no texto principal e AAA > 9.5:1 no botão primário.

### Typography (Soberano · `LAYOUT_BRIEF.md` · `type-condensed-graphic`)

- **Heading Font:** Barlow Condensed (`600`, `700`, `800`)
- **Body Font:** Inter (`400`, `500`, `600`, `700`)
- **Mono Font:** IBM Plex Mono (`400`, `500`, `600`)
- **Calligraphy / Signature:** `PetricorCaligrafia` (`wght 400–600`, `font-feature-settings: "calt" 1, "kern" 1`) exclusivamente na assinatura do fundador; `Petricor` (`wght 300–600`) apenas em notas curtas de legenda.

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #EA580C;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #1E40AF;
  border: 2px solid #1E40AF;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #EFF6FF;
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-md);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E2E8F0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #1E40AF;
  outline: none;
  box-shadow: 0 0 0 3px #1E40AF20;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Flat Design

**Keywords:** 2D, minimalist, bold colors, no shadows, clean lines, simple shapes, typography-focused, modern, icon-heavy

**Best For:** Web apps, mobile apps, cross-platform, startup MVPs, user-friendly, SaaS, dashboards, corporate

**Key Effects:** No gradients/shadows, simple hover (color/opacity shift), fast loading, clean transitions (150-200ms ease), minimal icons

### Page Pattern

**Pattern Name:** Trust & Authority + Conversion

- **Conversion Strategy:** Security badges. Case studies. Transparent pricing. Low-friction form. Provide pause/stop and stop the logo carousel on focus, hover, and reduced motion. Previous/next controls provide the keyboard equivalent; pause offscreen/hidden and render a static logo set under reduced motion.
- **CTA Placement:** Contact Sales / Get Quote (primary) + Nav
- **Section Order (Soberano · `LAYOUT_BRIEF.md`):**
  1. `Header` (`header-minimal` com `24H · JACAREÍ`)
  2. `Hero` (`hero-dark-contrast` + `SmokeRing` + Quadro de Comando Vivo interativo)
  3. `Serviços & Especialidades` (`#servicos` — grade 2×2 com spotlight)
  4. `Processo & Padrão Técnico` (`#processo` — `scroll-and-swap-text` + barramento `01 → 04` + assinatura `PetricorCaligrafia`)
  5. `Diagnóstico Rápido WhatsApp` (`#diagnostico` — `(12) 99788-9091`)
  6. `Avaliações Reais 5,0 ★` (`#avaliacoes` — `reviews-masonry` com 8 depoimentos reais)
  7. `Área de Atendimento & Dúvidas` (`#duvidas` — `faq-coverage`)
  8. `CTA Final` (`cta-split-map` — endereço, 24h, WhatsApp, ligação e Google Maps)
  9. `Footer`

---

## Anti-Patterns (Do NOT Use)

- ❌ Hidden contact info
- ❌ No certifications

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
