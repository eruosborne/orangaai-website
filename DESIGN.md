---
name: Oranga AI
description: The marketing site for Oranga AI, an AI consultant for owner-operators who sets up an AI brain to handle the admin.
colors:
  night-stage: "#121517"
  night-raised: "#1B2124"
  night-sunk: "#0D1012"
  warm-ink: "#F2EBE1"
  warm-ink-muted: "#B9AFA3"
  working-teal: "#3DBF9F"
  teal-text: "#6FDCC0"
  mint-glow: "#5EF2C4"
  coral-alert: "#E8866E"
  lit-1: "#63C0A9"
  lit-2: "#56B49D"
  lit-3: "#52AE97"
  studio-teal: "#2E7666"
  demo-bg: "#161B1E"
  demo-raised: "#22292D"
  demo-dot: "#343B3F"
  demo-ink: "#ECE6DC"
  demo-body: "#D8D1C6"
  demo-muted: "#A39A8F"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(38px, 3.24vw + 25.4px, 72px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(30px, 1.72vw + 23.3px, 48px)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body-large:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  ui:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1
  label:
    fontFamily: "DM Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.06em"
  small:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  sm: "8px"
  md: "12px"
  lg: "20px"
  pill: "999px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
  s8: "64px"
  s9: "96px"
  s10: "128px"
components:
  button-primary:
    backgroundColor: "{colors.working-teal}"
    textColor: "{colors.night-stage}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "44px"
  button-ghost:
    backgroundColor: "{colors.night-raised}"
    textColor: "{colors.warm-ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "44px"
  card:
    backgroundColor: "{colors.night-raised}"
    textColor: "{colors.warm-ink}"
    rounded: "{rounded.lg}"
    padding: "32px"
  input-field:
    backgroundColor: "{colors.night-sunk}"
    textColor: "{colors.warm-ink}"
    rounded: "{rounded.sm}"
    padding: "12px"
  tag-example:
    backgroundColor: "{colors.warm-ink-muted}"
    textColor: "{colors.night-stage}"
    rounded: "{rounded.pill}"
    padding: "0 8px"
---

# Design System: Oranga AI

> Rewritten 2026-12-17 from the live site, replacing the pre-redesign file of 2026-11-11. Values here were read from `site.css`, `assets/kit.bundle.css` and the rendered pages. Each page sets its palette and fonts in an inline `:root` block (the `--p-*` and `--font-*` variables), the kit (`assets/kit.bundle.css`, built from `assets/system.css`) supplies the type, spacing, radius and section system. `site.css` holds the site's own components and fixes.

## Overview

**Creative North Star: "The Night Shift"**

The site is a calm dark room where the work keeps going after the owner has left. Every page sits on a near-black charcoal stage with warm off-white text, so the room reads as lamplit rather than screen-bright. The only light in it is teal: the buttons, the lit teal frames behind the drawn product windows and the glowing brain-to-engine diagram.

Density is low and the pace is unhurried. Each section is at least one screen tall, with its heading first and plenty of air under it. Headlines are large, light (weight 400) and tightly tracked. The product is shown, not described: drawn windows of the inbox, the morning brief and quotes sit on lit teal grounds, each marked "Example".

**Key Characteristics:**
- Dark only, on Night Stage with Warm Ink text. No light sections on the live site.
- One light source: Working Teal for action, the lit teal ground behind product windows, Mint Glow in the diagram.
- Light-weight Bricolage Grotesque headlines over Figtree body text.
- Pill buttons, 20px cards and hairline dividers. No glass, no eyebrows.
- Drawn product windows as the main imagery, plus Eru's own photos.

## Colors

A warm charcoal night lit by a single teal glow, with warm paper-coloured text.

### Primary
- **Working Teal** (#3DBF9F): the action colour. Primary button fills (with Night Stage text), links, focus rings, the progress bars and small accents such as step numbers. Its share of any screen stays small.
- **Bright Teal Text** (#6FDCC0): teal text that has to read at small sizes on the stage.
- **Mint Glow** (#5EF2C4): light, not paint. The brain-to-engine diagram's lines and glow. Never a fill.

### The lit ground
- **Lit Teal** (#63C0A9 to #52AE97, `--lit-gradient`): the radial ground behind every drawn product window in a feature card. Bright enough that a dark window stands clear of it.
- **Studio Teal** (#2E7666): the deeper lit ground for wide frames (`.frame--lit`).

### Neutral
- **Night Stage** (#121517): the canvas of every page and the nav bar.
- **Night Raised** (#1B2124): cards, quote cards, the secondary button and surface sections.
- **Night Sunk** (#0D1012): input fields and recessed areas.
- **Warm Ink** (#F2EBE1): headings and primary text (about 15:1 on the stage).
- **Warm Ink Muted** (#B9AFA3): body paragraphs and secondary text (about 8:1). Also the fill of the "Example" tag.
- **Hairline**: Warm Ink at 8 to 11% opacity, for card borders, the nav's bottom edge and FAQ dividers.

### Status
- **Coral** (#E8866E): alerts only.

### Demo windows
The drawn product UI uses its own steps, one notch warmer and dimmer than the page, so a window reads as a screen and not as page text: Demo Background (#161B1E), Demo Raised (#22292D), Demo Dot (#343B3F), Demo Ink (#ECE6DC), Demo Body (#D8D1C6) and Demo Muted (#A39A8F). Every window carries the "Example" tag.

### Named Rules
**The One Light Rule.** Teal is the only light in the room. Any other hue appears only as a status colour or inside a real logo.

**The Warm Ink Rule.** Text is never pure white. Use Warm Ink or Warm Ink Muted.

**The Lit Ground Rule.** A drawn product window always sits on the lit teal ground, never straight on the stage.

## Typography

**Display Font:** Bricolage Grotesque (with system-ui), loaded at 96% width
**Body Font:** Figtree (with system-ui)
**Label Font:** DM Mono (with ui-monospace)

**Character:** Bricolage at a light weight gives headlines a confident, slightly human grotesque. Figtree keeps reading plain and friendly. DM Mono is kept for small readouts such as the diagram's label, never as a costume for headings.

### Hierarchy
- **Display** (400, 38px to 72px, line-height 1.02, -0.04em): the page hero headline, one per page.
- **Headline** (400, 30px to 48px, 1.1, -0.03em): section headings. On phones they step down further, to about 24 to 32px.
- **Title** (400, 28px on desktop and 24px on phones, 1.2): card and step headings.
- **Body Large** (400, 20px on desktop and about 17px on phones, 1.5): section lead paragraphs in Warm Ink Muted.
- **Body** (400, 16px, 1.55): reading text, held under about 75 characters a line.
- **UI** (500, 15px, 14px on phones): buttons and controls.
- **Label** (DM Mono 500, 13px, 0.06em): small readouts only.

### Named Rules
**The Light Headline Rule.** Headlines are weight 400 and tightly tracked. Size carries the hierarchy, not weight.

**The No Eyebrow Rule.** No small label above a heading. A heading carries its own weight. Where a label held real information (a date, a time), it moves into the lead.

**The Balanced Headline Rule.** Headlines use `text-wrap: balance` and stay short enough to sit on two or three lines on a phone.

## Layout

A 12-column grid in a centred container, with 24px gutters (12px on phones). The spacing scale is 4, 8, 12, 16, 24, 32, 48, 64, 96 and 128px.

The page is a stack of screens. Every section starts 120px under its top (96px on phones) with its heading first and keeps 72px at its foot (48px on phones). Each section is at least one screen tall (two for a two-group section) and grows past that when its content needs more room, at every width. Only the home page hero is held to exactly one screen. The fixed nav is 72px tall (56px on phones).

Sections never overlap: a section that needs more room grows rather than laying its last rows over the next one. Eru dislikes empty space, so a short section is never padded to two screens to make room.

The kit's breakpoints are 640px (phone to tablet), 1024px (tablet to desktop grid) and 1280px (desktop type and spacing). Phones stack every grid into one column.

### Named Rules
**The Grow, Never Spill Rule.** A section is at least its screens tall and grows with its content. Check new copy at 1280x720, 1366x768, 1440x900 and 390x844 before it ships.

## Elevation & Depth

Depth is tonal: the stage, Night Raised cards above it and Night Sunk fields below it, separated by hairlines. Cards carry only a faint top highlight and a 2px contact shadow, so they read as raised paper, not floating panes. The one real light effect is the glow in the brain-to-engine diagram.

### Shadow Vocabulary
- **Card rest** (`box-shadow: inset 0 1px 0 oklch(1 0 0 / .07), 0 1px 2px oklch(0 0 0 / .06)`): every card and quote card.

### Named Rules
**The Tonal First Rule.** Separate with surface tone and hairlines. No drop shadows on sections and no glass.

## Shapes

Corners are soft and consistent: 20px on cards, quote cards and the diagram frame, 12px on panels inside cards and 8px on inputs. Buttons, tags and the nav's menu toggle are full pills. Fully round shapes are kept for avatars, tool icons and status dots. Borders are 1px hairlines in Warm Ink at low opacity.

## Components

### Buttons
Calm pills, one primary action per view.
- **Shape:** full pill (999px), 44px tall.
- **Primary:** a Working Teal fill with Night Stage text, Figtree 500 at 15px, padded 0 24px. Usually "Book a call", with a small arrow after the label.
- **Secondary:** a Night Raised fill with Warm Ink text, same shape and size.
- **Focus:** a 2px outline in the action colour, offset 2px.
- **Hover:** a quick ease-out (150ms in, 120ms out), with the arrow nudging 3px right.

### Cards
- **Corner Style:** 20px.
- **Background:** Night Raised with a hairline border.
- **Padding:** 32px on desktop, 20px on phones.
- **Feature cards** pair a title and a short paragraph with a drawn product window on the lit teal ground beneath.

### Drawn product windows
The site's signature imagery: small, honest mock-ups of the inbox, the morning brief, quotes, follow-up rules and connected tools, built in HTML from the demo colours. Each sits on the lit teal ground, fades out at the foot of its card and carries the "Example" tag. They are decoration with an accessible description, never the only place a fact appears.

### Brain-to-engine diagram
The home page and /how-it-works "How it works" section. A glowing brain becomes an engine as the visitor scrolls through three steps, with real tool icons connected around it. The steps are real text beside it. On phones and tablets the corner label is hidden and the step heading carries it.

### Inputs / Fields
- **Style:** a Night Sunk fill, a Warm Ink border at 22% opacity, 8px corners, padded 12px, Figtree at 16px (so phones don't zoom).
- **Quiz options:** each radio sits inside a full-card label, so the whole card is the tap target.

### Navigation
- **Public pages:** a fixed Night Stage bar with a hairline foot: the orb and wordmark, four links (Product, Results, About, Quiz) and a "Book a call" pill. On phones the links fold into a round menu toggle.
- **Landing pages** (watch, time-back, webinar, workshop, brain-booking, booked): the orb and wordmark with at most one button, pointing at that page's own action.

### FAQ
A list of rows divided by hairlines, 24px apart, each with a Bricolage question and its answer in Body text.

### Closing
The public pages end on the same closing: a short headline and lead with the "Book a call" pill, then a very large "AI brain" wordmark, then the footer columns.

### The orb
The brand mark. A small orb (`images/orb-96.png`) beside the wordmark in the nav and as the browser-tab icon. The large image (`images/orb-fallback.png`) is kept for the /about page and the search-engine logo only.

## Do's and Don'ts

### Do:
- **Do** keep every page on Night Stage (#121517) with Warm Ink text.
- **Do** use Working Teal for the primary button fill, with Night Stage text.
- **Do** show the product through drawn windows on the lit teal ground, tagged "Example".
- **Do** let a section grow with its content. Check new copy at real laptop and phone sizes.
- **Do** ease motion with the kit's ease-out (`cubic-bezier(.2, .8, .2, 1)`) and give every movement a reduced-motion fallback.

### Don't:
- **Don't** use pure white text or light sections. The site is dark only.
- **Don't** add a second accent hue. Coral is for alerts only.
- **Don't** put a small label or eyebrow above a heading.
- **Don't** use glass, blur or drop shadows on sections.
- **Don't** use the 362KB orb image for anything shown under about 100px. Use `orb-96.png`.
- **Don't** use robot or neon imagery, or stock photos.
