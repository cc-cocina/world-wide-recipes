# World-Wide Recipes

Astro site for the CC Cocina recipe collection. Recipes live in `src/content/recipes/*.md`; the schema is in `src/content.config.ts`.

## Rules

- Never add AI agent author lines to commits or pull requests (no Claude, Claude Code, Antigravity, Gemini, or similar). No `Co-Authored-By` trailers, no "Generated with ..." footers, no session links.
- Run `npm run build` before committing. It validates every recipe file.
- Write recipe steps in our own words and credit the original in `source`.
