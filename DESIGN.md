---
name: Darshan Karna
description: A street of hand-painted Kathmandu enamel signboards; every piece of work is a shop with its own lettered sign.
colors:
  signal-red: "#c2241a"
  signal-red-deep: "#9a1a12"
  ultramarine: "#1e3a9e"
  ultramarine-deep: "#152a75"
  chrome-yellow: "#f3b70e"
  leaf-green: "#20702f"
  leaf-green-deep: "#175322"
  tin-white: "#eceae3"
  sign-ink: "#151412"
  sign-ink-soft: "#3a3833"
  shutter-metal: "#a3a098"
  shutter-groove: "#8c8981"
  shutter-ridge: "#b6b3ab"
typography:
  display-devanagari:
    fontFamily: "Rozha One, Hind, serif"
    fontSize: "clamp(4.25rem, min(15.5vw, 19vh), 14.5rem)"
    fontWeight: 400
    lineHeight: 1.05
  display-latin:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(3.4rem, min(13.2vw, 16.5vh), 12.5rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  headline-devanagari:
    fontFamily: "Rozha One, Hind, serif"
    fontSize: "clamp(2.6rem, 6vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 1.1
  headline-latin:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 4.6vw, 3.75rem)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "0.005em"
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 800
    letterSpacing: "0.02em"
  body:
    fontFamily: "Hind, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.95rem + 0.25vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 800
    letterSpacing: "0.02em"
  small:
    fontFamily: "Hind, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 500
    lineHeight: 1.45
rounded:
  inset: "4px"
  sign: "6px"
  board: "10px"
  dialog: "12px"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  section-y: "clamp(5rem, 11vw, 9rem)"
components:
  button-red:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.tin-white}"
    typography: "{typography.title}"
    rounded: "{rounded.sign}"
    padding: "0.55rem 1.3rem 0.45rem"
    height: "48px"
  button-red-hover:
    backgroundColor: "{colors.signal-red-deep}"
  button-blue:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.tin-white}"
    typography: "{typography.title}"
    rounded: "{rounded.sign}"
    padding: "0.55rem 1.3rem 0.45rem"
    height: "48px"
  button-blue-hover:
    backgroundColor: "{colors.ultramarine-deep}"
  button-green:
    backgroundColor: "{colors.leaf-green}"
    textColor: "{colors.tin-white}"
    typography: "{typography.title}"
    rounded: "{rounded.sign}"
    padding: "0.55rem 1.3rem 0.45rem"
    height: "48px"
  button-green-hover:
    backgroundColor: "{colors.leaf-green-deep}"
  button-yellow:
    backgroundColor: "{colors.chrome-yellow}"
    textColor: "{colors.sign-ink}"
    typography: "{typography.title}"
    rounded: "{rounded.sign}"
    padding: "0.55rem 1.3rem 0.45rem"
    height: "48px"
  button-tin:
    backgroundColor: "{colors.tin-white}"
    textColor: "{colors.sign-ink}"
    typography: "{typography.title}"
    rounded: "{rounded.sign}"
    padding: "0.55rem 1.3rem 0.45rem"
    height: "48px"
  button-ink:
    backgroundColor: "{colors.sign-ink}"
    textColor: "{colors.chrome-yellow}"
    typography: "{typography.title}"
    rounded: "{rounded.sign}"
    padding: "0.55rem 1.3rem 0.45rem"
    height: "48px"
  plate:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.tin-white}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.85rem 0.2rem"
    height: "44px"
  plate-hover:
    backgroundColor: "{colors.ultramarine-deep}"
  plate-primary:
    backgroundColor: "{colors.chrome-yellow}"
    textColor: "{colors.sign-ink}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.85rem 0.2rem"
    height: "44px"
  plate-here:
    backgroundColor: "{colors.tin-white}"
    textColor: "{colors.ultramarine}"
    rounded: "{rounded.pill}"
  plate-mobile:
    rounded: "{rounded.sign}"
    padding: "0.35rem 0.5rem 0.3rem"
    width: "3.25rem"
  input:
    textColor: "{colors.sign-ink}"
    rounded: "{rounded.inset}"
    padding: "0.7rem 0.85rem 0.55rem"
    height: "48px"
  shop-sign-red:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.tin-white}"
    rounded: "{rounded.sign}"
  shop-sign-blue:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.tin-white}"
    rounded: "{rounded.sign}"
  shop-sign-yellow:
    backgroundColor: "{colors.chrome-yellow}"
    textColor: "{colors.signal-red}"
    rounded: "{rounded.sign}"
  shop-sign-ink:
    backgroundColor: "{colors.sign-ink}"
    textColor: "{colors.chrome-yellow}"
    rounded: "{rounded.sign}"
  shop-sign-green:
    backgroundColor: "{colors.leaf-green}"
    textColor: "{colors.tin-white}"
    rounded: "{rounded.sign}"
  hanging-tag:
    rounded: "{rounded.sign}"
    padding: "0.85rem 1.2rem 0.7rem"
