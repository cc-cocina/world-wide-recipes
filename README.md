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

## Deployment

The site is hosted on GitHub Pages at https://cc-cocina.github.io/world-wide-recipes/.

Every push to `main` rebuilds and redeploys it through the workflow in `.github/workflows/deploy.yml`, usually within a minute. To redeploy without pushing, open the repository's Actions tab, pick "Deploy to GitHub Pages" and click Run workflow. If a recipe file breaks the schema, the build fails and the live site stays as it was.

The workflow sets two environment variables for the build:

| Variable | Value | Why |
| --- | --- | --- |
| `SITE_URL` | `https://cc-cocina.github.io` | The site's address, used in links for search engines |
| `BASE_PATH` | `/world-wide-recipes` | The site lives in a subfolder on GitHub Pages |

Locally you don't need either one: `npm run dev` and `npm run build` serve the site from `/`.

To use your own domain later, add it under the repository's Settings → Pages → Custom domain, then in the workflow change `SITE_URL` to the new address and set `BASE_PATH` to `/`.

Adding or editing files in `.github/workflows/` from the command line needs a GitHub login with the `workflow` scope (`gh auth refresh -h github.com -s workflow`).

## Using Claude Code on this repo

`.claude/settings.json` turns off Claude Code's commit and pull request attribution, and `CLAUDE.md` repeats the rule. Commits and PRs stay under your own names.
