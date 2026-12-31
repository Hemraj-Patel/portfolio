---
version: alpha
name: Hemraj-Patel-Portfolio-Pool-at-Night
description: "A single-theme dive. The page opens at the surface in mid-water blue (#134563) and darkens to the abyss (#040d18) as you scroll. Behind the content, a canvas draws caustic light and sea life that changes with depth; a Still water switch in the navbar freezes it. Fraunces display headlines carry an italic-300 accent word or phrase in every page and section title: pool-light aqua (#6fd8c6, security and interaction) and, on the athlete headings only, medal gold (#d8b26c, athletics only); the home overview title pairs one of each. Instrument Sans carries reading text. JetBrains Mono carries the data voice (dates, tags, labels, the depth gauge) like a dive-computer readout, never below 13 px except the 10 px gauge. Content sits on tinted-glass panels that follow the water colour. Pop-ups, the thank-you box and the first-visit tip surface from the fixed abyss. On the timeline every role is a glass card with a colour of its own (six role colours by position: the first is the aqua, none is the gold), and a rope of light on a decorative canvas joins the cards. This is the personal portfolio of a Security Analyst & GRC practitioner who was a national-level competitive swimmer: 'From pool to protocol'."

colors:
  # Depth-driven: js/core.js applyDepth() rewrites the runtime vars on scroll.
  # Values are the surface, p = 0 (see Depth ramp). foam/mist/hairline are the
  # semantic aliases components use (--foam: var(--text-strong), etc.).
  # Key names that differ from :root: canvas-top/canvas-bottom are
  # --bg-top/--bg-bottom; abyss, surface-raised-top and surface-raised-bottom
  # are values, not tokens (the 1.00 stop's bg-bottom, written as a literal
  # inside --surface-raised and --scrim, and that gradient's two stops).
  canvas-top: "#134563"
  canvas-bottom: "#0d344f"
  foam: "#e8f4f7"
  mist: "#aacedb"
  hairline: "#e8f4f72b"
  hairline-strong: "#e8f4f74d"
  panel: "#1345636b"
  panel-2: "#0d344f5c"
  footer-ground: "#0d344fb3"
  # Fixed accents
  aqua: "#6fd8c6"
  aqua-deep: "#2f8f83"
  aqua-glow: "#6fd8c624"
  aqua-line: "#6fd8c62e"
  aqua-line-strong: "#6fd8c659"
  on-aqua: "#041018"
  gold: "#d8b26c"
  gold-soft: "#d8b26c29"
  # The timeline's role colours (--role-1 to --role-6), given by position:
  # they tell the roles apart and do nothing else. The first is aqua; gold
  # is not among them.
  role-1: "#6fd8c6"
  role-2: "#7cc7f5"
  role-3: "#b3a4f7"
  role-4: "#f0a3d0"
  role-5: "#8fe3a2"
  role-6: "#f5a98b"
  # Fixed abyss surfaces (raised UI surfaces from deep water)
  abyss: "#040d18"
  surface-solid: "#0b2e47"
  surface-raised-top: "#0b2e47f7"
  surface-raised-bottom: "#040d18fa"
  scrim: "#040d18b8"
  # Bubble cursor (css/ui.css); the hover states use the one gold
  bubble-ring: "#6fd8c6a6"
  bubble-ring-press: "#6fd8c6e6"
  bubble-glint: "#ffffffbf"
  bubble-glint-fade: "#ffffff2e"
  bubble-ring-hover: "#d8b26cd9"
  bubble-shade-hover: "#d8b26c38"
  bubble-glow-hover: "#d8b26c47"

typography:
  display-hero:
    fontFamily: "Fraunces, Fraunces Fallback, Georgia, serif"
    fontSize: "clamp(3rem, min(9.5vw, 17vh), 7.5rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -0.015em
  display-page:
    fontFamily: "Fraunces, Fraunces Fallback, Georgia, serif"
    fontSize: "clamp(2.6rem, 7vw, 5.4rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -0.015em
  display-stat:
    fontFamily: "Fraunces, Fraunces Fallback, Georgia, serif"
    fontSize: "clamp(2.4rem, 4.5vw, 3.6rem)"
    fontWeight: 300
    lineHeight: 1.0
    letterSpacing: 0
  heading-section:
    fontFamily: "Fraunces, Fraunces Fallback, Georgia, serif"
    fontSize: "clamp(1.625rem, 4.2vw, 3.1rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.01em
  heading-sub:
    fontFamily: "Fraunces, Fraunces Fallback, Georgia, serif"
    fontSize: "clamp(1.3rem, 2.8vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: 0
  heading-popup:
    fontFamily: "Fraunces, Fraunces Fallback, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.8vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.01em
  title:
    fontFamily: "Fraunces, Fraunces Fallback, Georgia, serif"
    fontSize: 1.3rem
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0
  quote:
    fontFamily: "Fraunces, Fraunces Fallback, Georgia, serif"
    fontSize: 1.3rem
    fontWeight: 300
    lineHeight: 1.5
    letterSpacing: 0
  wordmark:
    fontFamily: "Fraunces, Fraunces Fallback, Georgia, serif"
    fontSize: 1.2rem
    fontWeight: 500
    lineHeight: 1.65
    letterSpacing: 0.22em
  tip-title:
    fontFamily: "Fraunces, Fraunces Fallback, Georgia, serif"
    fontSize: 1rem
    fontWeight: 500
    lineHeight: 1.65
    letterSpacing: 0
  lead:
    fontFamily: "Instrument Sans, -apple-system, Instrument Sans Fallback, sans-serif"
    fontSize: "clamp(1rem, 1.6vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  body:
    fontFamily: "Instrument Sans, -apple-system, Instrument Sans Fallback, sans-serif"
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  body-sm:
    fontFamily: "Instrument Sans, -apple-system, Instrument Sans Fallback, sans-serif"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  caption:
    fontFamily: "Instrument Sans, -apple-system, Instrument Sans Fallback, sans-serif"
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  button:
    fontFamily: "Instrument Sans, -apple-system, Instrument Sans Fallback, sans-serif"
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.65
    letterSpacing: 0.03em
  nav-link:
    fontFamily: "Instrument Sans, -apple-system, Instrument Sans Fallback, sans-serif"
    fontSize: 0.875rem
    fontWeight: 500
    lineHeight: 1.65
    letterSpacing: 0.04em
  mono-label:
    fontFamily: "JetBrains Mono, SF Mono, monospace"
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.08em
  mono-eyebrow:
    fontFamily: "JetBrains Mono, SF Mono, monospace"
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0.08em
  mono-tag:
    fontFamily: "JetBrains Mono, SF Mono, monospace"
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0.02em
  mono-micro:
    fontFamily: "JetBrains Mono, SF Mono, monospace"
    fontSize: 0.625rem
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0.1em

rounded:
  xs: 3px
  sm: 10px
  md: 14px
  lg: 18px
  pill: 999px
  round: 50%

spacing:
  # The spacing scale on a 4px base (--space-* in :root), named by px at
  # the default 16px root: 2px steps below 24px, 4px steps from 24 to
  # 48px, 8px steps from 48 to 72px. See Layout > Spacing scale.
  space-4: 0.25rem
  space-6: 0.375rem
  space-8: 0.5rem
  space-10: 0.625rem
  space-12: 0.75rem
  space-14: 0.875rem
  space-16: 1rem
  space-18: 1.125rem
  space-20: 1.25rem
  space-22: 1.375rem
  space-24: 1.5rem
  space-28: 1.75rem
  space-32: 2rem
  space-36: 2.25rem
  space-40: 2.5rem
  space-44: 2.75rem
  space-48: 3rem
  space-56: 3.5rem
  space-64: 4rem
  space-72: 4.5rem
  # Kept exact, off the scale, and named in :root because each does one
  # job in more than one place (see Layout > Spacing scale for why, and for
  # the values kept exact that are written where they are used)
  grid-gap: 1.4rem
  action-gap: 1.1rem
  # the timeline's strip for the trunk; 5.375rem from 61.3125em wide,
  # 1.0625rem below 16em
  trunk-gut: 2.125rem
  tag-pad-y: 0.3rem
  bar-y-slim: 0.8rem
  footer-link-y: 0.65rem
  popup-pad: 2.6rem
  popup-gap: 1.6rem
  popup-flow: 0.9rem
  # Page rhythm and layout (fluid, not on the scale)
  gutter: "max(clamp(1.25rem, 5vw, 5rem), calc((100% - 77.5rem) / 2))"
  section: "clamp(5rem, 12vh, 9rem)"
  # 1240px at the default 16px; in rem so it grows with the browser font size
  container: 77.5rem
  # clamp(--space-40, 6vh, --space-72)
  header-gap: "clamp(2.5rem, 6vh, 4.5rem)"
  card: "{spacing.space-32}"
  form-card: "{spacing.space-40}"
  panel: "{spacing.space-48} {spacing.space-40}"
  # off the scale: the sides set the text column's width
  popup: "{spacing.popup-pad} {spacing.popup-pad} {spacing.space-36}"

components:
  skip-link:
    backgroundColor: "{colors.aqua}"
    textColor: "{colors.on-aqua}"
    # the button token's family, size and weight; in CSS no letter-spacing
    # (not the token's 0.03em) and line-height 1
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    # top and bottom kept exact, off the scale (Layout > Spacing scale)
    padding: "0.7rem {spacing.space-18}"
  button-primary:
    backgroundColor: "{colors.aqua}"
    textColor: "{colors.on-aqua}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    # top and bottom kept exact, off the scale (Layout > Spacing scale)
    padding: "0.95rem {spacing.space-32}"
  button-outline:
    backgroundColor: transparent
    textColor: "{colors.foam}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.95rem {spacing.space-32}"
  button-outline-hover:
    backgroundColor: transparent
    textColor: "{colors.aqua}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
  nav-resume:
    backgroundColor: transparent
    textColor: "{colors.aqua}"
    typography: "{typography.nav-link}"
    rounded: "{rounded.pill}"
    padding: "{spacing.space-6} {spacing.space-16}"
  popup-link:
    backgroundColor: transparent
    textColor: "{colors.aqua}"
    # the button token without its tracking: no letter-spacing in CSS
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "{spacing.space-10} {spacing.space-18}"
  popup-link-hover:
    backgroundColor: "{colors.aqua}"
    textColor: "{colors.on-aqua}"
    # no letter-spacing, as popup-link
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
  button-icon:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.mist}"
    rounded: "{rounded.round}"
    size: 44px
  still-toggle:
    backgroundColor: transparent
    textColor: "{colors.mist}"
    rounded: "{rounded.round}"
    size: 44px
  still-toggle-on:
    # the disc; it also takes a 1.5px aqua ring and the flat-water glyph
    backgroundColor: "{colors.aqua-glow}"
    textColor: "{colors.aqua}"
    rounded: "{rounded.round}"
    size: 32px
  card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.foam}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.card}"
  card-more:
    backgroundColor: transparent
    textColor: "{colors.aqua}"
    typography: "{typography.mono-label}"
  project-index:
    backgroundColor: transparent
    textColor: "{colors.mist}"
    typography: "{typography.mono-label}"
  blog-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.foam}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.card}"
  panel-feature:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.mist}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.panel}"
  panel-athletics:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.foam}"
    typography: "{typography.quote}"
    rounded: "{rounded.lg}"
    padding: "{spacing.panel}"
  tag:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.mist}"
    typography: "{typography.mono-tag}"
    rounded: "{rounded.pill}"
    # the sides stay 0.7rem, off the scale: they decide where a row of tags wraps
    padding: "{spacing.tag-pad-y} 0.7rem"
  tag-gold:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.gold}"
    typography: "{typography.mono-tag}"
    rounded: "{rounded.pill}"
    padding: "{spacing.tag-pad-y} 0.7rem"
  tag-raised:
    # the pop-up's tags (.tag.tag-raised): the tag on a raised surface,
    # with a 1 px aqua-line edge; the same top and bottom, 12 px sides
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.mist}"
    typography: "{typography.mono-tag}"
    rounded: "{rounded.pill}"
    padding: "{spacing.tag-pad-y} {spacing.space-12}"
  chip-skill:
    # foam on the lighter glass, with a 1 px hairline-strong edge
    backgroundColor: "{colors.panel}"
    textColor: "{colors.foam}"
    # caption size and family; the line-height is the body's 1.65 (inherited)
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    # off the scale: the sides decide where a row of chips wraps; the top
    # and bottom are kept exact (Layout > Spacing scale)
    padding: "0.45rem 0.95rem"
  eyebrow:
    backgroundColor: transparent
    textColor: "{colors.mist}"
    typography: "{typography.mono-eyebrow}"
  timeline-item:
    # a role: a glass card in its role colour ({colors.role-1} to role-6, by
    # position). The colour tints the fill and the edge only while the role
    # is being read. Cards sit {spacing.grid-gap} apart.
    backgroundColor: "{colors.panel}"
    textColor: "{colors.foam}"
    typography: "{typography.title}"
    rounded: "{rounded.md}"
    # {spacing.space-20} all round up to 43.75em wide, {spacing.space-16}
    # below 16em
    padding: "{spacing.space-24} {spacing.space-28}"
  timeline-index-entry:
    # /experience's index of roles, shown from 61.3125em wide. Its text is
    # Instrument Sans 0.95rem at weight 500, a size of its own (Typography);
    # the entry of the role being read takes its role colour.
    backgroundColor: transparent
    textColor: "{colors.foam}"
    rounded: "{rounded.sm}"
    padding: "{spacing.space-8} {spacing.space-12}"
  stat-tile:
    backgroundColor: transparent
    textColor: "{colors.foam}"
    typography: "{typography.display-stat}"
    # top and bottom kept exact, off the scale (Layout > Spacing scale)
    padding: "2.6rem {spacing.space-32}"
  popup-backdrop:
    backgroundColor: "{colors.scrim}"
    padding: "{spacing.space-24}"
  popup-panel:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.mist}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "{spacing.popup}"
  popup-sheet-mobile:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.mist}"
    typography: "{typography.body}"
    rounded: "18px 18px 0 0"
    # the sides stay 1.4rem, off the scale: they set the text column's width
    padding: "{spacing.space-32} 1.4rem {spacing.popup-gap}"
  popup-grab:
    # the phone sheet's grab handle: 36 × 5 px, mist at 0.4 opacity, decorative
    backgroundColor: "{colors.mist}"
    rounded: "{rounded.pill}"
    width: 36px
    height: 5px
  thanks-box:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.mist}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.popup}"
  tip:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.mist}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
    # the right side is the 44 px ✕'s room, in px as the ✕ is
    padding: "{spacing.space-18} 44px {spacing.space-18} {spacing.space-18}"
  nav-bar:
    backgroundColor: transparent
    textColor: "{colors.mist}"
    typography: "{typography.nav-link}"
    padding: "{spacing.space-18} {spacing.gutter}"
  nav-bar-scrolled:
    backgroundColor: "{colors.canvas-top}"
    textColor: "{colors.mist}"
    typography: "{typography.nav-link}"
    padding: "{spacing.bar-y-slim} {spacing.gutter}"
  footer:
    backgroundColor: "{colors.footer-ground}"
    textColor: "{colors.mist}"
    typography: "{typography.body-sm}"
    padding: "{spacing.space-72} {spacing.gutter} {spacing.space-32}"
  text-input:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.foam}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "{spacing.space-14} {spacing.space-18}"
  text-input-focused:
    backgroundColor: "{colors.aqua-glow}"
    textColor: "{colors.foam}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
  form-label:
    backgroundColor: transparent
    textColor: "{colors.mist}"
    typography: "{typography.mono-label}"
  form-note:
    backgroundColor: transparent
    textColor: "{colors.mist}"
    # mono-tag size and tracking; the line-height is the body's 1.65 (inherited)
    typography: "{typography.mono-tag}"
  form-note-error:
    backgroundColor: transparent
    textColor: "{colors.foam}"
    # body-sm with line-height 1.6
    typography: "{typography.body-sm}"
  copy-email:
    # the contact Email card's Copy button: a label, no fill or border
    backgroundColor: transparent
    textColor: "{colors.aqua}"
    typography: "{typography.mono-label}"
  copy-email-hover:
    # also on keyboard focus
    backgroundColor: transparent
    textColor: "{colors.foam}"
    typography: "{typography.mono-label}"
  marquee:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.mist}"
    typography: "{typography.mono-eyebrow}"
    padding: "{spacing.space-18} 0"
  depth-gauge:
    backgroundColor: transparent
    textColor: "{colors.mist}"
    typography: "{typography.mono-micro}"
    # one width on every page, wide enough for the widest readout
    width: 2.25rem
---

## Status

This file describes the design system as it exists in the working copy after the October 2026 review fixes (the spec the owner approved on 2026-10-28) and the changes the owner asked for on 2026-12-30: the timeline redesign (role cards, the trunk and the index of roles: see Timeline), lighter skill chips (see Tags and chips), and on /contact the hero's list of roles and the level row of cards and form (see Hero and Layout › Grids). It was written from `css/style.css`, `css/ui.css`, `js/*.js`, the partials and the pages, not from the review's wish list: where the review suggested something the owner declined (see "Deliberate deviations"), this file describes what the site actually does.

All tokens live in the `:root` block at the top of `css/style.css` (copied in the appendix). Most front-matter colour keys are those token names; the exceptions (`canvas-top`/`canvas-bottom` are `--bg-top`/`--bg-bottom`, and `abyss` and `surface-raised-*` are values, not tokens) are noted in the front matter's comments. `css/ui.css` owns the cursor, the "View details →" affordance, the pop-ups and the thank-you box; it uses the same tokens and has no `:root` block of its own. When you change a value in the code, change it here in the same commit. To add a value, add the token to `:root` and to this file first, then use it. Spacing comes from the spacing scale (`--space-*`, on a 4px base, see Layout › Spacing scale); the values kept off it are listed there. This file holds the rules and their reasons; how values were arrived at and what was measured (the spacing scale's fold, the blog covers' brightness) is in `DESIGN-notes.md`.

## Overview

The site is a dive. The visitor starts near the surface of a pool at night, and every scroll goes deeper. Three layers carry the concept and are never removed:

1. **The water column.** A fixed full-viewport gradient (`body::before`, `--bg-top` → `--bg-bottom`) is re-tinted on scroll by `applyDepth()` in `js/core.js`. Text, hairlines, glass panels and the footer ground are recomputed from the same 4-stop ramp, so the whole UI darkens together.
2. **The life in it.** A fixed canvas (`#caustics-canvas`, z −1, `aria-hidden`) draws a caustic light web and creatures in depth bands (`js/ocean.js`). The surface has a water-tinted school and the odd dolphin. Open water has rays, moon jellies, seahorses, angelfish and a whale. The deep has anglerfish and oarfish. Creatures cross-fade as their band arrives, shy away from the pointer, scatter on a nearby click or tap, and (all but the whale and anglerfish) dim to a shadow while they pass behind text. The **Still water** switch in the navbar freezes the scene on a still frame.
3. **The instruments.** A depth gauge on the right edge, a water-fill loader, an air-bubble halo around the mouse pointer that drops sinking droplets, lane-rope dividers, a skills marquee, and JetBrains Mono data labels that read like a dive computer.

The UI on top of that atmosphere stays quiet. The display face is a warm optical serif (Fraunces), the reading face is a neutral grotesque (Instrument Sans), and two accents carry meaning: **aqua is security and "you can click this"; gold is athletics.** The timeline alone adds six role colours, one per role by position (the first is aqua, none is gold): they tell the roles apart and mean nothing else (see Colors › Accents). The site is dark-only (`color-scheme: dark`). Depth does the job a light/dark mode would do elsewhere.

