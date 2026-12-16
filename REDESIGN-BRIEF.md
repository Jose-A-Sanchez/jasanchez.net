# Redesign brief: jasanchez.net

Read PRODUCT.md first; its rules win over anything here. Sources for this brief: the Impeccable critique saved in `.impeccable/critique/` (24/36, 28 findings) and the visual reference "PORTFOLIO–GO™" by 3day.studio (Figma Community, CC BY 4.0).

Hard rules:
- Plain HTML, CSS and JavaScript. No framework, no build step (Cloudflare serves the repo root as-is).
- WCAG AA: text contrast, visible focus, keyboard use, reduced motion.
- Keep every fact as it is. No new numbers, testimonials, client names, client logos or screenshots of client work.
- Keep the file structure: index.html, projects/*.html, styles.css, script.js, brand/, photos/.
- Keep `brand/mark.png` (ship logo) and sky blue #6CABDD.
- Work in three phases. Finish and verify each phase before starting the next. Commit nothing; Andy reviews and commits.

---

## Phase 1: fix what is broken (no visual change)

1. **F1 (P0) Contact form.** Until a real Formspree ID is in index.html, do not show the form at all. Show a contact block instead: email hello@jasanchez.net (mailto), LinkedIn, Resume PDF. Keep the form markup behind a single config value so it turns back on when the ID is added. Never show a developer-facing message to visitors.
2. **F7, F8, F6** (for when the form is on): disable the button and set aria-busy while sending, label "Sending…", put a mailto link in the failure message, use `novalidate` with inline field messages instead of browser bubbles.
3. **F4** Mobile menu: set `inert` on main and footer while the menu is open.
4. **F27** Skip link: keep dark text on sky blue on hover (`a:hover` currently overrides it).
5. **F9** Input borders must reach 3:1 against the background.
6. **F28** truck-site.webp: width="900" height="620".
7. **F15** Resume links read "Resume (PDF)" and open in a new tab.
8. **F22** List AZ-900 (earned) before SC-300 (expected).
9. **F17** FAQ: only the first item open by default.
10. **F10** Remove hover borders from anything that is not a link.

Verify with Playwright CLI at 1440×900 and 390×844, then run `npx impeccable detect index.html`. Report results before Phase 2.

---

## Phase 2: new visual system (from the reference, in Andy's colors)

Take the reference's look, not its sections. The reference is a design-agency template; its services and testimonials sections do not apply.

**Palette** (from the logo):
- Page: pure black #000
- Navy #020F1F, deep blue #0B3A6E, ocean #1E6FB8, sky #6CABDD (accent), foam #EAF4FB (text on dark)
- Sky stays the only accent color. No second accent.

**Signature moment, used once:** the hero background is a grainy gradient that reads as open water: soft, blurred shapes in deep blue, ocean, sky and a little foam, with a grain texture on top (SVG feTurbulence noise, overlay blend, about 0.3 opacity). It fades to pure black before the fold ends. No images. Below the hero, the page is black. Do not repeat the gradient in other sections.

**Typography:** keep Inter Tight. Headlines are large, uppercase, tightly tracked. One light italic lowercase word in the hero headline only ("RIGHT PEOPLE, *right* ACCESS", second line set to the right). Not in other headings. Small supporting text (status, location, captions) in uppercase with wide tracking, used sparingly.

**Remove:** the `[ TAG ]` bracket labels on all sections (detector: kicker-above-heading), the square frame markers, the circuit-tree hero background, the blinking dot (F20), and the identical bordered card grids (F11).

**Section rhythm:** fewer, bigger moments with more black space between them. Thin 1px divider rows (like the reference's services list) replace card grids.

---

## Phase 3: rebuild the content around identity work

**Hero (F2, F21, F26):**
- h1: "RIGHT PEOPLE, right ACCESS", with a visually hidden "Andy Sanchez, identity and access management:" prefix for screen readers.
- Fact line directly under it, with a static sky dot: "Andy Sanchez · Identity & access, Microsoft Entra ID · Manhattan, KS · On-site, hybrid or remote".
- One sentence of intro (existing copy).
- Buttons: "View my work" (solid) and "Resume (PDF)" (outline).
- 3–4 identity stats visible without scrolling at 1440×900: 30+ client environments, 80+ employees auto-provisioned, 580+ tickets in 12 months, 70+ devices in Intune. Drop "3,000+ reviews" from the strip (F13). Align the strip with the content column.

**Signature identity visual (F12):** directly below the hero, one labelled access-decision diagram in the wire-and-node style of the homelab VLAN diagram: User → Security group → Conditional Access (MFA required, compliant device) → App: access granted. Inline SVG, sky lines on black, labels in real words. Give it its own mobile layout (vertical), not a crop.

**Work (F11, F24, Marcus persona):** each client automation becomes a full-width row:
- left: the outcome number or result in large type (e.g. "80+ employees"),
- middle: a trigger → system → outcome strip in the same wire-and-node style (Paylocity new hire → Azure Function → Entra user, mailbox, license),
- right: the stack in small text.
Split the cloud fax and the reviews leaderboard into separate rows. Explain each vendor name the first time it appears (F14): Paylocity (HR system), Huntress (identity threat detection), Syncro (remote monitoring), Pax8 (Microsoft license distributor), ServiceTitan (field service software).

**Experience:** keep the content. Present it as divider rows, not cards.

**Side projects:** keep the four, below Work. Use the reference's staggered device mockups for ZAC-TEX and the truck site (real screenshots exist in photos/). For homelab and Surge, use their existing diagrams. Fix F25: use the phone screenshot at mobile widths. Make each whole project row a link to its case study (F10).

**Skills + Credentials:** merge into one section (F3). AZ-900 first.

**FAQ (F16):** two columns on desktop like the reference, first item open.

**Contact (F5):** large closing line "LET'S TALK" with a static sky dot, then email, LinkedIn and Resume (PDF) as large links, the availability recap ("Manhattan, KS · on-site, hybrid or remote · two weeks' notice"), and the form when it is configured.

**Nav (F3, F18, F19, F23):** at most five links: Work, Experience, Projects, FAQ, Contact. "Resume (PDF)" is the one outlined button. GitHub and LinkedIn move to the footer and contact block. On mobile the menu toggle is an outline button, not solid.

**Footer:** add "Design inspired by PORTFOLIO–GO™ by 3day.studio, CC BY 4.0" with a link to the Figma Community file:
https://www.figma.com/community/file/1492612133091338248

**Case study pages:** same visual system (nav, type, palette, footer). No gradient hero on them; a slim version of the hero fade at most.

---

## Verify before handing back

1. Playwright CLI screenshots of index.html and one case study at 1440×900 and 390×844. Look at them; fix what looks wrong.
2. `npx impeccable detect index.html`, and report findings that remain.
3. No horizontal scroll at 390px, no console errors, every link resolves.
4. Report what changed per phase and anything you could not do.
