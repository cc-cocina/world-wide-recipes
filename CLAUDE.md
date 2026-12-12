# World-Wide Recipes

Astro site for the CC Cocina recipe collection. Recipes live in `src/content/recipes/*.md`; the schema is in `src/content.config.ts`.

## Rules

- Never add Claude or Claude Code author lines to commits or pull requests. No `Co-Authored-By: Claude`, no "Generated with Claude Code" footer, no session links.
- Run `npm run build` before committing. It validates every recipe file.
- Write recipe steps in our own words and credit the original in `source`.