---

# Design System: Darshan Karna

## Overview

**Creative North Star: "The Signboard Street"**

The site is a Kathmandu street of hand-painted enamel signboards. Every section is one flat colour field, every major heading is a lettered sign that pairs Devanagari with condensed Latin, and every project is a shop hanging off a shared overhead cable. Enamel is flat: no gradients anywhere, no glass, no blur used as a surface. Depth comes from two physical facts only: painted lettering casts a hard painted shadow, and tin boards hang a little off the wall.

Signs are objects, not cards. They hang on wires from a cable or a nail, swing on damped springs when the street moves past them, and carry painted keylines (concentric inset rings) around their edge, the way a sign painter outlines a board. Size is billing: the featured project's sign is physically the largest on the street, and the hero board is the largest lettering on the site.

The world refuses the dark-hero-plus-card-grid developer template and AI-generated aesthetics (purple/blue gradients, glassmorphism, neon on black, centred hero over icon cards).

**Key Characteristics:**
- Flat enamel colour fields; one field owns each section.
- Latin and Devanagari paired on every major sign, at equal weight.
- Painted keylines made of stacked inset rings, never a hairline border.
- Offset zero-blur painted shadow on lettering and painted trade emblems only.
- Soft hang shadow on every board, card, button and panel.
- Hanging objects on damped springs, driven by scroll velocity and pointer.
- Numbered house-number plates as navigation (०१ to ०४).

## Colors

A full enamel palette of six paints; each section is painted in one of them and the others letter on top of it.

### Primary
- **Signal Red** (`signal-red`): the hero board, the featured shop sign, the primary send button, the rate-list header, keylines on tin boards, the stamp. Darkened from the contract's #D42A1F for legibility (see The Legible Enamel Rule).
- **Signal Red Deep** (`signal-red-deep`): hover state of red plates and buttons; small red text on tin and yellow (error text, rate-list notes, tag Devanagari on tin and yellow, fact labels on the yellow dialog).

### Secondary
- **Ultramarine** (`ultramarine`): house-number nav plates, the Write-to-me field, the blue shop sign and dialog, rate-list group headings on tin, input focus border.
- **Ultramarine Deep** (`ultramarine-deep`): hover state of blue plates and buttons.

### Tertiary
- **Chrome Yellow** (`chrome-yellow`): the hero Latin name, the tagline strip, the Tools field, Devanagari on headings, plate numbers, keylines on red and green boards, the focus ring and text selection.
- **Leaf Green** (`leaf-green`): the About field, the cricket shop sign and its dialog. Darkened from the contract's #2E8540 for legibility.
- **Leaf Green Deep** (`leaf-green-deep`): hover state of green buttons.

### Neutral
- **Tin White** (`tin-white`): page ground, the Work street, the rate-list and letter boards, text on red, blue, green and ink.
- **Sign Ink** (`sign-ink`): body text on tin and yellow, wires, cables and nails, the painted lettering shadow, the footer and the stuck nav rail.
- **Sign Ink Soft** (`sign-ink-soft`): secondary text on tin (stack lines, hints, optional labels), thin cables, rate-list leader dots, the shutter bottom bar.
- **Shutter Metal / Groove / Ridge** (`shutter-metal`, `shutter-groove`, `shutter-ridge`): only the rolling shop shutters, as hard-stop corrugation bands (12px metal, 2px groove, 3px ridge). This is a material texture with hard stops, not a blended gradient.

