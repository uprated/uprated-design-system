# Handoff to Claude Code (no MCP needed)

1. Download this project as a zip and unzip it into or next to your repo.
2. In Claude Code, say: "Read `HANDOFF.md` and `readme.md`, then build the Uprated website pages in this codebase to match `templates/web-*`."
3. Optional: copy the folder to `~/.claude/skills/uprated-design/`. `SKILL.md` makes it an invocable skill.

Files are **high-fidelity HTML design references**, not production code. Recreate them in the target stack (static Next.js or Astro suits the site). Values live in `tokens/*.css`; components (`.jsx` reference, `.d.ts` props, `.prompt.md` usage) in `components/`; pages in `templates/web-home`, `web-shopify`, `web-shopify-migration`, `web-shopify-headless`, `web-revenue-leak-report`. Motion, layout, breakpoints and copy rules are in `readme.md`.

Gilroy is a licensed font: confirm web licensing before shipping. Image slots and "Placeholder client" items are placeholders; don't ship them.
