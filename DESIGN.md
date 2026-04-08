# Design Brief — DermaAI

**Purpose:** AI-powered skin disease detection assistant for non-technical users. Guides users through image capture → symptom input → prediction → doctor recommendation workflow.

**Tone:** Trustworthy, clinical without coldness, calming, guiding. Addresses user anxiety through clear progressive disclosure.

**Aesthetic:** Soft medical minimalism inspired by Apple Health and modern healthcare UX. Clean breathing space, soft rounded corners, card-based layouts, large mobile-friendly interactions.

## Color Palette (Light Mode OKLCH)

| Token | OKLCH | Purpose |
|-------|-------|---------|
| Background | 97.5 0.008 0 | Breathing white, subtle warmth |
| Foreground | 20 0.01 0 | Rich dark text, excellent contrast |
| Primary | 55 0.14 255 | Medical blue — trust, clinical precision |
| Accent | 75 0.08 155 | Soft green — health, progress, success |
| Secondary | 58 0.15 40 | Warm orange-brown — caution, attention |
| Muted | 93 0.008 0 | Background tints, disabled states |
| Border | 88 0.006 0 | Subtle dividers, soft definition |
| Destructive | 55 0.18 25 | Error states, warnings |

## Typography

| Layer | Font | Scale | Use |
|-------|------|-------|-----|
| Display | General Sans (400–700) | 2xl–3xl | Headings, section titles, emotional weight |
| Body | DM Sans (400–500) | base–lg | Body copy, form labels, guidance text |
| Mono | JetBrains Mono | sm–base | Confidence scores, measurements, technical data |

## Structural Zones

| Zone | Treatment | Detail |
|------|-----------|--------|
| Header | Soft white `bg-card` + green accent border-b | Navigation, logo, user profile |
| Hero/Camera | Primary blue `bg-primary` + large button `btn-lg` | Full-width on mobile, centered on desktop |
| Cards | `bg-card` border `border-border` shadow-sm rounded-lg | Results, doctor recommendations, previous analyses |
| Background | `bg-background` (97.5% white) | Subtle tint, no pattern, breathing room |
| Footer | Muted text on `bg-muted/30` border-t | Disclaimer, legal links, minimal treatment |

## Spacing & Rhythm

- **Mobile first:** 16px base spacing unit, 4px scale increments
- **Container padding:** 1rem (16px) mobile, 2rem (32px) tablet+
- **Card gap:** 1rem between cards in grids
- **Section spacing:** 2rem between major sections

## Component Patterns

| Component | Pattern | Behavior |
|-----------|---------|----------|
| Primary Button | `bg-primary text-primary-foreground btn-lg` | Full-width on mobile, focus ring on primary |
| Camera Capture | `btn-lg bg-primary` centered, icon + label | Large touch target 56–64px height |
| Permission Consent | Card with checkbox, dual buttons (Allow/Deny) | Clear consent messaging, no auto-dismiss |
| Confidence Meter | `.confidence-meter` with animated `.confidence-fill` | Green bar width = % confidence, 500ms ease-out animation |
| Result Card | `.card-bordered` stacked symptom list, disease name, explanation | Readable measure ~65 characters, grid on tablet |
| Disclaimer | Prominent alert box, secondary color, top of predictions | Non-dismissible, always visible |

## Motion & Animation

- **Transitions:** `.transition-smooth` all 0.3s cubic-bezier(0.4, 0, 0.2, 1) for interactive elements
- **Confidence fill:** 500ms ease-out for animated meter bar
- **Page enters:** Subtle fade-in, staggered card entries on mobile
- **Button hover:** Slight lift (shadow increase), foreground color shift
- **Disabled states:** Opacity 50%, no hover effects

## Border Radius

- **Large (12px):** Cards, primary buttons, hero sections, permission modals
- **Medium (8px):** Secondary buttons, form inputs, small UI elements
- **Small (4px):** Meter fills, badges, small accents
- **Full (9999px):** Avatar circles, icon badges

## Anti-Patterns Avoided

- No generic purple gradients — specific medical blue + green palette
- No default blue CTAs — primary blue chosen for clinical trust
- No system fonts — bundled General Sans (display) + DM Sans (body) for identity
- No uniform rounded corners — intentional radius hierarchy
- No dark mode forced — light-optimized, dark mode available but secondary

## Signature Detail

**Permission screen design** — key differentiator. Non-dismissible consent card with clear messaging, visual hierarchy through typography and color, dual-button interaction. Establishes trust immediately.

**Confidence meter as soft progress bar** — visualizes AI certainty through accent green, not raw percentages. Animated fill creates confidence progression feeling.

**Large camera buttons** — 56–64px height, full-width on mobile. Designed for thumb interaction, medical assistive use.
