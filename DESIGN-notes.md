# Design notes: history and measurements

`DESIGN.md` is the design system as it is built: tokens, rules, components, states and their reasons. This file keeps what sits behind some of those rules: how values were arrived at, and what was measured when they were. It holds no rules. The numbers were measured in October 2026 against the working copy of the time, and later edits will move them, so re-measure before relying on one. Add to this file when you measure something worth keeping; put the rule it supports in `DESIGN.md`.

## Spacing scale (October 2026)

How it was folded: every value that is not kept exact (the lists in `DESIGN.md`, Layout › Spacing scale) went to its nearest step, a move of 0.8 px at most. A first pass also folded the kept-exact values. It moved single values by up to 1.6 px and, down long runs, added up to 7–21 px (the phone's stat tiles, footer and pop-up lists), so they went back to their exact values.

How it was checked: against the copy from before the scale, element by element inside every component on every page at 1440 × 900 and 390 × 844, with pop-ups and the phone menu open. Nothing moved or resized by more than 1.4 px, and almost everything by less than 1 px. The largest moves left were deep in long pop-ups, where 0.4–0.8 px moves meet: the CompTIA pop-up's content ended 1.4 px lower (its kicker gap and bottom padding grew 0.8 px each) and LLM PackageGuard's links sat 1.35 px higher (each figure's gaps lost 0.4 px). Elsewhere, a feature panel's highlight line sat 1.2 px lower, and on phones the footer's last column sat 1.2 px higher. Across a whole section, a role with one row of tags became 0.65 px taller (the shared tag padding), so the timeline on /experience ended 2.6 px lower at 1440 (1.3 px on a phone). (That was the timeline as it stood before the December 2026 redesign: roles set straight on the water beside a rail, 3.2rem apart.)

Values kept exact because they decide where something wraps were found by checking every 1–2 px from 320 to 1440 px wide: at some width, the nearest step re-wrapped text or moved a tag, chip or button to another row.

Tags: before the scale, page tags had 0.28rem top and bottom and pop-up tags 0.32rem. The shared `--tag-pad-y`, 0.3rem, is within 0.64 px of each. On the scale's 6 and 8 px row gaps the tag rows drifted 0.6 px a row, about 2.5 px by a fifth row on phones, hence the 0.4rem and 0.55rem row gaps.

"Link copied": before the scale the pill had its own 0.3rem top and bottom. The fold pointed it at `--tag-pad-y` (the same value); a later review gave it its literal back, so the tags' token is used by the tags alone and a change to them can't resize the pill.

Navbar: the contents' offset while the bar is clear is `--space-18` minus `--bar-y-slim`, 5.2 px. At 5.2 px the active link's 1 px underline was smeared over two pixel rows at the top of every page, so it is rounded to 5 px.

Feature-panel illustrations: the 84 px illustration was an inline SVG, and the line box around it (a 3rem one on About's panels) added 22 px and 8 px of hidden room under its margin. It is a block now, and its gaps (2.625rem on About's two panels, 1.875rem on the home athletics panel) are those old gaps within 0.2 px.

## Blog covers (October 2026)

Mean brightness of every cover instance at 1440 and 390, against the owner's aim of about 110–160 of 255 (the athlete photo's level):
- the athlete photo (no veil): 123–148
- the certificate (veil 0.4): 147–156; unveiled it was 233–239
- "Welcome" (veil 0.4): 129–134
- Zero Trust (`.cover-top`, veil 0.3): 121–133, and 112–117 while zoomed on hover; at 0.4 the strip sank to 98–105 on desktop

No veiled cover kept any near-white pixels.

## Card titles

The Adversarial ML card now shows the pop-up's own title, "Adversarial ML & LLM Supply Chain Security"; it used to say "Adversarial Machine Learning & …".

## Inner-page hero entrance

The sub-line on inner pages used to start 0.5 s after the title, as on the home page. Because the first section shares the first screen and fades in at once, the cards arrived before the line above them. At 0.12 s they were still about 0.1 s ahead of it. The sub-line now starts with the title.

## Type sizes (October 2026)

Rendered at 1440 px the pages used 13 sizes (the intro loader aside; the hero h1's two lines are 1.06em and 0.58em of `--text-hero`): 10, 13, 14, 16, 17, 19.2, 20.8, 32, 49.6, 57.6, 69.6, 86.4 and 127.2 px. The December 2026 timeline redesign added one on /experience: the entries of its index of roles, 0.95rem (15.2 px). The contact page's hero list (30 December 2026) added one more: its two role headings, 1.15rem (18.4 px).

The split-layout h3 (`--text-sub`): at its 1.3rem floor it is 20.8 px under the section h2's 26 px on phones; at a 1.5rem floor it was 24 under 26, nearly one rank. It sits at the floor up to about 743 px wide, and at 1440 it is 32 px under 49.6 px.

## Values kept off the spacing scale: what the nearest step did

- Skip link, top and bottom: 0.75rem made it 1.6 px taller.
- Buttons, top and bottom: 1rem made every button 1.6 px taller.
- Skill chips, top and bottom: 0.5rem made every chip 1.6 px taller.
- Stat tiles, top and bottom: 2.5rem made each tile 3.2 px shorter.
- The gap between roles (3.2rem, until the December 2026 timeline redesign: the role cards now sit `--grid-gap` apart): 3.25rem moved each role 0.8 px down.
- The desktop nav's gaps: 2.25rem's six wider gaps moved Home 4.8 px left.
- The feature panels' illustration gaps (2.625rem and 1.875rem): the nearest steps moved the text about 2 px.

## Home hero on short windows

Before the short-window rules, a short laptop window cut the hero's button row at the bottom edge, showing only the tops of the buttons: a 1366×768 laptop's 625–657 px, and a 1080p one at 150 %'s 555–590 px. With them, at 1280–1920 px wide, the room left below the row is 3 px at 544 px tall, 14 at 560, 39 at 600 and 55 at 1366×625. About 1024 px wide, 496–543 px tall still cuts it (before the rules that width cut it at 511–567). At 1366×625 the meta line's last pixel row of glyphs sits on the bottom edge.

## Inner-page hero on short laptop windows

At 1366×657 and 1280×631 the padding sits at its floors, and the hero ends at 489 px on /contact, /blog and /projects (on /contact still, measured again on 30 December 2026 with the list beside its title). The first screen then shows the first section's title on every page (on /contact at 1280×631, all but the last 9 px of its line), the top of the story on /about, of the first project cards, and of the first role on /experience (at 1366×657; measured before the December 2026 timeline redesign, when a role was not yet a card). The /blog covers start just below the fold. On /contact the top of the form used to show; since 30 December 2026 the section's header sits above the row of cards and form, which starts at 754 px, about 100 px below the fold.

## Depth gauge

Sized to its widest label, the gauge moved 3 px between deep and shallow pages, and again as the value passed 10 m; the fixed 2.25rem width ended that. At 1101 px wide it is 15 px clear of the content column.

## Whale and anglerfish in front of text

The whale's body has a relative luminance of about 0.04, over water of 0.014–0.034 in its band. The anglerfish's is about 0.044, over 0.006–0.013. Mist in front of the near-layer whale drops to about 5:1 over its brow and to about 3.5–4:1 over its pale belly band (aqua about the same); over the anglerfish it is about 5.6:1, and about 1.3:1 for the few pixels over its glowing lure.

## Wrapped button groups on phones

At 320 px the home hero's three buttons are 187, 177 and 144 px wide, flush left; at 390 "View projects →" sits alone over "Get in touch →" and "Resume ↗". The home closing pair is 177 and 187 px, centred; the 404 pair 200 and 187 px.

## Round 3 fixes (October 2026)

- First-visit tip at a large text size: before, at 320×568 with a 175 % text size it covered 73 % of the screen with a 98 px text column, sat over all three hero buttons, and its ✕ covered the navbar's menu button. At 390×844 and 200 % it covered 49 %. The ✕'s room now stays 44 px, the width grows with the text, the icon goes below 18em, and the height is capped short of the navbar. At 320×568 and 175 % it now covers about 42 % with a 187 px column, and the worst case measured is 48 % at 320×640 and 200 %. It waits until the hero's buttons are clear of it, so at the default size it still shows at the same scroll position as before (600 px at 390×844, 500 at 320×568, 600 at 1440×900).
- Pop-up kicker at a large text size: with the clearance in rem (6.5rem, 6.25rem on phones), a 200 % text size left the label a 90 px column at 390 px wide, and words split mid-word ("CERTI / FICAT / ION"), from 150 % up. In px and dropped once the label sits below the buttons, every kicker word stays whole from 360 px wide up to 200 %. At 320 px and 200 %, "Certification" and "Authentication" are longer than the whole line and still break.
- Pop-up first frames: with the panel nested in the fading backdrop, the two ease-in-out fades multiplied. The panel was 1.1 % visible at 50 ms, 4.6 % at 66 and 28 % at 100, while most of the grow from the card had already happened. Now it is 32 % visible at 16 ms, 77 % at 50 and 95 % at 100 (desktop grow and phone sheet alike).
- Phone nav with a slow later script: before, with `ocean.js` or `modals.js` held back 4.5 s, the `nav-late` fall-back fired at 3 s. That moved the home hero 102 px down and back (two layout shifts of about 0.16 each). Now `nav-ready` is added when `core.js` runs, and nothing moves. A late `core.js` still gets the fall-back.
- Stat counters: Fraunces has no tabular figures (`tabular-nums` left '111' at 69.2 px and '000' at 104.6 px, with or without it), so a counting value changed width with every step: the 200+ counter's text changed width 115 times in its 1.6 s (from 103 to 119 px between 171 and 180 alone) and its "+" swung up to about 15 px sideways. With each digit in a cell sized from the final value, the "+" holds one position for each number of digits (one, two, three) and the last counting frame is within 0.03 px of the plain final text, at 1440 and 390 px wide; the tiles' height doesn't change.
- The ocean's ripple: a resting pointer leaving or entering the window moved the light web's nodes near it by up to 23.8 px in one frame (normal drift 0.06 px), turning Still water off with the pointer on its button 23.4 px, and closing a pop-up after the pointer had moved 21.5 px. Eased, the largest step in each of those is 2.2–2.4 px; a glide off the window's edge at about 1,500 px/s moves them 2.3 px on the frame it leaves (10 px on the frames before, which follow the pointer).

## Fallback fonts (October 2026)

- Widths, measured in headless Edge on Windows for every text block in `<main>` on the six pages, the web font against the local face at the same size, weight and style (total width, web ÷ local): Fraunces roman 1.007 at section-title sizes (30–60 px, at 1440 px wide), 1.065 at the 20.8 px card and timeline titles, 0.88 at the hero titles' 86 px; Fraunces italic 0.897 at section-title sizes and 0.76 in the hero titles; Instrument Sans 1.018 against Arial at reading sizes (0.92 to 1.11 line by line). Fraunces narrows as its optical size grows, so no one `size-adjust` fits every size: 100 % (roman), 90 % (italic) and 101.8 % (Arial) match the section titles and the reading text, where a different line break moves what is below it.
- Vertical metrics (the canvas font bounding box, per em): Fraunces 0.98 / 0.26, Georgia 0.92 / 0.22, Instrument Sans 0.97 / 0.25, Arial 0.91 / 0.21.
- Layout shift on a first, uncached visit (150 ms latency, 1.6 Mbps; the fonts in at about 3 s), before → after: About 0.089 → 0.006 at 1440×900, 0.086 → 0.001 at 1280×720 and 0.002 → 0.003 at 390×844 (a 1 px move of one paragraph either way); home 0.0015 → 0.0003 and 0.0024 → 0.0006; /projects at 390 0.0068 → 0; every other page and size at most 0.0013 before and 0.0004 after. On About the section title "Technical depth, research instinct" took two lines in Georgia's wider italic and one in Fraunces, so everything under it rose 53 px when the font came in; what is left is the navbar's links (Instrument Sans at 500 is a little wider than the resized Arial).
- Once the fonts are in nothing changes: every element on the six pages and the 404 lays out to the same box, at 1440 and 390 px wide, with the old stacks and the new.

## Content lock at a large browser font size (October 2026)

- Before, with `--container: 1240px`, headless Edge with the browser's default font size set to 26 px (`Page.setFontSizes`, as a custom size in Edge or Chrome settings or Firefox's default size) at 1536×900, the wordmark ended 0 px before Home, the Resume pill wrapped to two lines (95 px tall instead of 50) and the bar was 134 px tall instead of 94. The same at 26 px from 1536 to 2560 px wide, 28 px from 1600, 32 px from 1920 and 40 px at 2560: 1240 px is only 31 to 48 em at those sizes, while the windows (57 em and up) stay wider than the 56.25em phone-nav switch.
- After (`77.5rem`), 98 combinations of 16, 20, 24, 26, 28, 32 and 40 px by 1280 to 2560 px wide on home and About all keep one row: Home 113 to 815 px clear of the wordmark at 26 px and up, the Resume pill on one line, Still water inside the window. Just past the switch (56.4 to 56.5 em, at 18 to 36 px) the wordmark keeps more room before Home than the links have between them (47 against 36 px at 18 px, 133 against 72 at 36 px), as at the default size.
- At the default 16 px nothing moves: every element on the six pages and the 404 lays out to the same box (within 0.01 px of one of two runs before the change) at 1280, 1440, 1920 and 2560 px wide and at 390×844, with and without reduced motion, and also at 20 px on a 1280 px window. Full-page screenshots at 1440 and 1920 under reduced motion and Still water match a render with the old value injected, pixel for pixel. The content column now grows only where the font is larger than 16 px and the window wider than about 86 em.

## Motion timed by kind (December 2026)

Measured in headless Edge at 1440×900 and 390×844, every frame, against an unchanged copy of the site.

- Hover feedback: before, the durations followed each component. On a project card's hover the lift was 90 % there at 145 ms, the tags' edges at 200 ms, and the card's edge and pointer glow at 295 ms (both 99 % at 400 ms); the project label was already aqua on the first frame. With colour 0.2 s and lift 0.3 s the edge, tags, label and glow are 90 % there at 137 ms and 99 % at 183 ms, the lift 90 % at 101 ms; "View details →" still 90 % at 83 ms. The two underline wipes had been 0.45 s (nav) and 0.4 s (`.link-underline`), the 4 px nudges 0.25, 0.3 and 0.35 s; all are 0.25 s now.
- Hero on later pages of a visit, timed from the title's first moving frame (before → after, 90 % / 99 %): the name line 297/581 → 178/345 ms, the second line 414/697 → 239/406 ms, the home sub-line 764/1020 → 278/445 ms, the buttons 914/1170 → 328/495 ms, the meta line 1164 → 428 ms, "Descend" 1264 → 478 ms; on /about the second line 418 → 240 ms. The first page of a visit is unchanged (within 25 ms, run to run).
- Counters: the true figures read at 1021–1299 ms at 1.6 s and 640–813 ms at 1 s (desktop; 778–878 ms on a phone scrolled through the grid, every row counting). A second home load in the same tab counted again before; now it shows the HTML values and never drops to 0.
- "Link copied", from the click: before, 10 % at 48 ms, half at 92 ms, 90 % at 164 ms, whole at 242 ms; entering on `--ease-out`, 10 % at 8 ms, half at 30 ms, 90 % at 80 ms, whole at about 200 ms. The exit is the same frame for frame.
- Thank-you check: before, whole from the first frame while the box was still at opacity 0 and 22 px down. Now it starts at 0.12 s (the box 96 % in), is 90 % opaque at about 230 ms and settles at about 410 ms, the same on a second send.

## Timeline fixes and the contact page (30 December 2026)

- Role colours on the card being read: the title, the number and "View details →" against the tinted ground of their own card, on /experience at 1440×900: 5.86, 5.82, 5.42, 6.48, 8.31 and 7.24:1 for roles 1 to 6.
- Timeline dot: before, `--hov` was set on the card only and doesn't inherit, so the dot (the card's `::before`) filled only while its role was being read. Set on the `::before` too, the dot fills with the role's colour on hover and on keyboard focus.
- Timeline dates on narrow phones: before, beside its number and rule, a date range with two months was a few pixels wider than the card's line at 320 px, and its last year dropped to a second line ("Jul 2026 – Sep" over "2026"). With the rule closed up to 0.4rem a side up to 22.5em wide and the row balanced, every date range is one line at 320, 330, 360 and 390 px.
- Contact row: at 1440×900 and 1024×768 the tops and feet of the four cards and of the form match to the pixel, each card 141 px tall (a 630 px row: four cards and three `--space-22` gaps).
- Contact first screen, at the default text size. The hero ends at 519 px at 1440×900 and 551 px at 1920×1080, and the row of cards and form starts at 814 px and 871 px: the first 86 px of the Email card and the form show at 1440×900, the whole Email card at 1920×1080. At 1366×768 the row starts at 769 px, 1 px below the fold; at 1280×720 at 759 px. Beside the title the list is 274 px tall and the title's column 321 px (1440×900), so the list adds no height to the hero. On a phone the list is under the sub-line: at 390×844 the hero ends at 760 px, the section's eyebrow shows under it and the Email card starts at 985 px; at 320×568 the hero is 803 px tall, so the first screen ends inside the list.
- Contact hero list just above 900 px: at 903 and 912 px wide the list has wrapped under the title's column but is still 400 px wide with its rule down the left side; at 930 px the two sit side by side, and at 900 px it is the full-width list with the rule above it.

