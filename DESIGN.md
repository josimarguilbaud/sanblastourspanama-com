---
# gstack: design-md-format=spec
name: Lagoon Atlas
description: An editorial travel guide that sells. Warm paper, ink-teal type, a serif with real optical sizes, and an illustrated island atlas where every island leads to the tour that goes there. Calm enough to read, direct enough to book.
colors:
  paper: "#FAF6EE"          # canvas (token: sand)
  shell: "#F1E7D3"          # warm bands: trust strip, FAQ, alternating sections
  ink: "#0F3B3A"            # text and dark surfaces (token: deep)
  ink-muted: "rgba(15,59,58,0.72)"
  teal: "#1B6F66"           # secondary text accent, readable on paper (5.6:1)
  lagoon: "#2BB3A8"         # water, focus rings, decoration. NEVER body text on paper (2.5:1)
  jungle: "#1F5C45"         # primary action (token: lime). White text 8:1
  jungle-dark: "#174A37"    # pressed / hover (token: limedark)
  sun: "#F6C445"            # price tags, with ink text (8:1). Background only
  ochre: "#B7791F"          # accent words in display headings only (token: amber)
  terracotta: "#D2603A"     # rare tension accent (token: coral)
  map-water: "#CFEAE5"
  map-reef: "#E6F5F1"
  map-land: "#3C7556"
typography:
  display:
    fontFamily: "Newsreader Variable"
    fontWeight: 500
    fontSize: "clamp(2.6rem, 6vw, 5.2rem)"
    letterSpacing: "-0.02em"
    lineHeight: 1.02
  heading:
    fontFamily: "Newsreader Variable"
    fontWeight: 500
    fontSize: "clamp(1.9rem, 3.4vw, 3rem)"
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Schibsted Grotesk Variable"
    fontWeight: 400
    fontSize: 1.0625rem
    lineHeight: 1.6
  label:
    fontFamily: "Schibsted Grotesk Variable"
    fontWeight: 600
    fontSize: 0.78rem
    letterSpacing: 0.08em
  price:
    fontFamily: "Schibsted Grotesk Variable"
    fontWeight: 700
    fontVariantNumeric: tabular-nums
rounded:
  sm: 6px
  md: 12px
  lg: 20px
  full: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 112px
components:
  button-primary:
    backgroundColor: "{colors.jungle}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
  button-secondary:
    backgroundColor: transparent
    border: "1.5px solid {colors.ink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
  price-tag:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
  booking-card:
    backgroundColor: "#FFFFFF"
    rounded: "{rounded.lg}"
    shadow: "0 24px 60px -24px rgba(15,59,58,0.35)"
---

# Lagoon Atlas

## Overview

sanblastourspanama.com is the GUIDE of the three San Blas sites: the one people
land on when they are still deciding (which island, how to get there, what it
costs). The design has two jobs at once and neither may win alone:

1. **Read like a magazine.** Long, honest guides set in a serif with optical
   sizes, on warm paper, with generous measure. Authority is the product.
2. **Sell on every screen.** A booking card in the hero, prices on sun-yellow
   tags, an island atlas where every island answers "which tour goes here and
   from how much", and one clear button per screen.

It is the mix of two of the four fal.ai variants shown to the owner on
2026-12-06: variant 1 (editorial magazine, hero booking card) and variant 2
(map-first island explorer). See the Decisions Log.

## Colors

The token NAMES in `src/styles/global.css` are kept from the previous systems so
the ~390 pages reskin without touching their markup: `sand` is the paper canvas,
`deep` is ink, `lime` is jungle green (the action color), `amber` is ochre,
`coral` is terracotta. New tokens: `shell`, `sun`, `lagoon`, `map-*`.

- **Jungle is the only action color.** One primary button per screen.
- **Sun is for prices**, always as a tag with ink text, never as text color.
- **Lagoon is water.** It decorates the map and focus rings; it is too light
  for text on paper.
- Ochre may color one or two words of a display heading. Never body text.

## Typography

- **Newsreader** (variable, optical sizes 6-72) for display and headings. Its
  `opsz` axis is what makes the big hero line look drawn rather than scaled.
