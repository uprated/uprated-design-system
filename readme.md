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

The **Web layer** was rebuilt from the live site source supplied as `uploads/Uprated website 2027/` (Home, Shopify, Shopify Migration, Shopify Headless, Revenue Leak Report). Those five pages are installed unchanged as templates and are the source of truth; components in `components/web/` copy their markup and values.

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

**Web copy rules.**
- No em dashes in web copy. Use a full stop or a comma.
- Never say "guarantee", and never promise specific results.
- Don't invent stats, clients or testimonials. Mark placeholders as "Placeholder client" with a `Badge`, and caption placeholder figures as placeholders.
- Sub-service pages give honest advice, including when not to buy ("Headless isn't automatically better").
- Buttons and links are sentence case, verb-led, short.

**Density.** The guidelines are explicit: don't overload a slide. Break content into more slides and talk through it. One idea per slide; three or four points maximum.

---

## Visual foundations

**Colour.** Black and white carry the system; electric green `#A6FE5A` and electric sapphire `#5F5EF5` are the only brand colours. A slide uses **one** accent, never both. Green is the default accent on black; sapphire is the accent that survives on white (green does not hold contrast against white type or on white grounds). Overlay colours — orange `#FE5900` and pink `#EFB5E8` — exist for graphs and data visualisation only, never as brand surfaces. Maximum one or two ground colours per deck.

**Ground pairings.** Black ground → white ink, green accent. White ground → black ink, sapphire accent. Green ground → black ink only. Sapphire ground → white ink only. Nothing else.

**Type.** Gilroy, at two extremes for display and body: ExtraBold (800) for all display and titles, Light (300) for all body copy and captions — that contrast *is* the type system. Buttons use Bold (`--up-weight-action`, 700) — Heavy was too dense at button sizes. Caps labels, eyebrows and wayfinding rails use Bold (`--up-weight-label`, 700), because Light at 13–24px with 0.2em tracking is too fragile to hold. Never a fourth weight. Tracking is **0** on display type, never negative. Leading is tight but not cramped: 0.89 (the guidelines cite 94pt type on 84pt leading, offered as a visual reference rather than a rule). The signature device is the **mixed-weight headline**: ExtraBold opening, the closing phrase dropped to Light, broken across lines — never mid-word.

**Backgrounds.** Flat colour. No gradients as decoration; the only gradient in the system is a left-weighted black scrim over a photograph so type stays legible. Photography is full-bleed and atmospheric — one strong image beats several small ones, and video is preferred where available. No cut-outs on white.

**The flow graphic.** The identity's looping hand-drawn line. Always **big and running off the frame**: it is taller than the slide (≈130% of frame height), so both ends of the line fall off the top and bottom edges — you never see where it starts or stops — and it bleeds off one side edge too. Never small, never tucked into a corner, never clipped or masked into a shape (no square or circle knock-outs), never stretched, never behind the logo. Two treatments only: 100% opacity (playful) or 30% (refined). Green on dark grounds, black on light. Use the `FlowMark` component, which sizes itself from its container's height so it can't be shrunk.

**Layout (web).** Max content width **2000px**, side padding `clamp(20px, 5vw, 96px)`, section padding `clamp(80px, 9vw, 140px)`. Splits use `repeat(auto-fit, minmax(min(100%, 440px), 1fr))`. Sticky headings pin at `top: 140px`.

**Layout (decks).** A 1920×1080 slide with 96px side margins, a 56px top wayfinding rail (section marker, right-aligned), and the lockup bottom-right at 92px high. The title slide is the one exception: lockup top-left, larger. **No background grid lines** — never lay decorative full-height vertical hairlines (column guides) across a slide; they read as faint stray lines. Hairlines only ever divide actual content (see below).

**Rules, not boxes.** Content is divided by hairlines: 1px `#111` to open a block, 1px `#DDD` between rows, 1px `#E2E2E2` between grid columns. **There is no card** in the sense of a bordered, rounded, shadowed container — no shadow system, no corner radii, no elevation. The only rounded object in the entire system is the fully-rounded pill (buttons, gantt bars, pill markers, pill image crops). The one boxed exception on web is the sample report "sheet" on the landing page hero.

**Transparency and blur.** Transparency is used for two things only: the ghost numeral on section dividers (12–16% of the ink colour) and the photographic scrim. No blur, no frosted glass.

**Motion.** *Decks:* restrained. Cuts and short fades; no bounce, no spring.
*Web:* three levels set with `data-motion` on the page (or any section): `strong` (default), `subtle` (about 45% travel) and `off`. `prefers-reduced-motion` always wins and behaves as off. Web motion is entrance-led: elements reveal **once** as they scroll into view and never loop for decoration. Only three things loop: the client logo marquee, the brand strap and the rotating closing word. Easing is `cubic-bezier(.16, 1, .3, 1)` throughout. Hover on interactive elements is a 1px lift; focus is a 3px outline offset 4px.
*Why it changed:* the site needed more presence than a deck. The old rule ("restrained, no parallax") was written for slides; scroll-linked tilt on flanking images is now allowed on web only.