## Timeline fixes, second round (30 December 2026)

- Role cards at a large text size: before, with the root font size at 150 % or 200 % on a 320, 390 or 414 px wide screen, the cards' right edge sat at 430 to 515 px, past the screen: a card could not be narrower than its longest word, and a role's date had to stay beside its number. With `.timeline` a `minmax(0, 1fr)` column, the date row free to wrap and, below 16em, the strip at 1.0625rem, the cards' padding `--space-16` and a date free to break anywhere, the right edge is inside the screen in all six cases: at 280 px on a 320 px screen at 200 %.
- The same with the browser's own text size (headless Edge, `Page.setFontSizes`, so the em media queries follow it and the rules below 16em apply): at 320 px wide and 32 px text the page was 376 px wide after the first push of the redesign and is 328 px again, what it was before the redesign (no visible box is past the screen there; the 8 px were there before); the cards end at 280 px. At 390 and 414 px wide with 32 px text, and at 320 px with 24 px, the page is as wide as the screen. At the default size every role's date is one line at 360, 361, 375 and 390 px.
- Reduce Transparency: before, the role cards' rule sat in GLASS, ahead of the card's base rule in TIMELINE, and lost to it (a media query adds no weight), so the role cards stayed glass (`--panel`). Moved after the base rule, it applies: the role cards measure 94 % solid, the same as the other cards.
- A `#role-…` address: with `scroll-margin-top: max(0px, 42vh - 5rem - var(--space-24))` on the card it names, the card lands on the reading line and is the one marked as being read, at 1440×900, 1920×1080 and 390×844.
- The trunk's fail-safe: with `js/trunk.js` blocked, the plain rail of the no-script page shows after 3 s. Under reduced motion the wait is dropped with every other delay, so the rail is there from the start and goes when the script takes over.
- The trunk's drawing rate: a frame less than 9 ms after the last is skipped (it was 15 ms): every frame up to a 100 Hz screen, every second one from 120 Hz, every third at 240 Hz, so 60 to 100 drawings a second.
