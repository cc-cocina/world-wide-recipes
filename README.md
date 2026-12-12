# World-Wide Recipes

Recipes we cook, tweak and want to make again, collected by CC Cocina. Built with [Astro](https://astro.build).

**Live site:** https://cc-cocina.github.io/world-wide-recipes/

Each recipe page has a servings scaler that rescales every amount, including the amounts mentioned inside the steps, plus tap-to-start timers and ingredient checkboxes. Pages also include schema.org Recipe data, so search engines and recipe apps can read them.

## Run it on your computer

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:4321. The page reloads as you edit.

`npm run build` makes the finished site in `dist/` and checks every recipe file against the schema.

## Add a recipe

```bash
npm run new -- "Recipe Name"
```

The full guide is in [docs/ADDING-A-RECIPE.md](docs/ADDING-A-RECIPE.md).

## Project layout

| Path | What it is |
| --- | --- |
| `src/content/recipes/` | One Markdown file per recipe |
| `src/content.config.ts` | The rules every recipe file must follow |
| `src/pages/index.astro` | Home page with search and category filters |
| `src/pages/recipes/[id].astro` | The recipe page, scaler and timers |
| `src/lib/` | Amount formatting and step rendering |
| `src/styles/global.css` | Colors, fonts and layout (light and dark mode) |
| `templates/new-recipe.md` | Starting point for new recipes |

## First-time setup on GitHub

1. Create the organization `cc-cocina` on GitHub and add each other as owners.
2. Create an empty repository `cc-cocina/world-wide-recipes` with no README.
3. From this folder:

```bash
git init -b main
git add .
git commit -m "Start the recipe site with five recipes"
git remote add origin https://github.com/cc-cocina/world-wide-recipes.git
git push -u origin main
```

## Deploy on Cloudflare

1. In the Cloudflare dashboard, open Workers & Pages and create a new project from a Git repository.
2. Pick `cc-cocina/world-wide-recipes`.
3. Build command `npm run build`, output directory `dist`.
4. Add an environment variable `SITE_URL` set to the site's address once you know it.

Each push to `main` updates the live site. Each pull request gets its own preview link.

To use your own domain later, add it under the project's custom domains and update `SITE_URL`.

## Deploy on GitHub Pages instead

Use Astro's official GitHub Pages workflow (`withastro/action`) and set the environment variables `SITE_URL=https://cc-cocina.github.io` and `BASE_PATH=/world-wide-recipes`. The base path is needed because the site lives in a subfolder there.

## Using Claude Code on this repo

`.claude/settings.json` turns off Claude Code's commit and pull request attribution, and `CLAUDE.md` repeats the rule. Commits and PRs stay under your own names.