**Imagery.** Warm, natural light, real environments, no heavy grading or grain. Product shown in context. On web, images may be cropped into pills and set inline in a headline (the "Our purpose" statement). The pill stays the only rounded shape; no circles, no rounded rectangles.

**Pill as divider.** The short horizontal pill is the house marker, replacing arrows and chevrons. Live sizes: 44×10 process step marker, 36×10 card / tile arrow, 28×8 inline link arrow and from → to marker, 22×8 current page in menus, 18×6 breadcrumb separator. The nav Services trigger is the one chevron on the site.

---

## Web layer

Web-only. Decks keep their own rules above. The live pages are the reference; where they differ from the written spec, the live pages win (noted below).

**Container.** Max width 2000px, side padding `clamp(20px,5vw,96px)`, section padding mostly `clamp(80px,9vw,140px)` (closes and landing sections `clamp(80px,10vw,160px)`).

**Type.** Tracking 0, leading 0.89. Live sizes: H1 `clamp(48px,7.6vw,128px)` (Home hero `clamp(40px,7.2vw,132px)`); section H2 `clamp(44px,6vw,96px)`; split H2 `clamp(44px,5.6vw,92px)`; FAQ H2 `clamp(40px,4.6vw,76px)`; close `clamp(52px,8vw,140px)`; lead `clamp(18px,1.5vw,22px)` Light; body 17 to 19px Light; eyebrow 13px Bold, 0.2em, uppercase. Tokens in `tokens/web.css` keep the spec scale.

**Grounds.** Black, white, sapphire, green and (as a Home tweak) grey. Eyebrows: grey-500 on white, green on black, white on sapphire, black on green and grey. Grey-500 at 13px on white is below 4.5:1; it is the live treatment, so it is kept and flagged here.

**Layout.** Splits use `repeat(auto-fit,minmax(min(100%,440px),1fr))`; sticky headings pin at 140px (150px on Home). Breakpoints are read from `innerWidth`: nav at 1000px, 4-up grids 4 → 2 → 1 at 1100 / 640, six-step tracks 6 → 3 → 1 at 1200 / 640.

**Rules, not cards, with three live exceptions:** the rotated white sample report sheet (landing hero), the inset-outlined choice tiles in the Home close, and the round toggle in the Shopify services index.

**Motion.** `data-motion` = strong (default) / subtle (≈45% travel) / off; reduced-motion always wins. Runtime in `components/web/motion/Motion.jsx`, ported from the pages' `scan()` and `parallax()`, using the Web Animations API (nothing is hidden without JS).