### Named Rules

**The One Field Rule.** Each section is one flat enamel field (hero red, About green, Work tin, Tools yellow, Write blue, footer ink). No gradients, no tints, no two fields blended.

**The Legible Enamel Rule.** The red and green are deliberately deeper than the direction contract's values, and no later pass may restore the originals. Signal red went from #D42A1F to #C2241A: tin on red rises from 4.20:1 to 4.90:1, and chrome yellow on red from 2.79:1 to 3.25:1. Leaf green went from #2E8540 to #20702F: tin on green rises from 3.84:1 to 5.10:1, and chrome yellow on green is 3.39:1. Yellow on red or green passes only as large lettering, so it is used there only for display and headline lettering, bold labels of 20px or more, keylines and painted emblems.

**The No Small Yellow Rule.** Small yellow text never sits on red or green. On a red tag the Devanagari is tin, not yellow; small text on red and green is always tin. Small yellow text is allowed on ultramarine (5.38:1) and sign ink (10.16:1).

## Typography

**Display Font:** Big Shoulders Display, weights 800 and 900 (with Arial Narrow, sans-serif)
**Devanagari Font:** Rozha One 400 (with Hind, serif), applied to every `lang="ne"` element
**Body Font:** Hind 400, 500, 600 (with system-ui, sans-serif)
**Mono:** ui-monospace, Cascadia Code, Consolas, used only for code samples in case studies

**Character:** a high-contrast Devanagari display face lettered like a sign painter's brush, paired with a tall condensed Latin poster face set in uppercase; Hind carries reading text in both scripts.

### Hierarchy
- **Display** (Rozha One 400 over Big Shoulders Display 900, up to 14.5rem and 12.5rem, line-height 1.05 and 0.86): the hero board name only, Devanagari above Latin at equal visual weight. Takes the painted shadow.
- **Shop sign** (Rozha One up to 7.5rem, Big Shoulders 900 up to 3.4rem on the featured sign, stepping down through four sizes): project signs; size follows billing, never uniform.
- **Headline** (Rozha One 400 at 2.6 to 4.75rem over Big Shoulders 900 uppercase at 2 to 3.75rem, line-height 0.9): section sign titles, rate-list header, dialog titles. Devanagari always on top.
- **Title** (Big Shoulders 800, 1.2rem, 0.02em, uppercase): button and plate lettering.
- **Body** (Hind 400, 1rem to 1.125rem fluid, line-height 1.6): reading text, 42 to 62ch measure; lead paragraphs step up to 1.25rem.
- **Label** (Big Shoulders 800, 1.15rem, 0.02em, uppercase): form labels, contact keys, fact terms.
- **Small** (Hind 500, 0.92 to 0.95rem): stack lines, errors, rate-list notes.

### Named Rules

**The Two Scripts Rule.** Every major sign (hero, section titles, shop signs, tags, dialog titles, the rate list, the stamp) pairs Devanagari with Latin. Devanagari is never a decorative subtitle; it is set at least as large as the Latin.

**The Size Is Billing Rule.** The hero name (up to 14.5rem) and the featured shop sign (up to 7.5rem) go above the 6rem display cap on purpose, under the direction contract's "size is billing" raise. Only the hero and the featured sign may do this; every other sign stays within its step.

## Layout

Full-bleed colour fields stacked vertically, each padded by the section rhythm (`section-y`) and the side gutter (`gutter`); content is held to 78 to 82rem inside. The hero board fills the first viewport (100svh) as a single framed signboard with the name anchored to its bottom edge and the portrait hung from its top corner.

The Work section is the street. From 900px up it pins and the shop signs travel sideways under scroll; the overhead cable bundle is sized to the full street width and moves with the track. Below 900px the shops stack in one column, each hung from its own short ink bar, and the cables are hidden. Signs hang at deliberately uneven drops (2.25 to 5.5rem) so the street never reads as a grid.