- **Schibsted Grotesk** (variable) for body, labels, buttons and prices.
  Prices use tabular numbers.
- Both are self-hosted with `@fontsource-variable/*` (no Google Fonts request:
  the old 4-family link blocked first render, flagged by the SEO audit of
  2026-12-06).
- `font-script` (a legacy utility used by older pages) now renders Newsreader
  italic, so kicker lines keep their voice without a handwriting font.
- Fonts the sibling sites already use and this one must not: Fraunces + Hanken
  Grotesk (sanblasfull), Bricolage Grotesque + Onest (sanblastourspty), Plus
  Jakarta Sans (sanblastravel).

## Layout

- Max content width 80rem; reading measure 68ch.
- Home order follows the buyer's questions: what is it (hero + booking card)
  → can I trust it (trust strip) → which day (tour cards with prices) → which
  island (atlas) → how do I plan it (guide chapters) → where do I sleep
  (stays) → who went (reviews) → objections (FAQ) → act (final band).
- Mobile: the booking card sits right under the H1; a fixed bottom bar
  ("from $114 · Book") appears once the card scrolls out of view.

## Elevation & Depth

Flat paper with one real shadow: the booking card and the island panel float.
Everything else separates with tone (paper / shell / ink bands), not shadow.

## Shapes

Rounded but not bubbly: 12px cards, 20px for the floating card and photos,
pills for buttons and price tags. The map uses organic island blobs; no clip-path
polygons, no emoji decoration.

## Components

- **Booking card** (hero): pick one of the three bookable day tours (radio
  cards with price tags), see the deposit due today with the 7 % card fee
  already inside, then go to that tour's page at `#reservar` where the widget
  lives. It does not embed the widget: the guide stays light.
- **Island atlas**: an illustrated SVG map (labelled "illustrative, not to
  scale"). Pins are real links to each island guide; with JavaScript they open
  a panel (side panel on desktop, card under the map on mobile) with the
  island's photo, its tours and the lowest price, and two buttons: book the
  tour that goes there, read the island guide.
- **Price tag**: sun pill, ink text, "from $114".
- **Tour card**: photo, name in serif, one line, duration, price tag, button.
- WhatsApp is always the secondary action (outline), except for products
  that are only sold by quote (private boats, packages).

## Do's and Don'ts

- Do read every price from `src/lib/precios.ts`. No price in prose.
- Do keep place names in Spanish in all five languages.
- Do say "book online" where the widget exists; WhatsApp is for private boats,
  packages and questions.
- Don't add emoji, floating balloons or palm icons as decoration.
- Don't use sun or lagoon as text colors on paper.
- Don't put more than one primary button in a viewport.

## Motion

Quiet. Hover lifts of 2px on cards, 150-200ms ease-out color and transform
transitions, the island panel cross-fades. No scroll-jacking, no GSAP/Lenis on
the home. Everything respects `prefers-reduced-motion`.

## Decisions Log

| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-09-28 | Initial design system created (**Field Guide**) | `/design-consultation`, real visual research, owner's guide/authority positioning |
| 2026-09-28 | First Field Guide direction (near-monochrome) rejected | Owner: "muy sobria / fría, falta color y vida" |
| 2026-09-28 | Field Guide revised and approved (jungle/mango/hibiscus) | Warmer full palette, same editorial concept |
| 2026-09-28 | **Field Guide superseded by Deep Water** | Owner's explicit instruction: full maximalist/Awwwards-style direction across all 391 pages, GSAP + Lenis, overriding the editorial-restraint rationale from earlier today. Confirmed in chat that this replaces the whole site, not a single page. Decision logged: `4fade112-1712-47d9-b834-7abecc1469a9`. |
| 2026-12-06 | **Deep Water superseded by Lagoon Atlas** (it never reached production; production still ran the sand/lime/Fredoka look) | Owner asked for a full redesign of the guide "que cierre ventas", saw four fal.ai variants (editorial, map explorer, trip planner, calm minimal) and chose: "mezcla la 1 y 2 y crea algo muy pro". Editorial type and hero booking card from variant 1, the island atlas from variant 2. Holandeses shown as a private boat, per the owner's decision of 2026-12-04. |
