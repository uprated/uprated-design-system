# Prompt: update the Uprated Design System with the website patterns

Paste everything below the line into the design system project.

---

Update the Uprated Design System so it covers the marketing website, not just decks. The site work (Home, Shopify service page, Shopify sub-service pages, Revenue Leak Report landing page) has established patterns that need to become part of the system, so future pages are an assembly job. Keep everything that exists. Add a new **Web** layer. Where the website has deliberately departed from current rules, update the rule and record why.

## 1. Rule changes (amend the guide)

- **Motion.** Replace "Restrained. No parallax." with a three-level motion system: `strong` (default on web), `subtle` (about 45% travel), `off`. Always respect `prefers-reduced-motion`. Web motion is entrance-led: elements reveal once on scroll into view, never loop for decoration. Exceptions that loop: the client logo marquee, the brand strap, and the rotating closing word.
- **Container.** Web max content width is **2000px**, with side padding `clamp(20px, 5vw, 96px)`. Decks keep 1920×1080 with 96px margins.
- **Fluid type.** Web display sizes use `clamp()`; tracking stays 0, leading 0.89. Record the scale:
  - H1 hero: `clamp(48px, 7.6vw, 128px)`
  - Section H2: `clamp(40px, 5.6vw, 96px)`
  - Close H2: `clamp(52px, 8vw, 140px)`
  - Item title: `clamp(22px, 2.2vw, 32px)`
  - Lead body: `clamp(18px, 1.5vw, 22px)` Light
  - Body: `clamp(17px, 1.3vw, 19px)` Light
  - Eyebrow: 13px Bold, 0.2em tracking, uppercase
- **Grounds.** Add **grey** (`--up-grey-100`, black ink) as a quiet web separator ground. On grey, small labels go black, not sapphire.
- **Rounded imagery.** Allow pill-shaped image crops inside headlines (the "Our purpose" headline). The pill is still the only rounded shape.
- **Pill as divider.** The short horizontal pill (44×10px, accent colour) is the house marker: breadcrumb separators, step markers, link arrows and rule centres.

## 2. New web components (add to `components/web/`)

1. **SiteNav**
   - Sticky black bar, hand-drawn wordmark left, Services trigger plus links right.
   - On hover or open, the whole bar inverts to white with a smooth 380ms colour transition. The two logo masters cross-fade; there is no bottom border in any state.
   - **Mega menu:** four columns (Brand Strategy & Insight / Performance Marketing / Social, Influencer & Content / Shopify & E-Commerce) on white, with a clip-path reveal and the current page in sapphire Bold. No numbers.
   - **Mobile (<1000px):** full-screen black menu with accordion groups; the current page is in green.
2. **SiteFooter**
   - Black, wordmark, columns of links (Services, Company, Contact), legal row.
   - On sub-service pages the services column lists that service's sub-pages.
3. **Breadcrumb**
   - Caps label style, pill separator, with the current item in the accent colour.
4. **PillLink**
   - Primary: a green or sapphire pill, 50 to 56px min height, Bold 16 to 17px.
   - Secondary: an inset 1px outline pill.
   - Text link plus pill arrow variant.
   - Hover is a 1px lift; focus is a 3px outline offset 4px.
5. **NumberedRow**
   - Oversized accent numeral, uppercase title, Light body, `#DDD` row rules, opened by a `#111` rule.
6. **StickySplit**
   - Heading pinned left at `top: 140px`, scrolling list right; it stacks on mobile.
7. **ProcessTrack**
   - Steps in a 6-, 4- or 3-up grid. Each step stacks: a pill and hairline, an oversized numeral, an uppercase title, then body.
8. **Accordion (FAQ)**
   - Uppercase question row, sapphire plus/minus, Light answer, one open at a time.
9. **LogoMarquee**
   - Full-bleed, edge fade mask at 4% / 96%, logos at about 128px row height, 30s loop.
   - No label and no rules.
10. **BrandStrap**
    - Black band with "Clarity when you need it. Momentum when it matters." scrolling, ExtraBold and Light alternating, separated by green pills.
