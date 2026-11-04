# Uprated web handoff

The live source for the website pages, arranged to drop straight into the design system project.

## How to use

1. Upload this folder's `templates/web/` folder into the design system project at `templates/web/`. All design-system paths are already rewritten to `../../` (the DS root), so the pages load the DS tokens and `_ds_bundle.js` from there.
2. Paste `Design System Update Prompt.md` into the design system project, adding this line at the top:

   > The reference HTML is in `templates/web/`. Treat those files as the source of truth: extract the components, motion code and tokens from them rather than redrawing anything, and keep the five pages as copy-and-edit templates.

## Contents

| File | Template type |
| --- | --- |
| `Home.dc.html` | Home |
| `Shopify.dc.html` | Service page |
| `Shopify Migration.dc.html` | Sub-service page (risks + process) |
| `Shopify Headless.dc.html` | Sub-service page (comparison table) |
| `Revenue Leak Report.dc.html` | Lead-magnet landing page |
| `support.js`, `image-slot.js` | Runtime and image placeholders |
| `.image-slots.state.json` | The case study images currently dropped into the pages |
| `assets/` | Logo masters and the hero film |

## Where the reusable code lives

- **Motion:** each page's logic class contains `scan()` and `parallax()`. These are the `data-anim` (up, lines, stagger, wipe), `data-count`, `data-tilt`, marquee and strap behaviours. Extract them once into a shared web motion helper.
- **Nav and mega menu:** the `<header data-screen-label="Nav">` block and the `navGroups` data in `renderVals()`. These are identical on every page apart from `currentPage`.
- **Footer:** the `<footer>` block. On sub-service pages it lists sibling sub-pages via `footerLinks`.
- **Tweaks:** `flowTreatment` and `motion` on every page, plus layout switches on Home and Shopify.
