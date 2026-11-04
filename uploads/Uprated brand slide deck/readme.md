# Uprated Design System

Uprated is a strategic growth partner for ambitious lifestyle, luxury and design-led brands. It connects brand strategy, creative storytelling, performance marketing and digital experience into one system. The identity is deliberately expressive rather than corporate: a hand-drawn wordmark, a looping "flow" graphic, two electric colours against black and white, and one typeface used at two extremes of weight.

The brand's core claim, and the sentence that explains every decision in here:

> Brand without performance is expensive. Performance without brand is fragile. We build both.

## Sources

| Source | Notes |
| --- | --- |
| `assets/Uprated Brand Guidelines v6.0 FINAL.pdf` | v6.0 FINAL, 26 pages. The authority for logo, colour, type, tone of voice and the flow graphic. |
| `Gilroy-ExtraBold.otf`, `Gilroy-Light.otf` | Supplied by Uprated. Only these two cuts were provided. |
| `logo-dark.png`, `logo-white.png` | Supplied masters. |
| `squiggle1–3.svg` | Flow graphic paths, supplied. |
| Uprated slide deck (built in this project) | 30-slide client proposal; the slide templates in `slides/` are lifted from it. |

No codebase or Figma file was provided — there is no product UI to recreate, so this system has no UI kit. It is a brand, deck and marketing system.

---

## Content fundamentals

**Person.** "We" for Uprated, "you" for the client. Never third person about ourselves.

**Casing.** Display type is uppercase, always. Body copy is sentence case. Labels and rails are uppercase with wide tracking. Never title case.

**Sentence shape.** Short. Declarative. Often a fragment. Two- and three-part rhythms carry the argument:

> Clarity in direction. Efficiency in execution. Momentum in growth.
> Stronger brands. Smarter growth. Less friction.
> Strategy sharpens creative. Creative fuels performance. Performance informs strategy.

**Antithesis is the house device.** State the failure, then the fix, in parallel grammar:

> Brand sits in one lane. Performance in another.
> Curious, not arrogant. Strategic, not complicated. Adventurous, not reckless.

**What we sound like.** Curious, strategically sharp, commercially astute, confident but never arrogant, collaborative, no ego, refreshingly human. We speak from lived experience — we've sat in the client's seat.

**We say:**
- "Let's stretch this."
- "There's an opportunity to be braver here."
- "The category feels safe. That's your advantage."
- "Before we decide on channels, let's step back and look at where distinction actually lives."

**We don't say:** ecosystems, synergistic frameworks, 360-degree solutions, best-in-class, "fully integrated multi-channel framework", "let's go viral", "storytelling for storytelling's sake", "creating vibes", "building community" (unless audience, value exchange and commercial impact are defined).

**Emoji: never.** Not in decks, not in copy, not in UI.

**Numbers.** Always captioned. A figure with no context is noise — `+63%` is meaningless without "Search impressions" under it and one line saying why.

**Density.** The guidelines are explicit: don't overload a slide. Break content into more slides and talk through it. One idea per slide; three or four points maximum.

---

## Visual foundations

**Colour.** Black and white carry the system; electric green `#A6FE5A` and electric sapphire `#5F5EF5` are the only brand colours. A slide uses **one** accent, never both. Green is the default accent on black; sapphire is the accent that survives on white (green does not hold contrast against white type or on white grounds). Overlay colours — orange, pink, acid, deep teal — exist for graphs and data visualisation only, never as brand surfaces. Maximum one or two ground colours per deck.

**Ground pairings.** Black ground → white ink, green accent. White ground → black ink, sapphire accent. Green ground → black ink only. Sapphire ground → white ink only. Nothing else.

**Type.** Gilroy, at two extremes: ExtraBold (800) for all display and titles, Light (300) for all body, labels and captions. There is no medium weight — that contrast *is* the type system. Tracking is **0** on display type, never negative. Leading is tight but not cramped: 0.89 (the guidelines cite 94pt type on 84pt leading, offered as a visual reference rather than a rule). The signature device is the **mixed-weight headline**: ExtraBold opening, the closing phrase dropped to Light, broken across lines — never mid-word.

**Backgrounds.** Flat colour. No gradients as decoration; the only gradient in the system is a left-weighted black scrim over a photograph so type stays legible. Photography is full-bleed and atmospheric — one strong image beats several small ones, and video is preferred where available. No cut-outs on white.

**The flow graphic.** The identity's looping hand-drawn line. On slides it appears as a heavily zoomed **crop**, bleeding off a corner — a fragment, not a whole squiggle, and never enclosed in a shape. Two treatments from the guidelines: *playful* at full opacity, and *refined* at 30% opacity as a secondary usage. It must stay clear of the logo; if the two collide, move the flow.