11. **CloseBand**
    - Green ground, black flow graphic, oversized mixed-weight headline.
    - Optional rotating last phrase, which slides up and out.
    - Optional two-way choice tiles ("I need clarity." / "I need momentum.").
12. **EnquiryForm**
    - Built from `Input` and `Button`.
    - Choice chips use Button `sm` (selected `solid` or `primary`, others `outline` or `ghostDark`).
    - Has an inline success state.
13. **OfferBanner**
    - Black band linking to a lead magnet (Revenue Leak Report pattern).
    - Eyebrow, two-line headline, short line and a green pill.
14. **WorkGallery**
    - Full-bleed case study slides entering from alternating sides on scroll.
    - Title set inside the image over a left scrim, with a counting stat.

## 3. Motion primitives (document as attributes)

- `data-anim="up"`: fade and rise 56px, 900ms.
- `data-anim="lines"`: each headline line clips in from below with a slight skew, 1100ms, 140ms stagger, `cubic-bezier(.16,1,.3,1)`.
- `data-anim="stagger"`: each child rises 70px, 90ms stagger.
- `data-anim="wipe"`: image wipes up from the bottom while scaling from 1.12, 1400ms.
- `data-count`: number counts up when it enters view.
- `data-tilt`: scroll-linked tilt and rise on flanking images.
- **Flow graphic** on web: about 130% section height, bleeding off one side (`translateX` 15 to 52%), green on black, black on green, white or 30% on sapphire. Hidden while the video hero plays.

## 4. Page templates (add to `templates/web/`)

**Home**
1. Nav
2. Video hero: full-screen, left scrim, headline bottom-left, no sub-paragraph
3. Logo marquee
4. Purpose statement: mixed-weight headline with pill images
5. Brand strap
6. Five pillars (problem-led list)
7. Work gallery
8. Four disciplines
9. How we think
10. Testimonial
11. Close with two-way choice
12. Footer

**Service page (e.g. Shopify)**
1. Nav
2. Type hero with flow graphic
3. Statement
4. Services index: numbered, with tags, each linking to a sub-service
5. Who it's for
6. Process track
7. Case studies
8. Offer banner
9. Ways to work
10. FAQ
11. Close
12. Enquiry
13. Footer

**Sub-service page (e.g. Migration, Headless)**
1. Nav
2. Hero with breadcrumb back to the parent service
3. Outline-pill strip ("We move brands from" / "The stack we build on")
4. Sticky split, either risks plus what we do, or a two-column comparison table
5. Sapphire 4-up grid
6. Six-step process track on black
7. Optional case study
8. FAQ
9. Close
10. Enquiry with context chips
11. Footer listing sibling sub-pages

**Landing page (lead magnet, e.g. Revenue Leak Report)**
1. Nav
2. Hero: copy left, sample report "sheet" right, white and slightly rotated
3. What you get (sticky split)
4. What we measure (numbered rows with a confidence meter)
5. Credibility on green
6. How it works
7. Request form with success state
8. Footer

## 5. Breakpoints and layout rules

- Nav switches at **1000px**. Grids step 4 → 2 → 1 at 1100 / 640px; process tracks step 6 → 3 → 1 at 1200 / 640px.
- Use `repeat(auto-fit, minmax(min(100%, 440px), 1fr))` for split layouts.
- Section vertical padding: `clamp(80px, 9vw, 140px)`.
- Use rules, not cards, throughout. The one boxed exception is the sample report sheet on the landing page.

## 6. Copy rules to add

- No em dashes in web copy.
- Never say "guarantee" or promise specific results.
- Don't invent stats, clients or testimonials; mark placeholders as "Placeholder client" with a Badge.
- Sub-service pages give honest advice (for example, "Headless isn't automatically better").

## 7. Deliverables

- Update `README.md` / the guide with the rule changes above.
- Add specimen cards for each new component and motion primitive.
- Add the four page templates as copy-and-edit Design Components.
- Add web type and spacing tokens (`--up-container-web: 2000px`, the clamp scale) to `tokens/`.
