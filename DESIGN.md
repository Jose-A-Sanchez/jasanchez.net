---
name: Andy Sanchez, Identity & Access
description: Right People, Right Access. A pure-black portfolio with one open-water hero, divider rows and sky wire-and-node diagrams.
colors:
  black: "#000000"
  navy: "#020F1F"
  deep: "#0B3A6E"
  ocean: "#1E6FB8"
  sky: "#6CABDD"
  foam: "#EAF4FB"
  mist: "#93A6B8"
  edge: "#4F6478"
  line: "#1C2733"
typography:
  display:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(52px, 9.2vw, 136px)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.045em"
  display-accent:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontWeight: 300
    letterSpacing: "-0.03em"
  closer:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(64px, 12vw, 184px)"
    fontWeight: 600
    lineHeight: 0.85
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(40px, 5.4vw, 84px)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.04em"
  case-title:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(44px, 7vw, 112px)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.045em"
  numeral:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(48px, 5vw, 80px)"
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: "-0.045em"
    fontFeature: "\"tnum\""
  title:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.14em"
  button:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  none: "0"
  device: "22px"
  device-inner: "16px"
  pill: "999px"
spacing:
  nav: "76px"
  gut: "80px"
  pad: "168px"
  head: "72px"
  row: "56px"
components:
  button-primary:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.black}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.foam}"
    textColor: "{colors.black}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.foam}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-ghost-hover:
    textColor: "{colors.sky}"
  button-small:
    padding: "0 20px"
    height: "44px"
  input:
    backgroundColor: "{colors.black}"
    textColor: "{colors.foam}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
    height: "48px"
  flow-node:
    backgroundColor: "transparent"
    textColor: "{colors.foam}"
    rounded: "{rounded.none}"
    padding: "10px 14px"
  flow-node-key:
    textColor: "{colors.sky}"
  diagram-node:
    backgroundColor: "{colors.black}"
    textColor: "{colors.foam}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  diagram-node-key:
    textColor: "{colors.sky}"
---

# Design System: Andy Sanchez, Identity & Access

## Overview

**Creative North Star: "The Access Decision"**

The page behaves like the thing Andy does for a living: a request travels a path, passes its checks, and is granted. Everything sits on pure black. The only atmosphere on the site is one open-water field behind the hero (navy, deep blue, ocean, a touch of sky and a thin line of foam, under film grain) that fades to black before the fold; past that point the page is black space, thin rules and type. Sky blue is the single voice that says "this is the key thing": the granted node, the link, the focus ring, the one solid button.

Structure comes from 1px divider rows rather than boxes. Content lists (automations, jobs, side projects, skills, FAQ, contact routes) are full-width rows separated by hairlines. Boxes exist only where the world itself is a diagram: nodes on a sky wire, screenshot frames, and form fields. Headlines are large, uppercase and tightly tracked in Inter Tight; the one tonal counterpoint is a light italic lowercase word in the hero.

The site refuses the generic dark developer portfolio: no bracket or terminal labels, no card grids, no circuit-board decoration, no glow, no gradient text.