One screen per section: on desktop every field is exactly one viewport tall (the Write field plus the footer share one). Type and spacing scale with viewport height, and `src/ui/fit.js` zooms a section's contents down (never below 0.72) only when they still would not fit, such as a laptop at 150% display scaling.

Breakpoints in use: 400px (tightest plates), 560px (form to one column), 600px (tags to a two-column grid), 640px (hero strip stacks, dialogs to one column), 820px (nav plates become stacked house plates, socials hide), 900px (street pins vs stacks; About and Write to one column), 960px (rate list to one column).

## Elevation & Depth

A hybrid of two painted-world shadows and nothing else. Lettering and trade emblems take a hard offset painted shadow with zero blur, exactly as on a hand-painted signboard. Every physical object (sign, tag, board, button panel, portrait frame) takes a soft hang shadow, because it hangs a little off the wall. Keylines are not shadows; they are inset rings that paint an outline inside the board's edge.

### Shadow Vocabulary
- **Painted lettering shadow** (`text-shadow: 0.035em 0.045em 0 sign-ink` to `0.04em 0.05em 0`): Devanagari on hero, headings and shop signs, and the hero Latin. On the ink sign the shadow is painted red.
- **Painted emblem shadow** (`filter: drop-shadow(3px 3px 0 rgb(21 20 18 / 0.85))`): the SVG trade pictures on shop signs; red on the ink sign.
- **Hang shadow** (`--hang-shadow`, `0 22px 34px -18px rgb(21 20 18 / 0.55), 0 4px 8px -4px rgb(21 20 18 / 0.3)`): every hanging sign, tag, the rate-list board, the letter and the portrait frame.
- **Dialog lift** (`0 40px 80px -30px rgb(0 0 0 / 0.6)`): case-study dialogs, the one object held off the street, over a 62% ink backdrop.

### Named Rules

**The Painted Shadow Scope Rule.** The offset zero-blur painted shadow applies to lettering and to painted trade emblems (the SVG pictures on shop signs) only, as on real hand-painted signboards. Boxes, cards, buttons and panels never take it; they use the soft hang shadow.

**The Keyline Rule.** Board edges are drawn with stacked inset rings (board colour, then a 2 to 3px paint ring), never a CSS border hairline. Buttons and plates carry a 2px inset ring; signs 3 to 8px; the hero board three rings (yellow, red, tin).

## Shapes

Tin is cut with small, slightly softened corners: 6px on signs, tags, buttons and mobile plates; 10px on large boards (hero, rate list, letter); 12px on dialogs; 4px on inset pieces (inputs, pipeline boxes, portrait frame). Desktop nav plates and the social rail are full enamel ovals (999px). Wires are 2px ink lines; nails are small ink or yellow dots. Pipeline arrows in case studies are painted bars with clipped triangle heads.

## Components

### Buttons
Painted plates: confident, uppercase, keylined.
- **Shape:** sign corners (6px), 48px minimum height, 2px inset keyline in a contrasting paint.
- **Variants:** red (yellow keyline), blue (tin keyline), green (yellow keyline), yellow (ink keyline, ink lettering), tin (red keyline, ink lettering), ink (yellow lettering and keyline). A project's buttons take its sign's paint.
- **Hover / Active:** on fine pointers the paint deepens one step (red, blue, green to their deep values); press scales to 0.97 over 160ms. Focus is the global 3px chrome-yellow ring, offset 3px.
- **Send:** red, 11rem minimum; the label blurs while swapping state, and a rotated red stamp (पठाइयो, Sent) lands on the letter when sent.

### Navigation
- **Plates:** ultramarine enamel ovals with a tin keyline; a yellow Devanagari number (०१ to ०४) before the word. "Write to me" is the yellow primary plate with a red number; the current section's plate turns tin with blue lettering.
- **Stuck rail:** once the hero scrolls away the plates sit on a sliding ink rail and the current plate's keyline turns yellow.
- **Mobile (below 820px):** plates become stacked house plates, number over a short visible word ("Write" for "Write to me", with the full label kept for assistive tech), 6px corners, 3.25rem minimum width.