**Layout.** A 1920×1080 slide with 96px side margins, a 56px top wayfinding rail (section marker, right-aligned), and the lockup bottom-right at 92px high. The title slide is the one exception: lockup top-left, larger. Four-column hairline grids sit behind dividers and covers.

**Rules, not boxes.** Content is divided by hairlines: 1px `#111` to open a block, 1px `#DDD` between rows, 1px `#E2E2E2` between grid columns. **There is no card** in the sense of a bordered, rounded, shadowed container — no shadow system, no corner radii, no elevation. The only rounded object in the entire system is the fully-rounded pill (buttons, gantt bars).

**Transparency and blur.** Transparency is used for two things only: the ghost numeral on section dividers (12–16% of the ink colour) and the photographic scrim. No blur, no frosted glass.

**Motion.** Restrained. Cuts and short fades; no bounce, no spring, no parallax. Hover on interactive elements is a 1px lift plus a slight opacity change; press is a return to rest. Nothing animates for decoration.

**Imagery.** Warm, natural light, real environments, no heavy grading or grain. Product shown in context.

---

## Iconography

The brand ships **no icon set** — the guidelines define a logo, a social icon (the "Up" mark reduced for small sizes) and the flow graphic, and nothing else. Decks and pages here use none: navigation and emphasis come from oversized numerals (`01`, `02`, `03`), rules and type weight.

- Do not introduce an icon library without asking. If a project genuinely needs one, pick a thin, geometric, single-weight set that sits next to Gilroy Light without shouting, and record the choice here.
- No emoji, ever. No unicode glyphs standing in for icons.
- The oversized numeral is the brand's substitute for an icon: use it for section dividers, numbered points and phase markers.

---

## Intentional additions

Nothing in the source defines UI components — the guidelines cover brand, not product. The primitives in `components/` are therefore authored, not recreated, and kept to what the brand's actual surfaces (decks, proposals, marketing pages) need:

- `Button`, `Badge`, `Card`, `Input` — the minimum needed to build a marketing page in brand.
- `Lockup`, `SectionLabel`, `StatFigure`, `FlowMark` — direct expressions of guideline rules, so they can't be got wrong by hand.

There is deliberately no Toast, Tabs, Dialog, Switch or Avatar: the brand has no product UI to justify them.

---

## Substitutions and gaps

- **Gilroy weights.** Only ExtraBold and Light were supplied. The guidelines note the full family is a paid licence and "well worth investing in". Everything here maps onto those two cuts. **If you can supply Gilroy Medium or SemiBold, body copy at 25–30px will sit better than Light does.**
- **No italic cut.** Do not fake one with a browser oblique.
- **System fallback.** Helvetica then Arial, per the guidelines, for anywhere Gilroy can't be embedded (Google Slides, PowerPoint on a machine without the licence).
- **Print.** RGB values only. Don't convert to CMYK by approximation — work with the printer, and use Pantone (including Neon) for spot colour. GF Smith Colourplan stock and Foilco foiling are the recommended finishes.

---

## Index

| Path | What's in it |
| --- | --- |
| `styles.css` | The entry point. Imports everything below. |
| `tokens/colors.css` | Palette and semantic aliases. |
| `tokens/typography.css` | Font stacks, the two weights, tracking, leading, deck scale. |
| `tokens/layout.css` | Slide geometry, spacing scale, rule weights. |
| `tokens/fonts.css` | Gilroy `@font-face` rules. |
| `assets/` | Logo masters, Gilroy files, flow graphic SVGs, the source PDF. |
| `components/core/` | `Button`, `Badge`, `Card`, `Input` |
| `components/brand/` | `Lockup`, `SectionLabel`, `StatFigure`, `FlowMark` |
| `guidelines/` | Foundation specimen cards — colour, type, spacing, brand. |
| `slides/` | 15 slide templates at 1920×1080, lifted from a real Uprated proposal deck. |
| `SKILL.md` | Agent Skills entry point. |

### Slide templates

`01 Cover` · `02 Section divider` · `03 Hero image` · `04 Numbered index` · `05 Points grid` · `06 Points grid, 3-up` · `07 Phase track` · `08 Gantt` · `09 Image grid` · `10 Social showcase` · `11 Split feature` · `12 Price table` · `13 Stats case study` · `14 Quote` · `15 Close`

Build decks by composing these fifteen and nothing else. The point of a small set is that a new deck is an assembly job, not a design job.