**Key Characteristics:**
- Pure black ground; one grainy open-water hero field, nowhere else.
- Sky (#6CABDD) is the only accent, carried by links, keys, focus and the solid button.
- 1px divider rows in place of cards.
- Sky wire-and-node diagrams as the signature explanatory device.
- Large uppercase Inter Tight headlines at -0.04em tracking.
- Flat: no elevation shadows, no rounded panels; pills only on buttons.

## Colors

A black-and-water palette taken from the ship logo: four blues used almost entirely inside the hero field, one sky accent, and three blue-grey neutrals for text and rules.

### Primary
- **Sky** (#6CABDD): The one accent. Links, the solid button, focus outlines, the "key" node in every diagram, diagram wires and arrowheads, list ticks, job dates, the plus/minus on FAQ toggles, selection background, the caret. Black text on sky for the button and skip link.

### Secondary (hero field only)
- **Navy** (#020F1F): Base of the hero water field and the case-study header fade; also the fill behind browser-frame screenshots.
- **Deep** (#0B3A6E): The largest blurred mass in the hero field.
- **Ocean** (#1E6FB8): Secondary hero masses and the radial glow at the top of case studies.
- **Foam** (#EAF4FB): Also the primary text color on black; inside the hero it appears once as a thin blurred horizon line.

### Neutral
- **Black** (#000000): Page ground everywhere, diagram node fill, input fill, nav background once scrolled.
- **Mist** (#93A6B8): Secondary text: subheads, body prose after the first paragraph, captions, stat labels, uppercase keys (8.3:1 on black).
- **Edge** (#4F6478): Control and node borders: ghost buttons, inputs, flow nodes, diagram nodes, the phone frame (3.4:1 on black, enough for a UI boundary).
- **Line** (#1C2733): Decorative hairlines only: row dividers, section borders, stat and fact separators, browser chrome.

### Named Rules
**The One Accent Rule.** Sky is the only accent color on the site. If something needs to stand out, it becomes sky; no second hue is introduced, including for error states (an invalid field takes a sky border and a written message in foam).

**The Water Stays in the Hero Rule.** Navy, deep and ocean fields appear only in the hero water (and its slim no-grain echo at the top of case studies). Below the fold the page is black.

**The Edge Versus Line Rule.** Anything you can operate or that represents a system node gets an edge (#4F6478) border; anything that merely separates content gets a line (#1C2733) hairline.

## Typography

**Display, Body and Label Font:** Inter Tight (with system-ui, sans-serif fallback), loaded at 400, 500, 600, 700 and italic 300. One family does every job; hierarchy comes from size, case and tracking, not from a second face.

### Hierarchy
- **Display** (600, clamp(52px, 9.2vw, 136px), line-height 0.98, -0.045em, uppercase): The hero h1 only, set in two lines with the second pushed right.
- **Display accent** (italic 300, lowercase, -0.03em): One word inside the hero h1 ("right"). Not reused elsewhere.
- **Closer** (600, clamp(64px, 12vw, 184px), 0.85, -0.04em): The contact "Let's talk" sign-off with an inline sky dot.
- **Headline** (600, clamp(40px, 5.4vw, 84px), 0.96, -0.04em, uppercase, balanced): Section h2s. The About statement uses a smaller, sentence-length variant (clamp(36px, 4.6vw, 72px), max 18ch).
- **Case title** (600, clamp(44px, 7vw, 112px), 0.92, -0.045em, uppercase): Case-study h1.
- **Numeral** (600, clamp(48px, 5vw, 80px), 0.9, -0.045em, tabular): Automation results. The hero stat strip uses a smaller step (clamp(32px, 3.2vw, 52px), line-height 1, -0.04em).
- **Title** (600, 24px, 1.2, -0.02em): h3s. Project and job titles step up and go uppercase (projects clamp(28px, 2.8vw, 44px); jobs 30px).
- **Lede** (400, 22px, 1.45, -0.01em): First paragraph of About and of each case study; the hero lede runs clamp(20px, 1.7vw, 26px) at 1.3.
- **Body** (400, 17px, 1.6; 16px under 640px): Prose at 62 to 66ch, mostly in mist.
- **Label** (500, 12px, 0.14em, uppercase): The fact line, job dates, contact keys, column titles, tech stacks, nav links, fact-list terms, browser bars.
- **Button** (600, 13px, 1, 0.1em, uppercase): Buttons and the menu toggle (12px there).

**The Big and Quiet Rule.** Headlines are huge and uppercase; everything supporting them is small, mixed-case or tiny uppercase labels in mist. There is no mid-size decorative type between the two.

## Layout

- **Container:** `.wrap` is min(100% - 2 × gutter, 1360px), centered. Gutter 80px, 48px under 1024px, 24px under 640px.
- **Section rhythm:** 168px of black between sections (128px under 1024px, 104px under 640px). Section heads are a two-column grid (1.6fr headline, 1fr subhead aligned to the bottom) with 72px below them (48px under 1024px).
- **Rows:** Content rows run 48 to 56px of vertical padding with 1px line rules top and bottom (`.rows`). Automation rows are three columns (result numeral, description with flow strip, stack), collapsing to two at 1100px and one at 760px. Job and project rows are two columns, collapsing to one at 1023px.
- **Nav:** 76px tall (64px under 640px), sticky, a three-column grid (brand, centered links, actions). Transparent over the hero, black with a line border once scrolled. Below 1100px it becomes a full-screen black menu of 64px rows.
- **Hero:** At least the full viewport (min 720px); title at the top, fact line, then lede beside the actions, then a four-cell stat strip pinned to the bottom (two cells under 1024px).
- **Breakpoints:** 1100px (nav collapses, diagram switches to its tall version), 1023px (all two-column grids stack), 760px (automation rows stack), 639px (mobile type and spacing). The flow strip responds to its own container at 700px.

## Elevation & Depth

Flat. There are no elevation shadows anywhere on the site. Depth exists in one place only: the hero water field, built from five heavily blurred ellipses (blur 70px, foam line 34px) on navy, a fractal-noise film grain at 30% overlay, and a mask that fades the field to transparent by 82% of the hero's height. Case studies carry a slim echo: a 380px navy-to-black fade with an ocean radial at the top right, no grain and no shapes.

**Shadow Vocabulary:** none for elevation. The only `box-shadow` in the build is a utility trick that repeats the 6px browser-chrome dot (`10px 0 var(--edge), 20px 0 var(--edge)`); it is not a depth device.

**The Black Floor Rule.** Panels never lift off the page. Separation is a 1px line or black space, never a shadow, glow or tinted surface.

## Shapes

Square by default: rows, inputs (radius 0), flow nodes, diagram nodes, browser frames, the stat strip and fact list all have hard corners. Three exceptions, each with a reason:
- **Pills** (999px) on buttons and the menu toggle, so controls read as controls against a square world.
- **Device rounding** on phone mockups (22px outer, 16px screen) because the object being shown is a phone.
- **Dots** (50%): the 8px sky status dot in the fact line and the scaled dot in the closer; 6px edge dots in browser chrome.

Lines are 1px throughout; diagram wires are 1.5px, ticks 2px. Arrowheads on the flow strip are small CSS triangles in sky.

## Components

### Buttons
Quiet, uppercase, pill-shaped; one solid per viewport.
- **Primary** (`.btn`): sky fill, black text, 1px sky border, 52px tall, 26px side padding, 14px gap to an optional 16px stroke arrow. Hover: fill and border go foam, arrow nudges 3px right. Disabled (form sending): 70% opacity, progress cursor.
- **Ghost** (`.btn-ghost`): transparent, foam text, edge border. Hover: border and text go sky.
- **Small** (`.btn-small`): 44px tall, 20px side padding. Used for the nav "Resume (PDF)" ghost button.
- Focus everywhere: 2px sky outline, 3px offset.

### Navigation
Brand (40px mark plus 14px uppercase name), centered uppercase 12px links that turn sky on hover and when current (`aria-current`), and a small ghost button at right. Mobile: an outlined "Menu" pill opens a fixed black panel of 22px links in 64px rows with line dividers and a full-width button; the page behind is made inert.

### Divider rows (signature)
Every list is a stack of full-width rows separated by 1px line rules (`.rows`): automations, jobs, side projects, FAQ items, contact routes, social links. No backgrounds, no borders on the sides. A side-project row is one link: the whole row is clickable through a stretched `::after`; hover turns the title sky and nudges the "View case study" arrow 4px; keyboard focus draws a 2px sky outline 8px outside the whole row.

### Stat strip
Four cells divided by 1px line rules on top and between, first cell flush left with the content column. Numeral in foam, label in mist 14px.

### Flow strip (signature)
Trigger, system, outcome as a row of edge-bordered square nodes (10px 14px padding, 14px medium text) joined by 40px sky wires with small sky arrowheads. The final, granted outcome is the key node: sky border and sky text. Under a 700px container it stacks vertically with 24px wires.

### Access and topology diagrams (signature)
Inline SVG or HTML nodes: black-filled rectangles with an edge border, a tiny uppercase mist label, a 19px foam main line and a 14px mist note. Wires are 1.5px sky. The key node (granted, or the gateway) has a sky border and sky main text; checks use a 2px sky tick. The About diagram has wide and tall versions switched at 1100px. It is the page's one motion moment: on scrolling into view, nodes after the first rise from 20% opacity and wires trace in sequence (0.7s wires, 0.6s nodes, staggered to about 2.6s total). With reduced motion or without JS it is simply shown.

### Experience rows
Two columns: uppercase 30px title, mist employer line, sky label dates; right side groups bullets under 12px uppercase foam subheads. Each bullet is a line-divided row with a 12px sky tick in place of a bullet glyph.

### FAQ
Native `details` in divider rows. Summary 20px semibold with a sky plus built from two 16px bars on the right that becomes a minus when open; hover turns the question sky. Answers in mist at 60ch.

### Contact routes and form
Contact links are divider rows with an uppercase mist key on the left and a large (clamp(22px, 2.4vw, 34px)) semibold value on the right; hover turns the row sky. Inputs are square, black, 1px edge border, 48px minimum, 16px text, sky caret. Hover: mist border. Focus: sky border plus 2px sky outline. Invalid: sky border with a written error below in foam at 14px. When no form endpoint is configured the form hides and the routes take the full width.

### Device and browser mocks
Browser frames: navy fill, 1px line border, a 36px chrome bar with three edge dots and the site address in uppercase label type. Phone frames: 6px padding, edge border, 22px radius. Screenshots are real; the phone overlaps the browser at the lower right on desktop.

### Case-study furniture
A "Back to all projects" link with a reversed arrow; a four-cell fact list (`dl`) divided like the stat strip; body sections as a two-column grid under a line rule (headline left, 66ch mist content right, foam for emphasis, sky ticks for bullets); a closing "Next project" row with a huge uppercase project name that turns sky on hover.

## Do's and Don'ts

### Do:
- **Do** keep the ground pure black (#000000) on every page and every section.
- **Do** make sky (#6CABDD) the only accent, and reserve it for things that are interactive or that represent the key node, wire or result.
- **Do** separate content with 1px line (#1C2733) rules and black space; use edge (#4F6478) only for borders of controls and diagram nodes.
- **Do** explain systems as wire-and-node diagrams: square nodes, 1.5px sky wires, one sky key node.
- **Do** set section headlines in uppercase Inter Tight 600 at about -0.04em tracking, and supporting copy in mist.
- **Do** keep buttons as pills (999px) with 13px uppercase labels, one solid sky button per viewport.
- **Do** give every motion a reduced-motion fallback where the final state is simply shown.

### Don't:
- **Don't** put content in card grids, rounded panels or tinted boxes; bordered boxes are only for diagram nodes and their line-bordered diagram panels, screenshot frames and form fields.
- **Don't** reuse the hero's open-water field or grain below the fold or as a section background.
- **Don't** introduce a second accent hue, gradient text, glows or elevation shadows.
- **Don't** add bracket labels, terminal prompts, circuit decoration or small uppercase eyebrow labels above section headlines.
- **Don't** use icon glyphs; the only icons are the stroked arrow, CSS ticks, dots and the FAQ plus.
- **Don't** add a second typeface or a second italic word; the light italic "right" in the hero is a one-off.