### Hanging Tags
Interest tags hung on wires from an ink cable at uneven drops, each a small keylined sign (Devanagari over uppercase Latin) with a nail at the top and a hang shadow. They swing on springs. Below 600px they regroup into a two-column grid, each on its own wire.

### Rate List (Tools)
A tea-shop rate board hung from a nail on two ink wires, like the other signs. Red head strip (रेट लिस्ट / Tools I work with); three columns, each heading led by a small flat-paint emblem in red and yellow with a hard ink offset (speech bubble for language models, eye for vision, stacked blocks for building). Each row ends in a dotted leader and the shops that use the tool, as painted chips in that project's own colour: दफा AI red, Posture blue, RAG-Lang yellow, ASCII ink, Cricket green. Chips are buttons that open the case study. Non-project notes ("everywhere", "Data Mining") are plain tin chips with a grey keyline. A bottom strip reads मूल्य परिवर्तन हुन सक्छ / "Prices may change".

### Record Board (About)
A small tin board hung from a nail on two wires beside the About text, with a red header strip (विवरण, On record) and dotted-leader rows: Devanagari label in red-deep over (or, on short screens, beside) a blue Big Shoulders label, and a Hind 500 value. Rows: Now, Before, Home. It swings on the shared spring and the walker can stand on it. Under it, "What I lean towards" lists short leanings with painted yellow dash bullets.

### Shop Signs (signature)
Each project is a shop: a hanging sign in one enamel paint with a wide keyline, two wires, Devanagari name over Latin name, and a painted SVG picture of its trade to the right. Four sizes (xl, l, m, s) follow billing. Below the sign sits the shopfront: a short description, a stack line in soft ink, a "Read the case" button and a repository link.

### Overhead Cables
An SVG bundle across the top of the street: one taut main cable (7px) plus sagging wires (2.5px and 1.5px soft ink) drawn as quadratic curves with non-scaling strokes. It is as long as the street and travels with it.

### Shop Shutters (section arrival)
About, Tools and Write each open like a Kathmandu shop shutter. A corrugated metal panel covers the section with the shop name painted on a small enamel board (Devanagari over Latin, in the section paint), plus an ink-soft bottom bar with two handles. On desktop (900px wide and 560px tall or more) the section arrives with its shutter down, locks full-screen (pinned at the top for 70% of a screen of scrolling) and the shutter rolls up (translateY to -101%) scrubbed to that scroll, exactly like the street; nav plates land with the shutter already up. On phones and short windows it instead rolls up as the section arrives (section top at 92% to 30% of the viewport). It comes back down when you scroll back. The shutter is decorative (aria-hidden) and is never created under reduced motion.

### Progress Strip and Street Counter
- **Progress strip:** a 4px chrome-yellow strip along the bottom of the stuck nav rail, scaled to page progress.
- **Street counter:** पसल ०१/०५ beside the Work title on desktop. The current number is red Rozha One with the painted shadow and is read from the street's actual travel.

### The Walker (mascot)
A 16x24 pixel boy in a Dhaka topi, daura-suruwal and istakot, drawn on a canvas with crisp pixels (5x on desktop, 3x on phones). He lives on the street, not just at the bottom of the screen:
- **Surfaces:** he walks along the bottom of the viewport and hops (a short eased arc) onto anything that hangs or stands out: shop signs, interest tags, the portrait frame, the tagline strip, the rate-list board, the letter, and the name boards on rolling shutters. Boards behind a closed shutter are out of reach.
- **Riding:** standing on a sign he rides it as it scrolls, travels down the pinned street or swings. A steep swing slides him downhill. If the sign leaves the screen or slides under the top bar, he drops with gravity and lands on whatever is underneath.
- **Landing:** landing on a hanging sign gives it a shove on the shared spring, so it swings under him. Poking him while he stands on a sign shoves it again.
- **Steering:** none. He ignores the pointer and taps and goes his own way: every 6 to 13 seconds a short stroll (50 to 200px at no more than 72px/s), sometimes a hop onto a sign within 340px, sometimes back down to the street.
- **Speech:** a tin bubble with an ink keyline. Section lines play once (uppercase Big Shoulders). The first landing on each shop says what is in it. Every 20 to 34 seconds he says a short fact about Nepal, Devanagari or the AI in the projects (a Hind 500 sentence under a Devanagari heading). Bubbles stay inside the viewport and flip below him at the very top.

