# Adding a recipe

Every recipe is one text file in `src/content/recipes/`. The file name becomes the web address, so `abuelas-tamales.md` shows up at `/recipes/abuelas-tamales/`.

## The quick way

```bash
npm run new -- "Abuela's Tamales"
```

That copies the template into `src/content/recipes/abuelas-tamales.md` with today's date. Open it and replace the example parts.

## What goes in the file

The part between the two `---` lines is the recipe card. Everything below it is free-form notes in Markdown.

```yaml
title: Abuela's Tamales
description: One sentence about the dish.
servings: 24
servingsLabel: tamales
cuisine: Mexican
category: Dinner
added: 2026-12-20
```

`category` has to be one of Breakfast, Dinner, Side, Bread, Dessert, Snack or Drink.

### Ingredients

One line per ingredient:

```yaml
ingredients:
  - { key: masa, amount: 4, unit: cup, name: "masa harina" }
  - { key: broth, amount: 3, unit: cup, name: "warm chicken broth" }
  - { amount: 2, name: "dried ancho chiles" }
  - { name: "corn husks, soaked" }
```

The units the site knows are g, kg, ml, l, tsp, tbsp, cup, fl_oz, oz, lb and pinch. Leave the unit off for things you count, like eggs or chiles. Leave the amount off for "to taste" items.

Put the name in double quotes. Commas in a name like `"butter, softened"` break the line without them.

`key` is a short nickname, lowercase with dashes. You only need it if a step mentions that ingredient.

### Steps

```yaml
steps:
  - title: Mix the masa
    text: Stir {broth} into {masa} until it feels like soft play dough.
  - title: Steam
    text: Stand the tamales upright in the steamer and cover.
    minutes: 75
```

Writing `{masa}` in a step fills in the amount and name, and it scales when someone changes the servings. `minutes` adds a timer button to that step.

Don't start a step with `{`. Start with a word like "Add" or "Stir".

### Recipes in parts

For something like macarons with several parts, add `group` to ingredients and steps. The page shows a heading each time the group changes.

```yaml
  - { key: whites, amount: 100, unit: g, name: "egg whites", group: "Part 2: Shells" }
```

## Check your work

```bash
npm run dev
```

Then open http://localhost:4321. If something in the file is wrong, the terminal names the file and the field.

## Where recipes come from

If a recipe came from a website, book or video, write the steps in our own words and fill in `source` with the name and link. Ingredient lists are fine to copy. The instructions and stories are the author's writing.

## Sending it in

Make a branch, commit the new file, and open a pull request. Cloudflare builds a preview link for the pull request so we can look at the page before it goes live. Merge it when it looks right.