| Attribute | Live behaviour |
| --- | --- |
| `data-anim="up"` | Fade and rise 56px, 900ms, 120ms delay, `cubic-bezier(.2,.7,.2,1)` |
| `data-anim="lines"` | Each child line clips in from below with translateY .6em and skewY 4deg, 1100ms, 140ms stagger, `cubic-bezier(.16,1,.3,1)` |
| `data-anim="stagger"` | Each child rises 70px, 850ms, 90ms apart |
| `data-anim="wipe"` | Clip-path wipe up while scaling from 1.12, 1400ms, `cubic-bezier(.7,0,.2,1)` |
| `data-count` | Counts up from 0 over 1600ms (reads the element's text) |
| `data-flow` | Flow path draws in (3200ms) and drifts with scroll |
| `data-pill` | Inline headline pill image grows from 0.3em to 2.2em as it scrolls in |
| `data-tilt` | Scroll-linked tilt and rise (spec; not used on the live pages yet) |

Loops: client marquee 40s (pauses on hover; spec said 30s), brand strap 30s, closing word every 2.6s. The work gallery is a pinned horizontal scroll on desktop.

**Flow graphic on web.** Wrapper `top:-15%; height:130%; aspect-ratio:886/942`, `translateX` 38% (heroes, closes), 45 to 58% (process, credibility, mirrored with scaleX(-1)), 15% (How we think). Green on black, black on green, 30% for refined. Use `<FlowMark width="100%" height="100%">` inside the wrapper. Home swaps the video hero for the flow via the `heroMedia` tweak.

**Page templates (live source).** Each keeps its own tweaks (`motion`, `flowTreatment`, plus layout switches on Home and Shopify). Shared files: `templates/web-assets/` (logos, hero film), `templates/support.js`, `templates/image-slot.js`; each folder carries `.image-slots.state.json` with the dropped case-study images.

- `templates/web-home/WebHome.dc.html`: Home
- `templates/web-shopify/WebShopify.dc.html`: service page
- `templates/web-shopify-migration/WebShopifyMigration.dc.html`: sub-service (risks and process)
- `templates/web-shopify-headless/WebShopifyHeadless.dc.html`: sub-service (comparison)
- `templates/web-revenue-leak-report/WebRevenueLeakReport.dc.html`: lead-magnet landing page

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

The web layer (`components/web/`) extracts the live pages' patterns: `SiteNav`, `SiteFooter`, `Breadcrumb`, `PillLink`, `NumberedRow`, `StickySplit`, `ProcessTrack`, `Accordion`, `LogoMarquee`, `BrandStrap`, `CloseBand`, `EnquiryForm`, `OfferBanner`, `WorkGallery`, plus three families the pages define that the spec didn't name: `ServiceIndex` (sapphire expandable index), `Comparison` (Horizon vs Hydrogen) and `PillStrip` ("We move brands from"). Supporting additions: `Motion` (runtime), `Headline` (line-per-span headline), `PillMarker`.

The templates are the pages as supplied; they don't yet mount these components. Stories grid, single case study, "Who it's for" split and "Ways to work" remain template markup only.

---

## Substitutions and gaps

- **Gilroy weights.** ExtraBold (800), Bold (700) and Light (300) are baked in. Bold covers buttons (`--up-weight-action`) and caps labels/rails (`--up-weight-label`). A Gilroy Medium (500) file sits unapproved in `sources/font-trial/` if 700 proves too strong for labels — uncomment the 500 rule at the foot of `tokens/fonts.css` and flip the token. The full family is a paid licence.
- **No italic cut.** Gilroy italics are not licensed here and a browser oblique is not an acceptable stand-in. The mixed-weight headline gets its contrast from weight alone — ExtraBold word, Light word, both upright.
- **System fallback.** Helvetica then Arial, per the guidelines, for anywhere Gilroy can't be embedded (Google Slides, PowerPoint on a machine without the licence).
- **Print.** RGB values only. Don't convert to CMYK by approximation — work with the printer, and use Pantone (including Neon) for spot colour. GF Smith Colourplan stock and Foilco foiling are the recommended finishes.

---

## Index

| Path | What's in it |
| --- | --- |
| `styles.css` | The entry point. Imports everything below. |
| `tokens/colors.css` | Palette and semantic aliases. |
| `tokens/typography.css` | Font stacks, weights (display / action / label / text), tracking, leading, deck scale. |
| `tokens/layout.css` | Slide geometry, spacing scale, rule weights. |
| `tokens/fonts.css` | Gilroy `@font-face` rules. |
| `tokens/web.css` | Web container, gutters, section padding, fluid type scale, grey ground, pill marker, breakpoints. |
| `tokens/motion.css` | Motion durations, easing, levels and the `data-anim` reveal rules. |
| `components/web/web.css` | Web layout utilities (`.upw-container`, `.upw-section`, `.upw-split`, `.upw-grid-4`…) and the responsive rules the web components need. |
| `assets/` | Logo masters, Gilroy files, flow graphic SVGs, the source PDF. |
| `components/core/` | `Button`, `Badge`, `Card`, `Input` |
| `components/brand/` | `Lockup`, `SectionLabel`, `StatFigure`, `FlowMark` |
| `components/web/` | `SiteNav`, `SiteFooter`, `Breadcrumb`, `PillLink`, `NumberedRow`, `StickySplit`, `ProcessTrack`, `Accordion`, `LogoMarquee`, `BrandStrap`, `CloseBand`, `EnquiryForm`, `OfferBanner`, `WorkGallery`, plus `Motion`, `PillMarker`, `Headline` |
| `templates/web-*/` | Four web page templates: Home, Service, Sub-service, Landing. |
| `guidelines/` | Foundation specimen cards — colour, type, spacing, brand. |
| `guidelines/colors-alert.card.html` | Alert red — the one functional colour, added by Uprated DS (not in the source brand guidelines). |
| `slides/` | 15 slide specimens at 1920×1080, lifted from a real Uprated proposal deck. |
| `templates/` (slides) | 11 copy-and-edit slide templates (Design Components), one folder each, sharing `templates/deck-stage.js`, `image-slot.js`, fonts and logos. |
| `sources/` | Original supplied material — brand guidelines PDF, logo masters, Gilroy files, flow SVGs, reference imagery. |
| `thumbnail.html` | Homepage tile for this system. |
| `SKILL.md` | Agent Skills entry point. |

### Slide templates

`01 Cover` · `02 Section divider` · `03 Hero image` · `04 Numbered index` · `05 Points grid` · `06 Points grid, 3-up` · `07 Phase track` · `08 Gantt` · `09 Image grid` · `10 Social showcase` · `11 Split feature` · `12 Price table` · `13 Stats case study` · `14 Quote` · `15 Close`

Build decks by composing these fifteen and nothing else. The point of a small set is that a new deck is an assembly job, not a design job.