He sits above the top bar (z-index 55) and is fully click-through: a click only counts as a poke when it lands on him and not on a link, button or field. A footer button hides him (remembered in localStorage). Under reduced motion he stands still. His palette reuses the enamel paints plus skin #b9733f / #8e5530 and shoe brown #6b3a1e, which exist only in the sprite.

### Street Depth (parallax planes)
On desktop the pinned street is three planes, all flat paint:
- **Far:** a row of Kathmandu rooftops (stacked concrete houses with water tanks and railings, a tiered temple, a stupa) in tin-shade #d6d3ca with tin windows, along the bottom of the street, moving at 0.42x the shops.
- **Middle:** the shops and their cable bundle (1x).
- **Near:** a string of prayer flags (blue, tin, red, green, yellow, in that order) crossing above the cables at 1.3x.

Generated in `src/motion/depth.js` from a fixed seed, so it is the same street every visit. On the hero, with a fine pointer, the Devanagari name, Latin name and tagline strip float up to 14, 9 and 4px against the pointer. None of it exists on small screens or under reduced motion.

### Cards / Boards
- **Rate list:** a tin board with a triple keyline (ink, tin, red) and a red header strip; groups headed in blue Big Shoulders over a 3px ink rule, with dotted leaders.
- **Letter (contact form):** a tin board with a red keyline and hang shadow, 10px corners.
- **Case dialog:** native modal in the project's paint with a 3px accent keyline, sticky round close button, pipeline boxes joined by painted arrows, fact pairs, and ink code blocks with yellow text. Entrance scales from 0.96 with opacity over 220 to 260ms; exit is faster.

### Inputs / Fields
- **Style:** 2px ink border, 4px corners, warm near-white fill, 48px minimum height; labels in uppercase Big Shoulders.
- **Focus:** border turns ultramarine with a 3px chrome-yellow ring.
- **Error:** border turns signal red; message in red-deep below the field.

### Motion
- **Hanging springs:** stiffness 55, damping ratio about 0.24, clamped to 9 degrees, slightly varied mass per sign; pushed by scroll-velocity changes, pointer movement, taps and keyboard focus. Transform only, on-screen only.
- **Paint-in:** on load the hero lettering is brushed on left to right with clip-path, the tagline strip is laid across, and the portrait swings back to rest on an elastic ease.
- **Easing:** `cubic-bezier(0.23, 1, 0.32, 1)` for state transitions and presses.
- **Hero hand-off:** as the hero scrolls away, the board eases back (scale 0.94, drifting down 6%) while the name rises 18%, scrubbed.
- **Smooth scroll:** Lenis with lerp 0.12.
- **Reduced motion:** no paint-in, no springs, no pinned street, no shutters, no hand-off; signs simply stack and the walker stands still.

## Do's and Don'ts

### Do:
- **Do** paint each section as one flat enamel field and letter in the other paints on top of it.
- **Do** pair Devanagari with Latin on every major sign, Devanagari on top and at least as large.
- **Do** draw board edges with stacked inset keylines and give every physical object the hang shadow.
- **Do** put the offset zero-blur painted shadow on lettering and painted trade emblems only.
- **Do** keep signal red at #C2241A and leaf green at #20702F; tin is the small-text colour on both.
- **Do** let size follow billing: the featured project's sign is the largest on the street.
- **Do** hang new objects from wires or nails and let them swing on the shared spring, with a reduced-motion fallback.

### Don't:
- **Don't** restore the contract's #D42A1F red or #2E8540 green; they fail contrast for tin text.
- **Don't** set small yellow text on red or green; yellow there is large lettering only.
- **Don't** give boxes, cards, buttons or panels the hard offset painted shadow; they take the soft hang shadow.
- **Don't** use gradients, glassmorphism, neon on black, or a dark hero over a card grid.
- **Don't** lay projects out as a uniform grid of equal cards; shops hang at uneven drops and billed sizes.
- **Don't** take any display size above 6rem except the hero name and the featured shop sign.
