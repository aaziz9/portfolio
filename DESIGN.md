# DESIGN.md: Mission manual

This design system is modelled on an engineering standards manual (after the 1975 NASA Graphics Standards Manual). The site opens on a red cover, followed by paper pages with numbered sections and line-drawn figure plates.

## Tokens (src/index.css `@theme`)

| Token | Value | Use |
|---|---|---|
| `paper` | #f7f6f2 | page ground |
| `paper-deep` | #eeece5 | hover rows, shaded faces in drawings |
| `ink` | #141517 | text, rules, drawing lines |
| `ink-soft` | #4d5056 | secondary text (7.6:1 on paper) |
| `rule` | #d6d3ca | hairline table and list rules |
| `red` | #d4321f | cover field, buttons, graphic accents |
| `red-deep` | #b02716 | hover on red |
| `red-ink` | #b42a18 | red text on paper (5.9:1) |
| `on-red` | #ffffff | all text on the cover (4.9:1) |

The colour strategy is "committed". Red owns the whole first viewport; after that, red is the only accent on paper. No other hues are used.

## Type

- Archivo Variable, self-hosted with `@fontsource-variable/archivo/wdth.css`.
- `display` utility: width 125%, weight 800, tracking -0.035em, line-height 0.92. Used for the name and the contact email.
- `wide` utility: width 112%. Used for section and item headings.
- `label` utility: 0.75rem, weight 600, uppercase, tracking 0.08em. Used for table and definition labels only, never above a heading.
- `figures` utility: tabular numerals for dates, years and section numbers.

## Structure

- Content sits in a 12-column grid with max width 88rem. Each `Section` puts its heading (red number plus title) in columns 1–3, sticky on large screens, and its body in columns 4–12.
- Sections open with a 2px ink rule. Lists and tables use `rule` hairlines.
- Plates (`Projects.jsx` `Plate`): a 1px ink frame with red corner registration marks and a caption reading "Fig. n.n …". Drawings are inline SVG in `Plates.jsx`, using ink lines, hatch patterns for tone, and red for the one element that matters.
- The footer is an engineering title block.

## Motion

GSAP 3 (ScrollTrigger, SplitText) with Lenis smooth scrolling, all set up in `src/lib/motion.js`. Every GSAP effect sits inside `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`, so with reduced motion the page is static and scrolls natively.

- **Cover:** the name rises letter by letter from line masks, then the lead, CTAs and spec rule follow. The survey contours reveal with a scan sweep (Framer Motion). Scrolling past the cover pins it, and the paper Profile page slides over it like a turned page while the cover shrinks and darkens.
- **Navigation:** a red progress rule under the nav bar tracks how far down the page you are.
- **Sections:** each 2px section rule draws in from the left and the section number rises from its mask, once.
- **Profile:** the lead paragraph darkens word by word as you read down (scrubbed); the Record rows slide in.
- **Experience:** a red line fills down the timeline as you scroll, and each job's node turns red when the line reaches it.
- **Lunabotics plate:** the rover drives in from the left with wheels rotating to match the distance, then the bucket chain cycles, regolith kicks up and the hopper fills. All of it is scrubbed to scroll.
- **Other plates:** line work traces in once when the plate scrolls into view (Framer Motion).
- **Skills and Contact:** skill items stagger in row by row; the contact email rises letter by letter.
- **Hover:** controls never move themselves; a child (such as the download arrow) carries the motion.

## Rules

- No gradients, glow, glass or rounded corners.
- No eyebrow labels above headings.
- Every figure that shows synthetic material says so in its caption.