**Key characteristics**
- Scroll-driven depth tokens: background, text, lines, glass and the footer ground all derive from one ramp.
- One display voice. Every display heading is Fraunces, including those built in JS (pop-up, thank-you box, first-visit tip). The few label headings (footer column heads, skill-group titles, pop-up section heads, the heading of /contact's hero list) are mono uppercase labels (see Typography › Principles).
- Every page title and section title carries one italic-300 accent word or phrase: aqua, or gold on the athlete headings. The one exception is the home overview title, "The intersection of *security* and *discipline*", which pairs an aqua and a gold accent: it is the bridge between the two worlds.
- Two text colours (`--foam`, `--mist`). Hierarchy below that comes from size and family, never from a third, dimmer grey or from opacity.
- Reading sizes: 17 px long-form, 16 px scanning copy, 13 px labels. Nothing meant to be read is smaller, except the 10 px depth-gauge readout.
- Small uppercase aqua text means "clickable" ("View details →"; in a timeline role it is in the role's colour); small labels that are not clickable are mist or foam. The one exception is the pop-up's "Link copied" pill: aqua mono capitals in an aqua-bordered pill that confirm a share and do nothing when clicked (a success state, like the form's aqua success note).
- Tinted glass panels for content in the water. Raised UI (pop-up, thank-you box, tip) surfaces from the fixed abyss, so it reads as deeper water and never as grey chrome.
- The timeline is a column of glass cards, one colour per role, joined by the trunk: a rope of light that `js/trunk.js` draws on a decorative canvas beside them. On /experience an index of the roles stays beside the cards on wide screens.
- Eyebrow labels appear only where they add information; the ones that restated their heading were removed.
- Pills for actions, tags and chips; 14 px cards; 18 px feature panels and pop-ups; 10 px inputs and pop-up media.

## Colors

### Depth ramp (runtime)
`applyDepth(p)` in `js/core.js` (the `ZONES` table) interpolates between these stops by scroll progress `p` (0 at the top of the page, 1 at the bottom) and writes them to `<html>`'s inline style. The CSS defaults in `:root` are the `p = 0` values; the first row must match `--bg-top` and the `theme-color` in `partials/head.html`.

| Stop (p) | --bg-top | --bg-bottom | --text-strong (foam) | --text-soft (mist) | caustic (alpha) |
|---|---|---|---|---|---|
| 0.00 (surface) | #134563 | #0d344f | #e8f4f7 | #aacedb | #6fd8c6 (.12) |
| 0.40 | #0b2e47 | #082135 | #eaf5f8 | #a2c6d5 | #69d2c2 (.11) |
| 0.75 | #071e30 | #051422 | #ecf6f9 | #9cc0d0 | #62c6b8 (.10) |
| 1.00 (abyss) | #051422 | #040d18 | #eef7fa | #98bccd | #5cbeb2 (.10) |

The stops are named by position, not by depth. The metres in the code's comments ("4m" surface, "12m" abyss, in `:root` and above `ZONES`) are only the colour metaphor; the depth gauge shows page depth instead, from 0 m at the top to 3 m per screen of page (at least 6 m), so its numbers don't line up with them.

The script also derives these on every update:
- `--line` (foam at 17 %) and `--line-strong` (foam at 30 %). Hairlines come from the text colour, so borders stay visible at every depth.
- `--panel` (bg-top at 42 %) and `--panel-2` (bg-bottom at 36 %): the tinted glass that follows the water.
- `--footer-ground` (bg-bottom at 70 %). The footer is firmer than other glass, so fish swimming behind it barely show through its text.
- The `theme-color` meta (the browser's own bar, in Chrome on Android and installed web apps): bg-top as hex, rewritten only when the rounded colour changes, so the bar matches the solid navbar under it at every depth. While a pop-up, the phone sheet or the thank-you box is open (`body.modal-open`, which `core.js` watches) it is what the scrim makes of that water instead (`--scrim` over bg-top, as the scrollbar strip below), so the bar doesn't stay water blue above a near-black screen; it goes back to the water's colour when the overlay closes. The static `#134563` in `partials/head.html` is the first paint's.
- For the canvas only: fish shading mixes bg-top toward foam (back 30 %, belly 62 %, fin 24 %), and the caustic strength multiplier `causticMul = 1.05 − 0.25p` (richest near the surface, dimming toward the abyss).

**Two layers.** JS writes the raw names (`--bg-top`, `--bg-bottom`, `--text-strong`, `--text-soft`, `--line`, `--line-strong`, `--panel`, `--panel-2`, `--footer-ground`). Components read the semantic aliases `--foam`, `--mist`, `--hairline` and `--hairline-strong`, plus `--panel`, `--panel-2`, `--footer-ground`, `--bg-top` and `--bg-bottom` directly (the water gradient, the loader, the scrolled navbar and the phone menu). Never global find-and-replace `var(--line)`: the aliases in `:root` reference it. Under Increase Contrast the two hairline aliases are fixed instead (see Accessibility contract): a rule must set the aliases there, because `core.js` writes `--line` and `--line-strong` inline on `<html>`, which would beat it.

**When it runs.** `core.js` re-tints once per scroll frame, in one `requestAnimationFrame` with the depth gauge: it reads the scroll position first, then writes the colours and the gauge, so nothing reads layout after a write. `HP.scrollDepth()` (which `ocean.js` calls every frame) divides the scroll position by the page's scrollable height, which is measured only on load, resize, font load and body resize, never per frame.

### Accents (fixed)
- **Aqua** #6fd8c6 is for security content, links, the primary CTA, the focus ring, the "View details →" / "Read post →" affordance, accent words, list markers in pop-ups, the gauge value and the success states (the form note's `.success`, the thank-you ring and check, and the "Link copied" pill, the only small aqua capitals that can't be clicked). About 6.0:1 on the surface water and about 10.9:1 in the abyss. (Every contrast ratio under Colors is measured against the lighter, top colour of the water at each end: #134563 at the surface, #051422 in the abyss.) Aqua is also the first of the timeline's role colours (below).
- **Aqua deep** #2f8f83 is for the nav Resume border, the lane-rope dashes, the top of the timeline's no-script rail, the gauge fill's end, the short rule under the security story, marquee separators and the scrollbar thumb on hover. It is never used for readable text; the marquee's "◦" separators (a decorative glyph in an `aria-hidden` strip) are the one glyph drawn in it.
- **Aqua alphas.** Never write a new `rgba(111,216,198,x)` in CSS; use one of these:
  - `--aqua-glow` (14 %): the card pointer glow, the focused-input fill, the Still water "on" disc, the tip's icon disc, button and icon glows, the tap highlight.
  - `--aqua-line` (18 %): the border of the pop-up panel and the thank-you box (the tip's border is `--hairline-strong`, see Elevation), the close and share buttons' borders, pop-up media and pop-up tags, the rule above the pop-up's tags, the pop-up scrollbar thumb, the bubble's faint body and glow.
  - `--aqua-line-strong` (35 %): the tip's icon ring.
- **Gold** #d8b26c is **athletics only**:
  - `.tag.gold` (athlete traits)
  - `em.gold` in the athlete headings ("discipline" on the home overview, "athlete" on home and About)
  - `.highlight.gold` (About's training line)
  - the athletics panel's lane stripe and quote cite (home)
  - the "Personal Story" blog category
  - the athletics pop-up (`entry.gold` → `.modal-panel.is-gold`: kicker and section heads)
  - the swimmer illustration (home and About), and the check mark inside the favicon's shield (the brand mark), the one place where both worlds meet. The shield illustration on About stands beside the security story, so it is all aqua, check mark included
  - the bubble cursor's hover state (`--bubble-*-hover`), the one gold used for interaction, by the owner's choice

  Gold is about 5.1:1 on the surface water. It is never on dates, other blog categories, other pop-ups' headings, nav state or security content, and it is not one of the role colours.
- **Gold soft** (16 %) is the border of gold tags. Their fill stays the normal tag ground (`--panel-2`): a gold-tinted fill lifted the ground too far for the small gold text.
- **Role colours** are the timeline's alone, one per role: `--role-1` #6fd8c6 (aqua itself), `--role-2` #7cc7f5 (sky blue), `--role-3` #b3a4f7 (violet), `--role-4` #f0a3d0 (pink), `--role-5` #8fe3a2 (green), `--role-6` #f5a98b (coral). Their one job is to tell the roles apart, and so to tie a card to its dot, its braid of the trunk and its entry in the index.
  - A role takes its colour from its place in the list (`:nth-child`, as the custom property `--h`; a seventh role would start again at the first), not from what the role is, so a colour means nothing by itself. Home's three roles are /experience's first three, so each keeps its colour on both pages.
  - At rest the colour draws the dot's ring, the number before the date, "View details →" and, on /experience, the number of the role's index entry.
  - While the role is being read it also tints the card (8 %) and its edge (58 %), colours the title, the tags' edges (38 %) and the dot's fill and halo, and marks the index entry (see Timeline). On hover or keyboard focus it strengthens the card's edge and fills the dot.
  - The trunk's rope, knots and braids are drawn in the same six.
  - Gold stays out of them: it stays with athletics. The five that are not aqua are used nowhere else on the site.
  - On the surface water they run from about 4.6:1 (violet) to 6.6:1 (green): aqua 6.0, sky blue 5.5, pink and coral 5.3. In the abyss, from about 8.5:1 to 12.1:1. On the tinted ground of its own card while the role is being read (the title, the number and "View details →"), measured on /experience at 1440×900: 5.86, 5.82, 5.42, 6.48, 8.31 and 7.24:1 for roles 1 to 6.
- **On-aqua** #041018 is text on aqua fills: the primary button, `::selection`, the skip link and hovered pop-up links. About 11.3:1.

### Surfaces
- **Glass** is the one panel recipe, shared by `.card, .blog-card, .split-visual, .athletics-visual`: one flat fill, `background: var(--panel)` (the water's top colour at 42 %), with a 1 px `--hairline` border (under Reduce Transparency the fill is the water's top colour at 94 %, nearly solid). The border is not decoration: it is the only edge between a panel and the water at every depth, so it stays. The timeline's role cards (`.timeline-item`) are the same glass at rest, written in their own rule (TIMELINE) so the role's colour can tint the fill and the edge (see Timeline); under Reduce Transparency they turn nearly solid with the other panels (the rule in GLASS names `.timeline-item` too, and keeps the tint of the role being read).
- **Band** is `--panel-2`, used for `.section-alt` and the marquee strip.
- **Footer** is `--footer-ground`, with a top `--hairline`.
- **Raised** is `--surface-raised: linear-gradient(180deg, rgba(11,46,71,.97), rgba(4,13,24,.98))`, built from the 0.40 and 1.00 stops. It is used for the pop-up panel, the thank-you box and the first-visit tip. Always pair it with `background-color: var(--surface-solid)` (#0b2e47), so forced-colours mode (which drops gradients) keeps an opaque ground. `--surface-solid` alone fills small opaque chips on raised UI: the close and share buttons, the "Link copied" pill and the pop-up's sticky-bar backing.
- **Scrim** is `--scrim` (abyss at 72 %) with an 8 px backdrop blur behind pop-ups and the thank-you box, drawn on the backdrop's own `::before` layer (see Pop-up). Under Reduce Transparency it is firmer, the abyss at 92 %, with no blur (see Accessibility contract). The locked page keeps its scrollbar's room (`scrollbar-gutter: stable` on `html`), a strip the scrim can't reach that shows the canvas colour (body's background colour), so `body.modal-open` makes that colour the scrim over `--bg-bottom` (`color-mix()` with a relative colour; without them the strip stays `--bg-bottom`). That is the one blur on the site: the tip has none (its raised surface is 97–98 % opaque, so a blur behind it would show nothing). While the phone sheet is swiped down, its dim and its blur thin together (see Pop-up).
- There are no neutral greys, no teal-greys and no pure black (shadows aside).

### Text
- **Foam** is for headings, titles, strong text, stat numbers, skill-group titles, skill chips, feature-panel highlight lines, pop-up section heads and error notes. About 9.1:1 on the surface water and about 17:1 in the abyss.
- **Mist** is for reading text, descriptions, labels, metadata, dates, eyebrows, the pop-up kicker, tags and the footer. About 6.1:1 on the surface water and about 9.2:1 in the abyss. This is the contrast floor against the water: a dimmer tier such as rgb(140,176,192) falls to about 4.4:1 on #134563, so there isn't one. (Text in front of the whale or the anglerfish can fall below it; see Known gaps.) Opacity on text is not used.

### Semantic
- **Success** is aqua (the form note's `.success` state, the thank-you ring and check, and the pop-up's "Link copied" pill).
- **Error** is foam text in reading type (Instrument Sans 16 px) in the form's live region, with the direct email as an aqua link. There is deliberately no UI red.
- **Focus** is `--focus-ring: 2px solid var(--aqua)` with `--focus-offset: 3px`.

### Illustration-only palette (never for UI)
Inline SVG and canvas creatures use their own pigments:
- **Illustrations**: swimmer skin #e8ce9d, cap shade #b98f4f, goggles #0e2233, splash #a9ead9, and the favicon tile #081521.
- **Creatures** (`js/ocean.js`): neutrals from #060a10 (the darkest eyes) to pure white #ffffff (eye glints), with #f0fafc for the bubbles' glint; the seahorse's teals #7abeb8 and #4e8c8a; the anglerfish's lure #d2faf0; and the oarfish's red #d46a62. The classic fish are shaded from the water itself (see Depth ramp), and the jellies, the lure's halo, the bubbles' rims and the caustic web take the depth's caustic colour.

The shield illustration (About) also writes aqua as literal hex and the swimmer illustration aqua and gold, plus two literal aqua alpha fills: the shield's body `rgba(111,216,198,0.08)` (About) and the swimmer's water `rgba(111,216,198,0.16)` (home and About). So a change to either accent must be repeated in `index.html`, `about.html` and the favicon in `partials/head.html`. JS-built UI icons (the tip's fish, the thank-you check, the pop-up link, share-sheet and check icons, and the close ✕ of the pop-ups, the thank-you box and the tip) draw in `currentColor`, never hex, and are styled from CSS: the thank-you icon through its own classes (`.thanks-icon`, `.thanks-check`), the pop-up's share icons through their own (`.share-link`, `.share-native`, `.share-check`: all three sit in the button from the start, `.modal-share.is-native` shows the share-sheet glyph where the button opens the share sheet and `.modal-share.is-copied` the check, so no icon is ever swapped out from under a finger), the fish through its container's class (`.toast-icon svg`, with `.toast-eye` on the fish's eye). The fish's `<svg>` carries no class of its own (see Known gaps).

## Typography

### Font families
- **Fraunces** (optical size 9–144) is for every display heading (the label headings are mono, see Principles), the wordmark, the loader, stat numbers and the athletics quote. Weights 300, 400 and 500, plus italic 300 as the accent-word and quote style.
- **Instrument Sans** is for reading text, buttons, nav, inputs, skill chips, captions and error notes. Weights 400, 500 and 600, plus italic 400. **There is no 700:** `strong, b { font-weight: 600; }`.
- **JetBrains Mono** is the data voice: eyebrows, dates, tags, the project label, blog meta, "View details →", stat and form labels, footer headings, skill-group titles, the hero's meta line, the "Descend" hint, pop-up kicker and section heads, cite, highlight lines, the marquee, the form note, the copyright line and the depth gauge. Weight 400 only (the cite sets 400 explicitly so it doesn't inherit the quote's 300).
- **Loading**: in `partials/head.html`, preconnects to `fonts.googleapis.com` and `fonts.gstatic.com` (crossorigin), then one stylesheet `<link>` asking for exactly `Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,300`, `Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400` and `JetBrains+Mono:wght@400`, with `display=swap`. A new weight or italic must be added to that URL. A second `<link>` asks for just the arrows → and ↗ (`text=`) in Instrument Sans 400–600 and JetBrains Mono 400: Google's latin subsets leave them out (↓ is in them), so every arrow is drawn in the face and weight of its label rather than by a system font. A new arrow or symbol in UI copy goes into that `text=` list. Never use `@import` in CSS.
- **Fallback faces**: until the web fonts arrive (`display=swap`), `Fraunces Fallback` (Georgia: roman at `size-adjust` 100 %, italic at 90 %) and `Instrument Sans Fallback` (Arial, 101.8 %, its bold for 600) stand in, declared at the top of `style.css`. Their size matches the web fonts' widths at heading and reading sizes, and their ascent and descent overrides (divided by `size-adjust`, which scales them too) give the web fonts' metrics (0.98 / 0.26 em and 0.97 / 0.25 em), so the first screen doesn't move when the fonts swap in: on a slow connection About's first section used to re-wrap and jump about 53 px (a layout shift of 0.09; now under 0.006, see `DESIGN-notes.md` › Fallback fonts). They come right after the web font in `--font-display` and after `-apple-system` in `--font-body` (Safari keeps the system face); where Georgia or Arial isn't installed (Android) the stacks go on as before. Fraunces narrows as its optical size grows, so the display sizes (the hero titles, written as separate lines) still come in a little wider: that moves nothing. A new display or body font needs them measured again.

### Hierarchy

| Token | Family | Size | Weight | Line | Tracking | Use |
|---|---|---|---|---|---|---|
| display-hero | Fraunces | clamp(3rem, min(9.5vw, 17vh), 7.5rem) | 400 | 1.02 | −0.015em | Home h1 (17vh: on a window under about 706 px tall the height sizes it, so the buttons stay on the first screen; the 3rem floor still grows with the font size): name line at min(1.06em, 15vw) (1.06em from about 340 px wide; below that 15vw, so "Hemraj Patel" stays one line down to 320 px); tagline line at 0.58em, 0.18em below, tracking −0.005em |
| display-page | Fraunces | clamp(2.6rem, 7vw, 5.4rem) | 400 | 1.02 | −0.015em | Inner-page and 404 h1, two authored lines. Below about 362 px wide it is at most 11.5vw (never under 2.1rem, so it still grows with the text size), so the longest line, About's “The story behind”, stays one line down to about 300 px; wider, the token alone |
| display-stat | Fraunces | clamp(2.4rem, 4.5vw, 3.6rem) | 300 | 1 | 0 | Stat numbers (Fraunces has no tabular figures: while one counts, each digit sits in a fixed cell, see Stats) |
| heading-section | Fraunces | clamp(1.625rem, 4.2vw, 3.1rem) | 400 | 1.12 | −0.01em | Section h2. The 1.625rem floor keeps phone section titles below the hero tagline |
| heading-sub | Fraunces | clamp(1.3rem, 2.8vw, 2rem) | 400 | 1.15 (with 0.25em above and below, so a one-line heading sits where it did at the body's 1.65) | 0 | Split-layout h3 ("Cybersecurity & research", "From pool to protocol"). The 1.3rem floor (the `title` size, at weight 400) keeps it a clear step below the section h2 above it on phones (20.8 px under 26 px); from about 857 px wide it is the `heading-popup` size |
| heading-popup | Fraunces | clamp(1.5rem, 2.8vw, 2rem) (`heading-sub`'s size from about 857 px wide; its own 1.5rem floor below) | 400 | 1.15 | −0.01em | Pop-up title and thank-you title (both `<h2>`) |
| title | Fraunces | 1.3rem | 500 | 1.25 (`--leading-title`; the timeline title adds 0.2em above and below, so a one-line role sits where it did at 1.65) | 0 | Card, blog-card and timeline titles: one size, one leading |
| quote | Fraunces italic | 1.3rem (the `title` size) | 300 | 1.5 | 0 | Athletics quote |
| wordmark | Fraunces | 1.2rem | 500 | inherited | 0.22em | "HEMRAJ" in the nav; the footer's is 1.3rem at 400 |
| tip-title | Fraunces | 1rem (the `body-sm` size) | 500 | inherited | 0 | "Scroll to dive" |
| lead | Instrument Sans | clamp(1rem, 1.6vw, 1.2rem) | 400 | 1.65 | 0 | Hero subtitle (max 560 px) |
| body | Instrument Sans | 1.0625rem (17 px) | 400 | 1.65 (pop-up 1.7) | 0 | Long-form: section descriptions, split-layout paragraphs, pop-up body |
| body-sm | Instrument Sans | 1rem (16 px) | 400 | 1.65 (error notes 1.6) | 0 | Card text, timeline org and description, the lines of /contact's hero list, excerpts, footer items and description, inputs (16 px stops iOS zoom), error notes, pop-up sub, thank-you text |
| caption | Instrument Sans | 0.8125rem (13 px) | 400 | 1.5 (skill chips inherit 1.65) | 0 | Skill chips, tip text, figure captions |
| button | Instrument Sans | 0.875rem | 600 | inherited | 0.03em | Buttons; pop-up links (no tracking); skip link (no tracking, line 1) |
| nav-link | Instrument Sans | 0.875rem (the `button` size) | 500 | inherited | 0.04em | Desktop nav and Resume pill. Phone menu: Fraunces 400, 1.4rem (1.15rem on short screens) |
| mono-eyebrow | JetBrains Mono | 0.8125rem | 400 | inherited | 0.08em (`--track-label`, as every uppercase label) | UPPERCASE: hero and section eyebrows, footer headings, skill-group titles, the heading of /contact's hero list, the "Descend" hint, marquee items |
| mono-label | JetBrains Mono | 0.8125rem | 400 | 1.4 ("View details"; kicker 1.5; others inherit) | 0.08em | UPPERCASE data labels: dates (a timeline role's date line starts with the role's number, in the same type), project label, blog meta, stat labels, form labels, "View details →", pop-up kicker and section heads (h3), cite, highlight lines, hero meta, cert-pending, "Link copied", the contact Email card's "Copy", the timeline index's "Roles" label |
| mono-tag | JetBrains Mono | 0.8125rem | 400 | 1.3 (tags; the form note and copyright line inherit 1.65) | 0.02em | Mixed case, not uppercased: tags (Title Case, as the names they are: "Vendor Risk", "Audit Readiness"), the form note and the copyright line (sentence case; the note left after the thank-you box, "Message Sent. Thank You.", is in the owner's capitals) |
| mono-micro | JetBrains Mono | 0.625rem (10 px) | 400 | inherited | 0.1em (max line 0.08em) | Depth gauge only |

Every size above is a token in `:root`: the reading and label sizes (`--text-body` 17 px, `--text-body-sm` 16 px, `--text-title` 1.3rem, `--text-button` 0.875rem, `--text-label` 13 px, `--text-micro` 10 px) and the fluid display sizes (`--text-hero`, `--text-page`, `--text-section`, `--text-stat`, `--text-sub` for the split-layout h3, `--text-popup` for the pop-up and thank-you titles, `--text-lead`). The only other sizes are four literals, each used in one place: the wordmark (1.2rem in the nav, 1.3rem in the footer, up to 3.5rem in the loader), the phone menu's links (Fraunces 1.4rem, 22.4 px; 1.15rem, 18.4 px, on a short screen, so all seven items fit; see Navigation), the entries of the timeline's index on /experience (Instrument Sans 0.95rem, 15.2 px, at weight 500 and line-height 1.3: between the label and the scanning sizes, because six two-line entries have to fit a laptop's height; see Timeline) and the two role headings of /contact's hero list (Fraunces 1.15rem, 18.4 px, at weight 500 with the titles' leading: small headings in a quiet list beside the page title, a step under the card titles' 1.3rem; see Hero). The menu's two sit between steps of the scale (22.4 px between `--text-title` 20.8 px and the `--text-popup` floor 24 px, 18.4 px between `--text-body` 17 px and `--text-lead`'s 19.2 px) on purpose: the open menu is the navigation set large on a screen of its own, not a heading or reading text, and 1.4rem is the size it had before the type scale was drawn up. The close ✕ and the share icons are SVG icons, not text, sized 1em of their button's text, so they grow with a larger text size beside the text they sit by: 16 px in pop-ups and the thank-you box and 14 px in the tip at the default size, capped at 24 px and 21 px (1.5×) so they stay clear of their fixed 44 px targets' rings (the sizes rendered at 1440 px are in `DESIGN-notes.md`).

### Principles
- **One display voice.** A display heading is Fraunces: the page and section titles, the split-layout h3s, the card, timeline and blog-card titles, the two role headings of /contact's hero list, and the pop-up, thank-you and tip titles. The one other kind is the **label heading**, a real heading set as a mono uppercase label because it names the list under it rather than opening a story: the footer's column heads (`<h2 class="footer-heading">`, `mono-eyebrow`), the skill-group titles (`<h3 class="skill-group-title">`, `mono-eyebrow`), the heading of /contact's hero list (`<h2 class="hero-aside-label">`, `mono-eyebrow`) and the pop-up's section heads (`<h3>`, `mono-label`). They are headings so heading navigation reaches them; don't restyle them in Fraunces, and don't add a third kind.
- **Accent words carry the colour code.** Every hero title and section title has one `<em>` in italic 300: aqua by default, `em.gold` on the athlete headings. The one exception is the home overview title, which has two: "The intersection of *security* (aqua) and *discipline* (gold)", the heading that bridges the two worlds. In page titles the accent is often the whole second line ("Selected / *projects*", "You’ve drifted / *off the map*"); it is never the whole title.
- **Mono means data, and data is readable.** Uppercase labels are always mono, at 13 px with one tracking, `--track-label` (0.08em); only the gauge's micro readout keeps 0.1em. The one uppercase text in another face is the "HEMRAJ" wordmark: Fraunces in the navbar (1.2rem), the footer (1.3rem) and the loader (up to 3.5rem), tracked 0.22em (0.35em in the loader). There is no tiny, widely tracked caps text anywhere; the gauge is the only text under 13 px.
- **Two reading sizes plus labels.** Long-form 17 px, scanning copy 16 px, labels 13 px. Don't add in-between sizes: a new role takes the nearest token (the phone menu's links, the timeline index's entries and the role headings of /contact's hero list, above, are the three exceptions).
- **Tracking carries meaning.** Display text tracks negative, labels slightly positive, the wordmark at 0.22em and the loader at 0.35em.
- **Headings balance.** `text-wrap: balance` on `h1–h4`, `.card-title`, `.timeline-title`, `.blog-card-title`, `.toast-title`, the project label and the copyright line; `text-wrap: pretty` (no lone last word) on section descriptions, the heroes' lead sub-lines, the footer's description (its last two words, `security&nbsp;operations.`, joined by a no-break space, where `pretty` alone still left one at about 900 px) and timeline org lines; `text-wrap: balance` on the short centred card copy (`.text-center .card-text`: now only /blog's "What I write about") and on a timeline role's date row. Standard names and units carry non-breaking spaces in page copy, card tags and pop-up text: SOC&nbsp;2, ISO&nbsp;27001, NIST&nbsp;CSF&nbsp;2.0, GPA&nbsp;3.57, 7.5&nbsp;miles. A name with a hyphen stays whole in a `.nowrap` span (`<span class="nowrap">GPT-4</span>`, in the project cards and the pop-up text), not with a no-break hyphen, so find-in-page and copying still meet a plain "GPT-4". Titles, labels and sub-lines (the heroes' lead sub-lines and the section descriptions included) never start a line with a dash or a separator, or leave a place name alone on a line: the space before " · " is non-breaking, and so is the one in "New York,&nbsp;NY" and "GJ,&nbsp;India" (`&nbsp;` in the pages, e.g. the project labels "Authentication&nbsp;· Flask web app" and the degree cards’ lines "Graduated May 2026&nbsp;· GPA&nbsp;3.57" and "GPA&nbsp;3.8&nbsp;· Ahmedabad, GJ,&nbsp;India"; `\u00a0` in the pop-up kickers, titles and subs in `js/modal-data.js`, which are plain text). A month stays with its year in a sub-line (the home hero's "graduate (May&nbsp;2026)."), and an institution's name doesn't leave its last word alone on a line: the degree and badge cards write "Tandon School&nbsp;of&nbsp;Engineering". The pop-up sub-line keeps each of its parts whole, as the timeline's org line does: `modals.js` splits it after each `\u00a0· ` into inline-block spans (`.modal-sub span`), so a date range ("Oct&nbsp;2026&nbsp;– Present", with `\u00a0` before its en dash too), a month and year ("Jan&nbsp;2026"), a place ("Gandhinagar, GJ, India", "New&nbsp;York,&nbsp;NY") or a year range ("NYU Osiris Lab, 2024–2026") moves to the next line whole; only a part longer than the whole line (at a large text size) wraps, inside itself. A sub with no separator is plain text and wraps as usual. The home athletics quote's attribution, "A swimmer’s truth", is a line of its own. Two places still use ordinary spaces: the pop-up tags in `js/modal-data.js` (plain text, e.g. 'NIST CSF 2.0', 'SOC 2'; `\u00a0` would work there) and About's athletics highlight line "7.5 mi / 12 km" (see Known gaps).
- **Real typography.** … (not ...), ’ and “ ” (not straight quotes, except inside code, URLs and attributes), and an en dash for date ranges only ("Oct 2026 – Present").
- **No em dashes.** The owner's rule (30 December 2026: they read as written by AI), for everything a visitor, a search engine or a link preview gets, and for the code's comments. (The PDFs under `media/` are the owner's own documents and are left as they are.) Prose takes the mark the sentence needs: a comma, a colon, a semicolon, brackets or a full stop. A "category · context" label takes a middle dot, a definition in a list a colon ("**Reconnaissance:** Nmap, …"), a role "at" ("IT Analyst at Luvansh"), and a document title a bar ("About | Hemraj Patel").
- **Sentence case.** Every heading that describes rather than names is in sentence case, like the section titles: "Cybersecurity & research", "Governance & identity", "SIEM & vulnerability management", "Athlete’s mindset", "AI security", "Personal growth". Names keep their capitals: projects, posts, credentials, employers, job titles ("Security Analyst", "GRC Analyst") and acronyms. Captions and sub-lines follow the same rule: About's swimmer panel reads "200+ state medals · National medalist", as its pop-up's sub-line does, beside the shield panel's "Security Analyst · GRC" (a job title). A pop-up sub-line that describes is in sentence case ("Offensive + defensive training environment", "Mar 2026 · Short research paper"); one that lists the project's keywords ("PII Detection · Privacy · Chrome Extension", "Flask · OpenCV · SQLAlchemy") is a row of names, like tags, and keeps their Title Case. The label headings are typed in sentence case too ("Blue-team operations", "Standards & frameworks", "Why it matters"; "AppSec" keeps its capitals as a name), though CSS shows them in capitals, so heading lists and reader mode read them like the page's other headings. Tags are not headings: they are names and keep Title Case ("Vendor Risk", "Audit Readiness"). The other uppercase labels (eyebrows, dates, "View details →") take their case from CSS. One line breaks the rule, at the owner's request (30 December 2026): the form note left after the thank-you box is closed, "Message Sent. Thank You." (see Thank-you box).

## Layout

### Container and gutters
- `--container: 77.5rem` (1240 px at the default 16 px), `--pad-x: clamp(1.25rem, 5vw, 5rem)` and `--gutter: max(var(--pad-x), calc((100% - var(--container)) / 2))`.
- The navbar, hero, sections and footer pad their inline sides with `--gutter`; lane dividers use it as their margin; the hero's absolutely placed meta line and "Descend" hint use it as their offset. So the logo, hero, sections, dividers and footer always align.
- Below about 1380 px wide (86 em) the gutter is `--pad-x`; wider than that, content locks at 1240 px (77.5 rem) and the margins grow while the water keeps bleeding edge to edge.
- **The lock is in rem**, so it grows with the browser's font size, as the em breakpoints do (see Breakpoints). In px it didn't: with a 26 px or larger default font on a wide window (1536 px at 26 px, 1920 px at 32 px), the bar's row was held at 1240 px, too narrow in em for the desktop links, while the window stayed too wide in em for the phone nav. The wordmark ran into Home and the Resume pill split over two lines. Now the content column and the navbar row keep the same width in em at every font size, so the bar either fits on one row or switches to the menu button. At the default size nothing moves.
- Text measures: hero content 1100 px, hero subtitle 560 px, section header 720 px, section description 580 px, timeline cards 860 px (description 640 px; on /experience from 61.3125em wide the cards fill the column beside the index instead, 904 px at 1440), pop-up 760 px, `.max-800` 800 px (/projects' research card), /contact's hero list 25rem (400 px), footer description 300 px.

### Spacing scale
- **One spacing scale on a 4px base** for margins, paddings, gaps and the small offsets of fixed UI (the tip, the pop-up bar's inset, the hero meta line and "Descend" hint, the depth gauge): `--space-4` 0.25rem, `--space-6` 0.375rem, `--space-8` 0.5rem, `--space-10` 0.625rem, `--space-12` 0.75rem, `--space-14` 0.875rem, `--space-16` 1rem, `--space-18` 1.125rem, `--space-20` 1.25rem, `--space-22` 1.375rem, `--space-24` 1.5rem, `--space-28` 1.75rem, `--space-32` 2rem, `--space-36` 2.25rem, `--space-40` 2.5rem, `--space-44` 2.75rem, `--space-48` 3rem, `--space-56` 3.5rem, `--space-64` 4rem, `--space-72` 4.5rem.
- **2 px steps below 24 px, 4 px steps from 24 to 48 px, 8 px steps from 48 to 72 px.** It is not a pure 4 px grid: text and labels sit close together at the small end, where a 4 px jump would show, so 6, 10, 14, 18 and 22 are steps too. Above 48 px the steps are 56, 64 and 72: there is no `--space-52`, `--space-60` or `--space-68` (a `var()` naming one would make the browser drop that declaration without a word).
- **Names are px at the default 16 px root.** The values are rem, so they grow with the visitor's font size, as before.
- **The page rhythm stays fluid**: `--section-y`, `--pad-x` and `--gutter` are not on the scale. The section header's gap is clamp(`--space-40`, 6vh, `--space-72`), the split layout's clamp(`--space-32`, 6vw, 5rem), and above 700 px an inner-page hero's bottom padding clamp(`--space-40`, 5vh, `--space-56`) and the first section's top padding after it clamp(`--space-56`, 8vh, 5.5rem).
- **Kept exact, off the scale.** The owner's rule for the scale was "visible change at most about 1 px anywhere", so a value stays as it was where its nearest step would re-wrap text or a row, or move something by more than about 1 px. Each one carries a comment in the CSS. The ones that do one job in more than one place are named in `:root` (`--grid-gap`, `--action-gap`, `--tag-pad-y`, `--bar-y-slim`, `--footer-link-y`, `--popup-pad`, `--popup-gap`, `--popup-flow`; `--trunk-gut`, the timeline's strip, is named with them: geometry, below); the others are written where they are used. A value that recurs in unrelated jobs (0.7rem is a tag's sides, a card title's gap and the button's label-to-arrow gap; 0.45rem a pop-up list item's gap, the gap between page tags and a skill chip's top and bottom) is written out in each, so changing one job doesn't move the others.
  - **It decides where something wraps** (the nearest step re-wrapped text or moved a tag, chip or button to another row at some window widths): the card grid gap, `--grid-gap` 1.4rem (`.grid-2`, `.grid-3`; also the gap between the timeline's role cards); the pop-up's sides, `--popup-pad` 2.6rem (1.4rem on the phone sheet), also the thank-you box's; the pop-up list indent, 1.15rem; the page tag's sides, 0.7rem, and the gap between page tags, 0.45rem; the skill chip's sides, 0.95rem; the button's gap between label and arrow, 0.7rem; `--action-gap` 1.1rem between hero buttons, between section-end buttons (`.hero-cta`, `.btn-row`) and between the footer's social icons; the no-JS phone nav's links, 1.4rem across.
  - **The nearest step made a box 1.6 px bigger or smaller, or moved one value 1.6 px** (the values 0.1rem off the 4 px grid, and a value 0.05rem off on both sides of a box): the pop-up's top, `--popup-pad` 2.6rem; `--popup-gap` 1.6rem under the pop-up's subtitle and under its link row, above its tags' rule and under the phone sheet's content; the stat tiles' top and bottom, 2.6rem; buttons' top and bottom, 0.95rem; the skip link's, 0.7rem; skill chips', 0.45rem; the nav links', 0.3rem; the navbar's with scripts, `--bar-y-slim` 0.8rem; the phone menu's Resume pill, 0.45rem 1.6rem (0.3rem 1.3rem on a short screen); "Link copied", 0.3rem 0.8rem (its own value, not `--tag-pad-y`, so a change to the tags can't resize it) and 2.6rem above the phone sheet; the desktop nav's gaps, 2.2rem (`--space-32` from 901 to 936 px wide, see Navigation); the gap under the feature panels' 84 px illustration, 2.625rem (42 px) on About's two panels and 1.875rem (30 px) on the home athletics panel. (What each value's nearest step moved is in `DESIGN-notes.md`.)
  - **Small moves added up down a run** (a list, a column of tiles or cards, the timeline): the footer rows, `--footer-link-y` 0.65rem (a margin, or on touch the links' own padding; halved, how far a link's mouse band reaches above and below); the pop-up's list items, 0.45rem, and its paragraphs and lists, `--popup-flow` 0.9rem; the stat labels, 0.9rem; the form's field groups, 1.4rem; a card's gaps (title 0.7rem, tags 1.2rem above, "View details" 1.1rem above), since cards stack on phones; a role's org line, 0.85rem; the skill groups, 2.2rem apart, and their titles' bottom padding, 0.6rem.
- **Also literal, because they are geometry, not rhythm**: the 44 px hit areas' negative margins, a lifted card's hover bridge (6 px, 12 px under a project card: the 5 px lift and the tilt, see Cards and panels), the footer's mouse bands and bridges (an icon's 12 px above and below, 15 px below while it is lifted 3 px; a link's 4 px to the left while it is nudged; see Footer), the Still water disc's 6 px inset, the timeline's strip for the trunk (`--trunk-gut`, 2.125rem; 5.375rem from 61.3125em wide, where the index column is 15.625rem), its dot's size and offsets, its card's press origin and its no-script rail (see Timeline), the grab handle, em-based offsets set against a font (the titles' half-leading, the hero tagline's 0.18em, the hero title mask's 0.15em, the loader's 0.35em), the heroes' top padding clear of the fixed navbar (8rem; clamp(5.5rem, 14vh, 8rem) on the home hero in a short window, see Hero; clamp(8rem, 17vh, 11rem) on inner pages wider than 700 px; 6.5rem on phones), `scroll-padding-top: 5rem`, the kicker's room beside the share and close buttons (104 px; 100 px on phones; in px, as the buttons are, and dropped once the kicker starts below them, see Pop-up), and the pop-up bar backing's 1rem fade.
- **Tags share their top and bottom padding, not their sides.** Page tags and pop-up tags share `--tag-pad-y`, 0.3rem, so both are the same height. Their sides stay different (0.7rem on the page, 12 px in pop-ups): either one taking the other's sides moves tags to another row at some window widths.
- **Compensations** (don't "tidy" them away): with the shared tag padding, page tag rows sit 0.4rem apart and pop-up tag rows 0.55rem apart, so the rows keep their pitch (on the scale's 6 and 8 px they drift 0.6 px a row); below the pop-up tags' rule the tags start `--space-22` down. The navbar's contents sit `--space-18` minus `--bar-y-slim` (5.2 px), rounded to a whole pixel (5 px, with `round()`), lower while it is clear, so the active link's 1 px underline stays on one pixel row (browsers without `round()` keep 5.2 px).
- **How the scale was folded and checked**, with the moves measured against the copy from before it, is in `DESIGN-notes.md`.

### Grids
- `.grid-3`: 3 columns → 2 at ≤61.25em (980 px) → 1 at ≤42.5em (680 px). Gap `--grid-gap` (1.4rem). In two columns (681–980 px) a grid of three or five cards ends with one card alone: it spans the row and sits centred at one column's width (`justify-self: center`, width `(100% − --grid-gap) / 2`), not on the left beside an empty cell (the home overview and "Academic grounding", /blog's topics, /experience's credentials).
- `.grid-2`: 2 columns → 1 at ≤42.5em. Gap `--grid-gap` (1.4rem). The contact grid (`.contact-grid`) is a `.grid-2` with a 3rem gap (`--space-48`) and `align-items: stretch`: the four cards (Email, LinkedIn, Resume, Location) and the form are one row, so they start and end level. The cards share the row's height equally (`.contact-links` is a grid with `grid-auto-rows: 1fr`, its cards `--space-22` apart, each card's content centred vertically), and the form card fills its column, its message box taking any height to spare. At 1440×900 and 1024×768 their tops and feet match to the pixel, each card 141 px tall. In one column (phones) the cards and the form are each as tall as their content. /experience's skills grid (`.skills-grid`) has no row gap: its six groups' own margins space the rows (see Tags and chips › Skill groups).
- `.split-layout`: 1.1fr / 0.9fr with a clamp(`--space-32`, 6vw, 5rem) gap, centred vertically → 1 column at ≤56.25em (900 px). The story (`.split-content`) always comes first in the page, so it leads on phones and for screen readers; `.split-layout.reverse` (About's athlete section) shows the panel on the left, in the 1.1fr column, beside the story while the two sit side by side (`order`), and the left column comes in first there, as in the other split layouts.
- `.stats-grid`: 3 columns → 2 at ≤56.25em → 1 at ≤32.5em (520 px).
- `.trunk` (the timeline's wrapper): two columns, the strip for the trunk (`--trunk-gut`: 2.125rem, 5.375rem from 61.3125em, 981 px, and 1.0625rem below 16em) and the cards (`.timeline`: one column of role cards, `minmax(0, 1fr)`, `--grid-gap` apart), at most 860 px of cards. `.trunk-indexed` (/experience) from 61.3125em: three columns, the index of roles (15.625rem, sticky), the strip and the cards, which take the rest of the content width; below that the index is hidden and it is the two columns again. Each role is still one card, stacked in one column.
- Footer: 2fr 1fr 1fr 1.4fr (gap `--space-48`, 3rem) → 2 columns at ≤56.25em (gap `--space-40`) → 1 column at ≤33.75em (540 px).

### Whitespace
The water is the whitespace. Sections separate by alternating bands (`.section-alt`) and by lane ropes, not by boxes. Section padding is `--section-y` (clamp(5rem, 12vh, 9rem)); the header-to-content gap is clamp(`--space-40`, 6vh, `--space-72`), on /contact too, where the header now sits above the grid. Every other gap is a step of the spacing scale (above). The home hero fills the screen (`min-height: 100vh`); inner-page heroes are only as tall as their text at every width (the 404 hero keeps `min-height: 62vh` above 700 px) (see Hero).

### Cards, timeline and split layouts
- **Card grids** carry the overview (3 static cards), education and credentials (the NYU card is static, the certificates open pop-ups), projects, posts and blog topics. Dated cards run newest first, as the roles do: /experience's credentials go Apr 2026, Jan 2026, Aug 2025 (Security+), May 2025 (Google, then the Data Science badge), so Security+ comes before Google there as on the home page.
- **The timeline** carries roles, a card each (home: 3 recent; Experience: all 6, with an index of them beside the cards from 61.3125em wide).
- **Split layouts** carry the story sections (About's profile and athlete sections, the home athlete section): text on one side, a feature panel on the other.
- **The stats grid** is a hairline table of tiles, not cards.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 · In the water | No fill; text sits directly on the column | Hero (/contact's list of roles included), section headers, stats, split-layout text, the timeline's index of roles and its trunk |
| Band | `--panel-2` fill, full width | `.section-alt`, the marquee |
| 1 · Glass | The flat glass fill (`--panel`) + 1 px `--hairline`. Every `.card` shows an aqua radial glow at the pointer (`--mx`/`--my`, 500 px circle, `--aqua-glow` → transparent at 45 %) on hover. Only clickable cards (`[data-modal]`, and the contact `.card-cover` links) lift −5 px and take a `--hairline-strong` border, on hover and on keyboard focus. A timeline role is glass too, but not a `.card`: no pointer glow and no lift; its edge and fill take its role colour instead (see Timeline) | Cards, blog cards, feature panels, contact cards and form, timeline roles |
| Ground | `--footer-ground` + top `--hairline` | Footer |
| 2 · Float | `--surface-raised` + `--surface-solid`, 1 px `--hairline-strong`, `--shadow-float` (0 18px 50px rgba(0,0,0,.45)), no blur | First-visit tip |
| 3 · Surfacing | `--scrim` + 8 px blur behind; `--surface-raised` + `--surface-solid`, 1 px `--aqua-line`, `--shadow-modal` (0 30px 80px rgba(0,0,0,.6)) | Pop-up, thank-you box |
| Light, not elevation | The dot of the timeline role being read: a 4 px ring of its role colour at 20 % and a 14 px glow of it at 70 % (one `box-shadow`, both sized by `--on`). The trunk's rope, knots, braids and packets (drawn on its canvas). Primary button hover: `0 8px 32px var(--aqua-glow), 0 0 0 1px var(--aqua)`. Feature-panel and athletics-panel icons: `drop-shadow(0 0 18px var(--aqua-glow))`; feature panels (`.split-visual`, not the athletics panel): a soft aqua glow pooled at the bottom | Signals only |
| Focus | 2 px solid aqua, offset 3 px | Everything focusable |

There are two shadows (float and modal). Glows are light in water, not lift. Glass cards never get a drop shadow, and static cards never lift.

### Decorative depth
- **Caustics**: a jittering point grid (spacing max(70 px, min(w, h)/11)) joined into a curved refraction web. Each point's wave (phase, speed, amplitude) comes from its grid cell and a seed drawn once per page view, so the web is new on every visit but keeps its pattern through a resize: a phone's toolbar showing or hiding as the page scrolls (a resize) only adds or removes rows at the bottom, and a resize keeps the grid's spacing unless the new one would differ by more than a quarter, so dragging a window's edge only adds or removes cells (a resize event with no size change doesn't touch the canvas at all). The web is drawn at alpha `causticA × causticMul` (about .13 at the surface down to .08 in the abyss), fading toward the bottom of the screen, with 1.2 px light nodes at 75 % of that. Within 240 px of the mouse the web ripples away from it. Canvas opacity .95, device pixel ratio capped at 2.
- **Creatures**: 6–14 of them (by window width), in three bands of the dive: surface 0–20 %, open water 20–67.5 %, the deep 67.5–100 %, each cross-fading over a 0.09 margin. Two layers: the far layer (layer ≤ .55) draws behind the web at 0.45–0.615 alpha; the near layer draws in front at 0.92. Near fish sometimes exhale a bubble. Creatures are atmosphere only: they never carry information or take pointer events.
- **Swimming into shadow**: while a creature's outline overlaps a text block or panel (hero text, section headers, split-layout text, skill titles, cert line, the links of the timeline's index, /contact's hero list (its label, role names and lines), buttons, cards, timeline items, blog cards, stats, feature panels, skill lists, the marquee, the footer, the navbar's logo and links while the bar is still clear, and the depth gauge's three readouts wherever it shows), it eases down to 0.18 alpha, and back up when clear. The whale and anglerfish are exempt, as the approved spec asks: they have no outline (`ext`) in `SPECIES`, so they never dim. Their bodies are not darker than the water, though: the whale's back, brow and pale belly band and the anglerfish's body are all a little lighter than the water they swim in, and the anglerfish's lure glows, so text in front of them can drop below the mist floor (see Known gaps; the comment above `SPECIES` in `js/ocean.js` still gives the old "darker than the water" reason). Text rectangles are measured on load, resize, font load, body resize and animation end, never per frame.
- **Lane rope**: a 1 px `--hairline` divider inset by the gutter, with a 60 × 5 px rope of `--aqua-deep` dashes (8 px on, 6 px off) at 70 %.
- **Gold lane stripe**: a 4 px repeating gold dash (10 px on, 8 px off) at 50 % across the top of the home athletics panel.
- **Deco line**: a 56 × 1 px `--aqua-deep` rule under the About security story.
- **The trunk**: the rope of light beside the timeline's cards, on a canvas of its own (`.trunk-canvas`, `aria-hidden`, no pointer events): three twisting strands, a knot at each card and a braid into its dot, in the role colours (see Timeline). It carries no information: the cards, their order and the index do.

## Shapes

| Token | Value | Use |
|---|---|---|
| --radius-xs | 3 px | Small details: focus-ring corners (`:focus-visible`), the lane rope's ends |
| --radius-sm | 10 px | Inputs, pop-up cover and figures, the timeline index's entries |
| --radius-md | 14 px | Cards, blog cards, timeline roles, contact form, first-visit tip |
| --radius-lg | 18 px | Feature and athletics panels, pop-up panel and thank-you box, phone sheet top corners |
| --radius-pill | 999 px | Buttons, nav Resume, pop-up links, tags, chips, skip link, "Link copied", scrollbar thumbs |
| --radius-round | 50 % | Timeline dots, icon buttons, Still water toggle, tip icon disc, cursor bubble |

A focused timeline role is a card like the others: its ring sits `--focus-offset` (3 px) outside its `--radius-md` corners. No radius is written as a literal.

## Imagery

- **Where pictures live.** Photos and screenshots appear in pop-ups and on blog-card covers. Project cards, the overview and the athlete sections carry no photos or screenshots, by the owner's choice; feature panels use 84 px line illustrations instead (the shield on About's profile, the swimmer in the home athletics panel and About's athlete panel).
- **The athlete photo** (`media/blog/athlete-journey.jpg`) is the owner's own picture: the cover of the "My Journey as an Athlete" blog card and pop-up, and of the athletics pop-up. The two pop-ups share the photo but not a name: the athletics one (kicker "Athletics", opened by "Read the full journey →" on About and home) is titled "From pool to protocol", after the story it opens from, so its tab title, a bookmark or a shared link can't be mistaken for the longer blog post's.
- **Blog covers**: a 190 px strip at the top of the card, `object-fit: cover`, with a bottom `--hairline`; the image zooms to 1.05 over 0.6 s on hover or keyboard focus. The `<img>` carries its real `width`/`height` with `loading="lazy" decoding="async"`, except the first cover on /blog: it is on the first screen and is the page's largest paint, so it loads at once with `fetchpriority="high"` (`decoding="async"` kept). The second /blog cover stays lazy: it reaches the first screen only on desktop, and loading it at once as well made the first paint later on a slow connection (it competed with the scripts). The home page's covers are far below the fold. CSS sets it to 100 % × 100 % of the strip, so the 190 px box, not the attributes, sets its height. Covers that are white or mostly light carry `.cover-veil` (in the page HTML): a `::after` layer of `--bg-bottom` (so it follows the depth) in `multiply` at 0.4 opacity (0.3 on a `.cover-top` cover, below), positioned over the image and under the card's stretched link, ignoring the pointer, and hidden in forced colours. The certificate (home and /blog), "Welcome" (/blog) and the Zero Trust table (home and /blog) wear it, so no cover outshines the athlete photo and all sit near its level (the owner's aim: about 110–160 of 255 mean brightness, at 1440 and 390, with no near-white pixels left; the measurements are in `DESIGN-notes.md`). A cover whose readable part is at its top also carries `.cover-top` (`object-position: 50% 0`): the Zero Trust table shows its row of five pillar headings and icons (legible on desktop, a tidy abstract strip at phone width). That row is the table's coloured header band, already darker than a white cover, so a `.cover-top` cover's veil is lighter, 0.3 (at 0.4 the Zero Trust strip fell below that range). The zoom on hover or focus scales the image under the veil.
- **Pop-up media**: the cover is full width, `height: auto`, `--radius-sm`, 1 px `--aqua-line`, loaded at once (it is the first thing in the pop-up). Figures inside the write-up use the same frame, `loading="lazy" decoding="async"`, an alt that gives what the figure shows rather than its type again (a diagram's steps and labels in words, since in the 674 px column a full-width flowchart's labels are only a few pixels tall; a screenshot's result: the package flagged and its vulnerabilities, the form's fields), so the caption that follows never repeats it, and an optional centred caption (`caption`, mist: about 7–8.4:1 on the panel's top colour, 8.4:1 at the surface and about 7:1 in the abyss, because mist darkens with depth while the raised panel stays fixed).
- **The images themselves stay untouched**: no edited files, no duotone, no filters. The one tint is the card-cover veil above (CSS, on the card only); pop-up covers and figures, and the athlete photo everywhere, show as they are.
- **Privacy.** Never publish a picture that exposes a third party's data: the email address in `media/projects/swiper-pii-detected.webp` is blurred and must stay that way.
- **Sizes.** Every image carries its real `width`/`height`: blog covers in the pages, pop-up images through `imgW`/`imgH` and `w`/`h` in `js/modal-data.js` (with CSS `height: auto`), so its space is kept while it loads. `tools/check.mjs` fails on an image without them. Large screenshots ship as WebP (quality ≈82, at most 1350 px wide); the three that were over 300 KB as PNG (`llm-scan-requirements`, `swiper-ui`, `swiper-pii-detected`) were converted and the PNGs deleted.
- **Icons.** The shield (aqua outline, gold check) is the brand mark and favicon (a data-URI SVG in `partials/head.html`); the shield drawn on About is all aqua (gold stays with athletics on the page). The social preview image is `media/og-image.png` (1200 × 630).

## Components

### Buttons
- **button-primary** (`.btn.btn-primary`): an aqua pill with `--on-aqua` text and a 1 px aqua border. Every `.btn` is at most the width of its line (`max-width: 100%`, so at a very large text size its label wraps inside the pill), and below 16em its sides narrow to `--space-16`. Hover: the CTA glow, and an `.arrow` child nudges 4 px right. One primary per group.
- **button-outline** (`.btn.btn-outline`): transparent, foam text, 1 px `--hairline-strong` border. Hover: border and text turn aqua.
- **Magnetic pull**: on non-touch devices with motion allowed, every `.btn` except submit buttons drifts toward the pointer (at most ±min(10 px, 8 % of its width) horizontally and ±7 px vertically) and settles back on leave. Submit buttons stay put and grow to `scale(1.02)` on hover.
- **Press**: every `.btn`, the nav Resume pill and pop-up links take `scale: 0.97` while pressed (`--dur-press`); round icon buttons (menu, Still water, close, share, tip ✕) take `0.9`. `scale` is its own property, so it adds to hover and magnetic transforms.
- **nav-resume**: aqua text in a 1 px `--aqua-deep` pill. Hover: aqua border, `--aqua-glow` fill, foam text.
- **popup-link**: an aqua 1 px pill; hover fills aqua with `--on-aqua` text. The row of them sits right under the pop-up's title and sub line, above the cover and the write-up (see Pop-up › Content), so the next step (the code, the credential, the report or slides) is on the first view. Labels are verbs: "View on GitHub ↗", "Open report (PDF) ↗", "Open slides (PDF) ↗", "Read the full paper (PDF) ↗", "Verify credential ↗", "View credential ↗", and "Download slides (PPTX) ↓" (a real `download` link).
- **button-icon** (pop-up close and share): a 44 px circle on every device, opaque `--surface-solid` fill, 1 px `--aqua-line`, a mist SVG icon, `min(1em, 24px)` of the buttons' `--text-body-sm`, so 16 px at the default text size and growing with it, both icons together (the link, the share sheet's box-and-arrow on phones, the check, or the ✕; stroke 2 on a 24 grid, as the navbar's menu icon). Hover: aqua border and glyph; Close also rotates 90°. Focus ring offset 2 px.
- **Arrows are UI copy.** The same action to the same place carries the same mark everywhere. → means "go or open here" (pages, pop-ups, "View details →", "Read post →"). ↗ means "opens in a new tab" (the Resume link in the hero, the nav pill and the footer, the contact LinkedIn and Resume cards, the footer's LinkedIn and GitHub links, every pop-up link to GitHub, a PDF or a credential). ↓ means "downloads". Every arrow glyph is `aria-hidden="true"`, and every link that opens a new tab carries a visually hidden "(opens in a new tab)". Exceptions: links whose label already says where they go without moving on ("Email me directly", a mailto; "Back to the surface" on the 404 page, which goes back home) carry no arrow, and neither does the nav (its links are the pages themselves).
- **Groups**: the home hero has "View projects →" (primary), "Get in touch →" and "Resume ↗" (outline), at every width; all three arrows nudge on hover (the ↗ up and right, see Motion › Rules). The home closing section has "Get in touch →" (primary) and "Email me directly" (outline, mailto). Sections end with an outline button, its label a verb, where there is more: "View full experience →", "Read more about me →", "View all projects →" or "Read all posts →" (each fits on one line at 320 px). The button lines up with what it closes: centred (`.text-center`) under a grid of cards, which fills the width; under the home timeline, a left-aligned column, "View full experience →" starts where the role cards do, past the trunk's strip (`.timeline-end`, `padding-left: var(--trunk-gut)`: 2.125rem, and 5.375rem from 61.3125em, as the strip), at every width, except below 16em (a phone at a very large text size), where it starts at the column's edge so its unbreakable "experience" still fits the screen. The athlete sections (home and About) end with an outline "Read the full journey →": like a card link, it is a real link (`about#from-pool-to-protocol`) with `data-modal`, so a plain click opens the athletics pop-up in place and Ctrl/Cmd/middle-click opens it in a new tab.

### Cards and panels
- **card**: glass, `--radius-md`, `--space-32` (2rem) padding (its sides `--space-16` below 16em, a phone at a very large text size; see Breakpoints), `overflow: hidden`. Title in `title` (foam), text in `body-sm` (mist), tags below. Static cards (overview, NYU, Silver Oak, contact Email and Location, topics, the form) glow under the pointer but never lift. Every card title is a heading, `<h3 class="card-title">` under its section h2 (the projects grid's are h2, see below), static cards included: the overview, the degrees, the blog topics and the contact cards, like the certificate cards, so heading navigation (VoiceOver's rotor, NVDA's H) reaches every title it can see.
- **Clickable card** (`[data-modal="key"]`): the title is a real heading containing `<a class="card-link" href="PAGE#slug">` (the canonical page from `PAGE_OF` in `js/modals.js`). The link's `::after` (`position:absolute; inset:0; z-index:1`) stretches over the card.
  - Card titles are short names, so none wraps past two lines at any width from 360 px (and every project and blog title is one line at 1024 px; on a 320 px phone the research card's own full title, "Adversarial ML & LLM Supply Chain Security", takes three, as does the role "Graduate Administrative Assistant", a fact); the pop-up shows the full title. Shortened (card → pop-up): "LLM PackageGuard" (sub "Package Hallucination Detection · …"), "Neuraflix" → "Neuraflix: Movie Recommendation System", "Face Authentication" → "Web Authentication via Face Recognition", "Smart Attendance System" → "Smart Attendance Management System", "Adversarial ML & LLM Supply Chain Security" (the pop-up's own title), "Operational Cyber Resilience" → "Implementing Operational Cyber Resilience in the IT Sector", "Phishing Awareness" → "Security Training: Phishing Awareness". A short name uses only words already in the full title. The credential cards follow one rule of their own: the card names the credential without its type word, which the pop-up adds ("Career Hub LeetCode Bootcamp" → "… Bootcamp Badge", "Data Science Bootcamp" → "… Bootcamp Badge", "Google Cybersecurity" → "… Certificate"; "CompTIA Security+" and "Cybersecurity Job Simulation" have none to drop). A card's tags and its pop-up's tags name a skill the same way ("Penetration Testing", "WordPress / CMS", "Python Automation", "Recommenders" on both); the pop-up may list more.
  - Headings: `<h2>` when the card sits directly under the page h1 (the projects grid), `<h3>` under a section h2 everywhere else. Each page's heading levels form a valid outline.
  - Plain click: opens the pop-up in place and adds the `#slug` history entry.
  - Ctrl/Cmd/Shift-click and middle-click: open `PAGE#slug` in a new tab, which opens straight into that pop-up.
  - Without JavaScript: the link lands on the card. On the pop-up's share page the card's first child is `<noscript><span id="slug"></span></noscript>` (on About, for the athletics pop-up's "Read the full journey →", it stands first in the "From pool to protocol" story), so `PAGE#slug` has a target there, on the page itself and from the home page's cards. Inside `<noscript>` the anchor exists only when scripts are off: with them on, a real element with the slug as its `id` would make the browser scroll a shared link's card to the top and drop focus from the pop-up to `<body>`, so the slug stays the pop-up's alone. `tools/check.mjs` fails on a share page without its anchors, on an anchor on the wrong page and on a slug used as a plain `id`. (With scripts on but `modals.js` blocked or broken, the link reaches the page, not the card; so it does with `modal-data.js` blocked or broken, since `modals.js` cancels a card link's navigation only when it has that card's entry to open.)
  - Keyboard: one Tab stop (the link); Enter opens the pop-up.
  - Focus: the card gets the 2 px aqua outline via `[data-modal]:has(.card-link:focus-visible)`, plus the same lift, border, glow, tag borders, label colour and "View details" nudge as hover.
  - Never use `role="button"` or `tabindex` on a card.
  - Hover only inside `@media (hover: hover)`: lift −5 px, `--hairline-strong` border and tag borders, and `scale: 0.985` while pressed.
  - The lift keeps the hit area still: lifted, the card's stretched link reaches 6 px below it (12 px under a project card, whose tilt raises its lower edge up to about 5 px more) and the card stops clipping (`overflow: visible`; `min-width: 0` keeps its grid column unchanged), so the hover ends where the card's edge sits at rest (up to 5 px lower under a tilted project card). Without it, a pointer resting in a card's bottom 5 px left the lifted card, which dropped back under it and lifted again: a flicker. Nothing else in a clickable card reaches its edge, so nothing else shows: the pointer glow (`.card::before`) and the blog cover strip round their own corners. The same holds for the contact link cards. The footer's links and icons, which nudge and lift too, keep their hit areas still the same way under a mouse (see Footer).
- **Contact link cards** (`.card-cover`, LinkedIn and Resume): the card's link is stretched over the card the same way, with the same hover lift and the focus ring on the card. The Email card is left alone: its address is a plain mailto link, and since a drag that starts on a link starts a link drag and selects nothing, a Copy button at the right end of its title row copies it (see Copy email). On a touch screen (`pointer: coarse`) the address gets an invisible band 44 px tall, centred on its line, so it is about as easy to tap as the whole-card links beside it; the band adds only empty space above and below the text (which stays selectable) and stays clear of the Copy button's band (2.5 px apart on a 320 px phone, the closest they come).
- **Project card**: card + the project label (`.project-index`, "category · context", typed in sentence case and shown uppercase in `mono-label` mist; on hover or focus it fades to aqua with the card's edge and tags (through `--hov`, see Motion › Rules); identical on `projects.html`, `index.html` and the pop-up kicker, e.g. "AI security · NYU Osiris Lab"; from 681 to 880 px wide (`min-width: 42.5625em` to `max-width: 55em`), where cards sit two to a row and a long label wraps while the one beside it may not, every label keeps room for two lines (`2lh`) with its text at the foot of it, next to the title, so the titles of a row line up) + a gentle 3D tilt (±2.5°, `perspective(900px)`, lifted 5 px; non-touch devices with motion allowed) + `card-more`. There is no "01" numbering and no media strip, and nothing beside the title: it takes the card's full text width, as every other card title does (the tilt turns the card as one surface, so it needs no room kept clear).
- **blog-card**: glass card with the 190 px cover, then a `--space-32` content block: a meta row (`mono-label`, mist; the "Personal Story" category gold; category left, date right, and the date on a line of its own, `--space-4` below, when the row can't hold both), the title link, the excerpt (fills the space) and a "Read post →" `card-more` pinned to the foot. "Read post →" is `aria-hidden`, since the title link carries the name (as every `card-more` is). Hover/focus: lift −5 px, `--hairline-strong`, cover zoom. Blog cards have no pointer glow (it belongs to `.card`).
- **card-more** ("View details →"): one real `<span class="card-more" aria-hidden="true">` in every clickable card and timeline item (the card's title link is the control and carries the name, so screen readers don't meet a phrase that sounds like a control Tab skips; the arrow inside needs no `aria-hidden` of its own): inline-flex with an 8 px gap, at least 1.1rem above (22 px in blog cards), `mono-label` in full aqua (in a timeline role, in the role's colour: `.timeline-item .card-more`); nudges 4 px right on hover or keyboard focus. In cards it sits at the foot (`align-self: flex-start`): every clickable card (`.card[data-modal]`), and every card in a `.grid-2` or `.grid-3`, is a flex column whose `.card-text` takes the height the row gives it (cards in a row share one height), as the blog card's excerpt does, so the tags and "View details →" line up across a row, `--space-32` above the card's foot. Static cards end the same way: the home overview's three tag rows, and the degree cards' (home and About), sit at their cards' feet, level with each other and with the certificates' "View details →" beside the NYU card. A card alone in its row, or stacked on a phone, is as tall as its content, so nothing moves there. In timeline roles it follows the text. About 6:1 on a card at the surface and higher deeper down (in aqua; for the role colours see Colors › Accents).
- **panel-feature** (`.split-visual`): glass, `--radius-lg`, padding `--space-48` `--space-40` (sides `--space-16` below 16em), centred 84 px illustration (a block, so only its 2.625rem (42 px) bottom margin sets the gap to the caption; kept exact, see Spacing scale), `body-sm` mist caption and a highlight line in `mono-label` **foam** (gold on the athlete panel).
- **panel-athletics** (`.athletics-visual`, home): its own panel, sharing only some of panel-feature's recipe: glass, `--radius-lg`, padding `--space-48` `--space-40` (sides `--space-16` below 16em), the gold lane stripe across its top, a centred 84 px swimmer with the same aqua drop-shadow (a block, 1.875rem (30 px) above the quote; kept exact, see Spacing scale), then the quote in `quote` foam and a gold `mono-label` caption, both left-aligned: a `<figure>` holding a `<blockquote>` and a `<figcaption>` ("A swimmer’s truth"). Unlike panel-feature it has no pooled aqua glow at the bottom and its text is not centred.

### Tags and chips
- **tag**: `mono-tag` in mist on `--panel-2`, 1 px `--hairline`, pill, padding `--tag-pad-y` (0.3rem) 0.7rem; rows 0.4rem apart, tags 0.45rem apart, 1.2rem under the text above. Its border strengthens while its clickable card (`.card[data-modal]`) is hovered or focused; tags in a timeline role don't change on hover or focus, and take 38 % of the role's colour in their edge while the role is being read (`--on`, see Timeline). Pop-up tags are the `tag-raised` variant (`.tag.tag-raised`, set by `js/modals.js`, styled in `css/ui.css`): the same type, ground and top and bottom padding (`--tag-pad-y`), 12 px sides (`--space-12`), rows 0.55rem apart, and an `--aqua-line` border. Only the top and bottom padding is shared: the sides differ on purpose (see Spacing scale).
- **tag-gold**: gold text and a `--gold-soft` border on the usual tag ground, for athlete traits only.
- **chip-skill** (`.skill-item`): `caption` (Instrument Sans 13 px) in foam on `--panel`, 1 px `--hairline-strong`, pill, padding 0.45rem 0.95rem; rows and chips 8 px apart. No hover: it isn't clickable. Lightened at the owner's request on 30 December 2026: in mist on `--panel-2` with a `--hairline` edge the chips were too dark, sinking into the deep water this section sits in. Size and padding are unchanged.
- **skill-group-title**: `mono-eyebrow` in foam over a `--hairline-strong` rule (strengthened with the chips); an `<h3>` under "Technical arsenal" (weight 400 set, not the heading's bold).
- **Skill groups** (/experience, "Technical arsenal"): six groups, each `.skill-group.reveal`, sit straight in one `.grid-2.skills-grid` in row order: Blue-team operations, Standards & frameworks / Testing & AppSec, IT & identity / Programming & automation, Cloud & network. So one column (a phone), heading navigation and screen readers meet them in the order two columns show them row by row, and the GRC group comes second on a phone, not fourth after 36 chips (blue-team, testing and programming). The grid has no row gap (`row-gap: 0`; `align-items: start`, so each group is as tall as its chips): each group's own 2.2rem bottom margin keeps the pitch, so from 1280 px up every title sits where it did in the earlier two column stacks. From 681 to 1100 px a row is as tall as its taller group, so the shorter one has empty space under it: 46 px (900–1100 px) to 92 px (700–800 px). In one column every group is the same 2.2rem from the next (the two stacks used to meet across a 1.4rem grid gap), so the section is 22 px shorter on a phone. Each group fades in on its own (`.stagger-children`: 0–0.24 s).

### Section header
An optional eyebrow, then `heading-section` with its accent word, then an optional description in `body` mist (max 580 px). `.section-header` is max 720 px; `.center` centres all three and drops the eyebrow's rule. The header follows its content: it is centred only over content that is itself centred or narrowed (the home stats and closing call to action, /projects' single research card while it is narrowed to 800 px, /blog's centred topic cards); at 56.25em (900 px) and below the research card fills the column, so its header is left-aligned there (`.section-header.center:has(+ .card.max-800)`; an eyebrow would get its rule back); over a full-width grid of left-aligned cards, a timeline or a split layout it stays left, so the two education sections (home "Academic grounding", About "Academic background"), /experience's "Verified credentials" and /contact's "Open to *opportunities*" (above its row of cards and form) are all left-aligned. A page's first section title doesn't repeat its hero title: /experience opens with "From India to *New York*" (under "Professional *journey*"), /blog with "Latest *posts*" (under "Writing on *security*"); the home page keeps "Recent *writing*".
- **Eyebrow** (`.section-label`): `mono-eyebrow` in mist after a 30 px `--hairline-strong` rule. Used only where it adds information. Kept: home "Overview", "By the numbers", "Education & credentials", "Beyond the keyboard"; About "Profile", "Beyond cybersecurity"; Contact "Get in touch". Removed because they restated their heading: home "Experience", "Featured work", "Writing", "Contact"; About "Education"; Experience "Career", "Skills", "Certifications"; Projects "Research"; Blog "Latest posts", "Topics". /contact's "Availability" went with its section on 30 December 2026: what it held is the hero's list now, under that list's own heading.

### Hero
- **Home** (`.hero`, `min-height: 100vh`, padding 8rem gutter `--space-64`):
  - eyebrow (`.hero-label`, `mono-eyebrow` mist after a 42 px rule; 28 px at ≤30em): "Security Analyst & GRC"
  - h1 (`display-hero`): "Hemraj Patel" / "*secures* what matters."
  - `lead` subtitle
  - three buttons (see Buttons)
  - the meta line (`.hero-meta`, `mono-label` mist, bottom-left, `--space-40` up, wrapping): "Base: Lyndhurst, NJ", "Now: Junior Security Architect", "Status: Open to new roles". It takes no room in the flow, so the hero keeps room for it: wherever it shows, the hero is a column with a spacer above and below the content that share the free height (centring the content as before), and the lower one is never less than the meta line needs, two lines below 57em, one from 57em (it wraps up to about 896 px), plus a `--space-40` gap above it. A tall window changes nothing; on a short one (a landscape phone, a small laptop window) the content rises or the hero grows, so the meta line sits at least `--space-40` under the buttons and never over them or their taps.
  - the "Descend" hint (bottom-right, vertical, `mono-eyebrow` mist, a 44 px line that dives every 2.2 s)
  - At ≤43.75em (700 px) the meta line and the hint are hidden.
  - **Short windows**: the hero's content is sized by the window's width, so on a short laptop window its buttons would sit on the bottom edge. The title is also capped by the height (`--text-hero`'s 17vh, below about 706 px tall), and from 34em to 45em tall (544–720 px) wider than 700 px the hero's top padding becomes clamp(5.5rem, 14vh, 8rem) (still clear of the navbar, which ends at 58 px), the gap under the title `--space-24` and the gap under the sub-line clamp(`--space-32`, 6vh, `--space-48`). So at 1280–1920 px wide the name, the sub-line and the whole button row fit the first screen (the room left at each height is in `DESIGN-notes.md`). Shorter than 34em (a landscape phone) they can't fit, and the usual padding keeps the fold below the buttons rather than across them. Taller than 45em nothing changes. The meta-line spacer is untouched, so the meta line still never overprints the buttons (see Known gaps for its edge).
  - Entrance: the two title lines rise through a line mask (1 s, the second 0.12 s later, from 125 % down); the mask reaches 0.15em below each 1.02 line (a padding its negative margin gives back), so descenders (the j of "Hemraj", "journey") show in full at rest, on every page's title; the subtitle, buttons, meta line and hint fade up 18 px over 0.9 s at 0.5, 0.65, 0.9 and 1 s. All of it is held (`animation-play-state: paused`) until `html.surfaced`, so it plays as the loader lifts. So are fade-in blocks already in view behind the loader (see Motion › Reveal). That full entrance is the first page's, a one-off led in by the loader. **Later pages of a visit** (`html.dived`, set by the `<head>` script before first paint; also a first page opened straight into a shared `#link`'s pop-up) replay the entrance every time a page opens, so it is short: the same rise and fade-ups, each over 0.6 s (`--dur-rise-repeat`), from first paint, the second title line 0.06 s after the first, then the subtitle at 0.1 s, the buttons at 0.15 s, the meta line at 0.25 s and the hint at 0.3 s. The name line is 90 % up at about 0.18 s, the buttons 90 % shown at about 0.33 s and whole by 0.5 s (they were 90 % at about 0.91 s), the hint 90 % at about 0.48 s.
- **Inner pages** (`.hero.page-hero`): an eyebrow naming the page ("About", "Experience", "Portfolio", "Blog", "Contact", "Depth error · 404"), a `display-page` title in two authored lines with one accent ("The story behind / the *analyst*", "Professional / *journey*", "Selected / *projects*", "Writing on / *security*", "Let’s / *connect*", "You’ve drifted / *off the map*"; two lines on the narrowest phones too, see `display-page` in Typography › Hierarchy), and an optional short `lead` (one sentence; two on /contact, "Have a role in mind or a question about my work? Send me a message and I’ll get back to you.", and on the 404 page). Above 43.75em (700 px): only as tall as its text: padding clamp(8rem, 17vh, 11rem) top and clamp(`--space-40`, 5vh, `--space-56`) bottom, no margin under its last line, and the next section starts clamp(`--space-56`, 8vh, 5.5rem) down, so the first section begins on the first screen at 1440×900 and 1920×1080 (a role on /experience, the story on /about, the first project cards, the first post covers, the top of the Email card and of the form on /contact). In a shorter window (below about 750–800 px tall) the padding sits at its floors (the owner-approved values) and only the top of the first section reaches the first screen (what shows on each page is in `DESIGN-notes.md`). Whatever of it shows there fades in as the page opens (see Motion › Reveal); the Email card and the /blog covers start just below the fold (see Known gaps). The 404 hero (nothing after it) keeps `min-height: 62vh` there. Entrance: the title rises as on the home page, but the sub-line starts with it (no delay) and the 404's buttons 0.15 s later (the home page's gap): the first section shares the first screen and fades in at once, so starting with the title the first screen comes in as one. On later pages of a visit (`html.dived`) it is the home page's short entrance: 0.6 s, the second line 0.06 s after the first, the sub-line still with the title and the 404's buttons at 0.1 s. The title's second line is then 90 % up at about 0.24 s (it was about 0.42 s, behind first-section cards that are 90 % in at about 0.15 s), so the title lands with the first cards. Phones (≤43.75em): `min-height: 0`, padding 6.5rem top and `--space-24` bottom, and the next section starts `--space-32` down, so /experience shows a role on the first screen (on /contact the hero's list takes it: below); a hero with nothing after it (404) keeps `--space-64` below.
- **/contact's hero list** (`.hero.page-hero.hero-split`, added at the owner's request on 30 December 2026): on wide screens the hero has a second column beside the title, `.hero-aside`, that says what roles the owner is looking for. It is a quiet list in the water, not cards.
  - **Content**: the heading "What I’m looking for", an `<h2>` in the eyebrow's type (`mono-eyebrow`, mist; a label heading, see Typography › Principles), then two roles `--space-20` apart, "Security Analyst" and "GRC Analyst": each an `<h3>` in Fraunces 1.15rem at weight 500 (`--leading-title`) over one `body-sm` mist line.
  - **Wide screens**: a 1 px `--hairline` rule runs down the list's left side, `--space-32` from its text. The hero is a flex row that does not wrap above 56.25em: the title's column takes the room that is left, the list is at most 25rem (400 px) wide, the gap between them is clamp(`--space-40`, 7vw, 6rem), and the two columns end level (`align-items: flex-end`: the list's foot on the sub-line's). The list is the shorter of the two (274 px beside 321 px at 1440×900), so it adds no height to the hero.
  - **Up to 56.25em (900 px)**: the row wraps (`flex-wrap: wrap`, both columns at full width), so the list sits under the sub-line at full width, `--space-40` under the title's column, with the hairline above it instead (`--space-24` of padding over the heading). On a phone it then takes the first screen: at 390×844 the hero ends at 760 px and the Email card starts at 985 px.
  - **Entrance**: it is a `.reveal` block (`--d: 0.15s`), so it fades in as the first section's blocks do (see Motion › Reveal), not with the title.
  - It took the place of the section that used to end the page (a centred "Availability" eyebrow, the same heading and two centred cards in a `.max-800` grid) and of the lane divider above it. /projects' research card is the one `.max-800` left.

### Timeline
Every role is a glass card with a colour of its own, and the cards are joined by the trunk: a rope of light drawn in a strip to their left. On /experience an index of the roles stays beside them on wide screens. The layout is all in the page's markup and `style.css` (TIMELINE), so nothing moves when the script starts; `js/trunk.js` only draws the trunk, marks the role being read and brings an index entry's card to the reading line.

- **Structure**: `.trunk` wraps `.timeline`, the list of `.timeline-item` cards (home: the 3 most recent; /experience: all 6, where the wrapper is also `.trunk-indexed` and starts with the index). It is a grid: the strip (`--trunk-gut`: 2.125rem, 5.375rem from 61.3125em, 981 px, and 1.0625rem below 16em, a phone at a very large text size), then the cards, `--grid-gap` (1.4rem) apart and at most 860 px wide (on /experience from 61.3125em they take the width left beside the index). `.timeline` is itself a one-column grid, `grid-template-columns: minmax(0, 1fr)`, so a card can be narrower than its longest word and doesn't widen the page at a large text size.
- **Role card**: glass (the `--panel` fill and a 1 px `--hairline` edge), `--radius-md`, padding `--space-24` `--space-28` (`--space-20` all round up to 43.75em, 700 px; `--space-16` all round below 16em). In one column:
  - date (`mono-label`, mist), after the role's number (below)
  - title link (`title`)
  - org line (`body-sm` mist; each part after the employer kept whole, unless it is longer than the line: below 16em)
  - description (`body-sm` mist, max 640 px), tags and `card-more` (in the role's colour)

  The whole card is clickable (its title link, stretched over it) and opens the role's pop-up. It is not a `.card`: it has no pointer glow and doesn't lift.
- **Colour**: each card takes one of the six role colours as `--h`, by its place in the list (see Colors › Accents).
- **Dot** (`.timeline-item::before`): a 13 px circle with a 1.5 px ring in the role's colour, centred on the card's left edge and level with the date (`left: -7.5px`; `top`: the card's top padding plus 0.26rem, so below 16em it moves up with the padding). Its fill is solid, the water's top colour (`--bg-top`) at rest, because the trunk's braid ends under its centre; `trunk.js` reads the dot's place from these values.
- **Number**: "01", "02" … before the date (`.timeline-item > .timeline-date::before`, a CSS counter, `decimal-leading-zero`), in the role's colour, then a short 1 px `--hairline-strong` rule with `--space-12` on either side (0.4rem up to 22.5em, 360 px, wide), so "01" doesn't read as a day of the month. It is decoration (the list's order and the index carry it), so it has no spoken text where the browser lets a counter have one (`content: … / ''`). Only a role's own date gets the number, the rule and the flex row that holds them (`.timeline-item > .timeline-date`): credential and education cards use `.timeline-date` too, and keep a plain date. The row has `text-wrap: balance` and may wrap (`flex-wrap: wrap`): at a large text size a date that doesn't fit beside its number takes the next line, and below 16em it may break anywhere (`overflow-wrap: anywhere`) rather than run off the card. With the rule closed up on narrow phones, every date range is one line at 320, 330, 360 and 390 px wide (measured at the default text size).
- **Being read** (`--on`): `trunk.js` gives `.is-active` to one card, the last whose top has reached the reading line, 42 % of the way down the window (it counts from 40 px before the line; until the first card gets there, it is the first card). On that card `--on` fades from 0 to 1 (`--dur-shift`, `--ease-soft`; it inherits, so the whole card fades as one): the fill takes 8 % of the role's colour and the edge 58 %, the title turns the colour, the tags' edges take 38 %, and the dot fills with it inside a 4 px ring of it at 20 % and a 14 px glow at 70 %.
- **Hover and keyboard focus** (`--hov`, `--dur-hover`): the card's edge takes about 46 % of the role's colour (0.8 × 58 %), the dot fills with the colour and "View details →" nudges; the role's braid in the trunk brightens too, under a pointer and while focus is in the card (`trunk.js`: `pointerenter`, `focusin`). Keyboard focus adds the usual ring around the card. Hover sits inside `(hover: hover)`, with no pointer-precision check; focus is `:has(.card-link:focus-visible)`. `--hov` doesn't inherit, so the same rules set it on the dot (the card's `::before`) as well as on the card, and the dot has a `--hov` transition of its own; measured, the dot fills with the role's colour on hover and on focus.
- **Press**: `scale: 0.985` (`--dur-press`, inside `(hover: hover)`, as the other clickable cards) from `transform-origin: 0 2.15rem`, the dot: the card shrinks towards its dot, so the dot stays on the trunk's line.
- **Index of roles** (/experience only; `<nav class="trunk-index" aria-label="Roles">`, first in `.trunk.trunk-indexed`, before the cards): a "Roles" label (`mono-label`, mist; `aria-hidden`, since the nav's name says it) over an ordered list with one link per card, in the cards' order. An entry is the role's title (Instrument Sans 0.95rem at weight 500, line-height 1.3, foam) with its employer under it (`.trunk-index-org`: 13 px, mist), after the role's number in its colour (JetBrains Mono 13 px; the list's own counter, with no spoken text, as on the cards). Padding `--space-8` `--space-12`, `--radius-sm`, entries `--space-4` apart. It repeats the cards' titles and employers and adds no wording of its own; `tools/check.mjs` (its check 5b) fails when the entries and the cards differ in count, order, id, title or employer, when a card has no `id`, and when a page's timeline is `.trunk-indexed` but has no `<nav class="trunk-index">` it can read. It counts every role card of the page, with or without an `id`, and reads tags by attribute name, so the order a tag's attributes are written in doesn't matter.
  - **Where**: hidden below 61.3125em (981 px). From there it is a 15.625rem (250 px) column left of the strip, `position: sticky; top: 6.4rem`, so it stays in view while the cards scroll. In a window up to 37.5em (600 px) tall it tightens to keep all its entries in view: `top: 4.6rem`, `--space-4` above and below each entry, no employer lines. On a touch screen (`(pointer: coarse)`) an entry is at least 44 px tall (`min-height: 44px`, its lines centred), in the short-window layout too.
  - **The role being read**: its entry carries `aria-current="true"` (set by `trunk.js` together with `.is-active`) and, through `--on`, takes the role's colour for its text, an 11 % fill of it and a 2 px bar of it down its left edge. Under a pointer the bar shows at 60 %.
  - **A click**: each entry is a plain link to its card's `id` (`href="#role-…"`), so it works without scripts, and a click with Ctrl, Cmd, Shift or Alt, or the middle button, follows the link as usual. With the script, a plain click scrolls the card to the reading line instead (its top 24 px above the line, which makes it the role being read), smoothly (the page's `scroll-behavior`; at once under reduced motion), without changing the address or adding a history entry, and moves keyboard focus to the card's title link (`focus({ preventScroll: true })`), as a plain #link would, so Tab carries on from the card, not from the index.
  - **A `#role-…` address** (a shared link, an entry opened in a new tab, or an entry clicked while `trunk.js` isn't running) lands its card on the reading line, where an index entry brings it: `.timeline-item:target { scroll-margin-top: max(0px, 42vh - 5rem - var(--space-24)); }` (the 5rem is the page's `scroll-padding-top`), so the role the address names is the one marked as being read (checked at 1440×900, 1920×1080 and 390×844).
  - **Size**: 250 px wide and 53 to 72 px tall (the title or the employer may take two lines); tightened in a short window, 28 px, or 48 px with a two-line title; on a touch screen at least 44 px in both.
- **The trunk** (`js/trunk.js`, loaded on the home page and /experience after the shared scripts) is decoration. For each `.trunk` the script adds a canvas (`.trunk-canvas`, `aria-hidden="true"`, no pointer events, no z-index: it lies under the cards and the index, which follow it in the page) over the strip (and 14 px to its left, 16 px to its right), a window's height at a time, moved with the scroll, at the screen's pixel density up to 2×. It fades in once the first picture is drawn (`.trunk-live`: `--dur-reveal`, `--ease-soft`). Everything is measured from the page (the strip, each card's top and height, the dot's place, each role's colour as the browser resolves `--h`), and measured again on resize, on font load, when the wrapper or a card changes size (a `ResizeObserver`; in a browser without one the script still runs, and measures on window resize and font load only) and when the screen's pixel ratio changes with no resize (the window moved to another monitor: the next frame measures again, so the picture is back at full resolution). Giving the canvas a new size clears it, so after a resize that does, a picture is drawn at once (with a zero time step, which moves nothing) and no frame shows the strip blank.
  - **The rope**: three strands of light twisting round one centre line, from 20 px above the first knot down to the last knot. The twist reaches 4.5 px to either side in the narrow strip and 8.5 px in the wide one, and closes to nothing at each knot. It turns slowly, once in 63 s at rest (0.1 rad/s, plus 0.001 rad for each pixel scrolled): it was four times faster at first, and since the twist and the swing have nearly the same wavelength, the turning hid the swing. Below a knot the rope is that role's colour, blending into the next role's over the 80 px before its knot; it is brighter near the reading line and on its way into the card being read.
  - **Knots and braids**: at each card the three strands meet in a knot on the rope, 30 px above the dot's height (50 px in the wide strip), and a thinner braid of the same three strands curves from the knot to the centre of the card's dot. Each strand passes exactly through the knot and into the dot's centre at every moment, however the rope moves. A card's braid fades in with its card (the scroll reveal) and brightens while the role is being read, while its card is under the pointer or has focus inside it, or while its index entry is under the pointer or focused.
  - **Packets**: packets of light run down the strands along the whole rope, each a foam head with a 75 px tail in the colour of the rope it is on, at 165 to 205 px a second. There are two streams. One starts at the top, about 2.6 a second, and runs past every role: at each knot 16 % of it turns off along the braid into that card's dot (35 % at the role being read), and the last card takes what is left. The other, about 3.6 a second (more where the rope above the role is short, as at the first one), starts up to 400 px above the role being read and all of it ends in that role's dot, so two thirds to seven eighths of the packets that reach a card reach that one. About three are on their way to it at the first role and seven to nine at the others; a role that has just taken over fills up within a second. About 11 to 18 are in view at a time. The ones for the role being read are the brightest (the others at 80 %, and 85 % of the size); a packet on a strand at the back is dimmer, down to 55 %. A packet fades in over its first 30 px, and its tail follows its head into the dot. At a card that hasn't faded in yet it runs into the knot and ends there. After a resize each packet keeps its place between the same two knots. The rope is already full of them when it first shows. The foam is the page's `--foam`, which the script reads when it measures and as each role takes over (not every frame). As a role takes over, its dot pulses once (to 1.35× and back): a Web Animation whose time and curve the script reads from the stylesheet, `--dur-shift` (0.4 s) and `--ease-out`.
  - **How it moves**: the centre line is a simulated string under tension. A slow current swings it all the time, about 12 px from side to side in the wide strip and 8 px in the narrow one (4 px where that is 17 px wide, below 16em), so it moves three to five times faster than the twist does and is what the eye follows; scrolling sends a wave along it from the reading line, and a mouse or pen pointer that crosses it plucks it (a finger doesn't). It moves at most 15 px to either side in the wide strip and 8 px in the narrow one (5 px where that is 17 px wide). The motion is timed in seconds, not in frames (see Motion), and a picture is drawn 60 to 100 times a second. The pointer's handler reads no layout: it takes the wrapper's place as the last frame read it.
  - **When it rests**: the loop runs only while the timeline is on screen or within 200 px of it, and stops while a pop-up (`body.modal-open`) or the phone's full-screen menu (`.nav-links.open`) is open over it.
  - **Reduced motion and Still water**: the rope hangs straight, with its strands, knots and braids in place, and nothing animates: no packets, no pulse, no loop. One picture is drawn per scroll frame or resize (and when a hover or focus changes or a card fades in), so the rope still follows the page and the role being read is still marked. Under Still water the cards still fade in on scroll, so a braid waits for its card there too, as it does with motion on (under reduced motion the cards show at once). After a resize the still picture is measured and drawn once more two frames later: under reduced motion the page's own layout lands a frame late (every transition there lasts 0.01 ms, not 0). Both are followed live (`hp:still`, and the reduced-motion query's change); until `core.js` shares the setting (`HP.reducedMotion`, once the page has loaded), `trunk.js` reads the reduced-motion query itself.
  - **Increase Contrast and Reduce Transparency**: the trunk is still drawn and still moves under both, on purpose. The ocean is hidden there because it moves behind text; the trunk has a strip of its own beside the cards and is behind no text. Only reduced motion and Still water still it.
  - **For tests**: `wrapper.trunkGeo()` returns the joins, the rope and the packets as last drawn, in the wrapper's coordinates: `{ joins, rope, top, active, packets }`, where `packets` lists each packet's strand, place, start, speed, card it is meant for, card it has turned into and way along that braid (`{ s, y, from, v, to, i, q }`), `joins` holds, per card, `{ knot: [x, y], strandsAtKnot: [x, x, x], braidStart: [[x, y] × 3], braidEnd: [[x, y] × 3], dot: [x, y] }`, `rope` the centre line's sideways offset in px at each node (6 px apart), `top` the wrapper's top in the page and `active` the index of the role being read.
- **Reduce Transparency**: the role cards turn nearly solid with the other panels (the water's top colour at 94 %; measured, the role cards are 94 % solid, the same as the other cards), and the card being read keeps its 8 % tint. The rule is in TIMELINE, after the card's base rule, not in GLASS with the other panels': a media query adds no weight, so ahead of the base rule it would lose to it.
- **Forced colours**: the tints, the dot's halo and the index entry's bar are backgrounds and shadows, which forced colours drop. So the role being read gets a 2 px Highlight outline (`outline-offset: -1px`) and a Highlight dot, the other dots are Canvas with a CanvasText edge, and its index entry is underlined (2 px, 4 px under the text).
- **Without scripts** (`html` without `.js`): the cards show with a plain 1 px rail down their left edge, through the dots (`--aqua-deep` fading to `--hairline-strong`, from `--space-32` below the top of the list to `--space-32` above its foot); no role is marked as being read, and the index's entries jump to their cards. With scripts on but `trunk.js` or `core.js` blocked or broken, so that the trunk never starts (the wrapper never gets `.trunk-live`), the same rail shows after 3 s (`failsafe-show`, as the other fail-safes; checked with the script blocked); the cards, their pop-ups and the index's links work as before.
- **Without `color-mix()`**: the fallback block at the end of `style.css` gives the plain colours (see Motion › Rules). The card keeps its edge: its border is declared as `border: 1px solid var(--hairline)` and then `border-color` with the role's mix, so only the second declaration is dropped. In the fallback block the `:has()` rules (a focused card) stand apart from the `.is-active` rules, because a browser without `:has()` drops a whole rule that names it: such a browser still marks the role being read.

### Stats ("By the numbers")
A hairline grid of six tiles (padding 2.6rem `--space-32`; sides `--space-16` below 16em). Each tile has a number (`display-stat`, foam) and a label (`mono-label`, mist, uppercase). No hover. The numbers ship as their final values in the HTML (`data-target` + `data-suffix` must match the text; `tools/check.mjs` fails otherwise). When motion is allowed, a counter drops to 0 as it enters view and counts up over 1 s with a quartic ease-out once 40 % of it shows (the true figures read at 0.64–0.81 s); screen readers get the final value from a visually hidden copy while it counts. They count once per visit: the first count sets `sessionStorage 'hp-counted'` (as the loader's `hp-dived` and the tip's `hp-toast` mark theirs), and a later page load in the visit shows the figures as the HTML gives them, never dropping to 0. `core.js` reads the key once as the page loads, so on a phone, where the rows reach 40 % at different moments, the first row's count doesn't stop the others on the first view. With storage blocked they count every time. Fraunces has no tabular figures (`tabular-nums` does nothing in it), so while it counts each character sits centred in a cell (`.stat-cell`) as wide as the final value's character in that place, measured on the final text (kerning included, in em, and again once the web font is in): the digits stay put, the "+" or "%" moves only when the number gains a digit, and the last frame ends where the plain final text then takes over. Under reduced motion they never move.

### Marquee (home)
A `--panel-2` strip between hairlines under the hero, `aria-hidden`. Items in `mono-eyebrow` mist, each followed by an `--aqua-deep` "◦" and a `--space-48` (3rem) trailing space (not a flex gap, so the duplicated halves are exactly equal and the loop has no seam). The track holds its items twice, written so in `index.html` (so the two halves are equal with or without scripts; keep them the same), and slides by half its width over 45 s, linear, once `core.js` has wired the Still water button that stops it (`html.nav-ready`). Without scripts, or with `core.js` blocked or broken, nothing but a hover could stop it, so the strip stands still. It pauses on hover and under Still water. The hover pause is the one component hover rule outside `@media (hover: hover)` (the scrollbar thumb's aside), so on a touch screen a tap leaves a sticky `:hover` and the strip stays paused until the visitor taps elsewhere (see Known gaps).

### Pop-up (detail modal)
- **Backdrop**: padding `--space-24`, z 9000. The backdrop itself never fades: it turns visible at once on open and hidden once its contents have faded out. The scrim (`--scrim` + 8 px blur) is its own `::before` layer, which fades in and out (`--dur-mid`, `--ease-soft`), and the panel fades on its own, so it is never dimmed twice. Clicking it closes the pop-up, except the click that is the tail of the one that opened it: the second click of a double-click or double tap (`e.detail > 1`), or any click in the first 0.4 s, lands on the scrim wherever the growing panel or rising sheet isn't (yet), so it is ignored, and its `mousedown` doesn't take focus off the panel. The thank-you box's scrim does the same. Closed, it is `visibility: hidden; pointer-events: none`, and so are the close and share buttons (they take pointer events only inside `.modal-backdrop.open`), so nothing swallows taps while it fades. On open, visibility switches instantly (`visibility 0s`), so focus can land.
- **Panel**: `--surface-raised` + `--surface-solid`, 1 px `--aqua-line`, `--radius-lg`, width min(760 px, 100 %), max-height min(84vh, 900 px), `--shadow-modal`. The panel itself scrolls (`overflow-y: auto`, `overscroll-behavior: contain`, 8 px `--aqua-line` scrollbar) and takes focus on open (`tabindex="-1"`, no outline), so arrow keys and Page Down scroll it. Opened from a card (or the "Read the full journey →" link) wider than 600 px (`.from-card`), it grows out of that card from 0.4 scale, its `transform-origin` set on the card's centre (kept on screen) by `modals.js` (`--dur-shift`, `--ease-out-cubic`), and shrinks back into it on close (`--dur-fast`, `--ease-soft`). Opening, its fade answers at once (`--dur-fast`, `--ease-out`: about half there within 40 ms), so the grow or the rise is seen from its start; closing, it fades more softly (`--ease-soft`: `--dur-fast` into its card, `--dur-mid` otherwise), so it doesn't vanish before it has moved. Reopened while it still shrinks or fades out (within those 0.25 s), it turns round from where it is on screen, as a close in mid-grow does: from the same card the running transition reverses; from another card (or by Forward, with no card) `modals.js` carries its current scale, place and opacity over to the new origin and it grows from there. Without a card (a shared link, Back/Forward) it enters from 22 px down at 0.97 scale (`--dur-base`, `--ease-out-cubic`). Phones keep the bottom sheet (below); reduced motion opens and closes it at once.
- **Sticky bar** (`.modal-bar`): the share and close buttons (44 px) sit in a sticky strip at the top of the panel, inset `--space-18` (`--space-12` on phones), taking no room in the flow; once the panel has scrolled (`.is-scrolled`) a `--surface-solid` backing fades in behind them so text slides under a clean strip.
- **Content** (padding `--popup-pad` (2.6rem) on the top and sides, `--space-36` at the bottom; `--popup-pad` is kept off the scale):
  1. kicker (`mono-label`, **mist**; gold in the athletics pop-up), balanced over two lines when long. Beside the share and close buttons it keeps 104 px clear of them (100 px on phones), in px as the buttons are, so a large text size can't squeeze it into a column that breaks its words; once the buttons end above its letters (from about 145 % text, 165 % on phones) it starts below them and takes the whole line (a `clamp()` on how far the buttons overlap its first line's capitals).
  2. title (`heading-popup`, foam, an `<h2>`: while the pop-up is open the page behind is inert, so it is all a screen reader can reach, and its outline starts at the top, h2 then h3)
  3. sub (`body-sm`, mist; each part between its separators stays whole on a line, see Typography › Principles)
  4. links (`popup-link`), in the 10 pop-ups that have one (the code, a credential, a report, the slides or the paper): right under the sub, `--popup-gap` above (the sub's margin) and below, so with the title and sub they make the pop-up's header and the visitor's next step is on the first view (the pill's top 171 px down a 756 px panel at 1440×900, 208 px in the paper post; 152–226 px down the phone sheet), not after the whole write-up (it was 719–2896 px down). A screen reader reaches it after the title and sub, before the write-up, as a header's action. Pop-ups without links hide the row (`display: none`), so they look as before.
  5. cover (`--radius-sm`, `--aqua-line`)
  6. body (`body` at line-height 1.7, mist): `<h3>` section heads in `mono-label` **foam** (gold in the athletics pop-up), `strong` in foam, aqua list markers, figures with captions, and links as `.link-underline` (the "Hello there!" post's email address, a mailto link as everywhere else on the site)
  - A word longer than its whole line breaks anywhere in the content (`overflow-wrap: anywhere` on `.modal-content`: an email address, "governance/risk/compliance", a credential ID at 175–200 % text on a phone), so the panel never scrolls sideways; at the default size nothing comes near its line.
  7. tags (above them a 1 px `--aqua-line` rule), last
- **Behaviour** (`js/modals.js`):
  - On open, everything outside the backdrop becomes `inert` (`HP.inertOutside`), `body.modal-open` locks the page scroll (keeping the scrollbar's room, as the phone menu does, so the page behind doesn't shift sideways) and pauses the ocean and the timeline's trunk, and focus moves to the panel.
  - On close, the page is un-inerted first, then focus returns to the card link (or the "Read the full journey →" link) that opened it. If the Back step that closes it lands on an address with a `#fragment` of its own (one typed or arriving from elsewhere), the browser moves focus to that target and starts scrolling there; `modals.js` puts focus back on the opener once the step has landed (`hashchange`) and keeps the page where it was for half a second, unless the visitor scrolls, taps or types.
  - Escape, ✕ and the backdrop close it.
  - Each pop-up has a `#slug`. Opening pushes a history entry and Back closes it; Forward reopens it. A shared link (`/projects#llm-packageguard`) skips the loader, scrolls its card to the centre behind the pop-up and opens straight into it, with focus inside.
  - The document title becomes "‹title› | Hemraj Patel" ("IT Analyst at Luvansh | Hemraj Patel"), as the pages' own titles are written. A shared link's share sheet takes the same title.
  - Share: on touch devices with a share sheet it opens the sheet, and the button is named and drawn for that ("Share a link to this pop-up", title "Share link", and the share sheet's own glyph, a box with an arrow out of its top, `.is-native`); elsewhere it is "Copy a link to this pop-up" ("Copy link") with the chain-link icon, and copies the link, shows a check in place of the link icon (`.is-copied`; all three icons are in the button all along) and shows "Link copied" (an aqua `mono-label` pill beside the button, not clickable; up to 43.75em (700 px) wide, where a long kicker runs on under that spot, centred in the water just above the panel instead) for 1.8 s, and a visually hidden live region announces it. The pill slides in on `--ease-out`, so it answers the click at once (half there within about 35 ms), and out on `--ease-soft` (`--dur-nudge` both ways). Above the panel it is placed against the screen only while the panel has no transform, so up to 700 px it goes at once, without its fade, when the pop-up closes or a swipe starts moving the sheet (the panel would otherwise carry it down onto the kicker as it faded). If the clipboard is unavailable, a prompt shows the link.
- **Phone (≤37.5em, 600 px)**: a flush bottom sheet. The backdrop has `--space-14` top padding and aligns to the bottom. The content is padded `--space-32` 1.4rem `--popup-gap` (plus the safe area at the bottom). The panel is 100 % wide, max-height 88dvh, with 18 px top corners, square bottom corners and no bottom border; it rises 48 px into place; its bottom padding includes `env(safe-area-inset-bottom)`. "Link copied" shows centred just above the sheet.
  - **Grab handle** (`.modal-grab`, `aria-hidden`): a 36 × 5 px pill in `--mist` at 0.4 opacity (`CanvasText` in forced colours), centred 6 px from the top of the sticky bar, so it stays in view while the content scrolls. Phone sheet only; never on wider screens or the thank-you box.
  - **Swipe down to close** (`js/modals.js`, touch events):
    - **Where a drag starts**: on the handle or anywhere in the sticky bar's strip (the buttons included), or anywhere in the content while it is scrolled to its top or has nothing to scroll. The sheet follows the finger 1:1 after an 8 px slop that only decides the direction. Content that is scrolled scrolls as before; a sideways start, or an upward one in scrollable content, is left to the browser.
    - **Hand-over from a scroll**: a scroll that brings the content back to its top hands over in the same touch, as an iOS sheet does: if the finger goes on down, the sheet follows it from that point (not after a sideways start). Where the browser's own scroll already owns the touch (Chrome, once the content has scrolled: its moves can no longer be cancelled), the sheet takes only the travel the content can't, the finger's travel less what the content has scrolled since: pushed back up, the content scrolls under the finger while the sheet stays where it is (never above its rest, so no rubber-band there), and nothing moves twice as far as the finger.
    - **Above its rest** it rubber-bands (Apple's curve, constant 0.55, at most 64 px), with a band of its own bottom colour under it so no gap opens.
    - **The scrim follows it**: while it moves, the scrim's dim and blur thin together (`--sheet-dim`, 1 at rest to 0 a sheet's height down; `blur(8px × --sheet-dim)`), so the page behind is sharp by the time the sheet has gone. (Without `color-mix()` both stay full.)
    - **Release**: it closes if it is more than 25 % of its height down or was flicked down faster than 0.5 px/ms (the finger's speed over its last 100 ms). Not by a flick after a hand-over from a scroll, which closes by the distance only: a quick swipe that scrolls back to the top and runs on a little is still fast as it lifts, and that is reading, not a flick. Nor if the finger is on its way back up as it lifts: faster than 0.05 px/ms over its last 50 ms (a short window, so a quick push back just before letting go isn't outweighed by the drag down before it, and still a few samples, so a jitter at lift-off isn't), or, after a hand-over the browser's scroll kept, more than 8 px above its lowest point. A visitor who pushes the sheet back up has changed their mind, so the direction decides, not only the place.
    - **Closing**, it carries on from where the finger left it at the finger's speed, gathering speed (0.018 px/ms²) until it is out of sight, and then closes exactly as ✕ does (history step, inert lifted, focus back on the card link).
    - **Otherwise it springs back** (response 0.3 s, damping 1, or 0.8 after a release faster than 0.3 px/ms), at the finger's speed (pushed back up, its speed over that last 50 ms).
    - **Interruptible**: a finger can catch it again mid-spring or mid-exit, where it is, and so while it still rises in as it opens: it goes on from where it is on screen, and its fade-in carries on (while the script moves the sheet only its transform transition is off). The click a drag's touch would make is swallowed.
    - **Never stuck**: a touch whose end the sheet never hears (its target left the page mid-drag) can't leave it stuck: the next touch drops it and, if it was dragging, takes the sheet over where it was left; a new touch that reuses the old one's id (Android) starts afresh too.
    - **The other ways out**: ✕, Escape, the backdrop and Back still close it; keyboard and screen-reader behaviour is unchanged. Closed one of those ways while held or moving, it never turns back up the screen: from no lower than the closed state (48 px down) its own transition takes it there, as ✕'s close does; further down it carries on down and out from where it is (at its speed, if it was going down) while it and the scrim fade.
- Do not rebuild it on `<dialog>.showModal()`: the top layer would sit above the bubble cursor.

### Thank-you box (contact)
After a successful send: the same backdrop and panel, but compact (`.is-compact`: max-width 440 px, centred on every screen size, no sticky bar, the close button absolutely in the corner). It rises in like the pop-up (22 px and 0.97 scale to rest): `contact-form.js` lets the browser style the new box closed before it opens it, or it would appear at once the first time. A 64 px aqua ring and check (`currentColor`), the title "Message sent" (`heading-popup`, an `<h2>`, as the pop-up's) and a `body-sm` mist line. The check lands 0.12 s after the box starts to rise: it grows from half size and fades in (`--dur-base`, `--ease-out`, its own `thanks-check-in` keyframes) and settles as the box does, so the one success moment on the site arrives in two beats, box then check, with no bounce; the ring is static. Keyed to `.open`, it plays again each time the box opens. `role="dialog"`, `aria-modal`, page inert behind it, focus moves in; Escape, ✕ or the backdrop close it, focus returns to the Send button and the form note then reads "Message Sent. Thank You." (the owner's capitals, asked for on 30 December 2026: an exception to the sentence-case rule; the box's own title is still "Message sent"). It opens with a history entry of its own at the same address (`{ thanks: 1 }`), so Back (Android's Back button, a swipe back) closes it as it closes a pop-up and stays on /contact, and Forward opens it again; closed with ✕, Escape or the backdrop, it steps off that entry itself (`history.back()`).

### First-visit tip (toast)
- **When it shows**: home page only, once per visit (`sessionStorage 'hp-toast'`), after the visitor scrolls past 60 % of the hero (so it never covers the hero's buttons; at a large text size, where the hero is taller and its buttons sit lower than that, it also waits until they are clear of the spot it takes, measured on a hidden copy of the tip) and the scrolling has come to rest (`scrollend`, or 150 ms without a scroll event), so one long jump (a Tab to a role far down, End) can't flash it past; and not over an open pop-up. Never under reduced motion, Increase Contrast, Reduce Transparency or Still water: it is about the moving ocean, and with the first three the ocean isn't drawn at all, so there would be no fish to click. All four are checked again when the scrolling comes to rest, so one switched on since the page loaded counts too.
- **When it goes**: on ✕ or Escape (unless focus is in a field or a pop-up or the phone menu is open: that Escape is theirs, and one Escape never closes both), after one more screen of scrolling down, on scrolling back up into the top half of the hero (where its buttons are), or when Still water, reduced motion, Increase Contrast or Reduce Transparency is turned on. There is no timer and no countdown bar. While the phone menu is open it is hidden (`html.menu-open`) and comes back after.
- **Position and size**: fixed bottom-right at `--space-22`, z 950, max-width 21.875rem (350 px at the default size; it grows with the text, so its lines wrap as they do at 100 %); at ≤37.5em it spans the width with `--space-16` margins. It stays a corner note at any text size: it is at most the screen's height less 6rem, so it never climbs into the navbar (on a screen too short for that, a landscape phone at a large text size, its text scrolls inside it), and below 18em (a phone at about 125–145 % text and up) its decorative icon goes, giving the text its 40 px.
- **Focus stays clear of it**: while it shows, `toast.js` sets `--tip-room` on `<html>` (its height plus its offset from the bottom, measured again on resize) and adds `html.tip-open`, which turns that into `scroll-padding-bottom` (plus `--space-16`), so a Tab to a role or button that would land under the tip scrolls it up above the tip, as `scroll-padding-top` does for the navbar. If the focused control (for a card's link, its card) already sits where the tip lands when it appears, it is scrolled up above it once. Both go when the tip does.
- **Surface**: Float level (see Elevation), `--radius-md`, padding `--space-18` 44 px `--space-18` `--space-18` (the right side is the 44 px ✕'s room, in px as the ✕ is). It slides up 16 px and fades in over 0.5 s.
- **Content**: a 40 px icon disc (`--aqua-glow` fill, `--aqua-line-strong` ring, a fish drawn in `currentColor` aqua with a foam eye); the title "Scroll to dive" (`tip-title`, foam); the `caption` text "Click near a fish to scatter the school. New creatures live deeper down." ("Tap near a fish …" on touch); a 44 × 44 ✕ in the corner (a 14 px icon at the default text size, growing with it up to 21 px, as the pop-up's icons do; mist, aqua on hover).
- **Semantics**: an `<aside aria-label="Tip">`, placed right after `<main>` (so in the Tab and reading order it comes after the page's content and before the footer), whose text sits in a `role="status"` region, filled after it is on the page so it is announced.
- **Focus**: if its ✕ has focus as it goes (Enter on it, Escape, scrolling on), focus returns to the element focused before it, without scrolling, or to `<main>` (focusable only until focus leaves it, as after the skip link), never to `<body>`, which would send the next Tab, and a screen reader, back to the top.

### Navigation
- **Desktop**:
  - Fixed and transparent at the top. Past 30 px of scroll (`.scrolled`) it becomes solid `--bg-top` with a bottom `--hairline`, and its padding slims from `--space-18` to `--bar-y-slim` (0.8rem), over 0.4 s (`--dur-shift`, `--ease-soft`). Only opacity and translate move: the solid ground and its edge are a `::before` layer behind the contents that fades in (it has no colour transition, so it follows the water colour exactly), and with scripts the bar's box always has the `--bar-y-slim` padding while its contents sit 5 px lower at the top (`--space-18` minus `--bar-y-slim`, 5.2 px, rounded to a whole pixel so the current page's 1 px underline stays on one pixel row; see Spacing scale › Compensations) and glide up (`translate`; not the phone menu, which is the full-screen overlay). Without scripts the bar never turns solid and keeps its `--space-18` padding, so it isn't fixed either: it sits at the top of the page (`position: absolute`, so it still takes no room and nothing under it moves) and scrolls away with it, rather than printing its wordmark and links over the text on a clear ground. So too when `core.js` hasn't wired the nav 3 s in (`html.nav-late`, see Phone). The links sit 2.2rem apart (`--space-32` from 901 to 936 px wide, see Order below).
  - **Targets**: for a mouse as for a finger, the wordmark and each link (28–32 px tall lines, "Blog" 32 px wide) are hit through an invisible band (`::before`, so nothing moves) as tall as the slim bar (3.6rem, 58 px: `--bar-y-slim` twice around a 2rem row) that reaches halfway into the gap on each side (1rem). So Blog's target grows from 32 × 28 to 64 × 58, and the dead strips between links shrink from 35 px to 3 px. From 901 to 936 px, where the links sit `--space-32` apart, neighbouring bands meet exactly; wider (2.2rem) 3 px is left between them, and the wordmark's band stays at least 2.6 px clear of Home's (at 901 px). A link's colour, underline wipe and the bubble's hover state start anywhere in its band, up to 16 px beside the word. At the top of a page the contents sit 5 px lower, so the bands reach 5 px below the clear bar (to 63 px), where nothing is interactive. Under a mouse (`(pointer: fine)`) the Resume pill has no band: its drawn border is its edge, so its hover fill never lights up outside it (104 × 32; Contact's band stops 16–19 px before it, Still water's box starts 22 px after it). On a touch screen this wide (`(pointer: coarse)`: a tablet in landscape, a touch laptop) it gets the band too (136 × 58, stopping 6 px before Still water's box), so every target in the bar is at least 44 × 44 there.
  - Wordmark (`wordmark`, foam; aqua on hover) on the left. Links in `nav-link`, mist → foam on hover, with a 1 px aqua underline that wipes in from the left and shrinks back to it as the pointer leaves: one `transform-origin` both ways, so a hover that ends (or starts again) part-way reverses from where the bar is rather than jumping to the link's other end.
  - **Current page**: foam text with the aqua underline shown in full (`class="active" aria-current="page"`, written by `tools/sync-partials.mjs`). In forced colours it is a 2 px text underline.
  - Order: wordmark, Home, About, Experience, Projects, Blog, Contact, the Resume pill ("Resume ↗": opens the PDF in a new tab; it fits beside the other links down to 901 px), the Still water toggle. Home is shown at every width. Just above the phone layout, from 901 to 936 px wide (56.3125em–58.5em), the links sit `--space-32` apart instead of 2.2rem: at 901 px the 2.2rem gaps left the wordmark 15 px before Home, so "HEMRAJ Home" read as one cluster, and with the closer links it keeps about 35 px, more than the links' 32. From about 924 px (936 px beside a 17 px classic scrollbar) 2.2rem fits with the wordmark further away than that.
  - Keep the bottom border: it is the bar's only edge against the water.
- **Phone and tablet (≤56.25em, 900 px)**:
  - Visible bar: wordmark, Still water toggle, menu button (a 44 × 44 hit area around the 24 px icon, with negative margins so the bar's height and the icon's position don't change; foam, aqua on hover; hamburger ↔ ✕; `aria-expanded`, `aria-controls="nav-links"`). The wordmark's line is 32 px tall, so its tap target is a 44 px band centred on it (a `::before`, `height: max(100%, 44px)`), which moves nothing; so is each menu link's, at least (its underline stays where it was; see Open menu). Not in the no-script row of links, where the rows sit closer.
  - Open menu: a full-screen overlay in the water gradient, links in Fraunces 400 at 1.4rem, `--space-32` apart, centred while they fit. Taller than 32em, each link's band is its line plus the gap to the next row (`calc(1lh + var(--space-32))`: 1.65 × 1.4rem + 2rem, 69 px), so the rows meet with no dead strip (there were 24 px between every two rows), as on a short screen; each stays as wide as its word ("Blog" 51 px, the Resume pill 165 px), so the blank water beside the list, and around Still water and the ✕ on a small phone, stays inert. (Without `lh` the band stays 44 px.) On a short screen (≤32em tall) they tighten to 1.15rem in 44 px rows with no gap between them (each row a link's whole 44 px target, so the targets meet without overlapping and leave no dead strip; the 7 rows take 308 px), and the list scrolls inside itself if they still don't fit. It answers the tap at once, fading in over 0.25 s on `--ease-out` (`--dur-fast`), and fades out more softly over 0.4 s (`--dur-shift`, `--ease-soft`).
  - One `setMenu(open)` controls it: `.open`, `aria-expanded`, body scroll lock (the page keeps its scrollbar's room, `scrollbar-gutter: stable` on `html`, so where scrollbars take room, as on a desktop window this narrow, the ✕ appears exactly where the hamburger was and nothing in the bar moves), `html.menu-open`, and everything except the menu, its button and the Still water toggle `inert`. Focus moves to the first link; Escape closes it and returns focus to the button; a link click closes it; widening or rotating past the breakpoint always closes it and releases the scroll lock. Closed, it is `pointer-events: none`.
  - **Back closes it**, as it closes a pop-up, and stays on the page: opening it adds a history entry at the same address (`{ menu: 1 }`), so Back (Android's Back button, a swipe back) steps off it, the menu closes and focus returns to the button; Forward opens it again. Closed any other way (✕, Escape, widening, the Resume link, which opens a tab), it steps off that entry itself (`history.back()`). A link to another page steps off it first and goes once it has, so the entry never stays in the history: Back from that page returns here with the menu closed (and the page still in the back/forward cache).
  - A pop-up that opens while the menu is open (Forward, an edited address) closes the menu first (`HP.closeMenu`, called by `modals.js`), so the pop-up is never left inside the menu's inert page.
  - Without JavaScript the menu button is hidden and the links show as a wrapping row under the wordmark, in `nav-link` type as on desktop (the Resume pill too). The bar then sits in the page flow and scrolls away (fixed, it would cover the text on a clear ground, since its solid scrolled look needs scripts), and the hero gives back the 4.2rem it keeps clear for the fixed bar. The footer also links every inner page.
  - With scripts on, the menu button and the Still water toggle stay `visibility: hidden` until `core.js` has wired them up (`html.nav-ready`), so a blocked or broken `core.js` leaves no dead button and nothing in the bar moves when they appear. `core.js` wires the navbar as soon as it runs, not on `DOMContentLoaded` (the scripts sit at the end of `<body>`, so the bar is already parsed): a slow script after it (`ocean.js`, `modal-data.js`, `modals.js`) can't hold the buttons back or set off the fall-back below. If `core.js` hasn't 3 s in, the `<head>` script adds `html.nav-late` and the phone nav falls back to the row of links it shows without JavaScript (the two buttons go, the bar takes its no-script padding), so it never has no nav at all; should `core.js` still arrive, `nav-ready` ends the fall-back. On desktop it changes only the bar's position: it scrolls away with the page, as without scripts.
- **No `backdrop-filter` or `transform` on `.navbar`**: either would make it the containing block for the fixed phone menu inside it. (Its slimming moves the contents with `translate`, never the bar.)
- **Skip link**: the first focusable element on every page is "Dive to content" (an aqua pill, top-left, z 10001, above the loader), targeting `<main id="main">`. Every page wraps its content between the top and footer partials in that `<main>`, and `html { scroll-padding-top: 5rem }` keeps focused items and `#targets` clear of the fixed navbar. With scripts, `core.js` moves focus into `<main>` itself (`tabindex="-1"` only until focus leaves it, and no ring round the page) rather than following `#main`, so no `#main` history entry is left for a pop-up's closing Back step to land on; without scripts the plain link does the job. On the 404 page it is written `404#main` (see 404 page).
- **Hover prefetch**: the `<head>` script's last step adds a Speculation Rules set (Chromium: Chrome and Edge; other browsers ignore it). A link to another page of the site that the pointer rests on for about 200 ms, or presses (`eagerness: 'moderate'`; a tap on a phone), has that page's HTML fetched, so the click lands on a page already here: the HTML round trip (about 55–150 ms on the live site, more on 4G) leaves the click, which keeps a page change under 400 ms on slow or distant connections. Keyboard Enter doesn't trigger it (no gain, no harm), and Chrome skips it under Data Saver and Energy Saver.
  - **Prefetch only, never prerender**: a prefetched page runs no script until it is opened, so it writes no `hp-dived` and GoatCounter counts nothing; a prerendered page would run both.
  - **Left out**: files under `/media/` (the résumé PDF), new-tab and `download` links, pop-up cards (`[data-modal]` and the links inside one: they open in place) and the current page. Links to other sites (LinkedIn, GitHub, `mailto:`) never match `/*`. The current page is left out by its address (`location.pathname` with URL-pattern characters escaped, given as `{ pathname }`: as a pattern string, an escaped `:` reads as the end of a protocol and the whole rule is dropped), not by `aria-current`: Chromium triggers by address, so a selector only keeps out an address no other link on the page offers, and the footer links the current page too. A new kind of file belongs under `/media/` or gets its own exclusion. A rule set with an error is dropped whole, so after editing it check DevTools › Application › Speculative loads.

### Still water toggle
A 44 px icon button (a 20 px glyph) in the navbar after the links (before the menu button on phones), with `aria-label="Still water"`, `aria-pressed` and a `title` that says what a click will do. Negative margins keep the navbar height and line the icon up with the right gutter.
- **Off**: two wave lines in mist, foam on hover.
- **On**: the state shows by shape, not only by colour (a phone never shows the `title`). The waves lie flat (a long and a short straight line: still water; the svg holds both glyphs and `html[data-still]` picks one) and turn aqua, on a 32 px `--aqua-glow` disc ringed by a 1.5 px aqua line (`::before`, about 6:1 against the water). On hover the glyph turns foam, as in the off state, while the disc and ring stay, so the state still shows (an aqua glyph on a stronger disc, such as `--aqua-line-strong`, falls under 3:1). In forced colours: Highlight disc, HighlightText glyph and ring, hovered or not.
- **State**: `html[data-still]`, saved in `localStorage['hp-still']` and applied by the `<head>` script before first paint, so it is remembered across visits and correct from the first frame. Other scripts hear about changes through the `hp:still` event.
- **When on**: the ocean freezes on a still frame that still matches the depth (creatures of the current band, recoloured as the page scrolls and redrawn on resize with the same light web: a phone's toolbar coming and going as the page scrolls changes nothing visible). The still frame is drawn the moment Still water turns on, without the pointer's ripple in the light web and with every fade settled, so whatever the switch changes changes with the click and the first scroll after it only recolours the frame; clicks no longer scatter anything; the marquee and the "Descend" line stop; the timeline's trunk hangs straight and stops (see Timeline); the first-visit tip doesn't appear (and closes if showing).
- Turned off, the ocean moves on from the still frame and the pointer's ripple eases back in (see Motion › Signature motion); the trunk starts to move again.
- Separately, the ocean pauses while a pop-up or the thank-you box is open and resumes after (so does the trunk, under a pop-up or the open phone menu); a resize or a rotation meanwhile draws the paused frame again (it moves nothing), so the water behind the scrim never goes blank. Its motion follows elapsed time with `dt` capped at 3 frames, so nothing jumps after a pause.
- Hidden without JavaScript and under reduced motion (nothing loops then), and kept out of sight until `core.js` has wired it up (`html.nav-ready`).

### Footer
- **Ground and padding**: `--footer-ground` with a top `--hairline`, padding `--space-72` gutter `--space-32`.
- **Columns**: wordmark (Fraunces 1.3rem, tracked 0.22em) + description (`body-sm` mist, max 300 px); Explore (About, Experience, Projects, Blog); Connect (LinkedIn, GitHub, Resume); Contact ("Send a message", the link to /contact, then the email address and "Lyndhurst, NJ"). Each name means one thing in the footer: the Contact page's link sits under the Contact heading, named for what it does, so the word "Contact" is never both a link and the heading of another column.
- **Headings**: `mono-eyebrow` mist, as `<h2 class="footer-heading">` (weight 400 set, not the heading's bold), so heading navigation reaches Explore, Connect and Contact.
- **Items**: every item, link or plain text ("Lyndhurst, NJ"), is `body-sm` mist, set on the `<li>`. The new-tab links (LinkedIn, GitHub, Resume) end in an `aria-hidden` "↗". Links are `inline-block`, and on hover turn aqua and nudge 4 px right (`translate`, so nothing reflows). Under a mouse (`(pointer: fine)`) each link's hit area takes in half the row gap above and below it (an invisible `::before` band, `--footer-link-y` ÷ 2 = 5.2 px each way), so the rows are 36.8 px targets that meet, where the 26.4 px lines left 10.4 px dead strips; the first band still starts 12.8 px below its heading, and the email address's stops 5.2 px above "Lyndhurst, NJ". Hovered, the band reaches 4 px further left, to where the link's left edge sat before its nudge: without that bridge a pointer resting just inside the edge lost the link as it moved away and its colour flickered (50 hover flips in 1.5 s with a 1 px tremor; none now): a lifted card's hover bridge, sideways (see Cards and panels). On coarse pointers each row becomes a ~47 px tap target (the gap moves into the links' padding; the plain row gets the same padding to line up), and each link is at least 44 px wide (`min-width`: only "Blog", 33 px, is narrower as a word), its text where it was, at the left.
- **Bottom row**: "© 2026 Hemraj Patel. From pool to protocol." in `mono-tag` mist (sentence case, balanced over two lines on phones), and the LinkedIn and GitHub icons (20 px, `aria-hidden`, `focusable="false"`; mist → aqua with a −3 px lift on hover; 44 × 44 targets on coarse pointers). Under a mouse each icon's hit area is an invisible `::before` band 44 px tall (12 px above and below the icon) that reaches halfway across the gap between the two (`--action-gap` ÷ 2, 8.8 px), so they meet there: about 38 × 44 each, where they were 20 × 20 with a dead 17.6 px between them. Hovered, the band reaches 3 px further down (`bottom: -15px`), to where the icon's bottom edge sat before its lift, so a pointer resting there doesn't set it bobbing (44 hover flips in 1.5 s before; none now). The bands stay inside the row's 32 px top padding and the footer's 32 px bottom padding; where the row wraps, its `--space-16` gap is wider than the 12 px reach, so they never reach the copyright line.

### Forms (contact)
- **Layout**: the section's header (the "Get in touch" eyebrow, "Open to *opportunities*" and its description) sits above the two-column grid, not inside its left column. Under it the four cards and the form are one row that starts and ends level (see Layout › Grids).
- **Name**: a visually hidden `<h2 id="form-title">Send a message</h2>` opens the form and names it (`aria-labelledby="form-title"`), so heading navigation reaches the page's main task and the form is a form landmark (an unnamed one is not). Nothing on screen changes; the page's outline is h1 › h2 (the hero's list, with its two h3s) › h2 (with the contact cards' h3s) › h2 (the form).
- **Label**: `mono-label` (uppercase) in mist, `--space-8` above the field. "Subject (optional)".
- **Input**: `body-sm` (16 px, which stops iOS zoom) in foam on `--panel-2`, 1 px `--hairline`, `--radius-sm`, padding `--space-14` `--space-18`. Placeholder in mist, an example ending in "…" ("Jane Smith…", "jane@company.com…", "Job opportunity…", "Your message…"), short enough to show whole, ellipsis included, in the narrowest field (160 px of text at 320 px wide). Name and email carry `autocomplete="name"`/`"email"` and `spellcheck="false"`; Subject and Message are free text and carry `autocomplete="off"`, so form history doesn't offer stale entries. A pasted email address loses its wrapper when the field changes and on Send, before the browser's own email check (a name and angle brackets, `mailto:` and any `?subject=…`, quotes or brackets, a full stop, comma, semicolon or colon left from a sentence, no-break spaces, zero-width characters): copied from a mail client, a signature or a PDF, the browser would otherwise refuse these, with messages such as "A part followed by '@' should not contain the symbol ' '". The check still runs on what is left, so nothing it refuses gets through, and the field shows the address that is sent. Only a value the check refuses is tidied: one it accepts is sent as typed, even `'jane@co.com` (a quote is allowed in the part before the @).
- **Focus**: `outline: 2px solid var(--aqua); outline-offset: 2px; border-color: var(--aqua); background: var(--aqua-glow)`. A real outline, so forced colours keep it.
- **Textarea**: min-height 140 px, vertical resize. Beside the cards it takes any height its column has to spare, so the form card ends level with them.
- **Required fields**: Name, Email and Message are `required`. A Name or Message of only spaces counts as empty: on Send, `contact-form.js` gives that field the browser's own empty-field message (`setCustomValidity`, with the text read from a blank required field of the same kind, so it is worded and translated as the browser words it for an empty Email: "Please fill out this field." in Chrome and Edge, which is also the fallback) and focus, and sends nothing; typing in it clears the message.
- **Submit**: `button-primary` full width (`.btn-block`), "Send message". While sending it is a gauge (the owner asked for it on 30 December 2026): the pill empties to its outline, reads "Sending…", and water runs in from the left for as long as the send takes. `contact-form.js` sets `--p` (0 to 1) on the button: it creeps towards the end (92 % of the way after a long wait, never there) and runs to the end over 0.35 s when the reply arrives, so the bar is full when the message has gone; a reply that comes back at once still gets 0.7 s of filling. The water is a block slid in by a transform (`.send-fill`) behind a soft double front, a wavy edge cut by a mask with a fainter one just ahead of it (`.send-wave`), which ripples while it waits (an ambient loop, 1.3 s and 2.1 s, linear; off under reduced motion and Still water, while the fill itself, being progress, stays). The label is in the button twice, foam on the empty pill and `--on-aqua` on the water (the second hidden from screen readers and slid back by as much as the water is slid in, so only the water uncovers it). Full, the button reads "Message Sent. Thank You." (the owner's capitals) for 0.9 s before the thank-you box rises, and "Send message" again once that box is closed, or after 6 s, or when a field is typed in. A failed send drains the water over 0.3 s and the button is "Send message" again, with the error in the note as before. All the while it has `aria-disabled="true"` (not `disabled`, which would drop focus) and a sending guard; focus stays on it. The note says it too, for screen readers that don't announce a focused button's new name (VoiceOver) or when Enter was pressed in a field: a visually hidden "Sending your message…" (`.form-note.sending`, which keeps the note's empty spacing and isn't scrolled to, so nothing on screen changes). The result replaces it; a success clears it as the thank-you box opens.
- **Note**: a permanent `<p class="form-note" role="status" aria-live="polite">` under the button, `mono-tag` mist centred, empty with no margin until used, scrolled into view when filled. `.success` is aqua; the one left after the thank-you box is closed reads "Message Sent. Thank You." (see Thank-you box). Errors (`.error`) are full sentences in `body-sm` foam, left-aligned, ending in an aqua mailto link built from DOM nodes (underlined at rest, as a link inside a sentence; the underline thickens to 2 px on hover): offline ("You’re offline …"), a 25 s timeout ("… may not have been sent"), or a failed send. The typed text is kept on every failure.
- **Honeypot**: `hp_note_7`, labelled "Leave this empty", visually hidden and `aria-hidden`, `tabindex="-1"`, `autocomplete="off"` and ignored by password managers; sent to the Apps Script under the JSON key `company`.
- **Without JS**: the form shows only once `contact-form.js` has wired it up (`html.form-ready`); until then a `.form-fallback` card with the email address stands in its place, so the form can never post natively. It reads "Can’t load the message form? Email me at … instead.", which holds whether scripts are off, blocked or broken, or still arriving on a slow connection (it never says JavaScript is off).
- Testing: the form posts to a real Google Apps Script that emails the owner. Override `window.fetch` (or route `script.google.com`) before submitting in any test.

### Copy email (contact)
- **Why**: a recruiter pasting the address into webmail or an applicant tracker wants it on the clipboard. A drag that starts on the Email card's mailto link starts a link drag and selects nothing, and the link opens a mail app many webmail users haven't set up, so the card has a Copy button. The mailto link stays as it is.
- **Place**: `js/contact-form.js` wraps the Email card's `<h3>` in a `.card-title-row` and adds `<button class="copy-email" aria-label="Copy email address">` beside it, a sibling of the heading, never inside it (heading navigation still hears "Email"). The row is a wrapping flex row: "Email" left, Copy at its right end, on the heading's baseline, `--space-16` apart; it takes the heading's 0.7rem bottom margin, so the address stays where it was. Where the row can't hold both (a large text size on a narrow phone, such as 200 % text at 320–390 px) Copy wraps under the heading, at the left, and the address moves down by that line (36 px at 200 %). It is added before the form's own check, so it works if the form can't. Without JavaScript there is no button.
- **Look**: `mono-label` (13 px, uppercase, `--track-label`, line-height 1.4) in aqua, no fill or border, as every small clickable label; foam on hover (`@media (hover: hover)`) and on keyboard focus, through `--hov` (`--dur-hover`, `--ease-soft`), plus the focus ring; `scale: 0.97` while pressed (`--dur-press`). "Copy" and "Copied" share one grid cell, one shown at a time (`visibility`), so the button is as wide as "Copied" from the start and nothing moves when it changes. They sit at the cell's end, so "Copy" is flush with the card's right edge; where the button wraps under the heading, `contact-form.js` marks the row `.is-wrapped` (a `ResizeObserver` on the row checks whether the button's top is below the heading) and they sit at its start, in line with "Email" and the address.
- **Target**: at least 44 × 44, for a mouse or a finger: an invisible `::before` band, centred across (as wide as the button, 53 px at the default size), that grows up from the label's foot into the card's empty top padding rather than down, so it stays clear of the address and of the address's touch band.
- **Behaviour**: a click (or Enter or Space) copies `SITE.email` (`js/config.js`) with `navigator.clipboard.writeText`. The label then reads "Copied" for 1.8 s (as the pop-ups' "Link copied"), and a visually hidden polite live region (`role="status"`, appended to the card) is emptied, then filled 100 ms later with "Email address copied", so a second copy is announced again; it is emptied when "Copied" goes. Focus stays on the button. If the clipboard is unavailable or refuses, a prompt shows the address to copy, as the pop-ups' share button does. Nothing moves, so it needs no reduced-motion or Still water handling.

### Depth gauge
Fixed in its own strip of the right gutter, vertically centred, z 90, `aria-hidden` and `pointer-events: none` (decoration never takes a click from the cards under it). It is one fixed width, 2.25rem (36 px), wide enough for the widest readout ("13.5m", "↓ 27m": 35 px), with the track and readouts centred in it, so they sit at the same x on every page and at every depth. It sits `--space-22` in from the edge wherever the gutter has room, and always at least `--space-16` clear of the content column (cards, the stats grid, blog cards): on windows under about 1400 px wide (a gutter under 2.25rem + `--space-16` + `--space-22`) it moves out with the gutter (`right: clamp(var(--space-4), calc(var(--gutter) - 2.25rem - var(--space-16)), var(--space-22))`), down to `--space-4` from the edge at about 1120 px. Narrower, the gutter can't hold it with that clearance, so it is hidden at ≤68.75em (1100 px). It reads "0m", a 1 × 120 px `--hairline-strong` track with an aqua → aqua-deep fill, the current depth in aqua ("4.2m"), and the page's maximum in mist ("↓ 18m"; 3 m per screen of page, at least 6 m), all in `mono-micro`. In forced colours the track is 2 px GrayText and the fill CanvasText.

### Cursor (bubble halo)
- **When**: `(hover: hover) and (pointer: fine)`, no reduced motion, and not in forced colours or `prefers-contrast: more` (the last three re-checked live: `body.custom-cursor-on`, and `css/ui.css` hides the bubble and trail under any of them at once). The system pointer always stays visible; there is no `cursor: none`.
- **Bubble**: a 22 px ring centred on the pointer's hot spot, moved with `transform: translate3d(x, y, 0)` on every mouse move, so it never lags. 1 px `--bubble-ring` border, a white specular glint, a faint aqua body and glow (`--aqua-line`).
- **States**: over links, buttons and `[data-modal]` it swells to 34 px (`scale: 1.55`) and catches the gold light (`--bubble-*-hover`). Pressing compresses it to 15 px (`scale: 0.68`) with a firmer ring. Over text fields it disappears. It hides when the mouse leaves the window.
- **Trail**: a canvas (`#cursor-trail-canvas`, `aria-hidden`, z 99998) created on the first mouse move and drawn at the screen's pixel density (up to 2×, read again on each resize), as the ocean's canvas is, so on a high-density screen the droplets are as sharp as the bubble and the water. A droplet drops every 14 px of travel (radius 1.6–3.8 px, at most 60), tinted with the depth's caustic colour; droplets fade, shrink and sink, and the loop runs only while there are droplets.

### Loader
- Plays only on the first page of a visit. The `<head>` script adds `.dived` (skip it) when `sessionStorage['hp-dived']` is set or the address carries a `#link`; `core.js` sets that flag. `.dived` also gives the hero its short entrance (see Hero).
- The "HEMRAJ" wordmark (Fraunces 400, clamp(2rem, 6vw, 3.5rem), tracked 0.35em, `aria-hidden`) fills with aqua from below over 0.5 s against foam at 22 %, with a 120 px hairline bar sweeping in sync.
- The `<head>` script adds `html.surfaced` 0.5 s after the loader first shows, or at once on any `pointerdown`, `keydown`, `wheel` or `touchstart`; the loader then fades over 0.3 s (0.8 s at most in all) and the held hero entrance plays, with any fade-in block already in view. A tap or click that lifts it only lifts it: the loader stops taking the pointer at once, so the click that press would make (on a touch screen, on whatever was under the finger: a hero button, the menu, Still water, a card) is swallowed, with the press's `mousedown`, until the finger lifts plus 0.4 s, a scroll takes over (`pointercancel`) or the next press starts. `core.js` has a 0.5 s backstop, and a CSS fail-safe lifts it after 3 s if scripts break.
- Never shown without JS (`html:not(.js)`), on `.dived` pages, or under reduced motion.

### 404 page
Built like the other pages from the same partials, with `<base href="/">` right after `<meta charset>` (GitHub Pages serves it at any missing address, however deep) and `<meta name="robots" content="noindex">`; its canonical and `og:url` point at the site root. Under that base, the skip link's `#main` would lead to the home page, so `tools/sync-partials.mjs` writes it as `404#main` (this page at `/404`, for visitors without scripts) and an inline script at the end of the page points it, and any other `#` link, at the current address. A page hero: eyebrow "Depth error · 404", title "You’ve drifted / *off the map*", a two-sentence lead ("Nothing lives at this depth. The link may be old or mistyped …"), and "Back to the surface" (primary, to home) and "View projects →" (outline).

**Near-miss addresses** go straight to their page. An inline script right after the base, before the title and the stylesheets, takes an address that plainly means one page (any case, a trailing slash, `.html` or `.htm`, a trailing `/index`, or punctuation a sentence or a linkifier left on the end, also percent-encoded: `/Projects`, `/projects/`, `/about.html`, `/contact.`, `/contact%2E`) to that page with `location.replace`, keeping its `?query` and `#pop-up` (`/projects/#llm-packageguard` opens the pop-up over its card instead of over this page). It runs before anything paints, so the 404 page never shows, and the replace adds no history entry. Pages are matched by a regex of the six (home and the five inner pages), not a lookup object, whose inherited keys would answer `/constructor`; no guessed aliases (`/cv`, `/portfolio`) and no `/page/slug`, and anything else, `/404` included, sees this page, so it can't loop. A new page goes into that list. GoatCounter counts the page it lands on, not the near-miss. GitHub Pages is case-sensitive but the local server on Windows is not, so check the case forms on Pages or by routing them to `404.html` in a test.

## Motion

Durations are named by the kind of motion, not by the component. Feedback (a press, a hover or focus colour, a nudge, a lift) has one speed per kind, so all the parts of a control answer on one beat: on a card hover its edge, tags, label and pointer glow are 90 % there at about 0.13 s and its lift at about 0.1 s, and no hover feedback but the decorative blog-cover zoom runs past 0.3 s. Overlays and the navbar keep their own choreography (an opening fade that answers at once, a softer close, a rise, a grow out of a card), and entrances theirs. Two kinds may share a value and still keep a token each (`--dur-nudge` and `--dur-fast` at 0.25 s, `--dur-lift` and `--dur-mid` at 0.3 s, `--dur-reveal` and `--dur-intro` at 0.5 s, `--dur-rise-repeat` and `--dur-zoom` at 0.6 s), so retiming one kind never moves another: use the token of the motion's kind, never another kind's because the value fits.

| Token | Value | Kind | Use |
|---|---|---|---|
| --ease-out | cubic-bezier(0.19, 1, 0.22, 1) | Curve | Transforms and entrances: reveals, hero entrance, arrows and the card-more nudge, card and blog-card lift, magnetic pull, nav underline, the footer links' nudge and icons' rise, blog-cover zoom, press states, the thank-you check, the pulse of a timeline dot as its role takes over. Also some fades: the loader's, the tip's, the phone menu opening, a pop-up panel's fade-in, the "Link copied" slide-in, and the link underline's wipe |
| --ease-out-cubic | cubic-bezier(0.33, 1, 0.68, 1) | Curve | Pop-up panel entrance (the rise, and the grow out of a card), bubble swell |
| --ease-soft | cubic-bezier(0.4, 0, 0.2, 1) | Curve | Every colour, border, fill and glow fade (hover, focus, the Still water disc and ring, the card pointer glow, a timeline role's `--on` and `--hov`), the trunk canvas's fade-in, the navbar turning solid and its contents gliding, the phone menu closing, the pop-up scrim, the panel's fade-out and the bar backing, the bubble, `visibility` steps. Also some motion: the loader fill and sweep, the "Descend" line, the close button's 90° turn, the "Link copied" slide-out and the pop-up shrinking back into its card |
| --dur-press | 0.12s | Feedback: press | Press states (`scale`), the bubble's press included |
| --dur-hover | 0.2s | Feedback: colour | Every hover and focus colour, edge, fill and glow, and every `--hov` fade: nav links, the wordmark, the menu button, the Resume pill, Still water (glyph, disc and ring), buttons (colour, border and the CTA glow), clickable card, blog-card and tag edges, the project label, the card pointer glow, a timeline role's edge and its index entry's bar, the inputs' focus, footer links and icons, pop-up close, share and links, the pop-up bar's backing, the tip ✕, the contact Copy button, the bubble (its colour, and its show and hide) |
| --dur-nudge | 0.25s | Feedback: small moves | Nudges and wipes: button arrows, "View details →" / "Read post →", the footer links' 4 px nudge and the footer icons' 3 px rise, the nav underline and `.link-underline` wipes. Also the buttons' transform (magnetic pull, submit grow), the close button's 90° turn, the bubble swell and the "Link copied" slide, in and out. |
| --dur-lift | 0.3s | Feedback: lift | Card lifts: clickable cards, the contact link cards and blog cards (the project-card tilt rides the same transition, so it follows the pointer closely) |
| --dur-fast | 0.25s | Overlay | Opening fades that answer at once: the pop-up panel's fade-in, the phone menu opening; a pop-up's fade and shrink back into its card (`.from-card`) |
| --dur-mid | 0.3s | Overlay | The loader's fade, the pop-up scrim's fade and the backdrop's `visibility` step, the panel's fade-out (also while the phone sheet is swiped) |
| --dur-base | 0.35s | Overlay | The pop-up panel's transform when it rises in or sinks back (no card: a shared link, Back/Forward, the thank-you box, the phone sheet), the thank-you check |
| --dur-shift | 0.4s | Overlay, state | The navbar turning solid (its ground's fade and its contents' glide), the phone menu closing, a pop-up growing out of its card. On the timeline, a role taking over: the `--on` fade of the role being read (its card and its index entry) and the single pulse of its dot (`trunk.js` reads the token) |
| --dur-reveal | 0.5s | Entrance | Scroll fade-ins, the tip's entrance, the timeline's trunk canvas fading in, once, when its first picture is drawn |
| --dur-intro | 0.5s | Entrance | The loader's water fill and bar sweep (`partials/head.html` lifts the loader after the same 0.5 s: change both together) |
| --dur-slow | 0.9s | Entrance, first page | The hero's fade-ups (subtitle, buttons, meta line, "Descend") on the first page of a visit |
| --dur-rise | 1s | Entrance, first page | The hero title rising through its line mask on the first page of a visit |
| --dur-rise-repeat | 0.6s | Entrance, later pages | The whole hero entrance, title and fade-ups, on later pages of a visit (`html.dived`, see Hero) |
| --dur-zoom | 0.6s | Exception | The blog-cover zoom: decorative, the one hover motion longer than a lift. On `--ease-out` it is 90 % there at about 0.18 s, landing with the lift; only its last few percent settle the photo under the lifted card |

Every transition and animation names one of these durations and one of the three curves (or `linear`). Still written as literals, on purpose: the loop lengths (the "Descend" line 2.2 s, the marquee 45 s), the entrance delays (the hero's: 0.12 s between the title lines, the fade-ups at 0.5, 0.65, 0.9 and 1 s, and on inner pages the sub-line at 0 s and the 404's buttons at 0.15 s; on later pages of a visit 0.06 s between the title lines, the fade-ups at 0.1, 0.15, 0.25 and 0.3 s and the 404's buttons at 0.1 s; and the thank-you check's 0.12 s after its box starts to rise), the 3 s fail-safes, a `visibility 0s` that makes something visible at once, and the reduced-motion 0.01 ms. Three motions are run by script rather than a CSS curve: the counters' 1 s count (a quartic ease-out in `core.js`, see Stats); the phone sheet's swipe, by physics: a spring back (response 0.3 s) and a constant pull out (0.018 px/ms²), both started at the finger's speed (see Pop-up); and the timeline's trunk (`js/trunk.js`), drawn on its canvas beside the ocean's: its rope is a simulated string whose sway, waves and packets are timed in seconds, not per frame, so it moves the same on a 60 Hz and a 120 Hz screen, with no CSS curve or duration token involved (see The trunk, below). One animation in `trunk.js` does take the tokens: the dot's single pulse as its role takes over, a Web Animation whose time and curve the script reads from the stylesheet (`--dur-shift`, `--ease-out`).

Rules:
- Three curves, plus `linear` for the marquee. Don't write a new cubic-bezier, and don't leave a transition on the browser's default `ease`: name a curve on every part.
- Animate `transform`, `translate`, `scale` and `opacity`. Documented exceptions: the link underline's `background-size` and the loader's water fill (`background-position`, 0.5 s, once per visit). The navbar's slimming and the footer-link nudge are translates; the navbar's solid ground is an opacity fade.
- Nothing transitions a property whose value reads a depth variable (`--foam`, `--mist`, `--hairline`, `--hairline-strong`, `--panel-2`, `--bg-top`): `applyDepth()` moves those every scroll frame, and a transition on top would restart on every frame for every element that uses it, and trail the water colour. A control whose colour, border or fill changes on hover or focus (nav links, the wordmark, the menu button, Still water, outline buttons, clickable card, blog-card and tag edges, the project label, a timeline role's edge and its index entry's bar, the inputs, footer links and icons, the pop-up close and share, the tip ✕, the contact Copy button) transitions a number instead: `--hov` (`@property`, a `<number>`, not inherited; 0 at rest, 1 under the pointer or keyboard focus), and works its colour out from it, `color-mix(in srgb, HOVER calc(var(--hov, 0) * 100%), REST)` (the `, 0` keeps the resting colour where `@property` isn't supported). `--hov` never changes while the page scrolls, so nothing restarts, the colour follows the water live, and the fade runs both ways, back out as the pointer leaves in step with the lift or nudge beside it. Without `@property` the colour switches at once both ways; without `color-mix()` a fallback block at the end of `style.css` gives the plain colours. Transitions between fixed colours (the Resume pill at rest, pop-up links, the bubble) stay on the element. Scrolling a page runs no colour transitions at all.
- `--on` is the same idea for the timeline role being read: a second registered number (`@property`, a `<number>`, 0 to 1), set to 1 on the card `trunk.js` marks `.is-active` and on its index entry (`aria-current="true"`), and faded on those two elements (`--dur-shift`, `--ease-soft`). Unlike `--hov` it inherits, so the card's fill and edge, its title, its tags' edges and its dot all work their colours out from the one number and fade together. Those colours mix a fixed role colour into a depth variable (`--panel`, `--hairline`, `--foam`, `--bg-top`), so they too follow the water live and nothing restarts on scroll. It changes as the page scrolls, but only when another role takes over. It is always read as `var(--on, 0)`, as `--hov` is: where `@property` isn't supported it has no value at rest, and the `, 0` keeps the resting colours (the role being read then changes at once, without the fade). Without `color-mix()` the fallback block gives the plain colours.
- Arrows in buttons (`.btn .arrow`) nudge about 4 px on hover, the way they point: → 4 px right, the hero's "Resume ↗" (`.arrow.arrow-out`) 3 px right and 3 px up. The "View details →" / "Read post →" arrow moves with its label (4 px right). Arrows outside a button stay put while the whole control answers: the nav Resume pill fills, pop-up links fill, the contact link cards lift and footer links nudge as a whole. Every nudge and underline wipe takes `--dur-nudge` (0.25 s), so the nav underline and `.link-underline` draw at one speed; the footer icons' −3 px rise is a nudge too. Lifts: cards −5 px (`--dur-lift`, 0.3 s).
- **Reveal**: every `.reveal` block uses one entrance, an animation of `translate` and `opacity` (so a component's own transition can't override it): it rises 12 px and fades in over 0.5 s, with no blur, when 12 % of it is in view (root margin −6 % at the bottom), or, for a block taller than the window, once it fills 12 % of the window. As the page opens (the observer's first report of each block), a block already on the first screen fades in however little of it shows, so on a short laptop window (1366×657, 1280×631) the first section's title and the tops of its cards at the foot of the first screen are not left blank. A block that hasn't faded in yet takes no taps or clicks (`pointer-events: none` until `.visible`), so a tap on what looks like open water near the foot of the screen reaches the water, not an unseen card's stretched link; keyboard focus still reaches it and shows it at once (below). Children of `.stagger-children` get a `--d` delay of 0.06 s each, capped at 0.24 s; a few blocks set `--d: 0.15s` inline. A block that keyboard focus reaches before or during its fade is shown at once (`.instant`). Behind the intro loader (the first page of a visit) a block already in view is held (`animation-play-state: paused`) until the loader lifts (`html.surfaced`), as the hero is, so the first screen comes in together and not already there under the title. Content is hidden only under `html.js`, and a fail-safe shows everything after 3 s if `core.js` never adds `html.js-ready`.
- **Ambient loops**: the "Descend" line (2.2 s), the marquee (45 s), the ripple on the Send button's water while a message is on its way (1.3 s and 2.1 s), and, on `requestAnimationFrame`, the ocean (caustics and creatures), the timeline's trunk and the cursor's droplets. Still water stops all of them but the droplets; the droplet loop runs only while the mouse moves, and the trunk's only while its timeline is on or near the screen and no pop-up or phone menu is open.
- **The trunk** (`js/trunk.js`) is the second scene drawn by script, on a canvas of its own beside the ocean's. Its motion is a simulation, not an animation on a curve: the rope's centre line is a string under tension, moved by a current, the scroll's push and the pointer's pluck, and stepped by elapsed time (steps of at most 4.5 ms; the time between two pictures counts for 0.05 s at most, so nothing jumps after a pause). The twist, the packets (165 to 205 px a second) and the fades of a braid that brightens or arrives run on the same clock. A picture is drawn 60 to 100 times a second (a frame less than 9 ms after the last is skipped): every frame up to a 100 Hz screen, every second one from 120 Hz and every third at 240 Hz, and each shows the same motion. The loop stops while the timeline is more than 200 px off screen and while a pop-up or the phone's full-screen menu is open; under reduced motion and Still water there is no loop, and the rope is drawn straight, once per scroll frame or resize (see Timeline).
- **Signature motion, kept on purpose**: magnetic buttons, project-card tilt, the card pointer glow, the marquee, the bubble cursor, the droplet trail, creatures that shy from the pointer and scatter on a click. The glow and the tilt share one mouse handler per card that reads no layout as the mouse moves: the card's resting box (its layout box in page coordinates, without the lift or tilt) is measured as the pointer enters and again after the page's layout changes, and the pointer comes from the event, so a move never reads layout after a write and the tilt is worked out from where the card rests. The magnetic pull works the same way: each button's resting box is measured as the pointer enters and after a layout change, so the pull is 0.18 × (0.28 × vertically) the pointer's offset from where the button rests, not from where its own last pull moved it. The ocean forgets the pointer when it leaves the window (a `mouseout` with no `relatedTarget`, as the bubble does), so the light web and the creatures stop reacting to its last spot. The light web's ripple around the pointer eases in and out rather than switching: its strength eases toward 1 while the pointer is in the window and back to 0 once it has left (15 % of the way each 60 fps frame, the rate a creature eases into shadow), and its centre follows the pointer with a light ease (half the way each frame). A pointer that turns up far from the ripple (back in the window at another edge, or moved while a pop-up held the ocean) lets that ripple fade out where it is, then the new one fades in at the pointer. So the web never jumps from one frame to the next as the pointer comes and goes, a pop-up closes or Still water is turned off (the still frame has no ripple; turning Still water on still lets go of it with the click).
- **Hover is gated**: hover lifts, glows, colour changes and nudges sit inside `@media (hover: hover)` (the marquee's hover pause is the one exception; see Marquee). Clickable cards, timeline roles and blog cards get the same treatment on keyboard focus through `:has(.card-link:focus-visible)` (the script's part of a role's hover, its braid brightening in the trunk, follows the pointer or focus on the card and on its index entry), and the contact link cards their lift through `:has(a:focus-visible)`, with the same fades; the contact Copy button turns foam on `:focus-visible` as on hover. Other controls (buttons, nav links, the wordmark, the menu button, the Resume pill, Still water, footer links and icons, pop-up links, close and share, the tip ✕) show only the 2 px focus ring on keyboard focus, without their hover colour, arrow nudge, underline or rotation (see Known gaps).

### Reduced motion (`prefers-reduced-motion: reduce`)
- **CSS**: every animation and transition runs in 0.01 ms, once, with `animation-delay: 0s` and `transition-delay: 0s`, so everything appears in its final state at once. Smooth scrolling is off. `.reveal` blocks are simply visible. The phone menu and its items switch with no transition at all, so focus can land on the first link at once. The loader and the Still water toggle are not shown. The thank-you box and the pop-ups appear without their rise (the box's check is simply there), and a pop-up opened from a card neither grows out of it nor shrinks back. "Link copied" switches in and out, named in `ui.css`'s reduced-motion list for its entrance (`.modal-share-note.show`) as well as its exit.
- **JS**: the ocean canvas is not drawn (the water gradient remains; `style.css` hides the canvas too); the timeline's trunk is drawn still (the rope straight, no packets, no pulse of the dot, one picture per scroll frame or resize; the role being read is still marked, and an index entry brings its card to the reading line at once); the bubble cursor, card tilt and magnetic pull are off; counters keep their final values; no tip; the form note scrolls into view without smoothing. The phone sheet still follows a swipe (the finger moves it), then closes or goes back at once, with no spring or slide.
- **Live**: the setting is followed while the page is open, not only when it loads, so a visitor who turns it on because the motion bothers them needn't reload. Switched on mid-visit: the ocean stops and its canvas is cleared and hidden, the trunk's rope straightens and stops, the bubble and its trail go, a tilted card or pulled button lets go, a counter that has dropped to 0 or is counting shows its value, and a showing tip closes (the Still water button, which would have nothing left to stop, goes with them). Switched off: the ocean starts (or shows its still frame under Still water), the trunk moves again (unless Still water is on), and the bubble, tilt, magnetic pull and counters not yet seen come back. `HP.reducedMotion` is a getter that gives the current setting. The scripts keep the setting from the query's `change` event rather than reading `.matches` as they go: in Chrome a read can use up a change before it is announced, and then no event fires. (`trunk.js` starts before `core.js` has shared the setting, so until then, and only until then, it reads the query itself.)
- Depth colour still updates on scroll: it is colour, not motion.
- Any new motion must pass both gates: reduced motion, plus `(hover: hover)` / `(hover: hover) and (pointer: fine)` for pointer effects.

## Accessibility contract
- **Focus**: 2 px aqua ring, offset 3 px, on everything focusable (2 px offset on inputs and the pop-up's icon buttons; drawn around the whole card for card links). `scroll-padding-top: 5rem` keeps focused items clear of the fixed navbar, and while the first-visit tip shows a `scroll-padding-bottom` of its height keeps them clear of it (see First-visit tip). A focused fade-in block is fully visible at once.
- **Landmarks**: the skip link "Dive to content" → `<main id="main">` on every page; the nav and footer sit outside `<main>`. The contact form is a named form landmark with a heading of its own ("Send a message", visually hidden). On /experience the index of roles is a navigation landmark named "Roles" (`<nav aria-label="Roles">`, absent while it is hidden below 61.3125em); the entry of the role being read carries `aria-current="true"`.
- **Overlays** (pop-up, thank-you box, phone menu): everything else `inert` while open (`HP.inertOutside`, whose undo runs before focus is restored), focus moved in, Escape closes, focus returned to the opener. Back closes each of them too and stays on the page: a pop-up through its `#slug` entry, the phone menu and the thank-you box through an entry of their own at the same address (see Navigation and Thank-you box). The first-visit tip, not modal, closes on Escape, and its ✕ hands focus back rather than dropping it to `<body>`. Closed overlays don't take pointer events. Swiping the phone sheet down is an extra way to close, never the only one: it runs the same close as ✕.
- **Cards**: a heading plus a stretched link; never `role="button"` wrappers. Blog cards are one Tab stop.
- **Live updates**: the form note is a persistent `role="status"` region (it says "Sending your message…", visually hidden, while a send runs); "Link copied" is announced by a visually hidden polite region, and so is "Email address copied" (the contact Email card's Copy button); the tip's text is a `role="status"` region.
- **Targets** of at least 44 × 44: the menu button, Still water toggle, tip ✕ and pop-up close/share everywhere; footer links and icons on coarse pointers; the contact LinkedIn and Resume cards are whole-card links; the contact Email card's Copy button has an invisible band of at least 44 × 44 everywhere, and on coarse pointers its address a 44 px tall band (the two bands never overlap). In the phone nav (≤56.25em) the wordmark and the menu's links are at least 44 px tall (an invisible centred band); the menu's rows meet at every height, each as wide as its link (its line plus the gap, 69 px, on a screen of normal height; 44 px rows with no gap on a short one). Wider, the desktop bar's wordmark and links are bands the bar's full height (58 px) that reach halfway into the gaps, for every pointer; the Resume pill gets one on a coarse pointer (a tablet in landscape), so all are at least 44 × 44 there, and under a mouse keeps its drawn border as its edge. Footer links are at least 44 px wide as well as tall on coarse pointers. Under a mouse the footer's rows meet (each link takes half the row gap above and below) and its icons are 44 px tall bands that meet between them; the links' 4 px nudge and the icons' 3 px lift each have a hover bridge, so a resting pointer doesn't flicker them. The entries of /experience's index of roles are 250 px wide and at least 53 px tall; in a window up to 37.5em (600 px) tall, where they tighten, a one-line entry is 28 px tall under a mouse; on a coarse pointer every entry is at least 44 px tall, there too.
- **Decoration hidden from assistive tech**: the loader, the canvases (the ocean, the cursor's trail, the timeline's trunk), the gauge, the bubble, the marquee, the hero's "Descend" cue, arrow glyphs, the timeline's role numbers (generated content with empty alternative text, where the browser takes it) and the "Roles" label over its index (the nav's own name says it), every card's "View details →" or "Read post →" (`.card-more`: the title link carries the name), the tip's icon and the footer and nav SVGs (`aria-hidden`, `focusable="false"`). The shield and swimmer illustrations are `role="img"` with a label; images that contain text keep it in their alt.
- **Stats**: real values in the HTML; screen readers hear the final value while a counter animates.
- **Forced colours**: raised surfaces and the phone menu declare a solid `background-color` (Canvas); the pop-up's bar backing and the thank-you check use system colours; the active nav link gets a text underline; the gauge uses GrayText/CanvasText; the Still water "on" state uses Highlight; the bubble cursor and trail are off. On the timeline the role being read gets a 2 px Highlight outline and a Highlight dot (the other dots are Canvas with a CanvasText edge), and its index entry an underline (see Timeline).
- **Reduce Transparency** (`prefers-reduced-transparency: reduce`, macOS and Windows' transparency settings; Chromium reads it): the glass panels are nearly solid (the water's top colour at 94 %; the timeline's role cards too, the one being read keeping its tint), the ocean canvas is hidden and its loop stops (as under Increase Contrast, so nothing moves behind text; the timeline's trunk is behind no text, so it is still drawn and keeps moving, on purpose: see Timeline), the first-visit tip doesn't show, and the pop-up and thank-you scrim is firmer (the abyss at 92 %) with no blur, also while the phone sheet is swiped.
- **Increase Contrast** (`prefers-contrast: more`): the ocean canvas is hidden (plain water behind the text) and its loop stops; the bubble cursor and trail are off; the first-visit tip doesn't show (and goes if it was showing); `--hairline` becomes foam at 50 % and `--hairline-strong` foam at 70 %, so the edges of cards, inputs, tags and buttons reach 3:1 against the water (about 3.5:1 at the surface, 5:1 in the abyss; 1.6:1 by default). The timeline's role cards read the same `--hairline`; its trunk is still drawn and still moves, on purpose (it is behind no text: see Timeline).
- **No JS**: the `<head>` script adds `.js`, and only `html.js` hides the loader and the fade-ins; the Still water toggle and phone menu button are hidden, and the phone nav shows its links as a row under the wordmark; the navbar sits at the top of the page and scrolls away (it can't turn solid); card links land on their cards (no-script anchors); the contact form is replaced by an email line; counters ship real values; the marquee stands still; the timeline's cards keep a plain rail through their dots in place of the trunk, and the index's entries jump to their cards. A 3 s CSS fail-safe covers scripts that fail after `.js` is set (the timeline's plain rail comes back the same way if `trunk.js` never starts), and the two nav buttons appear only once `core.js` has wired them (`html.nav-ready`); if it hasn't 3 s in (`html.nav-late`), the phone nav shows the no-script row of links.
- **Language and colour scheme**: `lang="en"`; `<meta name="color-scheme" content="dark">` and `color-scheme: dark` in `:root`, so form controls, scrollbars and autofill stay dark. The tap highlight is faint aqua (`--aqua-glow`).

## Do's and Don'ts

### Do
- Keep the dive: depth-driven tokens, caustics and creatures, depth gauge, lane ropes, marquee, bubble cursor, loader, and the Still water switch that pauses them.
- Use aqua for security, links, CTAs, focus and interaction. Use gold only for athletics (and the check in the favicon's shield mark and the bubble's hover light). Use the six role colours only on the timeline, to tell one role from the next.
- Set every display heading in Fraunces (the label headings are mono labels, see Typography › Principles), with one italic-300 accent per page or section title (the home overview title's aqua-and-gold pair is the one exception).
- Keep text at 13 px or larger (except the gauge): mono for data and uppercase labels, Instrument Sans for reading text and chips.
- Use tokens for every colour, radius, duration and surface you add. Pick a duration by the kind of motion (a hover or focus colour takes `--dur-hover`, a nudge or wipe `--dur-nudge`, a lift `--dur-lift`, a press `--dur-press`), not by a value that happens to fit.
- Build raised UI from the abyss (`--surface-raised` + `--surface-solid`, `--scrim`).
- Give every pop-up image its real width and height, and ship large screenshots as WebP.
- Use → for in-page actions, ↗ for content links that open a new tab, ↓ for downloads; give every new-tab link the hidden "(opens in a new tab)".
- Ship hover effects inside `@media (hover: hover)`. Give clickable cards a keyboard-focus twin of their hover; every other control gets at least the focus ring (today that is all most of them get; see Known gaps).

### Don't
- Don't add a light theme, grey or teal-grey surfaces, or pure black.
- Don't add an eyebrow that restates its heading, or text under 13 px (except the gauge).
- Don't use Instrument Sans for display headings, or any weight 700.
- Don't put gold on dates, metadata, non-athlete headings, nav state or security content, or among the timeline's role colours.
- Don't use opacity to dim text, or add a third text colour.
- Don't hard-code hex or rgba in CSS or JS-built markup. Illustration pigments are the only exception.
- Don't remove the 1 px edge from glass panels, the navbar or the footer. It is their only separation from the water.
- Don't put drop shadows on glass cards, or lift static cards on hover.
- Don't animate layout properties beyond the documented exceptions, or add motion without its gates.
- Don't add `backdrop-filter` or a `transform` to `.navbar` (move its contents instead), use `<dialog>.showModal()` for pop-ups, hide the system pointer, or load fonts with `@import`.
- Don't use ES modules: the scripts are classic scripts sharing `window.HP`.

## Responsive Behavior

### Breakpoints
Media queries are in em (px ÷ 16), so a large browser font size switches to the phone layout instead of pushing the nav off-screen. The content lock (`--container`) is in rem for the same reason, so on a wide window the desktop bar keeps, in em, the room it has at the default size and fits on one row at any font size until the phone nav takes over (see Container and gutters). Nothing moves at the default font size. Up to 200 % text on a phone 320–414 px wide (and down to 260 px wide at the default size, as page zoom does), no page is wider than the screen, so the menu button stays in reach, nothing in a card or panel is cut off at its edge, and no pop-up scrolls sideways (its content breaks long words, see Pop-up): a word longer than its whole line breaks in titles (`overflow-wrap: anywhere` on `h1`–`h4` and the card, timeline and blog-card titles; at the default size none comes near); the email address breaks anywhere in one-column layouts (the contact cards and fallback line up to 42.5em, the footer up to 33.75em; in wider layouts its column makes room for it); a blog card's date takes a line of its own when the meta row can't hold it (at the default size only on a 320 px phone); and below 16em (a phone at about 150 % text and up) the timeline's org parts may wrap, its strip for the trunk narrows to 1.0625rem, its role cards pad `--space-16` all round and a role's date may break anywhere, the home timeline's closing button starts at the column's edge instead of past the trunk's strip, cards, feature panels, stat tiles, buttons and the form card narrow their sides to `--space-16`, and a word or label longer than its line breaks in card text, tags, project labels, blog meta and excerpts, the feature panels' lines, the athletics quote and the timeline's org line and description. (`.btn` also has `max-width: 100%`, so a label wraps inside its pill rather than widen the page.) The timeline's role cards are held to their column (`.timeline` is `minmax(0, 1fr)`) and a role's date row may wrap: measured with the root font size at 150 % and 200 % on 320, 390 and 414 px wide screens, the cards' right edge is inside the screen in every case (the figures are in `DESIGN-notes.md`). The one limit left is the navbar's own row: at 200 % on a 320 px phone the wordmark leaves the menu icon partly past the screen's edge (whole from 340 px), and on the narrowest phones from about 175 % the button's tap area narrows to its 24 px icon.

| Query | Changes |
|---|---|
| wider than ~1380 px (86em) | Content locks at `--container` (77.5rem: 1240 px at the default size); the gutters grow |
| ≥61.3125em (981 px) | The timeline's strip for the trunk widens from 2.125rem to 5.375rem (and "View full experience →" moves in with it); on /experience the index of roles, hidden below this, shows beside the cards, a sticky 15.625rem column |
| ≥61.3125em and ≤37.5em tall (600 px) | The index of roles tightens (sticky at 4.6rem, `--space-4` above and below each entry, no employer lines), so all its entries stay in view |
| ≤61.25em (980 px) | `.grid-3` → 2 columns (down to 681 px a lone last card sits centred at one column’s width) |
| 681–880 px (42.5625em–55em) | Project-card labels keep room for two lines, so the titles of a row line up |
| ≤68.75em (1100 px) | Depth gauge hidden (its gutter can't keep it `--space-16` clear of the content) |
| ≤56.25em (900 px) | Phone nav (menu button, full-screen menu, Still water beside it), split layouts → 1 column, stats → 2, footer → 2; /contact's hero list goes under the sub-line, full width, its hairline above it |
| ≤56.25em and ≤32em tall | Phone menu tightens to 44 px rows with no gap, and scrolls if it must |
| ≤56.25em and taller than 32em | Each phone-menu link's band is its line plus the gap (69 px), so the rows meet; each stays as wide as its word |
| ≥56.3125em (901 px) | Desktop nav: the wordmark and links are hit through bands the bar's full height (58 px) that reach halfway into the gaps, for every pointer (the Resume pill gets one only on a coarse pointer) |
| 901–936 px (56.3125em–58.5em) | Desktop nav links `--space-32` apart instead of 2.2rem, so the wordmark keeps more room before Home than the links have between them |
| ≥43.8125em (701 px) | Inner-page hero sized to its text with fluid padding (the 404 hero keeps 62vh); the home hero keeps room for its meta line (two lines; one from 57em) |
| ≥43.8125em and 34em–45em tall (544–720 px) | The home hero's top padding and the gaps under its title and sub-line follow the height, so its buttons fit the first screen (see Hero) |
| ≤43.75em (700 px) | Hero meta line and "Descend" hint hidden; phone inner-page hero padding; the pop-up's "Link copied" shows above the panel; timeline role cards pad `--space-20` all round |
| ≤42.5em (680 px) | `.grid-2` and `.grid-3` → 1 column (/experience's skill groups stack in row order: Blue-team, Standards, Testing, IT & identity, Programming, Cloud); the contact cards' email address may break anywhere |
| ≤37.5em (600 px) | Tip spans the width; pop-up becomes a flush bottom sheet with a grab handle, closed by swiping down (wider, a pop-up opened from a card grows out of it) |
| ≤33.75em (540 px) | Footer → 1 column (its items may break anywhere: the email address) |
| ≤32.5em (520 px) | Stats → 1 column |
| ≤30em (480 px) | Hero eyebrow rule shortens to 28 px |
| ≤22.5em (360 px) | A timeline role's number and rule close up before its date (0.4rem each side of the rule, not `--space-12`), so every date range is one line at 320 px |
| ≤18em (288 px; a phone at about 125–145 % text and up) | The first-visit tip drops its decorative icon |
| ≤16em (256 px; a phone at about 150 % text and up) | Timeline org parts may wrap inside themselves; the timeline's strip for the trunk narrows to 1.0625rem, its role cards pad `--space-16` all round (the dot moves with the padding) and a role's date may break anywhere; "View full experience →" starts at the column's edge; the sides of cards, blog-card content, feature panels, stat tiles, buttons and the form card narrow to `--space-16`; long words and labels in cards, panels and the timeline break (see above) |
| `(hover: hover)` | Hover lifts, glows, colour changes, nudges, card press |
| `(pointer: coarse)` | Footer link rows ~47 px tall and at least 44 px wide, footer icons 44 × 44; the entries of /experience's index of roles are at least 44 px tall, in the short-window layout too; the contact Email card's address gets a 44 px tall band; wider than 56.25em (a tablet in landscape), the desktop bar's Resume pill gets a band too, like the links' |
| `(pointer: fine)` | Footer links take in half the row gap above and below (rows that meet), footer icons are 44 px tall bands that meet between them; with hover, a bridge for the links' 4 px nudge and the icons' 3 px lift |

### Collapsing strategy
- Display type is fluid through `clamp()`, with no stepped overrides (except the inner-page hero's padding: fluid above 700 px, fixed on phones).
- Cursor, tilt and magnetic effects disappear on touch screens. Every hover affordance also has a resting state ("View details →" is always visible). Clickable cards also have a keyboard-focus twin of their hover; other controls show the focus ring.
- `body` has `overflow-x: hidden`; still check `scrollWidth === clientWidth` at 320 px after layout changes.

## Iteration Guide
1. Change one component at a time, and reference it by its `components:` key and tokens. Don't paraphrase values.
2. A new value means adding the token in `:root` and here first. Spacing takes a `--space-*` step; a value stays off the scale only when it decides where text or a row wraps, or its nearest step would move something by more than about 1 px (see Spacing scale), with a comment saying so. A value kept off the scale that does one job in more than one place gets a named token in `:root`; one that recurs in unrelated jobs is written out in each.
3. Shared markup lives in `partials/`. Edit there, then run `node tools/sync-partials.mjs`; never hand-edit between `<!-- partial:x -->` markers. Before pushing, run `node tools/sync-partials.mjs --check`, `node tools/check.mjs` and `node --check` on each file in `js/` (the deploy runs the first two).
4. JS-built UI is styled by classes in the CSS. JS writes inline styles only for values it computes at run time (the bubble's position and opacity, the tilt and magnetic transforms, `--d`, `--mx`/`--my`, the trunk canvas's place, size and scroll offset, `--sheet-top`, the phone sheet's transform and `--sheet-dim` while it is swiped, the pop-up's `transform-origin` on the card it grows from (set with its transition off for one style flush, then restored; when it is reopened mid-close from elsewhere, its carried-over `transform` and `opacity` too, for that one flush only), `--tip-room` on `<html>` while the first-visit tip shows, the gauge fill, the canvas size), apart from two toggles listed in Known gaps. SVG icons use `currentColor`.
5. Every new effect ships with its reduced-motion, hover/fine-pointer, forced-colours and Still water handling in the same commit.
6. Check contrast at both ends of the ramp for any new text colour, against the lighter (top) water colour at each end: #134563 at the surface and #051422 in the abyss. Mist (about 6:1 at the surface) is the floor.
7. Keep CRLF line endings in `.html`, `.css` and `.js` files.
8. Run `npx @google/design.md lint DESIGN.md` after editing this file.

## Deliberate deviations from the reference systems
These rules come from the taste skill and from the Linear, Apple and Sentry DESIGN.md files. They don't fit this portfolio and are deliberately not followed. Don't "fix" the site toward them.
- **"No gradients"**: the water column and its depth zones are the dive, and raised UI is a navy gradient from the same ramp. (The glass panels are one flat fill.)
- **"No styled accent word"**: every page and section title keeps its italic aqua (or gold) accent; it carries the colour code.
- **"No monospace" / "mono only in code"**: mono is the dive-computer data voice. The evidence-backed part (no tiny tracked caps) is followed.
- **"No thin rules"**: the caustic web, lane ropes, the stats hairline grid, and the navbar and footer edges stay.
- **"No custom cursor"**: the bubble is part of the concept. It is a halo around the real pointer, never a replacement for it.
- **"No preloaders"**: the loader stays, at most 0.8 s, once per visit and skippable by any input.
- **"No glass"**: the glass panels stay. The one blur is the 8 px scrim behind the pop-up and thank-you box.
- **"Never document hover" (Apple)**: hover is where the ocean responds, so hover and focus states are specified.
- **"Exactly one shadow" (Apple)**: two elevations (float, surfacing); glows are light, not lift.
- **"Two canvas polarities" (Sentry)**: dark-only; depth replaces polarity.
- **"Second person, avoid first person" / Title Case (Vercel)**: this is a personal portfolio in an editorial sentence-case voice.

The October 2026 review also proposed changes the owner declined. They are not gaps; don't reintroduce them without asking:
- Removing the magnetic buttons, project-card tilt, card pointer glow or the skills marquee.
- Deleting or restructuring "By the numbers".
- Adding photos or project screenshots to cards or the athlete sections.
- Limiting the italic accent words to page titles.
- Restructuring the overview, education or blog-topics sections into rows or lists.
- A hero role line under the name.
- Removing the hero Resume button or the Home nav link.
- A two-column phone footer.
- Deleting section descriptions.
- Removing every eyebrow label (only the repeating ones went).
- `translate="no"` on product names.
- Saving contact-form drafts.
- Capping long reading lines (timeline descriptions, pop-up body text, the About story: about 80–86 characters on desktop) at about 68 characters.

One item has left that list: "Setting the timeline as two-column rows". The owner declined it after the review, and on 30 December 2026 asked for the timeline to be redesigned: it is now a column of role cards joined by the trunk, with an index of the roles beside the cards on /experience (see Timeline). Each role is still one card; the second column is the index, not a split of the role.

## Known Gaps
- **Press states on touch**: buttons and icon buttons press everywhere, but cards press (`scale: 0.985`) only inside `@media (hover: hover)`, so tapping a card on a phone gives no press feedback.
- **Focus twins only on cards**: clickable cards, timeline roles, blog cards and the contact link cards mirror their hover on keyboard focus. Buttons (glow, outline colour, arrow nudge), nav links (colour, underline wipe), the wordmark and the menu button (colour), the Resume pill, Still water, `.link-underline`, footer links (colour, nudge) and icons (colour, lift), pop-up links (fill), close and share (colour, the close button's turn) and the tip ✕ show only the focus ring. The fix is adding `:focus-visible` to those hover selectors, outside the `(hover: hover)` query, as the cards do.
- **Marquee hover pause on touch**: `.marquee:hover .marquee-track` sits outside `@media (hover: hover)`, so a tap on the strip leaves it paused until the next tap elsewhere.
- **Whale and anglerfish in front of text**: they are exempt from swimming into shadow (by the approved spec) but are lighter than the water, not darker, so mist (and aqua) in front of the near-layer whale's pale belly band falls under 4.5:1, and the few pixels over the anglerfish's glowing lure far below it (the measured ratios are in `DESIGN-notes.md`). Neither ever dims to 0.18. The fix is darker pigments below the ramp water (body, belly band, lure), or an `ext` outline so they shade like the rest; then correct the comment above `SPECIES` in `js/ocean.js`.
- **Non-breaking spaces**: the pop-up tags in `js/modal-data.js` ('NIST CSF 2.0', 'ISO 27001', 'SOC 2', '23 NYCRR 500') use ordinary spaces (`\u00a0` would work in that plain text; the short pills don't wrap in practice), and so does About's athletics highlight "7.5 mi / 12 km daily training", which can break between number and unit on a narrow phone.
- **JS-built icons and inline toggles**: the tip's fish `<svg>` (`js/toast.js`) carries no class of its own and is styled through its container (`.toast-icon svg`). `js/modals.js` hides empty pop-up sections with `style.display = 'none'` (the `hidden` attribute or a class would follow the classes-not-inline-styles rule), and the phone menu locks the page with `body.style.overflow` (the pop-ups use the `body.modal-open` class).
- **Literal values**: the loader text's `rgba(232, 244, 247, 0.22)` fallback for browsers without `color-mix()`; the hex pigments in the inline shield and swimmer illustrations and the favicon duplicate `--aqua` and `--gold`. `js/trunk.js` reads `--foam`, `--role-1`, `--dur-shift` and `--ease-out` from the stylesheet, and keeps a literal copy of each only for when one can't be read: the surface foam (`232,244,247`), `#6fd8c6`, 400 ms and the `ease-out` keyword.
- **Small labels in pop-up diagrams**: a wide diagram is scaled to the pop-up's column, so the Face Authentication flowchart's labels render only a few pixels tall, and no link opens the full-size file. Its alt (and the other diagrams') gives the content in words for screen readers, but a sighted visitor who needs larger text can only zoom the page. The fix is an "Open full size ↗" link per diagram (a new control, for the owner to decide).
- **Home hero on a short window, at its edges**: the short-window rules (see Hero) are tuned for 1280–1920 px wide windows, where no height cuts the button row. A window about 1024 px wide and 496–543 px tall still cuts it. And because the meta line follows the content wherever the hero grows past the screen, from about 600 to 640 px tall it sits on the bottom edge; the buttons above it are whole.
- **Inner-page hero on a short laptop window**: below about 750–800 px tall the hero's owner-approved floors hold (8rem top, `--space-40` bottom, `--space-56` before the first section; see Hero), so on a 1366×768 or 1280×720 laptop the Email card and the first post covers start below the first screen (the section titles above them show). Lower floors for short windows only (for example clamp(6.5rem, 17vh, 11rem) on top, as on phones) would gain about 25–35 px there and change nothing at 1440×900 or 1920×1080, but they are the owner's approved values, so that is for the owner to decide.
- **Wrapped button groups on phones**: a `.btn` is as wide as its label, so a group that wraps stacks pills of different widths (the home hero, the home closing pair and the 404 pair; the widths are in `DESIGN-notes.md`). Giving a wrapped group's buttons one width below 30em (or the hero's two outline buttons one equal-width row under a full-width primary) would make each read as one set, but it is a visible change, for the owner to decide.
- **The pointer glow vs small aqua text**: where the card glow sits right under "View details →" at the surface, the label drops to about 4.5:1 for as long as the mouse stays there.
- Firefox scrollbars are not styled (`scrollbar-color`, `scrollbar-width: thin`).
- No print styles.
- No UI error colour, by design. If validation grows beyond one note, decide here first.
- Illustration pigments are listed but not tokenized. Keep the list current when adding creatures.
- This file has not been run through `npx @google/design.md lint` yet; its front matter keeps the draft's format.

## Appendix: `:root` token block (css/style.css)

```css
:root {
  color-scheme: dark;   /* the site is dark only: native controls and autofill match */

  /* ---- Depth-driven variables (JS updates these on scroll) ----
     Defaults are the deep-water SURFACE (4m). The page darkens
     to the 12m abyss as you descend. */
  --bg-top: rgb(19, 69, 99);
  --bg-bottom: rgb(13, 52, 79);
  --text-strong: rgb(232, 244, 247);
  --text-soft: rgb(170, 206, 219);
  --line: rgba(232, 244, 247, 0.17);
  --line-strong: rgba(232, 244, 247, 0.30);
  --panel: rgba(19, 69, 99, 0.42);
  --panel-2: rgba(13, 52, 79, 0.36);

  /* ---- Fixed accents (tuned for the underwater range) ----
     Aqua = security and "you can click this"; gold = athletics only. */
  --aqua: #6fd8c6;
  --aqua-deep: #2f8f83;
  --aqua-glow: rgba(111, 216, 198, 0.14);
  --aqua-line: rgba(111, 216, 198, 0.18);
  --aqua-line-strong: rgba(111, 216, 198, 0.35);
  --on-aqua: #041018;            /* text on an aqua fill */
  --gold: #d8b26c;
  /* The timeline gives each role its own colour, by position: its dot, its
     stretch and braid of the trunk, its entry in the index and, while it
     is being read, its card. The first is aqua. Gold is not among them: it stays
     with athletics. */
  --role-1: #6fd8c6;
  --role-2: #7cc7f5;
  --role-3: #b3a4f7;
  --role-4: #f0a3d0;
  --role-5: #8fe3a2;
  --role-6: #f5a98b;
  --gold-soft: rgba(216, 178, 108, 0.16);

  /* ---- The bubble cursor (css/ui.css) ----
     An aqua ring with a white glint; over something clickable it catches
     the gold light, and it firms up when pressed. Its faint aqua body and
     glow are --aqua-line. */
  --bubble-ring: rgba(111, 216, 198, 0.65);
  --bubble-ring-press: rgba(111, 216, 198, 0.9);
  --bubble-glint: rgba(255, 255, 255, 0.75);
  --bubble-glint-fade: rgba(255, 255, 255, 0.18);
  --bubble-ring-hover: rgba(216, 178, 108, 0.85);
  --bubble-shade-hover: rgba(216, 178, 108, 0.22);
  --bubble-glow-hover: rgba(216, 178, 108, 0.28);

  /* ---- Semantic names for the depth vars: components use these ---- */
  --foam: var(--text-strong);
  --mist: var(--text-soft);
  --hairline: var(--line);
  --hairline-strong: var(--line-strong);
  /* the footer's own ground: firmer than the glass panels, so the moving
     ocean shows only faintly behind its text (js/core.js follows the depth) */
  --footer-ground: rgba(13, 52, 79, 0.70);

  /* ---- Raised surfaces (pop-up, toast, thank-you box) ----
     Navy from the depth ramp's 0.40 and 1.00 stops, so raised UI reads as
     deeper water. Pair the gradient with the solid colour: forced colours
     drop gradients and keep the solid one. */
  --surface-raised: linear-gradient(180deg, rgba(11, 46, 71, 0.97), rgba(4, 13, 24, 0.98));
  --surface-solid: #0b2e47;
  --scrim: rgba(4, 13, 24, 0.72);
  --shadow-float: 0 18px 50px rgba(0, 0, 0, 0.45);
  --shadow-modal: 0 30px 80px rgba(0, 0, 0, 0.6);

  --focus-ring: 2px solid var(--aqua);
  --focus-offset: 3px;

  /* ---- Type ---- */
  --font-display: 'Fraunces', 'Fraunces Fallback', Georgia, serif;
  --font-body: 'Instrument Sans', -apple-system, 'Instrument Sans Fallback', sans-serif;
  --font-mono: 'JetBrains Mono', 'SF Mono', monospace;
  /* reading sizes: long-form, scanning copy (cards, timeline, excerpts,
     footer, inputs), one title size, one label size. Nothing meant to be
     read is smaller than a label, except the depth-gauge readout. */
  --text-body: 1.0625rem;
  --text-body-sm: 1rem;
  --text-title: 1.3rem;
  --text-button: 0.875rem;
  --text-label: 0.8125rem;
  --text-micro: 0.625rem;
  /* display sizes: fluid between phone and desktop */
  --text-hero: clamp(3rem, min(9.5vw, 17vh), 7.5rem);   /* home h1; 17vh: on a short window (below about 706px tall) the height sizes it, so the buttons stay on the first screen (HERO); the 3rem floor still grows with the font size */
  --text-page: clamp(2.6rem, 7vw, 5.4rem);        /* inner-page and 404 h1 */
  --text-section: clamp(1.625rem, 4.2vw, 3.1rem); /* section h2; the floor keeps phone section titles below the hero tagline */
  --text-stat: clamp(2.4rem, 4.5vw, 3.6rem);      /* "By the numbers" */
  --text-sub: clamp(1.3rem, 2.8vw, 2rem);         /* split-layout h3; the floor (the card-title size) keeps it well below the section h2 above it on phones (20.8px under 26px) */
  --text-popup: clamp(1.5rem, 2.8vw, 2rem);       /* pop-up and thank-you titles */
  --text-lead: clamp(1rem, 1.6vw, 1.2rem);        /* hero subtitle */
  --leading-title: 1.25;       /* card, timeline and blog-card titles */
  --track-label: 0.08em;       /* uppercase mono labels (≤ 0.1em) */
  --track-tag: 0.02em;

  /* ---- Shape ---- */
  --radius-xs: 3px;            /* small details: focus-ring corners, the lane rope's ends */
  --radius-sm: 10px;           /* inputs, pop-up media */
  --radius-md: 14px;           /* cards, toast */
  --radius-lg: 18px;           /* feature panels, pop-up */
  --radius-pill: 999px;
  --radius-round: 50%;

  /* ---- Motion ----
     Every transition and animation names one of these. Only the loop
     lengths (the "Descend" line, the marquee), the entrance delays (the
     hero's, the thank-you check's) and the 3 s fail-safes are written as
     literals. Feedback is timed by kind, not by component: one speed for
     every press, every hover or focus colour, every nudge and every lift,
     so all the parts of a control answer on one beat. Two kinds may share
     a value and still keep a token each (--dur-nudge and --dur-fast,
     --dur-lift and --dur-mid), so retiming one never moves the other. */
  --ease-out: cubic-bezier(0.19, 1, 0.22, 1);
  --ease-out-cubic: cubic-bezier(0.33, 1, 0.68, 1);
  --ease-soft: cubic-bezier(0.4, 0, 0.2, 1);
  /* feedback: press, hover and focus, a click's answer */
  --dur-press: 0.12s;          /* press states (scale) */
  --dur-hover: 0.2s;           /* every hover and focus colour, edge, fill and glow (--hov too) */
  --dur-nudge: 0.25s;          /* small moves: nudges, underline wipes, the magnetic pull, the close turn, "Link copied" */
  --dur-lift: 0.3s;            /* card lifts (and the project-card tilt) */
  /* overlays and the navbar */
  --dur-fast: 0.25s;           /* opening fades that answer at once (pop-up panel, phone menu), the shrink into a card */
  --dur-mid: 0.3s;             /* the loader's fade, the pop-up scrim, the panel's fade-out */
  --dur-base: 0.35s;           /* the pop-up panel's rise, the thank-you check */
  --dur-shift: 0.4s;           /* the navbar turning solid, the phone menu closing, the grow out of a card */
  /* entrances */
  --dur-reveal: 0.5s;          /* scroll fade-ins, the tip's entrance */
  --dur-intro: 0.5s;           /* the intro's water fill; partials/head.html lifts it after the same 0.5 s */
  --dur-zoom: 0.6s;            /* the blog-cover zoom: decorative, the one hover motion past --dur-lift */
  --dur-slow: 0.9s;            /* the hero's fade-ups, first page of a visit */
  --dur-rise: 1s;              /* the hero title rising through its line mask, first page of a visit */
  --dur-rise-repeat: 0.6s;     /* the hero entrance on later pages of a visit (html.dived) */

  /* ---- Spacing ----
     A spacing scale on a 4px base for margins, paddings, gaps and the
     small offsets of fixed UI: 2px steps below 24px (4, 6, 8 … 22),
     where text and labels sit close together and a 4px jump would show,
     4px steps from 24 to 48px, and 8px steps from 48 to 72px. Each token
     is named by its size in px at the default 16px root (it grows with
     the visitor's font size, as rem does). --section-y, --pad-x and
     --gutter (Layout) are the fluid page rhythm and stay as they are.
     Kept off the scale, on purpose: a value
     whose nearest step would re-wrap text or a row of tags, chips or
     buttons, or move something by more than 1px (a box 1.6px taller,
     or small moves adding up down a list); the ones repeated for one job
     are named below, the others say so where they are used. Also
     one-off geometry (the 44px hit areas' negative margins, em-based
     offsets set against a font). */
  --space-4: 0.25rem;
  --space-6: 0.375rem;
  --space-8: 0.5rem;
  --space-10: 0.625rem;
  --space-12: 0.75rem;
  --space-14: 0.875rem;
  --space-16: 1rem;
  --space-18: 1.125rem;
  --space-20: 1.25rem;
  --space-22: 1.375rem;
  --space-24: 1.5rem;
  --space-28: 1.75rem;
  --space-32: 2rem;
  --space-36: 2.25rem;
  --space-40: 2.5rem;
  --space-44: 2.75rem;
  --space-48: 3rem;
  --space-56: 3.5rem;
  --space-64: 4rem;
  --space-72: 4.5rem;
  /* Kept exact, off the scale, and named because each does one job in
     more than one place (a value that recurs in unrelated jobs, such as
     0.7rem or 0.45rem, is written out in each, so changing one job doesn't
     move the others; DESIGN.md, Layout > Spacing scale, lists every value
     kept off the scale and why) */
  --grid-gap: 1.4rem;         /* between cards (.grid-2, .grid-3): it sets their width */
  --action-gap: 1.1rem;       /* between the buttons of a row (.hero-cta, .btn-row) and the footer's icons */
  --trunk-gut: 2.125rem;      /* the timeline: the strip left of the cards that holds the trunk line (5.375rem from 61.3125em) */
  --tag-pad-y: 0.3rem;        /* page tags and pop-up tags, top and bottom */
  --bar-y-slim: 0.8rem;       /* the navbar's top and bottom padding with scripts */
  --footer-link-y: 0.65rem;   /* between footer rows (on touch, the links' own padding) */
  --popup-pad: 2.6rem;        /* the pop-up's and the thank-you box's top and sides */
  --popup-gap: 1.6rem;        /* in the pop-up: under the subtitle and the link row, above the tags' rule, and (phones) under the content */
  --popup-flow: 0.9rem;       /* in the pop-up's write-up: under each paragraph and each list */

  /* ---- Layout ----
     Content locks at --container; on wider screens the side margins
     (--gutter) grow instead, so the navbar, hero, sections, footer and
     lane dividers stay aligned. Below ~1380px (86em) the gutter is
     --pad-x. The lock is in rem (1240px at the default 16px), so it grows
     with the browser's font size as the em breakpoints do: in px, a 26px+
     font on a wide window left the desktop bar too narrow for its links
     (the wordmark ran into Home, the Resume pill split over two lines)
     while the window stayed too wide, in em, for the phone nav. */
  --pad-x: clamp(1.25rem, 5vw, 5rem);
  --container: 77.5rem;
  --gutter: max(var(--pad-x), calc((100% - var(--container)) / 2));
  --section-y: clamp(5rem, 12vh, 9rem);
}

/* Increase Contrast: the edges of cards, inputs, tags and buttons reach
   3:1 against the water (foam at 50%: about 3.5:1 at the surface, 5:1 in
   the abyss; the strong line at 70%). This sets the semantic aliases, not
   --line/--line-strong, which js/core.js writes inline on <html> and which
   would win over any rule here. */
@media (prefers-contrast: more) {
  :root {
    --hairline: rgba(232, 244, 247, 0.5);
    --hairline-strong: rgba(232, 244, 247, 0.7);
  }
}
/* Reduce Transparency: the pop-up's scrim is firmer, the abyss at 92 %
   (css/ui.css also drops its blur), so the page behind an open pop-up or
   the thank-you box hardly shows. The glass panels: GLASS below. */
@media (prefers-reduced-transparency: reduce) {
  :root {
    --scrim: rgba(4, 13, 24, 0.92);
  }
}
```

Local custom properties set elsewhere: `--hov` (registered with `@property` in `style.css`: a control's hover or focus, 0 to 1, see Motion › Rules), `--on` (registered beside it, and inherited: 1 on the timeline role being read and on its index entry, see Motion › Rules), `--h` (a timeline role's colour, one of `--role-1` to `--role-6` by position, set on `.timeline-item` and on the index's `li`), `--trunk-side` (the index column's width, 15.625rem, on `.trunk-indexed` from 61.3125em), `--mx`/`--my` (the card glow's position, set by `core.js` on mouse move), `--d` (a reveal's stagger delay), `--bar-inset` (the pop-up bar's inset, `ui.css`), `--sheet-top` (the pop-up panel's top edge, set by `modals.js` for the "Link copied" pill, which sits above it up to 700 px wide), `--sheet-dim` (how much of the scrim shows while the phone sheet is swiped, 1 to 0, set by `modals.js` on the backdrop) and `--tip-room` (the room the first-visit tip takes at the bottom of the screen, set by `toast.js` on `<html>` while it shows, for `html.tip-open`'s `scroll-padding-bottom`).

Layers (z-index, used in place): water gradient −2 · ocean canvas −1 · hero, sections, lane dividers, marquee, footer 1 · stretched card links 1 (pop-up bar 2) · depth gauge 90 · navbar 100 · phone menu 101 · menu and Still water buttons 102 · tip 950 · pop-up and thank-you 9000 · loader 10000 · skip link 10001 · cursor trail 99998 · bubble 99999. The timeline's trunk canvas has no z-index: it sits in its section's layer, under the cards and the index that follow it in the page.
